import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@alif/database/server";
import { PortalSection } from "@/components/portal/PortalSection";

export const metadata = { title: "My Events | ALIF" };
export const dynamic = "force-dynamic";

export default async function PortalEventsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/portal/events");

  const { data: events } = await supabase
    .from("events")
    .select("id, title, start_datetime, location")
    .eq("is_published", true)
    .gte("start_datetime", new Date().toISOString())
    .order("start_datetime", { ascending: true });

  const upcoming = events ?? [];

  return (
    <PortalSection
      title="My Events"
      description="Upcoming programmes published for the community. Attendance is not tracked yet."
    >
      {upcoming.length === 0 ? (
        <p className="text-sm text-gray-500">No upcoming events.</p>
      ) : (
        <ul className="space-y-3">
          {upcoming.map((event) => (
            <li key={event.id} className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-4">
              <p className="font-semibold text-gray-900 dark:text-white">{event.title}</p>
              <p className="text-sm text-gray-500 mt-1">
                {event.start_datetime ? new Date(event.start_datetime).toLocaleString() : "Date to be announced"}
                {event.location ? ` · ${event.location}` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}
      <Link href="/events" className="inline-block text-sm text-brand-red dark:text-brand-red-light hover:underline">
        Browse the public events page
      </Link>
    </PortalSection>
  );
}
