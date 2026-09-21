import { ScrollText } from "lucide-react";
import { getCurrentUserRoles } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Audit Log | ALIF Admin",
  description: "Record of privileged administrative actions",
};

const ACTION_TONE: { match: RegExp; color: string }[] = [
  { match: /approve|paid|resolved/, color: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/30" },
  { match: /reject|delete|vacated/, color: "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950/30" },
  { match: /fee|payment/, color: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/30" },
];

function toneFor(action: string) {
  return (
    ACTION_TONE.find((t) => t.match.test(action))?.color ??
    "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/30"
  );
}

export default async function AuditPage() {
  const ctx = await getCurrentUserRoles();
  if (!ctx) redirect("/login?redirect=/audit");
  // The audit trail is admin-only; hostel_manager can write to it but not read it.
  if (!ctx.roleNames.some((r) => ["admin", "super_admin"].includes(r))) redirect("/");

  const { data: entries, error } = await ctx.supabase
    .from("audit_log")
    .select("*, actor:profiles!audit_log_actor_id_fkey(full_name, membership_id)")
    .order("created_at", { ascending: false })
    .limit(200);

  return (
    <div className="min-h-screen bg-[#faf6ef] dark:bg-[#0d1117]">
      <header className="bg-white dark:bg-[#161b22] border-b border-gray-100 dark:border-white/8 px-6 py-4">
        <h1 className="font-bold text-gray-900 dark:text-white font-[Outfit] flex items-center gap-2">
          <ScrollText className="w-5 h-5 text-brand-red" />
          Audit Log
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          Privileged actions: approvals, fee issuance, allocations and notice changes
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-amber-100 dark:border-amber-900/30 p-6">
            <p className="text-sm text-amber-700 dark:text-amber-400">
              Could not load the audit log: {error.message}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              If the table does not exist yet, run{" "}
              <code className="font-mono">apps/web/schema_audit.sql</code> in Supabase.
            </p>
          </div>
        ) : (entries ?? []).length === 0 ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-12 text-center">
            <ScrollText className="w-10 h-10 mx-auto mb-3 text-gray-200 dark:text-gray-700" />
            <p className="text-gray-400 text-sm">
              No entries yet. Administrative actions are recorded here as they happen.
            </p>
          </div>
        ) : (
          <ol className="space-y-2">
            {(entries ?? []).map((e) => {
              const actor = Array.isArray(e.actor) ? e.actor[0] : e.actor;
              return (
                <li
                  key={e.id}
                  className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-4 flex flex-wrap items-start gap-3"
                >
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold font-mono ${toneFor(e.action)}`}
                  >
                    {e.action}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-900 dark:text-white">
                      {e.summary ?? `${e.entity} updated`}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {actor?.full_name ?? "Unknown actor"} ·{" "}
                      {new Date(e.created_at).toLocaleString("en-NG", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
