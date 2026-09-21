"use client";

import { useState, useTransition } from "react";
import {
  CheckCircle2, X, Clock, BedDouble, CreditCard,
  Phone, Mail, User, AlertCircle, FileText,
} from "lucide-react";
import { updateApplicationStatus, allocateRoom, issueFee } from "@/app/actions/hostel";
import { STATUS_BADGES, formatNaira, type ApplicationStatus } from "../../statusBadges";

type Applicant = {
  id: string;
  full_name: string | null;
  phone: string | null;
  email: string | null;
  gender: string | null;
  membership_id: string | null;
};

type Fee = {
  id: string;
  amount: number;
  period: string | null;
  status: string;
  due_date: string | null;
  fee_type: string;
  paid_date: string | null;
};

type Application = {
  id: string;
  status: string;
  session: string;
  room_type: string | null;
  purpose: string | null;
  next_of_kin_name: string | null;
  next_of_kin_phone: string | null;
  next_of_kin_rel: string | null;
  rejection_reason: string | null;
  allocated_room_id: string | null;
  notes: string | null;
  created_at: string;
  applicant: Applicant | null;
};

type Feedback = { kind: "success" | "error"; text: string } | null;

export default function ApplicationDetailClient({
  application,
  roomOptions,
  fees,
  defaultPeriod,
  defaultAmount,
}: {
  application: Application;
  roomOptions: { id: string; label: string; full: boolean }[];
  fees: Fee[];
  defaultPeriod: string;
  defaultAmount: number | null;
}) {
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [rejecting, setRejecting] = useState(false);
  const [pending, startTransition] = useTransition();

  const applicant = application.applicant;
  const badge =
    STATUS_BADGES[application.status as ApplicationStatus] ?? STATUS_BADGES.pending;
  const StatusIcon = badge.icon;
  const isApproved = application.status === "approved";
  const isClosed = ["rejected", "cancelled"].includes(application.status);

  function run(action: (fd: FormData) => Promise<{ success: boolean; error?: string; message?: string }>, fd: FormData) {
    startTransition(async () => {
      const result = await action(fd);
      setFeedback(
        result.success
          ? { kind: "success", text: result.message ?? "Saved." }
          : { kind: "error", text: result.error ?? "Something went wrong." },
      );
      if (result.success) setRejecting(false);
    });
  }

  function setStatus(status: string, rejectionReason?: string) {
    const fd = new FormData();
    fd.set("id", application.id);
    fd.set("status", status);
    if (rejectionReason) fd.set("rejection_reason", rejectionReason);
    run(updateApplicationStatus, fd);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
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

      {/* Applicant summary */}
      <section className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-red to-brand-red-dark flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              {(applicant?.full_name ?? "?")[0]}
            </div>
            <div>
              <h1 className="font-bold text-lg text-gray-900 dark:text-white font-[Outfit]">
                {applicant?.full_name ?? "Unknown applicant"}
              </h1>
              <p className="text-xs text-gray-400 font-mono">
                {applicant?.membership_id ?? "No membership ID"}
              </p>
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold ${badge.color}`}
          >
            <StatusIcon className="w-3.5 h-3.5" /> {badge.label}
          </span>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 text-sm">
          <Detail icon={Phone} label="Phone" value={applicant?.phone} />
          <Detail icon={Mail} label="Email" value={applicant?.email} />
          <Detail icon={User} label="Gender" value={applicant?.gender} />
          <Detail label="Session" value={application.session} />
          <Detail label="Room type" value={application.room_type} />
          <Detail label="Purpose" value={application.purpose} />
          <Detail label="Next of kin" value={application.next_of_kin_name} />
          <Detail label="Kin phone" value={application.next_of_kin_phone} />
          <Detail label="Relationship" value={application.next_of_kin_rel} />
        </dl>

        {application.notes && (
          <div className="mt-5 pt-5 border-t border-gray-50 dark:border-white/5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> Applicant notes
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {application.notes}
            </p>
          </div>
        )}

        {application.rejection_reason && (
          <div className="mt-5 pt-5 border-t border-gray-50 dark:border-white/5">
            <p className="text-xs font-semibold text-red-400 uppercase tracking-wide mb-1.5">
              Rejection reason
            </p>
            <p className="text-sm text-red-600 dark:text-red-400">
              {application.rejection_reason}
            </p>
          </div>
        )}
      </section>

      {/* Review decision */}
      {!isClosed && (
        <section className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-6">
          <h2 className="font-bold text-gray-900 dark:text-white font-[Outfit] mb-1">
            Review decision
          </h2>
          <p className="text-xs text-gray-400 mb-5">
            Approving unlocks room allocation and fee issuance for this applicant.
          </p>

          <div className="flex flex-wrap gap-2">
            {application.status === "pending" && (
              <ActionButton
                onClick={() => setStatus("under_review")}
                disabled={pending}
                icon={Clock}
                tone="blue"
              >
                Move to review
              </ActionButton>
            )}
            {!isApproved && (
              <ActionButton
                onClick={() => setStatus("approved")}
                disabled={pending}
                icon={CheckCircle2}
                tone="green"
              >
                Approve
              </ActionButton>
            )}
            {application.status !== "waitlisted" && (
              <ActionButton
                onClick={() => setStatus("waitlisted")}
                disabled={pending}
                icon={Clock}
                tone="purple"
              >
                Waitlist
              </ActionButton>
            )}
            <ActionButton
              onClick={() => setRejecting((v) => !v)}
              disabled={pending}
              icon={X}
              tone="red"
            >
              Reject
            </ActionButton>
          </div>

          {rejecting && (
            <form
              className="mt-4 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                const reason = new FormData(e.currentTarget).get("rejection_reason")?.toString() ?? "";
                setStatus("rejected", reason);
              }}
            >
              <label className="block">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  Reason for rejection (required)
                </span>
                <textarea
                  name="rejection_reason"
                  required
                  rows={3}
                  className="mt-1.5 w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-red outline-none"
                  placeholder="This is recorded on the application and in the audit log."
                />
              </label>
              <button
                type="submit"
                disabled={pending}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 disabled:opacity-50 transition-colors"
              >
                Confirm rejection
              </button>
            </form>
          )}
        </section>
      )}

      {/* Room allocation */}
      {isApproved && (
        <section className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-6">
          <h2 className="font-bold text-gray-900 dark:text-white font-[Outfit] mb-1 flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-brand-red" /> Room allocation
          </h2>

          {application.allocated_room_id ? (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              A room is already allocated to this application. Manage it from{" "}
              <a href="/hostel/rooms" className="text-brand-red font-medium hover:underline">
                Rooms
              </a>
              .
            </p>
          ) : (
            <form
              className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                fd.set("application_id", application.id);
                run(allocateRoom, fd);
              }}
            >
              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  Room
                </span>
                <select
                  name="room_id"
                  required
                  className="mt-1.5 w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-red outline-none"
                >
                  <option value="">Select a room…</option>
                  {roomOptions.map((r) => (
                    <option key={r.id} value={r.id} disabled={r.full}>
                      {r.label} {r.full ? "— full" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  Move-in date
                </span>
                <input
                  type="date"
                  name="move_in_date"
                  defaultValue={new Date().toISOString().slice(0, 10)}
                  className="mt-1.5 w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-red outline-none"
                />
              </label>
              <button
                type="submit"
                disabled={pending || roomOptions.length === 0}
                className="sm:col-span-3 justify-self-start px-4 py-2 rounded-xl bg-brand-red text-white text-sm font-semibold hover:bg-brand-red-dark disabled:opacity-50 transition-colors"
              >
                Allocate room
              </button>
              {roomOptions.length === 0 && (
                <p className="sm:col-span-3 text-xs text-amber-600 dark:text-amber-400">
                  No rooms exist yet. Add rooms before allocating.
                </p>
              )}
            </form>
          )}
        </section>
      )}

      {/* Fees */}
      {isApproved && (
        <section className="bg-white dark:bg-[#161b22] rounded-2xl border border-gray-100 dark:border-white/8 p-6">
          <h2 className="font-bold text-gray-900 dark:text-white font-[Outfit] mb-1 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-brand-red" /> Fees
          </h2>
          <p className="text-xs text-gray-400 mb-5">
            Issuing a fee is what lets the resident pay from their portal. Nothing is charged here.
          </p>

          {fees.length > 0 && (
            <ul className="space-y-2 mb-5">
              {fees.map((fee) => (
                <li
                  key={fee.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 text-sm"
                >
                  <div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {formatNaira(fee.amount)}
                    </span>
                    <span className="text-gray-400 ml-2">
                      {fee.period} · {fee.fee_type.replace("_", " ")}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      fee.status === "paid"
                        ? "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/30"
                        : "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/30"
                    }`}
                  >
                    {fee.status}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <form
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              fd.set("application_id", application.id);
              run(issueFee, fd);
            }}
          >
            <label className="block">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Amount (NGN)
              </span>
              <input
                type="number"
                name="amount"
                min="1"
                step="1"
                required
                defaultValue={defaultAmount ?? undefined}
                className="mt-1.5 w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-red outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Period
              </span>
              <input
                type="text"
                name="period"
                required
                defaultValue={defaultPeriod}
                placeholder="2026/2027 Session"
                className="mt-1.5 w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-red outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Type
              </span>
              <select
                name="fee_type"
                defaultValue="accommodation"
                className="mt-1.5 w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-red outline-none"
              >
                <option value="accommodation">Accommodation</option>
                <option value="caution_deposit">Caution deposit</option>
                <option value="service_charge">Service charge</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Due date
              </span>
              <input
                type="date"
                name="due_date"
                className="mt-1.5 w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-red outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={pending}
              className="sm:col-span-2 lg:col-span-4 justify-self-start px-4 py-2 rounded-xl bg-brand-red text-white text-sm font-semibold hover:bg-brand-red-dark disabled:opacity-50 transition-colors"
            >
              Issue fee
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon?: React.ElementType;
  label: string;
  value?: string | null;
}) {
  return (
    <div>
      <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-1.5">
        {Icon && <Icon className="w-3.5 h-3.5" />}
        {label}
      </dt>
      <dd className="text-gray-900 dark:text-white mt-0.5 capitalize">{value || "—"}</dd>
    </div>
  );
}

const TONES: Record<string, string> = {
  blue: "bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100",
  green: "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100",
  purple: "bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 hover:bg-purple-100",
  red: "bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 hover:bg-red-100",
};

function ActionButton({
  onClick,
  disabled,
  icon: Icon,
  tone,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  icon: React.ElementType;
  tone: keyof typeof TONES;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 ${TONES[tone]}`}
    >
      <Icon className="w-4 h-4" /> {children}
    </button>
  );
}
