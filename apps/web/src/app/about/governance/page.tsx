import type { Metadata } from "next";
import Link from "next/link";
import { ORG } from "@/lib/org";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Governance | ALIF",
  description: "How Al-Ibaanah Islamic Foundation describes its Board of Trustees, Executive Council, and Advisory Council.",
};

const BODIES = [
  {
    title: "Board of Trustees",
    text: "The Board holds the Foundation's institutional oversight. Exact powers, tenure, and membership come from the Bye-Law and are not restated here until that document is published.",
  },
  {
    title: "Executive Council",
    text: "The Executive Council is the operational leadership. Day-to-day duties, offices, and signing authority stay unpublished until management confirms them from the Bye-Law.",
  },
  {
    title: "Advisory Council",
    text: "The Advisory Council is the consultative body. Its scholarly or advisory remit is described only in general terms until the Bye-Law wording is approved for the website.",
  },
];

export default function GovernancePage() {
  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <PageHero
        eyebrow="About ALIF"
        title="Governance"
        description="Three bodies have been identified in previous ALIF discussions. This page explains their roles. It does not list officeholders, except the Patron already supplied for publication."
      />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
        {BODIES.map((body) => (
          <article key={body.title} className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-6">
            <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white">{body.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{body.text}</p>
          </article>
        ))}
        <article className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-6">
          <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white">Patron</h2>
          <p className="mt-2 text-gray-900 dark:text-white font-medium">{ORG.patron}</p>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            A biography and photograph will be added only after management approves them.
          </p>
        </article>
        <p className="text-sm text-gray-500">
          Constitutions, bye-laws, and policies are not uploaded yet.{" "}
          <Link href="/contact" className="text-brand-red dark:text-brand-red-light hover:underline">
            Ask the head office
          </Link>{" "}
          for a document that is ready for release.
        </p>
      </div>
    </div>
  );
}
