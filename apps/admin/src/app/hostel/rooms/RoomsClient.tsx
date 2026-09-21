"use client";

import { useMemo, useState, useTransition } from "react";
import { BedDouble, CheckCircle2, AlertCircle, LogOut } from "lucide-react";
import { endAllocation } from "@/app/actions/hostel";
import type { RoomRow } from "./page";

const STATE_META: Record<RoomRow["state"], { label: string; color: string; dot: string }> = {
  available: {
    label: "Available",
    color: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/30",
    dot: "bg-emerald-500",
  },
  partially_available: {
    label: "Partially available",
    color: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/30",
    dot: "bg-amber-500",
  },
  occupied: {
    label: "Full",
    color: "text-gray-500 bg-gray-100 dark:text-gray-400 dark:bg-white/5",
    dot: "bg-gray-400",
  },
};

const FILTERS = [
  { key: "all", label: "All" },
  { key: "available", label: "Available" },
  { key: "partially_available", label: "Partially available" },
  { key: "occupied", label: "Full" },
] as const;

export default function RoomsClient({ rooms }: { rooms: RoomRow[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const visible = useMemo(
    () => (filter === "all" ? rooms : rooms.filter((r) => r.state === filter)),
    [rooms, filter],
  );

  const counts = useMemo(
    () => ({
      all: rooms.length,
      available: rooms.filter((r) => r.state === "available").length,
      partially_available: rooms.filter((r) => r.state === "partially_available").length,
      occupied: rooms.filter((r) => r.state === "occupied").length,
    }),
    [rooms],
  );

  function release(allocationId: string, residentName: string) {
    if (!confirm(`Mark ${residentName}'s allocation as vacated? This frees their space.`)) return;
    const fd = new FormData();
    fd.set("allocation_id", allocationId);
    fd.set("status", "vacated");
    startTransition(async () => {
      const result = await endAllocation(fd);
      setFeedback(
        result.success
          ? { kind: "success", text: result.message ?? "Allocation released." }
          : { kind: "error", text: result.error ?? "Could not release allocation." },
      );
    });
  }

  if (rooms.length === 0) {
    return (
      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-12 text-center">
        <BedDouble className="w-10 h-10 mx-auto mb-3 text-gray-200 dark:text-gray-700" />
        <p className="text-gray-400 text-sm">
          No rooms have been added yet. Rooms must exist in the{" "}
          <code className="font-mono text-xs">rooms</code> table before applicants can be allocated.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          role="status"
          className={`rounded-2xl px-5 py-4 text-sm font-medium flex items-start gap-2 ${
            feedback.kind === "success"
              ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400"
              : "bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400"
          }`}
        >
          {feedback.kind === "success" ? (
            <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <nav className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
              filter === f.key
                ? "bg-brand-red text-white shadow-sm"
                : "bg-white dark:bg-[#161b22] text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-white/8 hover:bg-gray-50 dark:hover:bg-white/5"
            }`}
          >
            {f.label}{" "}
            <span className={filter === f.key ? "text-white/70" : "text-gray-400"}>
              {counts[f.key]}
            </span>
          </button>
        ))}
      </nav>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((room) => {
          const meta = STATE_META[room.state];
          return (
            <article
              key={room.id}
              className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white font-[Outfit]">
                    Room {room.room_number}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {room.hostel_name} · {room.room_type}
                    {room.floor ? ` · Floor ${room.floor}` : ""}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${meta.color}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                  {meta.label}
                </span>
              </div>

              {/* Occupancy bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-gray-400">Occupancy</span>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">
                    {room.occupied} / {room.capacity}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${meta.dot}`}
                    style={{ width: `${Math.min(100, (room.occupied / room.capacity) * 100)}%` }}
                  />
                </div>
              </div>

              {room.residents.length > 0 && (
                <ul className="mt-4 space-y-1.5 pt-4 border-t border-gray-50 dark:border-white/5">
                  {room.residents.map((r) => (
                    <li
                      key={r.allocation_id}
                      className="flex items-center justify-between gap-2 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="text-gray-700 dark:text-gray-300 truncate">{r.name}</p>
                        {r.move_in_date && (
                          <p className="text-xs text-gray-400">
                            since {new Date(r.move_in_date).toLocaleDateString("en-NG", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => release(r.allocation_id, r.name)}
                        disabled={pending}
                        title="Mark as vacated"
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-50 transition-colors flex-shrink-0"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-12 text-center">
          <p className="text-gray-400 text-sm">No rooms match this filter.</p>
        </div>
      )}
    </div>
  );
}
