import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Masjid activities | ALIF",
  description: "How Al-Ibaanah Islamic Foundation describes its masjid-related activities.",
};

export default function MosquePage() {
  return (
    <div className="min-h-screen bg-[#F3F8FC] text-[#252525]">
      <PageHero
        eyebrow="Community"
        title="Masjid activities"
        description="ALIF has discussed a weekly Jumu'ah at Lambo. That is a community activity. This page does not claim that ALIF owns or operates a masjid, and it does not publish prayer times, imams, or an unconfirmed street address."
      />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        <p>
          Lectures, Qur&apos;an programmes, and special gatherings will be listed on the events calendar once an editor publishes them.
        </p>
        <p>
          <Link href="/calendar" className="text-brand-red dark:text-brand-red-light hover:underline">
            View the proposed calendar
          </Link>
        </p>
      </div>
    </div>
  );
}
