import Link from "next/link";
import { ClipboardList, Users, ChevronRight } from "lucide-react";
import { requireHostelAccess } from "@/lib/auth";
import { STATUS_BADGES, type ApplicationStatus } from "../statusBadges";

export const metadata = {
  title: "Hostel Applications | ALIF Admin",
  description: "Review and process hostel accommodation applications",
};

const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "under_review", label: "Under Review" },
  { key: "approved", label: "Approved" },
  { key: "waitlisted", label: "Waitlisted" },
  { key: "rejected", label: "Rejected" },
] as const;

type Applicant = {
  full_name: string | null;
  phone: string | null;
  gender: string | null;
  membership_id: string | null;
};

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { supabase } = await requireHostelAccess();
  const { status: statusFilter = "all" } = await searchParams;

  let query = supabase
    .from("hostel_applications")
    .select("*, applicant:profiles!hostel_applications_applicant_id_fkey(full_name, phone, gender, membership_id)")
    .order("created_at", { ascending: false })
    .limit(200);

  if (statusFilter !== "all") query = query.eq("status", statusFilter);

  const { data: applications, error } = await query;

  return (
    <div className="min-h-screen bg-[#faf6ef] dark:bg-[#0d1117]">
      <header className="bg-white dark:bg-[#161b22] border-b border-gray-100 dark:border-white/8 px-6 py-4">
        <h1 className="font-bold text-gray-900 dark:text-white font-[Outfit] flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-brand-red" />
          Hostel Applications
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          Review, approve and allocate accommodation
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Filters */}
        <nav className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = statusFilter === f.key;
            return (
              <Link
                key={f.key}
                href={f.key === "all" ? "/hostel/applications" : `/hostel/applications?status=${f.key}`}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand-red text-white shadow-sm"
                    : "bg-white dark:bg-[#161b22] text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-white/8 hover:bg-gray-50 dark:hover:bg-white/5"
                }`}
              >
                {f.label}
              </Link>
            );
          })}
        </nav>

        {error ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-red-100 dark:border-red-900/30 p-6">
            <p className="text-sm text-red-600 dark:text-red-400">
              Could not load applications: {error.message}
            </p>
          </div>
        ) : (applications ?? []).length === 0 ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-12 text-center">
            <Users className="w-10 h-10 mx-auto mb-3 text-gray-200 dark:text-gray-700" />
            <p className="text-gray-400 text-sm">
              {statusFilter === "all"
                ? "No applications yet."
                : `No ${statusFilter.replace("_", " ")} applications.`}
            </p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50 dark:border-white/5 flex items-center justify-between">
              <h2 className="font-bold text-gray-900 dark:text-white font-[Outfit]">
                {FILTERS.find((f) => f.key === statusFilter)?.label ?? "All"}
              </h2>
              <span className="text-xs text-gray-400">{(applications ?? []).length} shown</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-50 dark:border-white/5 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    <th className="px-5 py-3 text-left">Applicant</th>
                    <th className="px-5 py-3 text-left">Session</th>
                    <th className="px-5 py-3 text-left">Room Type</th>
                    <th className="px-5 py-3 text-left">Purpose</th>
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
                    const applicant = app.applicant as Applicant | null;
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
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300 capitalize">
                          {app.room_type ?? "—"}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300 capitalize">
                          {app.purpose ?? "—"}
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
          </div>
        )}
      </div>
    </div>
  );
}
