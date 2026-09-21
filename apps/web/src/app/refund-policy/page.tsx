import LegalPage, { Section, Bullets } from "@/components/legal/LegalPage";
import { ORG } from "@/lib/org";

export const metadata = {
  title: "Payments & Refund Policy | ALIF",
  description:
    "How Al-Ibaanah Islamic Foundation handles accommodation fee payments, refunds, cancellations and donations.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Payments & Refund Policy"
      intro={`This policy explains when accommodation fees are payable to ${ORG.legalName}, what happens if an application or tenancy ends early, and how donations are treated.`}
    >
      <Section heading="When a fee becomes payable">
        <p>
          A fee is only raised against your account after your application has been approved. You
          will see it in your portal under Payments, with the amount, the session it covers and a due
          date.
        </p>
        <p className="font-medium text-gray-900 dark:text-white">
          Do not make any payment until management has approved your application and the fee appears
          in your portal. Payments made outside this process cannot be reliably traced to your
          application.
        </p>
      </Section>

      <Section heading="How to pay">
        <p>
          Payments are made through our payment processor from the Payments page of your portal. Your
          payment is confirmed automatically once the processor verifies it, and the fee is then
          marked paid. Keep the reference shown on your receipt.
        </p>
      </Section>

      <Section heading="Refunds">
        <p>Our position on refunds depends on when the request is made:</p>
        <Bullets
          items={[
            <>
              <strong>Approval withdrawn by ALIF.</strong> If we withdraw an approval after you have
              paid, and the reason is not a breach of hostel rules on your part, the fee is refunded
              in full.
            </>,
            <>
              <strong>Before the session begins.</strong> If you withdraw before taking possession of
              a room, the fee is refundable less any administrative costs already incurred.
            </>,
            <>
              <strong>After taking possession.</strong> Once a room has been allocated and occupied,
              the accommodation fee for that session is generally not refundable, because the space
              has been held for you and withheld from other applicants.
            </>,
            <>
              <strong>Removal for breach of rules.</strong> Where a tenancy ends because the hostel
              rules have been breached, the fee is not refunded.
            </>,
            <>
              <strong>Duplicate or erroneous payments.</strong> Refunded in full on request.
            </>,
          ]}
        />
        <p className="text-sm">
          Management may exercise discretion in cases of genuine hardship, illness or bereavement.
          Such decisions are made case by case.
        </p>
      </Section>

      <Section heading="Requesting a refund">
        <p>
          Send a written request to{" "}
          <a href={`mailto:${ORG.email}`} className="text-brand-green font-medium hover:underline">
            {ORG.email}
          </a>{" "}
          including your name, the payment reference and the reason for the request. We aim to
          respond within 14 working days. Approved refunds are returned to the account used for the
          original payment.
        </p>
      </Section>

      <Section heading="Caution deposits">
        <p>
          Where a caution deposit is charged, it is held against damage to the room or its fittings.
          It is returned after you vacate, once the room has been inspected, less the cost of any
          damage beyond fair wear and tear.
        </p>
      </Section>

      <Section heading="Donations">
        <p>
          Donations to {ORG.shortName} are voluntary contributions and are not refundable, as they
          are applied to our programmes on receipt. If you donated in error or a payment was taken
          twice, contact us and we will put it right.
        </p>
      </Section>

      <Section heading="Fee changes">
        <p>
          Accommodation fees are reviewed each session and published on the hostel page. A fee
          already paid for a session is not affected by a later review of that fee.
        </p>
      </Section>
    </LegalPage>
  );
}
