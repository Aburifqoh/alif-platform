import { CreditCard, TrendingUp, Clock } from "lucide-react";
import { requireHostelAccess } from "@/lib/auth";
import { formatNaira } from "../statusBadges";

export const metadata = {
  title: "Hostel Payments | ALIF Admin",
  description: "Accommodation fees issued, paid and outstanding",
};

const FEE_STATUS_COLOR: Record<string, string> = {
  paid: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/30",
  unpaid: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/30",
  partial: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/30",
  waived: "text-gray-500 bg-gray-100 dark:text-gray-400 dark:bg-white/5",
};

export default async function PaymentsPage() {
  const { supabase } = await requireHostelAccess();

  const { data: fees, error } = await supabase
    .from("hostel_fees")
    .select(
      `id, amount, period, status, due_date, paid_date, fee_type, payment_channel, payment_ref,
       resident:profiles!hostel_fees_resident_id_fkey(full_name, membership_id),
       room:rooms(room_number)`,
    )
    .order("created_at", { ascending: false })
    .limit(300);

  const rows = fees ?? [];
  const collected = rows
    .filter((f) => f.status === "paid")
    .reduce((n, f) => n + Number(f.amount ?? 0), 0);
  const outstanding = rows
    .filter((f) => f.status === "unpaid" || f.status === "partial")
    .reduce((n, f) => n + Number(f.amount ?? 0), 0);
  const overdue = rows.filter(
    (f) => f.status !== "paid" && f.due_date && new Date(f.due_date) < new Date(),
  ).length;

  return (
    <div className="min-h-screen bg-[#faf6ef] dark:bg-[#0d1117]">
      <header className="bg-white dark:bg-[#161b22] border-b border-gray-100 dark:border-white/8 px-6 py-4">
        <h1 className="font-bold text-gray-900 dark:text-white font-[Outfit] flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-brand-red" />
          Payments
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          Fees issued to residents and their payment state
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            icon={TrendingUp}
            label="Collected"
            value={formatNaira(collected)}
            tone="text-emerald-600 dark:text-emerald-400"
          />
          <StatCard
            icon={Clock}
            label="Outstanding"
            value={formatNaira(outstanding)}
            tone="text-amber-600 dark:text-amber-400"
          />
          <StatCard
            icon={CreditCard}
            label="Overdue fees"
            value={String(overdue)}
            tone="text-red-600 dark:text-red-400"
          />
        </div>

        {error ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-red-100 dark:border-red-900/30 p-6">
            <p className="text-sm text-red-600 dark:text-red-400">
              Could not load payments: {error.message}
            </p>
          </div>
        ) : rows.length === 0 ? (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-12 text-center">
            <CreditCard className="w-10 h-10 mx-auto mb-3 text-gray-200 dark:text-gray-700" />
            <p className="text-gray-400 text-sm">
              No fees issued yet. Issue a fee from an approved application to let a resident pay.
            </p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-50 dark:border-white/5 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    <th className="px-5 py-3 text-left">Resident</th>
                    <th className="px-5 py-3 text-left">Amount</th>
                    <th className="px-5 py-3 text-left">Period</th>
                    <th className="px-5 py-3 text-left">Type</th>
                    <th className="px-5 py-3 text-left">Room</th>
                    <th className="px-5 py-3 text-left">Due</th>
                    <th className="px-5 py-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((fee) => {
                    const resident = one(fee.resident) as {
                      full_name?: string; membership_id?: string;
                    } | null;
                    const room = one(fee.room) as { room_number?: string } | null;
                    const isOverdue =
                      fee.status !== "paid" && fee.due_date && new Date(fee.due_date) < new Date();
                    return (
                      <tr
                        key={fee.id}
                        className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/3 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {resident?.full_name ?? "Unknown"}
                          </p>
                          <p className="text-xs text-gray-400 font-mono">
                            {resident?.membership_id ?? "—"}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                          {formatNaira(fee.amount)}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                          {fee.period ?? "—"}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300 capitalize">
                          {(fee.fee_type ?? "").replace("_", " ")}
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                          {room?.room_number ?? "—"}
                        </td>
                        <td
                          className={`px-5 py-4 text-xs ${
                            isOverdue ? "text-red-600 dark:text-red-400 font-semibold" : "text-gray-400"
                          }`}
                        >
                          {fee.due_date
                            ? new Date(fee.due_date).toLocaleDateString("en-NG", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                          {isOverdue ? " · overdue" : ""}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                              FEE_STATUS_COLOR[fee.status] ?? FEE_STATUS_COLOR.unpaid
                            }`}
                          >
                            {fee.status}
                          </span>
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

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-5">
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <Icon className="w-3.5 h-3.5" /> {label}
      </div>
      <p className={`text-2xl font-bold font-[Outfit] mt-1.5 ${tone}`}>{value}</p>
    </div>
  );
}

/** Supabase returns an embedded relation as an object or a single-element array. */
function one(value: unknown) {
  return Array.isArray(value) ? (value[0] ?? null) : (value ?? null);
}
