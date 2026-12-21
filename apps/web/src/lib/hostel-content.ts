/**
 * Official ALIF hostel copy, taken from the procedures notice and the
 * Resident Handbook supplied by management. Do not invent extra rules.
 *
 * Address: management confirmed No. 17 Orisunbare Street.
 */

export const HOSTEL_PROCEDURE_STEPS = [
  {
    step_number: 1,
    title: "Read and understand the requirements",
    description:
      "Read the hostel requirements, rules, regulations and conditions of accommodation. Only applicants who agree to abide by these requirements should proceed.",
  },
  {
    step_number: 2,
    title: "Online form submission",
    description:
      "Complete and submit the online application. The form is an initial application, attestation and registration reference. Submission does not guarantee accommodation.",
  },
  {
    step_number: 3,
    title: "Interview and screening — mandatory",
    description:
      "Every prospective tenant must be interviewed and screened. Applicants in or near Ilorin attend in person at ALIF Headquarters, Asa Dam, Ilorin / Masjid Al-Waheed. Applicants who genuinely cannot attend may request a remote interview, subject to prior approval. Being far away does not automatically exempt anyone from the interview.",
  },
  {
    step_number: 4,
    title: "Hard-copy application form",
    description:
      "Applicants attending a physical interview receive the hard-copy form during the interview, complete it truthfully, and submit it with any required documents. Remote applicants follow management instructions for completing and submitting the hard-copy form.",
  },
  {
    step_number: 5,
    title: "Screening outcome and approval",
    description:
      "ALIF Management decides eligibility. Completing the application and interview is not automatic approval. Only approved applicants are instructed to proceed to payment.",
  },
  {
    step_number: 6,
    title: "Hostel fee payment",
    description:
      "After approval and official payment instructions, the applicant pays the prescribed fee in full, within the stipulated period, and only through the official channel. Do not pay unless management has instructed you.",
  },
  {
    step_number: 7,
    title: "Official payment receipt",
    description:
      "Immediately after payment, obtain and keep an official ALIF payment receipt as proof of payment.",
  },
  {
    step_number: 8,
    title: "Confirmation and room allocation",
    description:
      "Accommodation is confirmed only after payment is verified. The room is then allocated according to availability. Payment alone does not permit move-in.",
  },
  {
    step_number: 9,
    title: "Joining the designated WhatsApp group",
    description:
      "After payment is confirmed, the tenant is added to the designated ALIF Hostel WhatsApp group for announcements, rules and updates.",
  },
] as const;

export const HOSTEL_SECURED_WHEN = [
  "Online application",
  "Interview and screening",
  "Completion and submission of the required application form",
  "Approval by ALIF Management",
  "Full payment of the hostel fee",
  "Confirmation of payment",
  "Room allocation",
] as const;
