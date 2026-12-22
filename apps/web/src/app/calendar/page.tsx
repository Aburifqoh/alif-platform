import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { createClient } from "@alif/database/server";
import { ORG } from "@/lib/org";
import { FLYER } from "@/lib/flyer";

export const metadata: Metadata = {
  title: "Calendar | ALIF",
  description: "Upcoming lectures, programmes, and community gatherings of Al-Ibaanah Islamic Foundation.",
};

export const dynamic = "force-dynamic";

const RECURRING = [
  {
    title: "Da'wah programmes and public outreach",
    detail: "Public lectures, khutbahs, and community da'wah organised by the foundation.",
  },
  {
    title: "Madrasah and Qur'an memorisation",
    detail: "Islamic education, Arabic studies, and Qur'an classes for students of the foundation.",
  },
  {
    title: "Sisters' Circle",
    detail: "Educational sittings for sisters covering Qur'an, Tajweed, Tawheed, Fiqh, Hadith, manners, and family matters.",
  },
  {
    title: "Community outreach",
    detail: "Welfare, medical, and humanitarian outreach in the communities ALIF serves.",
  },
];

export default async function CalendarPage() {
  const supabase = await createClient();
  const now = new Date().toISOString();
  const { data } = await supabase
    .from("events")
    .select("id, title, start_datetime, location, description")
    .eq("is_published", true)
    .gte("start_datetime", now)
    .order("start_datetime", { ascending: true })
    .limit(12);

  const events = data ?? [];

  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <PageHero
        eyebrow="Calendar"
        title="ALIF calendar"
        description="Lectures, programmes, and gatherings of Al-Ibaanah Islamic Foundation. Confirmed dates appear here as they are published."
      />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-[#1C1C1C]">Upcoming dates</h2>
          {events.length > 0 ? (
            events.map((event) => {
              const start = event.start_datetime ? new Date(event.start_datetime) : null;
              return (
                <article key={event.id} className="bg-white rounded-2xl border border-[#D5E8F4] p-5">
                  <h3 className="font-bold text-gray-900 font-heading">{event.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-600">
                    {start ? (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="w-4 h-4 text-[#C4471C]" />
                        {start.toLocaleString("en-NG", {
                          weekday: "long",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          timeZone: ORG.timezone,
                        })}
                      </span>
                    ) : null}
                    {start ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#C4471C]" />
                        {start.toLocaleTimeString("en-NG", {
                          hour: "numeric",
                          minute: "2-digit",
                          timeZone: ORG.timezone,
                        })}
                      </span>
                    ) : null}
                    {event.location ? (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#C4471C]" />
                        {event.location}
                      </span>
                    ) : null}
                  </div>
                  {event.description ? (
                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">{event.description}</p>
                  ) : null}
                </article>
              );
            })
          ) : (
            <div className="bg-white rounded-2xl border border-[#D5E8F4] p-6">
              <p className="text-sm text-gray-600 leading-relaxed">
                No dated events are listed at the moment. Programme dates are announced on the{" "}
                <Link href="/events" className="font-semibold text-[#C4471C] hover:underline">
                  events page
                </Link>{" "}
                and through the ALIF office.
              </p>
            </div>
          )}
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-[#1C1C1C]">Regular activities</h2>
          <p className="text-sm text-gray-600">{FLYER.mission}</p>
          {RECURRING.map((item) => (
            <article key={item.title} className="bg-white rounded-2xl border border-[#D5E8F4] p-5">
              <h3 className="font-bold text-gray-900 font-heading">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.detail}</p>
            </article>
          ))}
        </section>

        <p className="text-sm text-gray-500">
          For the latest published gatherings, visit{" "}
          <Link href="/events" className="font-semibold text-[#C4471C] hover:underline">
            News &amp; Events
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
