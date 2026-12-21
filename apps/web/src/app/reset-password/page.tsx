"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@alif/database/client";
import { Lock } from "lucide-react";

export default function ResetPasswordPage() {
  const supabase = createClient();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.push("/portal");
  };

  return (
    <div className="bg-[#F3F8FC] px-4 py-12 sm:py-16">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md mx-auto bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-8 shadow-lg space-y-4"
      >
        <h1 className="text-3xl font-heading font-bold text-[#C4471C]">Choose a new password</h1>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm"
          />
        </div>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-red to-brand-red-dark text-white font-semibold disabled:opacity-60"
        >
          {loading ? "Saving…" : "Update password"}
        </button>
      </form>
    </div>
  );
}
