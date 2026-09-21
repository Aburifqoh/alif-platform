import { BedDouble } from "lucide-react";
import { requireHostelAccess } from "@/lib/auth";
import RoomsClient from "./RoomsClient";

export const metadata = {
  title: "Hostel Rooms | ALIF Admin",
  description: "Room availability and occupancy across ALIF hostels",
};

export type RoomRow = {
  id: string;
  room_number: string;
  floor: number | null;
  capacity: number;
  room_type: string;
  hostel_name: string;
  occupied: number;
  /**
   * Derived from active allocations rather than stored, so it cannot drift
   * out of sync the way a manually-maintained flag does.
   */
  state: "available" | "partially_available" | "occupied";
  residents: { allocation_id: string; name: string; move_in_date: string | null }[];
};

export default async function RoomsPage() {
  const { supabase } = await requireHostelAccess();

  const { data: rooms } = await supabase
    .from("rooms")
    .select("id, room_number, floor, capacity, room_type, hostel:hostels(name)")
    .order("room_number");

  const { data: allocations } = await supabase
    .from("room_allocations")
    .select(
      "id, room_id, move_in_date, resident:profiles!room_allocations_resident_id_fkey(full_name)",
    )
    .eq("status", "active");

  const byRoom = new Map<string, { allocation_id: string; name: string; move_in_date: string | null }[]>();
  for (const a of allocations ?? []) {
    const resident = a.resident as { full_name: string } | { full_name: string }[] | null;
    const name = Array.isArray(resident) ? resident[0]?.full_name : resident?.full_name;
    const list = byRoom.get(a.room_id) ?? [];
    list.push({ allocation_id: a.id, name: name ?? "Unknown", move_in_date: a.move_in_date });
    byRoom.set(a.room_id, list);
  }

  const rows: RoomRow[] = (rooms ?? []).map((r) => {
    const hostel = r.hostel as { name: string } | { name: string }[] | null;
    const hostelName = (Array.isArray(hostel) ? hostel[0]?.name : hostel?.name) ?? "—";
    const residents = byRoom.get(r.id) ?? [];
    const capacity = r.capacity ?? 1;
    const occupied = residents.length;
    const state: RoomRow["state"] =
      occupied === 0 ? "available" : occupied >= capacity ? "occupied" : "partially_available";
    return {
      id: r.id,
      room_number: r.room_number,
      floor: r.floor,
      capacity,
      room_type: r.room_type,
      hostel_name: hostelName,
      occupied,
      state,
      residents,
    };
  });

  const totals = {
    rooms: rows.length,
    spaces: rows.reduce((n, r) => n + r.capacity, 0),
    filled: rows.reduce((n, r) => n + r.occupied, 0),
  };

  return (
    <div className="min-h-screen bg-[#faf6ef] dark:bg-[#0d1117]">
      <header className="bg-white dark:bg-[#161b22] border-b border-gray-100 dark:border-white/8 px-6 py-4">
        <h1 className="font-bold text-gray-900 dark:text-white font-[Outfit] flex items-center gap-2">
          <BedDouble className="w-5 h-5 text-brand-red" />
          Rooms
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          {totals.rooms} rooms · {totals.filled} of {totals.spaces} spaces occupied
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RoomsClient rooms={rows} />
      </div>
    </div>
  );
}
