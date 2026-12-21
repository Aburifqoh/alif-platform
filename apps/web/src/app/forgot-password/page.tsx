"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@alif/database/client";
import { Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    const redirectTo = `${window.location.origin}/auth/callback?next=/reset-password`;
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });

    setLoading(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setMessage("If that email is registered, a reset link is on its way.");
  };

  return (
    <div className="bg-[#F3F8FC] px-4 py-12 sm:py-16">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-[#C4471C]">Reset your password</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Enter the email on your ALIF account.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-8 shadow-lg space-y-4"
        >
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email address</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm"
            />
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          {message ? <p className="text-sm text-green-700 dark:text-green-400">{message}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-red to-brand-red-dark text-white font-semibold disabled:opacity-60"
          >
            {loading ? "Sending…" : "Send reset link"}
          </button>
          <p className="text-center text-sm">
            <Link href="/login" className="text-brand-red dark:text-brand-red-light font-semibold hover:underline">
              Back to sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
