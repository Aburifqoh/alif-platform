import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Masjid activities | ALIF",
  description: "Lectures, Jumu'ah gatherings, and community programmes connected with Al-Ibaanah Islamic Foundation.",
};

export default function MosquePage() {
  return (
    <div className="min-h-screen bg-[#F3F8FC] text-[#252525]">
      <PageHero
        eyebrow="Community"
        title="Masjid activities"
        description="ALIF takes part in lectures, Qur'an programmes, and community gatherings. Dates and venues are announced with each programme."
      />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-4 text-sm leading-relaxed text-gray-600">
        <p>
          Weekly Jumu&apos;ah, public lectures, and special sittings are listed on the events calendar when a date is confirmed.
          For a current programme, contact the foundation office.
        </p>
        <p>
          <Link href="/events" className="font-semibold text-[#C4471C] hover:underline">
            View events
          </Link>
          {" · "}
          <Link href="/contact" className="font-semibold text-[#C4471C] hover:underline">
            Contact ALIF
          </Link>
        </p>
      </div>
    </div>
  );
}
