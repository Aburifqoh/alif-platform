import { redirect } from "next/navigation";
import { createClient } from "@alif/database/server";
import { PortalSection } from "@/components/portal/PortalSection";

export const metadata = { title: "Membership | ALIF" };
export const dynamic = "force-dynamic";

export default async function MembershipPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/portal/membership");

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  const displayName = profile?.full_name || user.email?.split("@")[0] || "Member";
  const membershipId = profile?.membership_id || "ALIF-PENDING";

  return (
    <PortalSection title="Membership card" description="Your ALIF member identity.">
      <div className="rounded-2xl bg-[#C4471C] p-8 text-white">
        <p className="text-white/60 text-xs uppercase tracking-widest">Al-Ibaanah Islamic Foundation</p>
        <p className="mt-6 text-2xl font-bold font-heading">{displayName}</p>
        <p className="mt-2 font-mono text-[#D5E8F4]">{membershipId}</p>
        <p className="mt-6 text-sm text-white/70">{user.email}</p>
      </div>
    </PortalSection>
  );
}
