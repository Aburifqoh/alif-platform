"use client";

import { useMemo, useState, useTransition } from "react";
import { Wrench, CheckCircle2, AlertCircle, Phone } from "lucide-react";
import { updateMaintenanceStatus } from "@/app/actions/hostel";

export type MaintenanceRow = {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  status: string;
  created_at: string;
  resolved_at: string | null;
  reporter_name: string;
  reporter_phone: string | null;
  room_label: string | null;
};

const PRIORITY_COLOR: Record<string, string> = {
  urgent: "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950/30",
  high: "text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-950/30",
  normal: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/30",
  low: "text-gray-500 bg-gray-100 dark:text-gray-400 dark:bg-white/5",
};

const STATUS_COLOR: Record<string, string> = {
  open: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/30",
  in_progress: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/30",
  resolved: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/30",
  closed: "text-gray-500 bg-gray-100 dark:text-gray-400 dark:bg-white/5",
};

const FILTERS = [
  { key: "all", label: "All" },
  { key: "open", label: "Open" },
  { key: "in_progress", label: "In progress" },
  { key: "resolved", label: "Resolved" },
  { key: "closed", label: "Closed" },
] as const;

const NEXT_ACTIONS: Record<string, { status: string; label: string }[]> = {
  open: [
    { status: "in_progress", label: "Start work" },
    { status: "closed", label: "Close" },
  ],
  in_progress: [
    { status: "resolved", label: "Mark resolved" },
    { status: "closed", label: "Close" },
  ],
  resolved: [{ status: "closed", label: "Close" }],
  closed: [{ status: "open", label: "Reopen" }],
};

export default function MaintenanceClient({ requests }: { requests: MaintenanceRow[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const visible = useMemo(
    () => (filter === "all" ? requests : requests.filter((r) => r.status === filter)),
    [requests, filter],
  );

  function move(id: string, status: string) {
    const fd = new FormData();
    fd.set("id", id);
    fd.set("status", status);
    startTransition(async () => {
      const result = await updateMaintenanceStatus(fd);
      setFeedback(
        result.success
          ? { kind: "success", text: result.message ?? "Updated." }
          : { kind: "error", text: result.error ?? "Could not update request." },
      );
    });
  }

  if (requests.length === 0) {
    return (
      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-12 text-center">
        <Wrench className="w-10 h-10 mx-auto mb-3 text-gray-200 dark:text-gray-700" />
        <p className="text-gray-400 text-sm">
          No maintenance requests. Residents raise these from their portal.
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
            {f.label}
          </button>
        ))}
      </nav>

      <div className="space-y-3">
        {visible.map((r) => (
          <article
            key={r.id}
            className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 dark:text-white">{r.title}</h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  {r.room_label ?? "No room linked"} · reported by {r.reporter_name} ·{" "}
                  {new Date(r.created_at).toLocaleDateString("en-NG", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                    PRIORITY_COLOR[r.priority] ?? PRIORITY_COLOR.normal
                  }`}
                >
                  {r.priority}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                    STATUS_COLOR[r.status] ?? STATUS_COLOR.open
                  }`}
                >
                  {r.status.replace("_", " ")}
                </span>
              </div>
            </div>

            {r.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 whitespace-pre-wrap">
                {r.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-gray-50 dark:border-white/5">
              {(NEXT_ACTIONS[r.status] ?? []).map((a) => (
                <button
                  key={a.status}
                  type="button"
                  onClick={() => move(r.id, a.status)}
                  disabled={pending}
                  className="px-3.5 py-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-white/10 disabled:opacity-50 transition-colors"
                >
                  {a.label}
                </button>
              ))}
              {r.reporter_phone && (
                <a
                  href={`tel:${r.reporter_phone}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-brand-red text-xs font-semibold hover:bg-brand-red-subtle transition-colors ml-auto"
                >
                  <Phone className="w-3 h-3" /> {r.reporter_phone}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-12 text-center">
          <p className="text-gray-400 text-sm">No requests match this filter.</p>
        </div>
      )}
    </div>
  );
}
