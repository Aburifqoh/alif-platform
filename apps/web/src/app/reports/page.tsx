import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Placeholder } from "@/components/layout/Placeholder";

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
        description="This shelf is ready for reports the office publishes. No report file is attached yet."
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <Placeholder
          title="Annual reports"
          detail="A PDF or year-by-year list will appear here after management supplies a report. Nothing on this page is a financial statement."
        />
      </div>
    </div>
  );
}
