"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { createClient } from "@alif/database/client";
import { ORG } from "@/lib/org";

export function ContactForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const name = `${firstName} ${lastName}`.trim();
    const supabase = createClient();
    const { error } = await supabase.from("public_enquiries").insert({
      kind: "general",
      name,
      email,
      phone: null,
      message: `${subject}\n\n${message}`,
      consent: true,
    });
    setLoading(false);
    if (error) {
      setStatus(`The form could not be sent just now. Please email ${ORG.email} or call the office.`);
      return;
    }
    setStatus("Thank you. The office has received your message.");
    setFirstName("");
    setLastName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-transparent focus:ring-2 focus:ring-[#C4471C] focus:border-transparent outline-none resize-none"
          required
        />
      </div>

      {status ? <p className="text-sm text-gray-700">{status}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#C4471C] to-[#8E2E10] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all font-heading text-sm disabled:opacity-60"
      >
        {loading ? "Sending…" : "Send Message"} <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
