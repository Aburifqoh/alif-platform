import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { HOSTEL_HANDBOOK } from "@/lib/hostel-handbook";
import { ORG, orgAddressText } from "@/lib/org";

export const metadata: Metadata = {
  title: "Hostel Resident Handbook | ALIF",
  description:
    "Rules, code of conduct, fees and refund terms for residents of the Al-Ibaanah Islamic Foundation Hostel.",
};

export default function HostelRulesPage() {
  return (
    <div className="bg-[#F3F8FC] min-h-screen pb-16">
      <PageHero
        eyebrow="ALIF Hostel"
        title="Resident Handbook, Rules & Code of Conduct"
        description="Read this before applying, signing the acceptance, or paying. Residency is a privilege and depends on continued compliance."
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2">
        <p className="text-sm text-gray-600 mb-8">
          <Link href="/hostel" className="text-brand-red font-medium hover:underline">
            Back to hostel
          </Link>
          {" · "}
          <Link href="/refund-policy" className="text-brand-red font-medium hover:underline">
            Payments and refunds
          </Link>
        </p>

        <nav className="bg-white border border-[#D5E8F4] rounded-3xl p-6 mb-10">
          <h2 className="font-bold font-heading text-gray-900 mb-3">Contents</h2>
          <ol className="space-y-1.5 text-sm">
            {HOSTEL_HANDBOOK.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-brand-red hover:underline">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="space-y-10">
          {HOSTEL_HANDBOOK.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">{section.title}</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                {section.blocks.map((block, i) => (
                  <div key={i}>
                    {block.heading && (
                      <h3 className="font-semibold text-gray-900 mb-2">{block.heading}</h3>
                    )}
                    {block.paragraphs?.map((p) => (
                      <p key={p} className="mb-3">
                        {p}
                      </p>
                    ))}
                    {block.bullets && (
                      <ul className="list-disc pl-5 space-y-2">
                        {block.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </article>

        <footer className="mt-12 pt-8 border-t border-[#D5E8F4] text-sm text-gray-600 space-y-2">
          <p className="font-semibold text-gray-900">{ORG.legalName} — Hostel Management</p>
          <p>{orgAddressText()}</p>
          <p>
            Hostel enquiries:{" "}
            {ORG.hostelPhones.map((phone, i) => (
              <span key={phone}>
                {i > 0 ? " · " : ""}
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-brand-red hover:underline">
                  {phone}
                </a>
              </span>
            ))}
          </p>
        </footer>
      </div>
    </div>
  );
}
