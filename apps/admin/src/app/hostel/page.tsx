import Link from "next/link";
import {
  ClipboardList, CheckCircle2, Clock, X,
  Users, BedDouble, ChevronRight, CreditCard, Wrench, Settings,
} from "lucide-react";
import { requireHostelAccess } from "@/lib/auth";
import { STATUS_BADGES, formatNaira, type ApplicationStatus } from "./statusBadges";

export const metadata = {
  title: "Hostel Admin | ALIF",
  description: "Manage hostel applications and residents",
};

export default async function HostelAdminPage() {
  const { supabase } = await requireHostelAccess();

  // Note the explicit FK hint: hostel_applications references profiles twice
  // (applicant_id and reviewed_by), so an unqualified profiles(...) join is
  // ambiguous and Supabase rejects it.
  const { data: applications } = await supabase
    .from("hostel_applications")
    .select(
      "*, applicant:profiles!hostel_applications_applicant_id_fkey(full_name, phone, gender, membership_id)",
    )
    .order("created_at", { ascending: false })
    .limit(10);

  const { count: pending } = await countBy(supabase, "pending");
  const { count: review } = await countBy(supabase, "under_review");
  const { count: approved } = await countBy(supabase, "approved");
  const { count: rejected } = await countBy(supabase, "rejected");

  const { count: activeResidents } = await supabase
    .from("room_allocations")
    .select("*", { count: "exact", head: true })
    .eq("status", "active");

  const { count: openMaintenance } = await supabase
    .from("maintenance_requests")
    .select("*", { count: "exact", head: true })
    .eq("status", "open");

  const { data: unpaidFees } = await supabase
    .from("hostel_fees")
    .select("amount")
    .in("status", ["unpaid", "partial"]);

  const outstanding = (unpaidFees ?? []).reduce((n, f) => n + Number(f.amount ?? 0), 0);

  const { data: settings } = await supabase
    .from("hostel_settings")
    .select("session_name, hostel_fee, application_open, retention_open, application_deadline")
    .limit(1)
    .maybeSingle();

  return (
    <div className="min-h-screen bg-[#faf6ef] dark:bg-[#0d1117]">
      <header className="bg-white dark:bg-[#161b22] border-b border-gray-100 dark:border-white/8 px-6 py-4">
        <h1 className="font-bold text-gray-900 dark:text-white font-[Outfit]">Hostel Management</h1>
        <p className="text-xs text-gray-400 mt-0.5">
          {settings?.session_name ? `${settings.session_name} · ` : ""}
          Applications, residents and accommodation
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Session snapshot */}
        <section className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-6">
              <Snapshot label="Current fee" value={formatNaira(settings?.hostel_fee)} />
              <Snapshot
                label="Applications"
                value={settings?.application_open ? "Open" : "Closed"}
                tone={settings?.application_open ? "text-emerald-600" : "text-gray-400"}
              />
              <Snapshot
                label="Retention"
                value={settings?.retention_open ? "Open" : "Closed"}
                tone={settings?.retention_open ? "text-emerald-600" : "text-gray-400"}
              />
              <Snapshot
                label="Deadline"
                value={
                  settings?.application_deadline
                    ? new Date(settings.application_deadline).toLocaleDateString("en-NG", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : "—"
                }
              />
            </div>
            <Link
              href="/hostel/settings"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
            >
              <Settings className="w-4 h-4" /> Settings
            </Link>
          </div>
        </section>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard href="/hostel/applications?status=pending" icon={Clock} label="Pending" value={pending ?? 0} tone="text-amber-600" />
          <StatCard href="/hostel/applications?status=under_review" icon={ClipboardList} label="Under review" value={review ?? 0} tone="text-blue-600" />
          <StatCard href="/hostel/applications?status=approved" icon={CheckCircle2} label="Approved" value={approved ?? 0} tone="text-emerald-600" />
          <StatCard href="/hostel/applications?status=rejected" icon={X} label="Rejected" value={rejected ?? 0} tone="text-red-600" />
          <StatCard href="/hostel/residents" icon={Users} label="Residents" value={activeResidents ?? 0} tone="text-brand-red" />
          <StatCard href="/hostel/rooms" icon={BedDouble} label="Rooms" value="Manage" tone="text-purple-600" />
          <StatCard href="/hostel/payments" icon={CreditCard} label="Outstanding" value={formatNaira(outstanding)} tone="text-amber-600" />
          <StatCard href="/hostel/maintenance" icon={Wrench} label="Open repairs" value={openMaintenance ?? 0} tone="text-orange-600" />
        </div>

        {/* Recent applications */}
        <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50 dark:border-white/5 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 dark:text-white font-[Outfit]">
              Recent applications
            </h2>
            <Link
              href="/hostel/applications"
              className="text-xs font-semibold text-brand-red hover:underline inline-flex items-center gap-1"
            >
              View all <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {(applications ?? []).length === 0 ? (
            <div className="p-10 text-center">
              <Users className="w-10 h-10 mx-auto mb-3 text-gray-200 dark:text-gray-700" />
              <p className="text-gray-400 text-sm">No applications yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-50 dark:border-white/5 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    <th className="px-5 py-3 text-left">Applicant</th>
                    <th className="px-5 py-3 text-left">Session</th>
                    <th className="px-5 py-3 text-left">Applied</th>
                    <th className="px-5 py-3 text-left">Status</th>
                    <th className="px-5 py-3 text-right"></th>
                  </tr>
                </thead>
                <tbody>
                  {(applications ?? []).map((app) => {
                    const badge =
                      STATUS_BADGES[app.status as ApplicationStatus] ?? STATUS_BADGES.pending;
                    const StatusIcon = badge.icon;
                    const applicant = app.applicant as {
                      full_name?: string; membership_id?: string;
                    } | null;
                    return (
                      <tr
                        key={app.id}
                        className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/3 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-red to-brand-red-dark flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                              {(applicant?.full_name ?? "?")[0]}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {applicant?.full_name ?? "Unknown"}
                              </p>
                              <p className="text-xs text-gray-400 font-mono">
                                {applicant?.membership_id ?? "—"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                          {app.session}
                        </td>
                        <td className="px-5 py-4 text-xs text-gray-400">
                          {new Date(app.created_at).toLocaleDateString("en-NG", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${badge.color}`}
                          >
                            <StatusIcon className="w-3 h-3" /> {badge.label}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/hostel/applications/${app.id}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-red-subtle dark:bg-brand-red-dark/30 text-brand-red dark:text-brand-red-light text-xs font-semibold hover:bg-brand-red-tint transition-colors"
                          >
                            Manage <ChevronRight className="w-3 h-3" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function countBy(
  supabase: Awaited<ReturnType<typeof requireHostelAccess>>["supabase"],
  status: string,
) {
  return supabase
    .from("hostel_applications")
    .select("*", { count: "exact", head: true })
    .eq("status", status);
}

function Snapshot({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className={`font-bold font-[Outfit] mt-0.5 ${tone ?? "text-gray-900 dark:text-white"}`}>
        {value}
      </p>
    </div>
  );
}

function StatCard({
  href,
  icon: Icon,
  label,
  value,
  tone,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  value: number | string;
  tone: string;
}) {
  return (
    <Link
      href={href}
      className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-4 hover:border-brand-red/30 hover:shadow-sm transition-all"
    >
      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        <Icon className="w-3.5 h-3.5" /> {label}
      </div>
      <div className={`text-2xl font-bold font-[Outfit] mt-1 ${tone}`}>{value}</div>
    </Link>
  );
}
