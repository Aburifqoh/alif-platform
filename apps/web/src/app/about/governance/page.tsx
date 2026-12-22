import type { Metadata } from "next";
import Link from "next/link";
import { ORG } from "@/lib/org";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Governance | ALIF",
  description: "Board of Trustees, Executive Council, and Advisory Council of Al-Ibaanah Islamic Foundation.",
};

const BODIES = [
  {
    title: "Board of Trustees",
    text: "The Board provides institutional oversight, safeguards the Foundation's objectives, and approves major decisions.",
  },
  {
    title: "Executive Council",
    text: "The Executive Council leads day-to-day work: programmes, administration, finance, and coordination of the Foundation's activities.",
  },
  {
    title: "Advisory Council",
    text: "The Advisory Council offers scholarly guidance, counsel, and support for resolving matters in line with Islamic principles.",
  },
];

export default function GovernancePage() {
  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <PageHero
        eyebrow="About ALIF"
        title="Governance"
        description="Al-Ibaanah Islamic Foundation is led through a Board of Trustees, an Executive Council, and an Advisory Council."
      />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
        {BODIES.map((body) => (
          <article key={body.title} className="bg-white rounded-2xl border border-[#D5E8F4] p-6">
            <h2 className="text-xl font-bold font-heading text-gray-900">{body.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{body.text}</p>
          </article>
        ))}
        <article className="bg-white rounded-2xl border border-[#D5E8F4] p-6">
          <h2 className="text-xl font-bold font-heading text-gray-900">Patron</h2>
          <p className="mt-2 text-gray-900 font-medium">{ORG.patron}</p>
        </article>
        <p className="text-sm text-gray-500">
          For official documents or a question about the Foundation,{" "}
          <Link href="/contact" className="font-semibold text-[#C4471C] hover:underline">
            contact the head office
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
