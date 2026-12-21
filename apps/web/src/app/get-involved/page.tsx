"use client";

import { useState } from "react";
import { createClient } from "@alif/database/client";
import { ORG } from "@/lib/org";
import { FLYER } from "@/lib/flyer";
import { PageHero } from "@/components/layout/PageHero";
import { FlyerCard } from "@/components/brand/FlyerCard";

const KINDS = [
  { value: "volunteer", label: "Volunteer interest" },
  { value: "partnership", label: "Partnership enquiry" },
  { value: "membership", label: "Membership enquiry" },
  { value: "general", label: "General message" },
] as const;

export default function GetInvolvedPage() {
  const [kind, setKind] = useState<(typeof KINDS)[number]["value"]>("volunteer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setStatus("Please confirm that ALIF may store this enquiry.");
      return;
    }
    setLoading(true);
    setStatus(null);
    const supabase = createClient();
    const { error } = await supabase.from("public_enquiries").insert({
      kind,
      name,
      email,
      phone,
      message,
      consent,
    });
    setLoading(false);
    if (error) {
      setStatus(`This form is not stored yet. Email ${ORG.email} and include "${kind}" in the subject.`);
      return;
    }
    setStatus("Enquiry received. A membership or volunteer enquiry is not an admission.");
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setConsent(false);
  };

  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <PageHero
        eyebrow="Join ALIF"
        title="Get involved"
        description={`${FLYER.join} Sending this form does not make you a member, a student, or an official partner.`}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-2 gap-8 items-start">
        <FlyerCard />
        <form onSubmit={submit} className="bg-white rounded-3xl border border-[#D5E8F4] p-6 sm:p-8 space-y-4 shadow-sm">
          <label className="block text-sm font-medium">
            I am writing about
            <select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)} className="mt-1 w-full rounded-xl border px-3 py-2 bg-transparent">
              {KINDS.map((item) => (
                <option key={item.value} value={item.value}>{item.label}</option>
              ))}
            </select>
          </label>
          <input required placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border px-3 py-2 bg-transparent" />
          <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border px-3 py-2 bg-transparent" />
          <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border px-3 py-2 bg-transparent" />
          <textarea required minLength={10} rows={5} placeholder="How you would like to take part" value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-xl border px-3 py-2 bg-transparent" />
          <label className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            ALIF may store my name and message to reply. This is not anonymous.
          </label>
          {status ? <p className="text-sm text-gray-700 dark:text-gray-300">{status}</p> : null}
          <button disabled={loading} className="px-5 py-2.5 rounded-full bg-brand-red text-white text-sm font-semibold disabled:opacity-60">
            {loading ? "Sending…" : "Send enquiry"}
          </button>
        </form>
      </div>
    </div>
  );
}
