import { ClipboardList, CheckCircle2, Clock, X, AlertCircle } from "lucide-react";

export type ApplicationStatus =
  | "pending"
  | "under_review"
  | "approved"
  | "rejected"
  | "waitlisted"
  | "cancelled";

export const STATUS_BADGES: Record<
  ApplicationStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  pending: {
    label: "Pending",
    color: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/30",
    icon: Clock,
  },
  under_review: {
    label: "Under Review",
    color: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/30",
    icon: ClipboardList,
  },
  approved: {
    label: "Approved",
    color:
      "text-brand-red bg-brand-red-subtle dark:text-brand-red-light dark:bg-brand-red-dark/30",
    icon: CheckCircle2,
  },
  rejected: {
    label: "Rejected",
    color: "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950/30",
    icon: X,
  },
  waitlisted: {
    label: "Waitlisted",
    color: "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-950/30",
    icon: Clock,
  },
  cancelled: {
    label: "Cancelled",
    color: "text-gray-400 bg-gray-50 dark:bg-gray-900/30",
    icon: AlertCircle,
  },
};

/** Formats an amount as Naira for admin tables and receipts. */
export function formatNaira(amount: number | string | null | undefined) {
  const n = Number(amount ?? 0);
  if (!Number.isFinite(n)) return "₦0";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
}
