"use server";

import { revalidatePath } from "next/cache";
import { checkHostelAccess } from "@/lib/auth";

type ActionResult = { success: boolean; error?: string; message?: string };

const VALID_STATUSES = [
  "pending",
  "under_review",
  "approved",
  "rejected",
  "waitlisted",
  "cancelled",
] as const;

type AuditEntry = {
  actor_id: string;
  action: string;
  entity: string;
  entity_id?: string | null;
  summary?: string;
  before?: unknown;
  after?: unknown;
};

/** The Supabase client carried by an authorised hostel context. */
type HostelSupabase = Extract<
  Awaited<ReturnType<typeof checkHostelAccess>>,
  { ok: true }
>["supabase"];

/**
 * Appends to the audit trail. Never throws: a failed audit write must not
 * mask the administrative action the user actually performed, but it is
 * logged loudly so a broken trail gets noticed.
 */
async function recordAudit(supabase: HostelSupabase, entry: AuditEntry) {
  const { error } = await supabase.from("audit_log").insert(entry);
  if (error) console.error("[audit] failed to record", entry.action, error.message);
}

/** Move an application between review states. */
export async function updateApplicationStatus(formData: FormData): Promise<ActionResult> {
  const ctx = await checkHostelAccess();
  if (!ctx.ok) return { success: false, error: ctx.error };
  const { supabase, user } = ctx;

  const id = formData.get("id")?.toString();
  const status = formData.get("status")?.toString();
  const rejectionReason = formData.get("rejection_reason")?.toString()?.trim() || null;

  if (!id) return { success: false, error: "Missing application id." };
  if (!status || !(VALID_STATUSES as readonly string[]).includes(status)) {
    return { success: false, error: "Invalid application status." };
  }
  if (status === "rejected" && !rejectionReason) {
    return { success: false, error: "A reason is required when rejecting an application." };
  }

  const { data: before, error: readError } = await supabase
    .from("hostel_applications")
    .select("id, status, rejection_reason")
    .eq("id", id)
    .maybeSingle();

  if (readError) return { success: false, error: readError.message };
  if (!before) return { success: false, error: "Application not found." };

  const { error } = await supabase
    .from("hostel_applications")
    .update({
      status,
      rejection_reason: status === "rejected" ? rejectionReason : null,
      reviewed_by: user.id,
      reviewed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) return { success: false, error: error.message };

  await recordAudit(supabase, {
    actor_id: user.id,
    action: `application.${status}`,
    entity: "hostel_applications",
    entity_id: id,
    summary: `Application moved from ${before.status} to ${status}`,
    before: { status: before.status, rejection_reason: before.rejection_reason },
    after: { status, rejection_reason: rejectionReason },
  });

  revalidatePath("/hostel");
  revalidatePath(`/hostel/applications/${id}`);
  return { success: true, message: `Application marked ${status.replace("_", " ")}.` };
}

/**
 * Allocates a room to an approved applicant.
 * Refuses to over-fill a room: occupancy is derived from active
 * room_allocations rather than trusting the rooms.is_available flag.
 */
export async function allocateRoom(formData: FormData): Promise<ActionResult> {
  const ctx = await checkHostelAccess();
  if (!ctx.ok) return { success: false, error: ctx.error };
  const { supabase, user } = ctx;

  const applicationId = formData.get("application_id")?.toString();
  const roomId = formData.get("room_id")?.toString();
  const moveInDate =
    formData.get("move_in_date")?.toString() || new Date().toISOString().slice(0, 10);

  if (!applicationId || !roomId) {
    return { success: false, error: "Application and room are both required." };
  }

  const { data: application } = await supabase
    .from("hostel_applications")
    .select("id, status, applicant_id, allocated_room_id")
    .eq("id", applicationId)
    .maybeSingle();

  if (!application) return { success: false, error: "Application not found." };
  if (application.status !== "approved") {
    return { success: false, error: "Only approved applications can be allocated a room." };
  }
  if (application.allocated_room_id) {
    return { success: false, error: "This application already has a room allocated." };
  }

  const { data: room } = await supabase
    .from("rooms")
    .select("id, room_number, capacity")
    .eq("id", roomId)
    .maybeSingle();

  if (!room) return { success: false, error: "Room not found." };

  const { count: occupied } = await supabase
    .from("room_allocations")
    .select("*", { count: "exact", head: true })
    .eq("room_id", roomId)
    .eq("status", "active");

  const capacity = room.capacity ?? 1;
  if ((occupied ?? 0) >= capacity) {
    return {
      success: false,
      error: `Room ${room.room_number} is already full (${occupied}/${capacity}).`,
    };
  }

  const { error: allocError } = await supabase.from("room_allocations").insert({
    room_id: roomId,
    resident_id: application.applicant_id,
    move_in_date: moveInDate,
    status: "active",
    allocated_by: user.id,
  });

  if (allocError) return { success: false, error: allocError.message };

  const { error: appError } = await supabase
    .from("hostel_applications")
    .update({ allocated_room_id: roomId, updated_at: new Date().toISOString() })
    .eq("id", applicationId);

  if (appError) return { success: false, error: appError.message };

  // Keep the room flag consistent with derived occupancy.
  if ((occupied ?? 0) + 1 >= capacity) {
    await supabase.from("rooms").update({ is_available: false }).eq("id", roomId);
  }

  await recordAudit(supabase, {
    actor_id: user.id,
    action: "application.allocate_room",
    entity: "hostel_applications",
    entity_id: applicationId,
    summary: `Allocated room ${room.room_number}`,
    after: { room_id: roomId, room_number: room.room_number, move_in_date: moveInDate },
  });

  revalidatePath("/hostel");
  revalidatePath("/hostel/rooms");
  revalidatePath(`/hostel/applications/${applicationId}`);
  return { success: true, message: `Room ${room.room_number} allocated.` };
}

/**
 * Issues the accommodation fee for an approved applicant. This is the
 * record /api/hostel/payments/initialize requires before a resident can
 * pay, so without it the payment step is unreachable.
 */
export async function issueFee(formData: FormData): Promise<ActionResult> {
  const ctx = await checkHostelAccess();
  if (!ctx.ok) return { success: false, error: ctx.error };
  const { supabase, user } = ctx;

  const applicationId = formData.get("application_id")?.toString();
  const amountRaw = formData.get("amount")?.toString();
  const period = formData.get("period")?.toString()?.trim();
  const dueDate = formData.get("due_date")?.toString() || null;
  const feeType = formData.get("fee_type")?.toString() || "accommodation";

  if (!applicationId) return { success: false, error: "Missing application id." };
  if (!period) return { success: false, error: "A period (e.g. 2026/2027 Session) is required." };

  const amount = Number(amountRaw);
  if (!Number.isFinite(amount) || amount <= 0) {
    return { success: false, error: "Enter a valid fee amount greater than zero." };
  }

  const { data: application } = await supabase
    .from("hostel_applications")
    .select("id, status, applicant_id, allocated_room_id")
    .eq("id", applicationId)
    .maybeSingle();

  if (!application) return { success: false, error: "Application not found." };
  if (application.status !== "approved") {
    return { success: false, error: "A fee can only be issued for an approved application." };
  }

  // Don't issue a duplicate fee of the same type for the same period.
  const { data: existing } = await supabase
    .from("hostel_fees")
    .select("id, status")
    .eq("resident_id", application.applicant_id)
    .eq("period", period)
    .eq("fee_type", feeType)
    .maybeSingle();

  if (existing) {
    return {
      success: false,
      error: `A ${feeType.replace("_", " ")} fee for ${period} already exists for this resident (${existing.status}).`,
    };
  }

  const { data: fee, error } = await supabase
    .from("hostel_fees")
    .insert({
      resident_id: application.applicant_id,
      room_id: application.allocated_room_id,
      amount,
      period,
      due_date: dueDate,
      fee_type: feeType,
      status: "unpaid",
    })
    .select("id")
    .single();

  if (error) return { success: false, error: error.message };

  await recordAudit(supabase, {
    actor_id: user.id,
    action: "fee.issue",
    entity: "hostel_fees",
    entity_id: fee.id,
    summary: `Issued ${feeType.replace("_", " ")} fee of NGN ${amount.toLocaleString()} for ${period}`,
    after: { amount, period, due_date: dueDate, fee_type: feeType },
  });

  revalidatePath(`/hostel/applications/${applicationId}`);
  return {
    success: true,
    message: `Fee of NGN ${amount.toLocaleString()} issued. The resident can now pay from their portal.`,
  };
}

/** Moves a maintenance request through its lifecycle. */
export async function updateMaintenanceStatus(formData: FormData): Promise<ActionResult> {
  const ctx = await checkHostelAccess();
  if (!ctx.ok) return { success: false, error: ctx.error };
  const { supabase, user } = ctx;

  const id = formData.get("id")?.toString();
  const status = formData.get("status")?.toString();

  if (!id) return { success: false, error: "Missing request id." };
  if (!status || !["open", "in_progress", "resolved", "closed"].includes(status)) {
    return { success: false, error: "Invalid maintenance status." };
  }

  const { data: before } = await supabase
    .from("maintenance_requests")
    .select("id, status")
    .eq("id", id)
    .maybeSingle();

  if (!before) return { success: false, error: "Maintenance request not found." };

  const { error } = await supabase
    .from("maintenance_requests")
    .update({
      status,
      resolved_at: ["resolved", "closed"].includes(status) ? new Date().toISOString() : null,
      assigned_to: status === "in_progress" ? user.id : undefined,
    })
    .eq("id", id);

  if (error) return { success: false, error: error.message };

  await recordAudit(supabase, {
    actor_id: user.id,
    action: `maintenance.${status}`,
    entity: "maintenance_requests",
    entity_id: id,
    summary: `Maintenance request moved from ${before.status} to ${status}`,
    before: { status: before.status },
    after: { status },
  });

  revalidatePath("/hostel/maintenance");
  return { success: true, message: `Request marked ${status.replace("_", " ")}.` };
}

/** Releases a room allocation when a resident vacates or transfers. */
export async function endAllocation(formData: FormData): Promise<ActionResult> {
  const ctx = await checkHostelAccess();
  if (!ctx.ok) return { success: false, error: ctx.error };
  const { supabase, user } = ctx;

  const allocationId = formData.get("allocation_id")?.toString();
  const status = formData.get("status")?.toString() || "vacated";

  if (!allocationId) return { success: false, error: "Missing allocation id." };
  if (!["vacated", "transferred", "suspended"].includes(status)) {
    return { success: false, error: "Invalid allocation status." };
  }

  const { data: allocation } = await supabase
    .from("room_allocations")
    .select("id, room_id, status")
    .eq("id", allocationId)
    .maybeSingle();

  if (!allocation) return { success: false, error: "Allocation not found." };

  const { error } = await supabase
    .from("room_allocations")
    .update({ status, move_out_date: new Date().toISOString().slice(0, 10) })
    .eq("id", allocationId);

  if (error) return { success: false, error: error.message };

  // Freeing a space makes the room available again.
  await supabase.from("rooms").update({ is_available: true }).eq("id", allocation.room_id);

  await recordAudit(supabase, {
    actor_id: user.id,
    action: `allocation.${status}`,
    entity: "room_allocations",
    entity_id: allocationId,
    summary: `Allocation marked ${status}`,
    before: { status: allocation.status },
    after: { status },
  });

  revalidatePath("/hostel/rooms");
  return { success: true, message: `Allocation marked ${status}.` };
}
