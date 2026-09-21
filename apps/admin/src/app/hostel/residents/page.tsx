import { Users } from "lucide-react";
import { requireHostelAccess } from "@/lib/auth";

export const metadata = {
  title: "Residents | ALIF Admin",
  description: "Current ALIF hostel residents",
};

export default async function ResidentsPage() {
  const { supabase } = await requireHostelAccess();

  const { data: allocations, error } = await supabase
    .from("room_allocations")
    .select(
      `id, move_in_date, status,
       resident:profiles!room_allocations_resident_id_fkey(full_name, phone, email, membership_id, gender),
       room:rooms(room_number, room_type, hostel:hostels(name))`,
    )
    .eq("status", "active")
    .order("move_in_date", { ascending: false });

  return (
    <div className="min-h-screen bg-[#faf6ef] dark:bg-[#0d1117]">
      <header className="bg-white dark:bg-[#161b22] border-b border-gray-100 dark:border-white/8 px-6 py-4">
        <h1 className="font-bold text-gray-900 dark:text-white font-[Outfit] flex items-center gap-2">
          <Users className="w-5 h-5 text-brand-red" />
          Residents
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          {(allocations ?? []).length} currently in residence
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-red-100 dark:border-red-900/30 p-6">
            <p className="text-sm text-red-600 dark:text-red-400">
              Could not load residents: {error.message}
            </p>
          </div>
        ) : (allocations ?? []).length === 0 ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-12 text-center">
            <Users className="w-10 h-10 mx-auto mb-3 text-gray-200 dark:text-gray-700" />
            <p className="text-gray-400 text-sm">
              No active residents. Residents appear here once an approved applicant is allocated a room.
            </p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-50 dark:border-white/5 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    <th className="px-5 py-3 text-left">Resident</th>
                    <th className="px-5 py-3 text-left">Contact</th>
                    <th className="px-5 py-3 text-left">Hostel</th>
                    <th className="px-5 py-3 text-left">Room</th>
                    <th className="px-5 py-3 text-left">Since</th>
                  </tr>
                </thead>
                <tbody>
                  {(allocations ?? []).map((a) => {
                    const resident = one(a.resident) as {
                      full_name?: string; phone?: string; email?: string;
                      membership_id?: string; gender?: string;
                    } | null;
                    const room = one(a.room) as {
                      room_number?: string; room_type?: string; hostel?: unknown;
                    } | null;
                    const hostel = one(room?.hostel) as { name?: string } | null;
                    return (
                      <tr
                        key={a.id}
                        className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/3 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-red to-brand-red-dark flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                              {(resident?.full_name ?? "?")[0]}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {resident?.full_name ?? "Unknown"}
                              </p>
                              <p className="text-xs text-gray-400 font-mono">
                                {resident?.membership_id ?? "—"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                          <p>{resident?.phone ?? "—"}</p>
                          <p className="text-xs text-gray-400">{resident?.email ?? ""}</p>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                          {hostel?.name ?? "—"}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                          {room?.room_number ?? "—"}
                          <span className="text-xs text-gray-400 ml-1.5 capitalize">
                            {room?.room_type ?? ""}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs text-gray-400">
                          {a.move_in_date
                            ? new Date(a.move_in_date).toLocaleDateString("en-NG", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Supabase returns an embedded relation as an object or a single-element array. */
function one(value: unknown) {
  return Array.isArray(value) ? (value[0] ?? null) : (value ?? null);
}
