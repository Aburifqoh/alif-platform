import { notFound, redirect } from "next/navigation";
import { createClient } from "@alif/database/server";
import { PortalSection } from "@/components/portal/PortalSection";
import EventRegisterButton from "./RegisterButton";

export const dynamic = "force-dynamic";

export default async function EventRegisterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/login?redirect=/portal/events/register/${id}`);

  const { data: event } = await supabase
    .from("events")
    .select("id, title, start_datetime, location, description, registration_required")
    .eq("id", id)
    .eq("is_published", true)
    .single();

  if (!event) notFound();

  const { data: existing } = await supabase
    .from("event_registrations")
    .select("id")
    .eq("event_id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  return (
    <PortalSection title={event.title} description="Register with your ALIF account.">
      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-6 space-y-4">
        <p className="text-sm text-gray-500">
          {event.start_datetime ? new Date(event.start_datetime).toLocaleString() : "Date to be announced"}
          {event.location ? ` · ${event.location}` : ""}
        </p>
        {event.description ? <p className="text-sm text-gray-700 dark:text-gray-300">{event.description}</p> : null}
        {event.registration_required ? (
          <EventRegisterButton eventId={id} alreadyRegistered={Boolean(existing)} />
        ) : (
          <p className="text-sm text-gray-500">This event does not require registration.</p>
        )}
      </div>
    </PortalSection>
  );
}
