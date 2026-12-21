import Link from "next/link";
import LegalPage, { Section, Bullets } from "@/components/legal/LegalPage";
import { ORG } from "@/lib/org";

export const metadata = {
  title: "Terms of Use | ALIF",
  description:
    "The terms that govern use of the Al-Ibaanah Islamic Foundation website, member portal and marketplace.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={`These terms govern your use of the ${ORG.legalName} website, member portal and marketplace. By creating an account or submitting an application, you accept them.`}
    >
      <Section heading="Your account">
        <Bullets
          items={[
            "Give accurate information when you register, and keep it up to date.",
            "Keep your password confidential — you are responsible for activity under your account.",
            "Tell us promptly if you believe someone else has accessed your account.",
            "One account per person. Accounts may not be shared or transferred.",
          ]}
        />
      </Section>

      <Section heading="Accommodation applications">
        <Bullets
          items={[
            "Submitting an application does not guarantee accommodation.",
            "Applications are assessed by ALIF management. Interview and screening are mandatory.",
            "Providing false or misleading information is grounds for rejection, or for ending a tenancy already granted.",
            <>
              Payment is only due after approval. See the{" "}
              <Link href="/refund-policy" className="text-brand-red font-medium hover:underline">
                Payments &amp; Refund Policy
              </Link>
              .
            </>,
            "Paying a fee does not by itself confirm a room. Allocation follows verification of payment.",
            <>
              Residents must comply with the{" "}
              <Link href="/hostel/rules" className="text-brand-red font-medium hover:underline">
                Hostel Resident Handbook
              </Link>
              .
            </>,
          ]}
        />
      </Section>

      <Section heading="Marketplace">
        <p>
          The marketplace lets members list items for sale to the ALIF community. Listings are
          reviewed before they appear publicly, but review is not an endorsement.
        </p>
        <Bullets
          items={[
            "You are responsible for the accuracy of your listing and for the item you sell.",
            "Transactions are between buyer and seller. ALIF is not a party to them and does not handle marketplace payments.",
            "Do not list anything unlawful, or anything inconsistent with Islamic principles or the values of this community.",
            "We may remove any listing and suspend the account behind it.",
          ]}
        />
      </Section>

      <Section heading="Articles and contributed content">
        <p>
          Members may submit articles for publication. Submissions are reviewed before appearing on
          the site.
        </p>
        <Bullets
          items={[
            "Submit only work that is yours, or that you have permission to publish.",
            "By submitting, you grant ALIF permission to publish and edit the piece on this site.",
            "We may decline, edit or withdraw any submission.",
            "Views in contributed articles are the author's, and are not necessarily ALIF's.",
          ]}
        />
      </Section>

      <Section heading="Acceptable use">
        <p>You agree not to:</p>
        <Bullets
          items={[
            "Attempt to gain unauthorised access to any part of the platform or another member's account.",
            "Interfere with the operation or security of the site.",
            "Extract data from the site by automated means without our written permission.",
            "Post anything unlawful, abusive, defamatory or deliberately misleading.",
            "Impersonate another person, or misrepresent your association with ALIF.",
          ]}
        />
      </Section>

      <Section heading="Content on this site">
        <p>
          Unless stated otherwise, material on this site belongs to {ORG.legalName} or is used with
          permission. You may read, share and quote it with attribution. You may not republish it
          wholesale for commercial purposes without our consent.
        </p>
      </Section>

      <Section heading="Availability">
        <p>
          We aim to keep the platform available, but we do not guarantee uninterrupted service. We
          may suspend access for maintenance, or change features, at our discretion.
        </p>
      </Section>

      <Section heading="Limits on our responsibility">
        <p>
          The platform is provided as-is. To the extent the law allows, ALIF is not liable for
          indirect or consequential loss arising from its use. Nothing here limits any liability that
          cannot lawfully be limited.
        </p>
      </Section>

      <Section heading="Suspension">
        <p>
          We may suspend or close an account that breaches these terms or the hostel rules. Where a
          tenancy is affected, the{" "}
          <Link href="/refund-policy" className="text-brand-red font-medium hover:underline">
            refund policy
          </Link>{" "}
          governs any money already paid.
        </p>
      </Section>

      <Section heading="Governing law">
        <p>
          These terms are governed by the laws of the Federal Republic of Nigeria, and disputes are
          subject to the jurisdiction of the Nigerian courts.
        </p>
      </Section>

      <Section heading="Changes">
        <p>
          We may revise these terms. The date above shows when they last changed, and continued use
          after a change means you accept the revised terms.
        </p>
      </Section>
    </LegalPage>
  );
}
