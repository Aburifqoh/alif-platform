/**
 * Single source of truth for the organisation's identity and contact
 * details. Legal pages, structured data and contact sections all read from
 * here so they cannot drift apart.
 *
 * REVIEW BEFORE LAUNCH: fields marked TODO are placeholders that ALIF
 * management must confirm — they appear verbatim on published legal pages.
 */
export const ORG = {
  legalName: "Al-Ibaanah Islamic Foundation",
  shortName: "ALIF",
  address: {
    line1: "Orisunbare Street, Off Egbejila Road",
    line2: "Asa Dam",
    city: "Ilorin",
    state: "Kwara State",
    country: "Nigeria",
  },
  email: "info@alif.ng",
  altEmail: "ibaanah.fdn@gmail.com",
  phone: "0810 001 5106",
  /** TODO: confirm ALIF's CAC registration number, then surface it publicly. */
  registrationNumber: null as string | null,
  /**
   * TODO: confirm the address for data-protection requests. Under the
   * Nigeria Data Protection Act 2023 this should be a monitored channel.
   */
  privacyContactEmail: "info@alif.ng",
} as const;

export const ORG_ADDRESS_LINES = [
  ORG.legalName,
  ORG.address.line1,
  ORG.address.line2,
  `${ORG.address.city}, ${ORG.address.state}`,
  ORG.address.country,
];

/** Last substantive review of the published legal pages. */
export const POLICY_LAST_UPDATED = "21 September 2026";
