import Link from "next/link";
import { ORG, POLICY_LAST_UPDATED } from "@/lib/org";

/**
 * Shared shell for the published legal pages so they stay visually and
 * structurally consistent with one another.
 */
export default function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#faf6ef] dark:bg-[#0d1117] min-h-screen pb-20 pt-24 lg:pt-32">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold font-[Outfit] text-gray-900 dark:text-white mb-4">
            {title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{intro}</p>
          <p className="text-sm text-gray-400 mt-4">
            Last updated {POLICY_LAST_UPDATED} · {ORG.legalName}
          </p>
        </header>

        <div className="space-y-8">{children}</div>

        <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-white/10">
          <h2 className="font-bold font-[Outfit] text-gray-900 dark:text-white mb-2">
            Questions about this policy
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Write to{" "}
            <a href={`mailto:${ORG.email}`} className="text-brand-green font-medium hover:underline">
              {ORG.email}
            </a>{" "}
            or call{" "}
            <a href={`tel:${ORG.phone.replace(/\s/g, "")}`} className="text-brand-green font-medium hover:underline">
              {ORG.phone}
            </a>
            . You can also reach us through the{" "}
            <Link href="/contact" className="text-brand-green font-medium hover:underline">
              contact page
            </Link>
            .
          </p>
        </footer>
      </article>
    </div>
  );
}

export function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold font-[Outfit] text-gray-900 dark:text-white mb-3">
        {heading}
      </h2>
      <div className="space-y-3 text-gray-600 dark:text-gray-300 leading-relaxed">{children}</div>
    </section>
  );
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 pl-5 list-disc marker:text-brand-green">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
