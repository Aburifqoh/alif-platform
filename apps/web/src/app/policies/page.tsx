import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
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
        description="Privacy, terms, payment rules, and the hostel resident handbook."
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-4">
        <p className="text-sm text-gray-600">Open a document below. Further policies will be added when the office releases them.</p>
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
