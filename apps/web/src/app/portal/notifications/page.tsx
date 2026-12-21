import { redirect } from "next/navigation";
import { createClient } from "@alif/database/server";
import { PortalSection } from "@/components/portal/PortalSection";

export const metadata = { title: "Notifications | ALIF" };
export const dynamic = "force-dynamic";

export default async function NotificationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/portal/notifications");

  return (
    <PortalSection title="Notifications" description="Personal messages from ALIF will appear here.">
      <p className="text-sm text-gray-500">You have no notifications.</p>
    </PortalSection>
  );
}
