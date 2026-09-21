import { Wrench } from "lucide-react";
import { requireHostelAccess } from "@/lib/auth";
import MaintenanceClient, { type MaintenanceRow } from "./MaintenanceClient";

export const metadata = {
  title: "Maintenance | ALIF Admin",
  description: "Hostel maintenance and repair requests",
};

export default async function MaintenancePage() {
  const { supabase } = await requireHostelAccess();

  const { data: requests, error } = await supabase
    .from("maintenance_requests")
    .select(
      `id, title, description, priority, status, created_at, resolved_at,
       reporter:profiles!maintenance_requests_reporter_id_fkey(full_name, phone),
       room:rooms(room_number, hostel:hostels(name))`,
    )
    .order("created_at", { ascending: false })
    .limit(200);

  const rows: MaintenanceRow[] = (requests ?? []).map((r) => {
    const reporter = one(r.reporter) as { full_name?: string; phone?: string } | null;
    const room = one(r.room) as { room_number?: string; hostel?: unknown } | null;
    const hostel = one(room?.hostel) as { name?: string } | null;
    return {
      id: r.id,
      title: r.title,
      description: r.description,
      priority: r.priority ?? "normal",
      status: r.status ?? "open",
      created_at: r.created_at,
      resolved_at: r.resolved_at,
      reporter_name: reporter?.full_name ?? "Unknown",
      reporter_phone: reporter?.phone ?? null,
      room_label: room?.room_number
        ? `${hostel?.name ? `${hostel.name} — ` : ""}Room ${room.room_number}`
        : null,
    };
  });

  return (
    <div className="min-h-screen bg-[#faf6ef] dark:bg-[#0d1117]">
      <header className="bg-white dark:bg-[#161b22] border-b border-gray-100 dark:border-white/8 px-6 py-4">
        <h1 className="font-bold text-gray-900 dark:text-white font-[Outfit] flex items-center gap-2">
          <Wrench className="w-5 h-5 text-brand-red" />
          Maintenance
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          {rows.filter((r) => r.status === "open").length} open ·{" "}
          {rows.filter((r) => r.status === "in_progress").length} in progress
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-red-100 dark:border-red-900/30 p-6">
            <p className="text-sm text-red-600 dark:text-red-400">
              Could not load maintenance requests: {error.message}
            </p>
          </div>
        ) : (
          <MaintenanceClient requests={rows} />
        )}
      </div>
    </div>
  );
}

/** Supabase returns an embedded relation as an object or a single-element array. */
function one(value: unknown) {
  return Array.isArray(value) ? (value[0] ?? null) : (value ?? null);
}
