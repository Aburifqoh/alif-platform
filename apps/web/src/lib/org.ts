/**
 * Confirmed institutional identity for Al-Ibaanah Islamic Foundation.
 *
 * ADDRESS: management confirmed No. 17 Orisunbare Street.
 *
 * BANK: Jaiz 0020310259, account name Al-Ibaanah Islamic Foundation,
 * confirmed to match the registered name.
 *
 * REGISTRATION: RC 7913296 appears on the official flyer image only.
 * Do not repeat it in page text until a separate instruction says to.
 *
 * info@alif.ng is not a confirmed mailbox. The confirmed email is
 * ibaanah.fdn@gmail.com.
 */
export const ORG = {
  legalName: "Al-Ibaanah Islamic Foundation",
  shortName: "ALIF",
  motto: "The Clear Call to the Straight Path",
  /** Confirmed on paper; do not render until CAC type (RC vs IT) is checked. */
  registrationNumber: "RC 7913296",
  publishRegistration: false,
  patron: "Sheikh Abdulqaffar Oniwiridi",
  address: {
    line1: "No. 17, Orisunbare Street",
    line2: "Off Egbejila Road, Asa Dam",
    city: "Ilorin",
    state: "Kwara State",
    country: "Nigeria",
  },
  email: "ibaanah.fdn@gmail.com",
  phones: ["+234 810 001 5106", "+234 810 015 8195"],
  /**
   * Hostel enquiry lines from the published accommodation procedures.
   * 0701 772 1666 is also the WhatsApp number for proof of hostel payment.
   */
  hostelPhones: ["0701 772 1666", "0810 001 5106"],
  hostelProofWhatsApp: "07017721666",
  bank: {
    name: "Jaiz Bank",
    accountName: "Al-Ibaanah Islamic Foundation",
    accountNumber: "0020310259",
  },
  privacyContactEmail: "ibaanah.fdn@gmail.com",
  timezone: "Africa/Lagos",
} as const;

export const ORG_ADDRESS_LINES = [
  ORG.legalName,
  ORG.address.line1,
  ORG.address.line2,
  `${ORG.address.city}, ${ORG.address.state}`,
  ORG.address.country,
];

export function orgAddressText() {
  return `${ORG.address.line1}, ${ORG.address.line2}, ${ORG.address.city}, ${ORG.address.state}, ${ORG.address.country}`;
}

/** Last substantive review of the published legal pages. */
export const POLICY_LAST_UPDATED = "20 December 2026";
