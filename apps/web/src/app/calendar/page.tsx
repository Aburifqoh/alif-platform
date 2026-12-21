import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Institutional calendar | ALIF",
  description: "Proposed ALIF activities awaiting management confirmation.",
};

const PROPOSED = [
  { activity: "Programme commencement, including Madrasah", schedule: "6 November 2026", note: "One date from earlier planning. Confirm the session before treating it as fixed." },
  { activity: "ALIF orientation", schedule: "13–15 November 2026", note: "Proposed orientation block." },
  { activity: "Jumu'ah at Lambo", schedule: "Weekly", note: "Recurring. This does not claim that ALIF owns or operates the masjid." },
  { activity: "Community outreach", schedule: "Second and fourth weeks of each month", note: "Proposed rhythm, not a generated list of dates." },
  { activity: "Sisters' Circle", schedule: "Wednesday evenings", note: "Open to sisters within and outside ALIF. Topics discussed: Qur'an, Tajweed, Tawheed, Fiqh, Hadith, manners, family matters, and questions." },
  { activity: "Dawrah / seminar", schedule: "Once per semester", note: "31 May–1 June 2027 was identified for the convocation-week programme. Confirm before publication as a live event." },
];

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <PageHero
        eyebrow="Africa/Lagos"
        title="Institutional calendar"
        description="These rows are management-review records from earlier planning. They are not confirmed public events."
      />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-4">
        {PROPOSED.map((item) => (
          <article key={item.activity} className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-gray-900 dark:text-white font-heading">{item.activity}</h2>
              <span className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800">Pending confirmation</span>
            </div>
            <p className="mt-2 text-sm font-medium text-gray-800 dark:text-gray-200">{item.schedule}</p>
            <p className="mt-1 text-sm text-gray-500">{item.note}</p>
          </article>
        ))}
        <p className="text-sm text-gray-500">
          Published upcoming events, when an editor marks them live, stay on the{" "}
          <Link href="/events" className="text-brand-red dark:text-brand-red-light hover:underline">events page</Link>.
        </p>
      </div>
    </div>
  );
}
