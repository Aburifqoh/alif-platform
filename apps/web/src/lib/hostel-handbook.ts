export type HandbookSection = {
  id: string;
  title: string;
  blocks: { heading?: string; paragraphs?: string[]; bullets?: string[] }[];
};

export const HOSTEL_HANDBOOK: HandbookSection[] = [
  {
    id: "introduction",
    title: "Introduction and purpose",
    blocks: [
      {
        paragraphs: [
          "The Al-Ibaanah Islamic Foundation (ALIF) Hostel is a faith-centred residential community. It exists to give students and eligible residents a safe, modest, disciplined and spiritually conducive environment while they pursue academic and personal development.",
          "The Hostel seeks to strengthen Deen, beneficial Islamic knowledge, good character, academic responsibility, brotherhood and sisterhood, and responsible community living.",
          "The Foundation operates under the spiritual guidance of its Patron, Sheikh Abdulqaffar Oniwiridi, and maintains an Islamic ethos rooted in the Qur'an and authentic Sunnah as understood and practised by the Salaf al-Salih.",
          "Residency is a privilege. It is conditional on accepting and continuing to obey this Handbook, the Hostel policies, and regulations duly communicated by ALIF.",
          "Every prospective resident must read and understand these provisions before accepting accommodation and signing the Resident Acceptance Agreement.",
        ],
      },
    ],
  },
  {
    id: "ethos",
    title: "1. ALIF Hostel Islamic ethos",
    blocks: [
      {
        heading: "1.1 Foundational Islamic framework",
        paragraphs: [
          "The Hostel operates upon the Qur'an and authentic Sunnah according to the understanding and practice of the Salaf al-Salih. Residents are expected to respect and uphold this ethos in the Hostel and in ALIF activities.",
        ],
      },
      {
        heading: "1.2 Religious standards",
        paragraphs: [
          "Residents shall not promote, teach, organise or deliberately facilitate religious practices or teachings within the Hostel that contradict the established creed and methodology of ALIF. Residents are encouraged to seek clarification from recognised scholars or authorised leadership of the Foundation.",
        ],
      },
      {
        heading: "1.3 Religious programmes",
        paragraphs: [
          "Residents shall respect the religious programmes, lessons, study circles and other activities organised or approved by ALIF.",
        ],
      },
    ],
  },
  {
    id: "objectives",
    title: "2. Hostel objectives",
    blocks: [
      {
        bullets: [
          "Holistic growth: access to beneficial Islamic knowledge through Madrasah classes, study circles (halaqāt), lessons and other educational programmes, while supporting responsible academic development.",
          "Worship: an environment conducive to punctual worship, congregational prayer, Islamic learning, modesty, privacy and spiritual growth.",
          "Community: a safe and respectful residential community based on Islamic brotherhood and sisterhood, mutual assistance, good character, responsibility and peaceful coexistence.",
          "Academic responsibility: support for study, with discipline, quietness, and a healthy balance between academic and religious duties.",
        ],
      },
    ],
  },
  {
    id: "admission",
    title: "3. Admission, eligibility and residency",
    blocks: [
      {
        heading: "3.1 Eligibility",
        paragraphs: [
          "Admission is open to registered students of Kwara State University (KWASU), and to employed adults who satisfy the Hostel admission requirements and are approved by ALIF Management. Admission remains subject to availability, screening and approval.",
        ],
      },
      {
        heading: "3.2 Application and screening",
        bullets: [
          "Online application",
          "Interview and screening",
          "Completion and submission of the required hard-copy application form",
          "Emergency-contact and guarantor information",
          "Any additional information or documentation requested by management",
        ],
      },
      {
        heading: "3.3 Interview",
        paragraphs: [
          "Interview and screening are mandatory. Applicants within Ilorin or nearby locations attend physically at the designated ALIF location. Applicants residing sufficiently far away may request a remote interview, subject to prior approval. Being far away does not automatically exempt an applicant.",
        ],
      },
      {
        heading: "3.4 Admission approval",
        paragraphs: [
          "Final admission approval is determined by the ALIF Management Board. Submission of an application or completion of an interview is not automatic admission.",
        ],
      },
      {
        heading: "3.5 Duration",
        paragraphs: [
          "Residency is granted for one academic session and may be renewed annually, subject to continued eligibility, good disciplinary standing, availability, compliance with Hostel rules, and approval by ALIF Management.",
        ],
      },
      {
        heading: "3.6 Room occupancy",
        paragraphs: [
          "Standard room occupancy is a minimum of 2 residents and a maximum of 4. Any variation requires official approval from management.",
        ],
      },
      {
        heading: "3.7 Room allocation",
        paragraphs: [
          "Rooms and bedspaces are allocated by ALIF Management. Residents shall not exchange rooms without approval, transfer an assigned space, allow an unauthorised person to occupy it, or sublet or rent out a room or bedspace.",
        ],
      },
    ],
  },
  {
    id: "religious-conduct",
    title: "4. Religious and spiritual conduct",
    blocks: [
      {
        heading: "4.1 Mandatory Foundation programmes",
        paragraphs: [
          "Attendance at Foundation programmes designated as compulsory is mandatory, including scheduled Madrasah classes, weekend Ḥalaqāt, and other officially designated ALIF educational or religious programmes.",
        ],
      },
      {
        heading: "4.2 Excused absence",
        paragraphs: [
          "Absence may be approved for medical emergencies, academic obligations, family emergencies, or other circumstances approved by management. Residents should obtain permission before missing a compulsory programme whenever reasonably possible. Unexcused or repeated absence may result in disciplinary action.",
        ],
      },
      {
        heading: "4.3 Congregational prayer — male residents",
        paragraphs: [
          "Male residents are required to attend the five daily congregational prayers at the designated mosque, and to be present by the iqāmah. Failure to attend without a valid Sharīʿah-sanctioned excuse may constitute a disciplinary violation.",
        ],
      },
      {
        heading: "4.4 Prayer discipline — female residents",
        paragraphs: [
          "Female residents are required to observe the five daily prayers punctually in their designated prayer areas or rooms, except during Sharīʿah-sanctioned exemptions.",
        ],
      },
    ],
  },
  {
    id: "conduct",
    title: "5. General conduct and morality",
    blocks: [
      {
        heading: "5.1 Islamic character",
        paragraphs: [
          "All residents must uphold Islamic manners, modesty, honesty, respect, responsibility and good character.",
        ],
      },
      {
        heading: "5.2 Prohibited conduct",
        bullets: [
          "Alcohol and intoxicants",
          "Illicit drugs",
          "Smoking and vaping",
          "Gambling",
          "Pornographic or sexually explicit material",
          "Indecent or immoral conduct",
          "Free mixing between non-mahram men and women",
          "Unauthorised seclusion between non-mahram persons",
          "Fighting or intimidation",
          "Theft",
          "Vandalism",
          "Harassment",
          "Threats or abuse",
          "Any other conduct prohibited by applicable law or the established standards of the Foundation",
        ],
      },
      {
        heading: "5.3 Respect and safety",
        paragraphs: [
          "Residents must treat fellow residents, hostel staff, management, visitors and members of the wider ALIF community with respect and courtesy.",
        ],
      },
      {
        heading: "5.4 Zero-tolerance conduct",
        paragraphs: [
          "The following may result in immediate disciplinary action, including termination of residency: physical assault; serious bullying or intimidation; sexual harassment; theft; deliberate serious property damage; possession or distribution of illicit substances; possession of weapons for unlawful or dangerous purposes; serious immoral conduct; criminal activity; or any conduct presenting a serious threat to the safety or welfare of residents.",
        ],
      },
    ],
  },
  {
    id: "university",
    title: "6. Compliance with university and applicable rules",
    blocks: [
      {
        paragraphs: [
          "KWASU student residents are expected to comply with applicable KWASU rules. A serious breach of university rules may also constitute a breach of the ALIF Hostel Code of Conduct where it is relevant to residency or conduct. Residents are responsible for knowing the applicable university regulations.",
        ],
      },
    ],
  },
  {
    id: "dress",
    title: "7. Dress code, modesty and gender interaction",
    blocks: [
      {
        heading: "7.1 General modesty",
        paragraphs: [
          "Residents and visitors must observe appropriate Islamic standards of modesty.",
        ],
      },
      {
        heading: "7.2 Female dress",
        paragraphs: [
          "In public and common areas, female residents and female visitors must wear proper Hijab that covers the required parts of the body; is opaque; is loose and non-form-fitting; is modest and not deliberately attention-seeking; is not perfumed when worn in public; does not imitate distinctive male attire; does not imitate distinctive religious clothing of non-Muslims; and is not worn as a garment of fame, vanity or excessive display.",
        ],
      },
      {
        heading: "7.3 Male dress",
        paragraphs: [
          "Male residents and male visitors must maintain proper Islamic modesty. At minimum, the area between the navel and knees must remain covered. Going shirtless in public or common areas is prohibited. Very tight or revealing clothing is prohibited. Clothing that unnecessarily exposes the chest is prohibited.",
        ],
      },
      {
        heading: "7.4 Gender interaction",
        paragraphs: [
          "Male and female residential areas remain separate. Residents shall not enter, visit or remain in residential areas designated for the opposite sex except where expressly authorised for a legitimate administrative, maintenance or emergency purpose. Necessary communication between non-mahrams must remain within appropriate boundaries and designated areas.",
        ],
      },
    ],
  },
  {
    id: "visitors",
    title: "8. Visitors",
    blocks: [
      {
        bullets: [
          "Residents may receive same-gender visitors only.",
          "Visitors are permitted only during visiting hours designated by Hostel Management. Management may modify those hours.",
          "The host resident is responsible for the visitor observing Hostel rules, maintaining appropriate dress and conduct, not disturbing others, not damaging property, and complying with staff instructions.",
          "Visitors may access only areas authorised by management.",
          "Overnight visitors are prohibited unless expressly authorised by ALIF Management in exceptional circumstances.",
          "A visitor's violation may result in disciplinary action against the resident who hosted or facilitated the visit. Management may require a visitor to leave immediately where necessary.",
        ],
      },
    ],
  },
  {
    id: "curfew",
    title: "9. Curfew, movement and overnight absence",
    blocks: [
      {
        paragraphs: [
          "The standard daily curfew is 9:00 PM for female residents and 10:30 PM for male residents. The Hostel gate is secured at the applicable curfew time.",
          "Management may approve an exception for legitimate and exceptional circumstances, particularly medical emergencies, family emergencies, or other circumstances expressly approved. Routine night classes, night employment or similar activities shall not ordinarily justify late return.",
          "Residents must sleep in the Hostel unless overnight absence has been permitted in advance. The resident must state the reason, expected departure, expected return, and any other information reasonably requested. Where prior permission is genuinely impossible because of an emergency, management must be notified as soon as reasonably practicable. Unauthorised overnight absence may result in disciplinary action.",
        ],
      },
    ],
  },
  {
    id: "media",
    title: "10. Media, noise and quiet hours",
    blocks: [
      {
        paragraphs: [
          "Quiet hours are observed daily from 10:00 PM to 7:00 AM. Music, movies, entertainment or other activities that violate the Islamic ethos of the Hostel or disturb other residents are prohibited. Phones, speakers, televisions, computers and other devices must be used responsibly and at reasonable volumes.",
        ],
      },
    ],
  },
  {
    id: "rooms",
    title: "11. Rooms, cleaning and maintenance",
    blocks: [
      {
        bullets: [
          "Each resident receives the assigned room or space in a recorded condition. A Room Inventory/Condition Form is completed at check-in.",
          "Residents are financially responsible for damage they personally cause beyond normal wear and tear. Where responsibility for shared room property cannot reasonably be identified, the cost may be apportioned among the occupants.",
          "Residents clean their rooms, maintain their immediate frontage, dispose of waste properly, keep shared facilities clean, and join the mandatory weekly cleaning roster for communal areas.",
          "Waste goes only in designated bins or locations.",
          "Every resident provides a spare room key for controlled emergency or maintenance access. Keys shall not be duplicated or transferred without authorisation.",
          "Unauthorised alterations, installations, drilling, wiring, painting or structural changes are prohibited.",
        ],
      },
    ],
  },
  {
    id: "utilities",
    title: "12. Utilities and electrical safety",
    blocks: [
      {
        paragraphs: [
          "Residents must not tamper with electrical fittings, meters, wiring, generators, switches, distribution systems or other utility infrastructure. Electrical faults must be reported immediately. Residents must not operate, modify or interfere with generators or other restricted equipment unless authorised. Repair costs arising from general-use equipment failure shall be apportioned fairly where management determines that residents are collectively responsible.",
        ],
      },
    ],
  },
  {
    id: "prohibited-items",
    title: "13. Prohibited items and activities",
    blocks: [
      {
        bullets: [
          "Alcohol, tobacco, e-cigarettes and vaping devices, illicit drugs, unlawful controlled substances, intoxicants, and recreational misuse of prescription medication. Lawfully prescribed medication is permitted when used as medically directed.",
          "Possession, viewing, production or distribution of pornographic or sexually explicit material.",
          "All forms of gambling and betting for money or other material gain.",
          "Weapons and dangerous devices, including firearms and explosives. Ordinary household or personal items are not prohibited merely because they could theoretically cause harm, unless possessed or used as a weapon or otherwise prohibited by management or law.",
          "Management may prohibit any activity, material or item that presents a legitimate safety risk or seriously conflicts with the religious and residential standards of the Hostel.",
        ],
      },
    ],
  },
  {
    id: "safety",
    title: "14. Safety and emergency preparedness",
    blocks: [
      {
        paragraphs: [
          "Residents are encouraged to confidentially disclose to designated management any medical condition, severe allergy or critical medication relevant in an emergency. Such information is used only for safety and emergency preparedness.",
          "Emergency contact information shall be available to residents. First-aid supplies and fire extinguishers shall be maintained. Residents must not tamper with, misuse or obstruct fire-safety equipment. Open flames such as candles and incense burners are prohibited in rooms unless specifically authorised. Overloading sockets or using unsafe electrical connections is prohibited.",
        ],
      },
    ],
  },
  {
    id: "fees",
    title: "15. Hostel fees, cancellation and refund policy",
    blocks: [
      {
        paragraphs: [
          "This section forms part of the Resident Agreement. Applicants must read it before accepting the Hostel Rules and before paying.",
        ],
      },
      {
        heading: "15.1–15.4 Fees and confirmation",
        bullets: [
          "The applicable fee is communicated during admission. Payment is made only through the official channel authorised by ALIF Management.",
          "ALIF Hostel does not require a separate security deposit. This does not remove a resident's duty to pay for damage or loss they cause.",
          "Approved applicants must pay within the deadline specified by management. Failure to pay may cancel the offer and allow the space to be reallocated.",
          "Payment alone is not final confirmation. Accommodation is secured only after admission approval, full payment, payment verification and official room allocation.",
        ],
      },
      {
        heading: "15.5 Cancellation before occupancy",
        paragraphs: [
          "If an applicant has paid and then decides not to take up the accommodation before occupying the Hostel, the space remains available for reallocation. A refund is not immediately due. Any refund is considered only after the vacated accommodation has been successfully rented to another eligible applicant. Where the space is re-rented, the former applicant may be eligible for a refund of the applicable amount under the Foundation's processing arrangements. The accommodation was reserved and may have prevented another applicant from securing it.",
        ],
      },
      {
        heading: "15.6–15.10 Withdrawal, cancellation and refunds",
        bullets: [
          "Once occupancy has begun, voluntary withdrawal shall not ordinarily qualify for a refund of the remaining period.",
          "Where ALIF cancels an approved arrangement for reasons not attributable to the resident, the resident receives a full refund of the accommodation fee paid for the affected accommodation, subject to verification and payment-processing considerations.",
          "Where residency is terminated for serious misconduct, gross violation of Hostel rules, criminal activity, or other grounds warranting immediate termination, no refund of the accommodation fee is due. This does not remove liability for outstanding charges or damages.",
          "Where a refund applies, the resident must follow the official refund procedure. Refunds are processed only after the relevant conditions are verified.",
          "Residents shall not deduct, withhold, transfer or offset Hostel fees against alleged refunds, damages or other claims without written approval from management.",
        ],
      },
    ],
  },
  {
    id: "onboarding",
    title: "16. Onboarding and residency requirements",
    blocks: [
      {
        bullets: [
          "All new residents must attend the mandatory ALIF Hostel orientation.",
          "Check-in is permitted only after admission approval, full payment, payment confirmation, room allocation, and completion of required acceptance documentation.",
          "Every resident must sign the Resident Acceptance Agreement before or at check-in.",
        ],
      },
    ],
  },
  {
    id: "discipline",
    title: "17. Disciplinary procedure",
    blocks: [
      {
        paragraphs: [
          "Ordinary violations use a three-strike system. Serious violations may attract stronger sanctions immediately.",
        ],
        bullets: [
          "Strike 1: a formal warning may be issued and recorded. Management may require corrective action.",
          "Strike 2: a final written warning may be issued. Further sanctions may include fines where applicable, temporary restriction of privileges, increased monitoring, mandatory corrective measures, or other appropriate action.",
          "Strike 3: repeated ordinary violations may result in termination of residency and eviction.",
        ],
      },
      {
        paragraphs: [
          "The three-strike process does not prevent immediate suspension or termination for theft, physical violence, serious harassment, sexual misconduct or harassment, illicit drugs, weapons, serious immoral conduct, criminal activity, deliberate serious property damage, or conduct posing a serious threat to residents or the Hostel.",
          "The ALIF Management Board has authority over disciplinary decisions, including serious sanctions and termination. A resident may submit a written appeal within seven (7) days of the decision, through the official channel designated by management.",
        ],
      },
    ],
  },
  {
    id: "inspection",
    title: "18. Inspection, security and management access",
    blocks: [
      {
        paragraphs: [
          "Management may inspect rooms with reasonable notice for legitimate administrative, maintenance, safety or compliance purposes. Immediate access may be made in an emergency, where there is credible suspicion of a serious violation, a serious safety concern, or where immediate access is reasonably necessary to protect persons or property. Inspections shall be conducted as reasonably and respectfully as circumstances permit. Where prohibited items are discovered, management may secure or confiscate them and may report suspected unlawful activity to the relevant authorities.",
        ],
      },
    ],
  },
  {
    id: "reporting",
    title: "19. Reporting and resident support",
    blocks: [
      {
        paragraphs: [
          "Residents are encouraged to report safety concerns, serious rule violations, harassment, abuse, theft, property damage, medical emergencies and other matters requiring management intervention. Where reasonably possible, reports are handled confidentially. ALIF may provide or facilitate access to appropriate support, counselling, health, educational or welfare resources where available.",
        ],
      },
    ],
  },
  {
    id: "exit",
    title: "20. Exit, clearance and vacating",
    blocks: [
      {
        paragraphs: [
          "When residency expires or is terminated, the resident must vacate by the required date; return all keys and Hostel property; remove personal belongings; clean the room and assigned space; take part in the room inspection; settle outstanding financial obligations; pay for confirmed damages attributable to the resident; complete clearance; and return any other ALIF property. Belongings left after the clearance period may be handled under the Hostel abandoned-property procedure.",
        ],
      },
    ],
  },
  {
    id: "authority",
    title: "21. Management authority and amendment of regulations",
    blocks: [
      {
        paragraphs: [
          "The ALIF Management Board may introduce, amend, suspend or repeal Hostel rules where reasonably necessary for administration, safety, welfare, efficiency, or the Foundation's objectives. All rules and amendments shall remain consistent with Islam and shall not knowingly contravene the Qur'an and authentic Sunnah according to the understanding and practice of the Salaf al-Salih. Material amendments are officially communicated and take effect from the date specified by management. Residents, staff, officers and relevant persons under Hostel authority shall comply with duly issued regulations applicable to them.",
        ],
      },
    ],
  },
  {
    id: "acceptance",
    title: "22. Resident acceptance and attestation",
    blocks: [
      {
        paragraphs: [
          "By accepting accommodation, the resident confirms that they have read this Handbook; have had opportunity to seek clarification; accept the religious, behavioural, academic, residential, financial, disciplinary and security requirements; have read Section 15 before payment; understand that payment and accommodation are subject to these terms; agree to abide by the rules; understand that violation may lead to disciplinary action including termination; confirm that admission information is accurate; and accept that continued residency is conditional on continued compliance.",
          "Do not sign the acceptance until you have read the Handbook, especially the sections on fees, cancellation, refunds, disciplinary action, curfew, religious programmes, room allocation and termination. Questions should go to ALIF Management before signing and before payment.",
        ],
      },
    ],
  },
];
