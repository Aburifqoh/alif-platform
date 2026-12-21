import LegalPage, { Section, Bullets } from "@/components/legal/LegalPage";
import { ORG, ORG_ADDRESS_LINES } from "@/lib/org";

export const metadata = {
  title: "Privacy Policy | ALIF",
  description:
    "How Al-Ibaanah Islamic Foundation collects, uses, stores and protects personal information, in line with the Nigeria Data Protection Act 2023.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This policy explains what personal information ${ORG.legalName} collects through this website, why we collect it, how long we keep it, and the rights you have over it.`}
    >
      <Section heading="Who we are">
        <p>
          {ORG.legalName} ({ORG.shortName}) is the data controller for information collected through
          this website and its member portal.
        </p>
        <address className="not-italic text-sm bg-white dark:bg-[#161b22] border border-[#D5E8F4] rounded-2xl p-4">
          {ORG_ADDRESS_LINES.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      </Section>

      <Section heading="Information we collect">
        <p>We collect only what we need to run our programmes and services:</p>
        <Bullets
          items={[
            <>
              <strong>Account details</strong> — your name, email address, phone number and password
              when you register for the member portal.
            </>,
            <>
              <strong>Accommodation applications</strong> — session, room preference, purpose of
              stay, matric or JAMB number, department, level, addresses, phone number, marital
              status, tenant status, next-of-kin details, medical conditions or allergies disclosed
              for emergency preparedness, and any documents you upload.
            </>,
            <>
              <strong>Payment records</strong> — the amount, period and status of hostel fees, and
              proof of bank transfer. Hostel fees are paid to the Foundation Jaiz Bank account.
            </>,
            <>
              <strong>Service requests</strong> — maintenance reports and visitor entries you submit
              while resident.
            </>,
            <>
              <strong>Contributions</strong> — donation amounts and any message you choose to attach.
            </>,
          ]}
        />
      </Section>

      <Section heading="Why we use it, and our lawful basis">
        <Bullets
          items={[
            <>
              To assess and process your accommodation application, allocate a room and manage your
              tenancy — this is necessary to perform our agreement with you.
            </>,
            <>
              To collect and reconcile accommodation fees and issue receipts — necessary for that
              same agreement, and for our own financial records.
            </>,
            <>
              To contact you about your application, your residency, or a service request you raised
              — our legitimate interest in administering the hostel.
            </>,
            <>
              To meet record-keeping, accounting and regulatory obligations that apply to us.
            </>,
            <>
              To send programme announcements, where you have asked to receive them. You can
              withdraw that consent at any time.
            </>,
          ]}
        />
      </Section>

      <Section heading="Who we share it with">
        <p>
          We do not sell personal information, and we do not share it for advertising. We share it
          only with service providers that make the site work, and only to the extent they need it:
        </p>
        <Bullets
          items={[
            <>
              <strong>Supabase</strong> — hosts our database and authentication.
            </>,
            <>
              <strong>Jaiz Bank</strong> — receives hostel fees and donations by transfer. Card
              details are not collected on this website.
            </>,
            <>
              <strong>Cloudflare</strong> — serves and protects the website.
            </>,
            <>
              Where we are legally required to disclose information, or need to establish or defend a
              legal claim.
            </>,
          ]}
        />
        <p className="text-sm">
          Some of these providers process data outside Nigeria. Where that happens, we rely on the
          safeguards permitted under the Nigeria Data Protection Act 2023.
        </p>
      </Section>

      <Section heading="How long we keep it">
        <Bullets
          items={[
            <>
              <strong>Unsuccessful applications</strong> — kept for up to 12 months after the
              decision, then deleted, so we can answer questions about the outcome.
            </>,
            <>
              <strong>Resident records</strong> — kept for the duration of your tenancy and for 6
              years afterwards, in line with ordinary accounting record-keeping.
            </>,
            <>
              <strong>Payment records</strong> — kept for 6 years for financial and audit purposes.
            </>,
            <>
              <strong>Portal accounts</strong> — kept until you ask us to close the account.
            </>,
          ]}
        />
      </Section>

      <Section heading="Your rights">
        <p>Under the Nigeria Data Protection Act 2023 you may ask us to:</p>
        <Bullets
          items={[
            "Give you a copy of the personal information we hold about you.",
            "Correct information that is wrong or incomplete.",
            "Delete information we no longer have a reason to keep.",
            "Stop using your information for a particular purpose, including marketing.",
            "Provide your information in a portable format.",
          ]}
        />
        <p>
          Write to{" "}
          <a
            href={`mailto:${ORG.privacyContactEmail}`}
            className="text-brand-red font-medium hover:underline"
          >
            {ORG.privacyContactEmail}
          </a>{" "}
          and we will respond within 30 days. If you believe we have mishandled your information, you
          may complain to the Nigeria Data Protection Commission.
        </p>
      </Section>

      <Section heading="Keeping information secure">
        <p>
          Access to personal information is restricted to authorised ALIF personnel by role.
          Administrative actions on applications, fees and allocations are recorded in an internal
          audit log. Data is transmitted over encrypted connections. No system is perfectly secure,
          but we take these measures seriously and review them as the platform grows.
        </p>
      </Section>

      <Section heading="Children">
        <p>
          The member portal is intended for adults. Where a programme involves a minor, we ask a
          parent or guardian to provide the information and to give consent on their behalf.
        </p>
      </Section>

      <Section heading="Changes to this policy">
        <p>
          We will update this page when our practices change, and will revise the date shown above.
          Where a change is significant, we will tell registered members directly.
        </p>
      </Section>
    </LegalPage>
  );
}
