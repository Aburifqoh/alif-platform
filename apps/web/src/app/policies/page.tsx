import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Placeholder } from "@/components/layout/Placeholder";

export const metadata: Metadata = {
  title: "Policy library",
  robots: { index: false, follow: false },
};

export default function PoliciesPage() {
  return (
    <div className="min-h-screen">
      <PageHero
        eyebrow="Records"
        title="Policy library"
        description="Privacy, terms, and the hostel resident handbook supplied by management."
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-4">
        <Placeholder
          title="Policy library"
          detail="Safeguarding, finance, and other policy documents will be listed here when a file and a named owner exist. This placeholder does not invent those documents."
        />
        <p className="text-sm">
          <Link href="/privacy" className="font-semibold text-[#C4471C]">Privacy</Link>
          {" · "}
          <Link href="/terms" className="font-semibold text-[#C4471C]">Terms</Link>
          {" · "}
          <Link href="/hostel/rules" className="font-semibold text-[#C4471C]">Hostel handbook</Link>
          {" · "}
          <Link href="/refund-policy" className="font-semibold text-[#C4471C]">Payments and refunds</Link>
        </p>
      </div>
    </div>
  );
}
