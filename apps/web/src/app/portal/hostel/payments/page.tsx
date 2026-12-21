"use client";
import { useEffect, useState, useCallback } from "react";
import { createClient } from "@alif/database/client";
import {
  CheckCircle2, Clock, AlertCircle, Loader2, Receipt
} from "lucide-react";

interface Fee {
  id: string;
  amount: number;
  period: string;
  fee_type: string;
  status: string;
  due_date: string | null;
  paid_date: string | null;
  paystack_ref: string | null;
  notes: string | null;
}

export default function PaymentsPage() {
  const supabase = createClient();
  const [fees, setFees] = useState<Fee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState<string | null>(null);
  const [successMsg] = useState<string | null>(null);

  const fetchFees = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from("hostel_fees")
      .select("*")
      .eq("resident_id", user.id)
      .order("created_at", { ascending: false });
    setFees(data ?? []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchFees();
  }, [fetchFees]);

  const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
    unpaid:  { label: "Unpaid",  color: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/30", icon: Clock },
    paid:    { label: "Paid",    color: "text-brand-red bg-brand-red-subtle dark:text-brand-red-light dark:bg-brand-red-dark/30", icon: CheckCircle2 },
    partial: { label: "Partial", color: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/30", icon: AlertCircle },
    waived:  { label: "Waived",  color: "text-gray-500 bg-gray-50 dark:bg-gray-900/30", icon: CheckCircle2 },
  };

  const totalPaid = fees.filter(f => f.status === "paid").reduce((s, f) => s + Number(f.amount), 0);
  const totalDue  = fees.filter(f => f.status === "unpaid" || f.status === "partial").reduce((s, f) => s + Number(f.amount), 0);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">Payments</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your hostel fee payments</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-brand-red to-brand-red-dark rounded-2xl p-5">
          <p className="text-white/60 text-xs mb-1">Total Paid</p>
          <p className="text-2xl font-bold text-white font-heading">₦{totalPaid.toLocaleString()}</p>
        </div>
        <div className={`rounded-2xl p-5 ${totalDue > 0 ? "bg-amber-500" : "bg-gray-100 dark:bg-[#161b22]"}`}>
          <p className={`text-xs mb-1 ${totalDue > 0 ? "text-white/70" : "text-gray-400"}`}>Amount Due</p>
          <p className={`text-2xl font-bold font-heading ${totalDue > 0 ? "text-white" : "text-gray-900 dark:text-white"}`}>
            ₦{totalDue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Messages */}
      {successMsg && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-brand-red-subtle dark:bg-brand-red-dark/20 border border-brand-red-tint dark:border-brand-red-dark">
          <CheckCircle2 className="w-5 h-5 text-brand-red dark:text-brand-red-light" />
          <p className="text-sm text-brand-red-dark dark:text-brand-red-light">{successMsg}</p>
        </div>
      )}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Fee list */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-6 h-6 text-gray-300 animate-spin" />
        </div>
      ) : fees.length === 0 ? (
        <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-10 text-center">
          <Receipt className="w-10 h-10 mx-auto mb-3 text-gray-200 dark:text-gray-700" />
          <p className="text-gray-400 text-sm">No payment records yet.</p>
          <p className="text-gray-300 dark:text-gray-600 text-xs mt-1">Fees will appear here once your application is approved.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {fees.map((fee) => {
            const s = statusConfig[fee.status] ?? statusConfig.unpaid;
            const StatusIcon = s.icon;
            return (
              <div
                key={fee.id}
                className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
                  <StatusIcon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white capitalize">
                      {fee.fee_type?.replace("_", " ")}
                    </p>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${s.color}`}>{s.label}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {fee.period}
                    {fee.due_date ? ` · Due ${new Date(fee.due_date).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}` : ""}
                    {fee.paid_date ? ` · Paid ${new Date(fee.paid_date).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <p className="text-lg font-bold text-gray-900 dark:text-white font-heading">
                    ₦{Number(fee.amount).toLocaleString()}
                  </p>
                  {fee.status === "paid" ? (
                    <span className="text-xs text-gray-400">Keep your ALIF receipt</span>
                  ) : (fee.status === "unpaid" || fee.status === "partial") && (
                    <span className="text-xs text-gray-500">Pay by bank transfer below</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Official payment channel */}
      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-5 sm:p-6">
        <h2 className="font-semibold text-gray-900 dark:text-white text-sm font-heading mb-3">
          Official payment account
        </h2>
        <p className="text-xs text-amber-700 bg-amber-50 rounded-xl px-3 py-2 mb-4">
          Pay only after management has approved you and given payment instructions. Pay only into
          this account.
        </p>
        <div className="space-y-2 text-sm">
          {[
            { label: "Bank", value: "Jaiz Bank" },
            { label: "Account name", value: "Al-Ibaanah Islamic Foundation" },
            { label: "Account number", value: "0020310259" },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between border-b border-gray-50 dark:border-white/5 pb-2">
              <span className="text-gray-400">{label}</span>
              <span className="font-semibold text-gray-900 dark:text-white font-mono">{value}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          After transfer, send proof of payment on WhatsApp to 07017721666 immediately, and keep
          your official ALIF receipt. Payment alone does not confirm a room.
        </p>
      </div>
    </div>
  );
}
