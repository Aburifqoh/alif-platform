"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@alif/database/client";
import { PortalSection } from "@/components/portal/PortalSection";

type ProfileForm = {
  full_name: string;
  phone: string;
  gender: string;
};

export default function ProfilePage() {
  const supabase = useMemo(() => createClient(), []);
  const [form, setForm] = useState<ProfileForm>({ full_name: "", phone: "", gender: "" });
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = "/login?redirect=/portal/profile";
        return;
      }
      setEmail(user.email ?? "");
      const { data } = await supabase.from("profiles").select("full_name, phone, gender").eq("id", user.id).single();
      setForm({
        full_name: data?.full_name ?? "",
        phone: data?.phone ?? "",
        gender: data?.gender ?? "",
      });
      setLoading(false);
    };
    load();
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("You are not signed in.");
      setSaving(false);
      return;
    }
    const { error: saveError } = await supabase.from("profiles").upsert({
      id: user.id,
      full_name: form.full_name,
      phone: form.phone,
      gender: form.gender,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);
    if (saveError) setError(saveError.message);
    else setMessage("Profile saved.");
  };

  return (
    <PortalSection title="Profile" description="This is the name and contact details used across the portal.">
      {loading ? (
        <p className="text-sm text-gray-500">Loading your profile…</p>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input value={email} disabled className="w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-white/5 text-sm opacity-70" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Full name</label>
            <input
              required
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Gender</label>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-sm"
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          {message ? <p className="text-sm text-green-700 dark:text-green-400">{message}</p> : null}
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-red to-brand-red-dark text-white text-sm font-semibold disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save profile"}
          </button>
        </form>
      )}
    </PortalSection>
  );
}
