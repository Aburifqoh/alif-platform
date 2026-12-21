"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@alif/database/client";

export default function EventRegisterButton({ eventId, alreadyRegistered }: { eventId: string; alreadyRegistered: boolean }) {
  const supabase = createClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(alreadyRegistered);

  const register = async () => {
    setLoading(true);
    setError(null);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.location.href = `/login?redirect=/portal/events/register/${eventId}`;
      return;
    }
    const { error: insertError } = await supabase.from("event_registrations").insert({
      event_id: eventId,
      user_id: user.id,
    });
    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    setDone(true);
    router.refresh();
  };

  if (done) {
    return <p className="text-sm text-green-700 dark:text-green-400">You are registered for this event.</p>;
  }

  return (
    <div className="space-y-3">
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button
        type="button"
        onClick={register}
        disabled={loading}
        className="px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-red to-brand-red-dark text-white text-sm font-semibold disabled:opacity-60"
      >
        {loading ? "Registering…" : "Register"}
      </button>
    </div>
  );
}
