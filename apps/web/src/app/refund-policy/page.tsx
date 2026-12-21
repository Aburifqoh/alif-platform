import Link from "next/link";
import LegalPage, { Section, Bullets } from "@/components/legal/LegalPage";
import { ORG } from "@/lib/org";

export const metadata = {
  title: "Payments & Refund Policy | ALIF",
  description:
    "How Al-Ibaanah Islamic Foundation handles hostel fee payments, refunds, cancellations and donations.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Payments & Refund Policy"
      intro={`This page follows Section 15 of the ALIF Hostel Resident Handbook. Read the full Handbook before paying.`}
    >
      <Section heading="When a fee becomes payable">
        <p>
          A hostel fee is payable only after ALIF Management has approved the application and given
          official payment instructions. Completing the form or attending the interview is not
          approval.
        </p>
        <p className="font-medium text-gray-900 dark:text-white">
          Do not make any hostel payment unless management has instructed you to pay.
        </p>
      </Section>

      <Section heading="How to pay">
        <p>
          Hostel fees are paid only to the official Foundation account:
        </p>
        <Bullets
          items={[
            <>Account name: {ORG.bank.accountName}</>,
            <>Bank: {ORG.bank.name}</>,
            <>Account number: {ORG.bank.accountNumber}</>,
          ]}
        />
        <p>
          After payment, send proof of payment on WhatsApp to {ORG.hostelProofWhatsApp} immediately,
          and obtain an official ALIF receipt. Payment alone does not confirm a room. Accommodation
          is secured only after approval, full payment, verification and room allocation.
        </p>
      </Section>

      <Section heading="No security deposit">
        <p>
          ALIF Hostel does not require a separate security deposit. Residents remain responsible for
          damage or loss they cause beyond normal wear and tear.
        </p>
      </Section>

      <Section heading="Payment deadline">
        <p>
          Approved applicants must pay within the deadline specified by management. Failure to pay
          in time may cancel the offer and allow the space to be given to another applicant.
        </p>
      </Section>

      <Section heading="Refunds">
        <Bullets
          items={[
            <>
              <strong>Leaving before occupancy.</strong> If you have paid and then decide not to
              take up the accommodation before moving in, a refund is not immediately due. A refund
              is considered only after the space has been successfully rented to another eligible
              applicant.
            </>,
            <>
              <strong>Leaving after occupancy.</strong> Once you have moved in, voluntary withdrawal
              does not ordinarily qualify for a refund of the remaining period.
            </>,
            <>
              <strong>Cancellation by ALIF.</strong> If ALIF cancels an approved arrangement for
              reasons that are not your fault, the accommodation fee paid for that arrangement is
              refunded in full, after verification.
            </>,
            <>
              <strong>Termination for serious misconduct.</strong> If residency ends because of
              serious misconduct, a gross breach of Hostel rules, or criminal activity, no refund of
              the accommodation fee is due.
            </>,
            <>
              <strong>Payment made in error.</strong> Contact the office. Do not deduct or offset
              fees against a claimed refund without written approval.
            </>,
          ]}
        />
      </Section>

      <Section heading="Requesting a refund">
        <p>
          Follow the official refund procedure given by ALIF Management. Write to{" "}
          <a href={`mailto:${ORG.email}`} className="text-brand-red font-medium hover:underline">
            {ORG.email}
          </a>{" "}
          with your name, payment reference and reason. Refunds are processed only after the
          Handbook conditions have been checked.
        </p>
      </Section>

      <Section heading="Donations">
        <p>
          Donations to {ORG.shortName} are voluntary and are not refundable, because they are applied
          to programmes on receipt. If you donated in error or a payment was taken twice, contact us.
        </p>
      </Section>

      <Section heading="The Handbook">
        <p>
          The binding hostel rules, including fees and refunds, are in the{" "}
          <Link href="/hostel/rules" className="text-brand-red font-medium hover:underline">
            Resident Handbook
          </Link>
          . If this page and the Handbook ever differ, the Handbook is the source.
        </p>
      </Section>
    </LegalPage>
  );
}
