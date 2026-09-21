import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { requireHostelAccess } from "@/lib/auth";
import ApplicationDetailClient from "./ApplicationDetailClient";

export const metadata = {
  title: "Application | ALIF Admin",
  description: "Review a hostel accommodation application",
};

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { supabase } = await requireHostelAccess();
  const { id } = await params;

  const { data: application } = await supabase
    .from("hostel_applications")
    .select(
      "*, applicant:profiles!hostel_applications_applicant_id_fkey(id, full_name, phone, email, gender, membership_id)",
    )
    .eq("id", id)
    .maybeSingle();

  if (!application) notFound();

  // Rooms with live occupancy, so the allocator can't overfill a room.
  const { data: rooms } = await supabase
    .from("rooms")
    .select("id, room_number, capacity, room_type, hostel:hostels(name)")
    .order("room_number");

  const { data: activeAllocations } = await supabase
    .from("room_allocations")
    .select("room_id")
    .eq("status", "active");

  const occupancy = new Map<string, number>();
  for (const a of activeAllocations ?? []) {
    occupancy.set(a.room_id, (occupancy.get(a.room_id) ?? 0) + 1);
  }

  const roomOptions = (rooms ?? []).map((r) => {
    const hostel = r.hostel as { name: string } | { name: string }[] | null;
    const hostelName = Array.isArray(hostel) ? hostel[0]?.name : hostel?.name;
    const used = occupancy.get(r.id) ?? 0;
    const capacity = r.capacity ?? 1;
    return {
      id: r.id,
      label: `${hostelName ? `${hostelName} — ` : ""}Room ${r.room_number} (${used}/${capacity})`,
      full: used >= capacity,
    };
  });

  // Fees already issued to this applicant.
  const { data: fees } = await supabase
    .from("hostel_fees")
    .select("id, amount, period, status, due_date, fee_type, paid_date")
    .eq("resident_id", application.applicant_id)
    .order("created_at", { ascending: false });

  // Current session default, for prefilling the fee form.
  const { data: settings } = await supabase
    .from("hostel_settings")
    .select("session_name, hostel_fee")
    .limit(1)
    .maybeSingle();

  return (
    <div className="min-h-screen bg-[#faf6ef] dark:bg-[#0d1117]">
      <header className="bg-white dark:bg-[#161b22] border-b border-gray-100 dark:border-white/8 px-6 py-4">
        <Link
          href="/hostel/applications"
          className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-brand-red transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" /> Back to applications
        </Link>
      </header>

      <ApplicationDetailClient
        application={application}
        roomOptions={roomOptions}
        fees={fees ?? []}
        defaultPeriod={settings?.session_name ?? application.session ?? ""}
        defaultAmount={settings?.hostel_fee ?? null}
      />
    </div>
  );
}
