import { redirect } from "next/navigation";
import { createClient } from "@alif/database/server";
import { PortalSection } from "@/components/portal/PortalSection";

export const metadata = { title: "Certificates | ALIF" };
export const dynamic = "force-dynamic";

export default async function CertificatesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/portal/certificates");

  return (
    <PortalSection title="Certificates" description="Certificates issued to your account will show up here.">
      <p className="text-sm text-gray-500">You have no certificates yet.</p>
    </PortalSection>
  );
}
