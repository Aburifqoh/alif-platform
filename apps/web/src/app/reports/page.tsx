import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
export const metadata: Metadata = {
  title: "Annual reports",
  robots: { index: false, follow: false },
};

export default function ReportsPage() {
  return (
    <div className="min-h-screen">
      <PageHero
        eyebrow="Records"
        title="Annual reports"
        description="Annual reports will be published here when they are released."
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="rounded-2xl border border-[#D5E8F4] bg-white p-5">
          <h3 className="font-heading text-lg font-bold text-[#1C1C1C]">No report published yet</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#333333]">When an annual report is released, it will be listed on this page.</p>
        </div>
      </div>
    </div>
  );
}
