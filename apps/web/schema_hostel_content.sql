-- ================================================================
-- ALIF — Hostel procedure wording and extra application fields
-- Run once in the Supabase SQL editor after schema.sql.
-- Safe to re-run.
--
-- Address: headquarters is No. 17 Orisunbare Street.
-- ================================================================

ALTER TABLE public.hostel_applications
  ADD COLUMN IF NOT EXISTS matric_number TEXT,
  ADD COLUMN IF NOT EXISTS department TEXT,
  ADD COLUMN IF NOT EXISTS level TEXT,
  ADD COLUMN IF NOT EXISTS permanent_address TEXT,
  ADD COLUMN IF NOT EXISTS current_address TEXT,
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS marital_status TEXT,
  ADD COLUMN IF NOT EXISTS medical_notes TEXT,
  ADD COLUMN IF NOT EXISTS tenant_status TEXT,
  ADD COLUMN IF NOT EXISTS previous_room_number TEXT,
  ADD COLUMN IF NOT EXISTS applicant_message TEXT,
  ADD COLUMN IF NOT EXISTS accepted_rules BOOLEAN DEFAULT false;

UPDATE public.hostel_application_steps SET
  title = 'Read and Understand Requirements',
  description = 'Read the hostel requirements, rules, regulations and conditions of accommodation. Only applicants who agree to abide by these requirements should proceed.',
  sort_order = 10,
  is_active = true
WHERE step_number = 1;

UPDATE public.hostel_application_steps SET
  title = 'Online Form Submission',
  description = 'Complete and submit the online application. The form is an initial application, attestation and registration reference. Submission does not guarantee accommodation.',
  sort_order = 20,
  is_active = true
WHERE step_number = 2;

UPDATE public.hostel_application_steps SET
  title = 'Interview & Screening — Mandatory',
  description = 'Every prospective tenant must be interviewed and screened. Applicants in or near Ilorin attend in person at ALIF Headquarters, Asa Dam, Ilorin / Masjid Al-Waheed. Applicants who genuinely cannot attend may request a remote interview, subject to prior approval. Being far away does not automatically exempt anyone.',
  sort_order = 30,
  is_active = true
WHERE step_number = 3;

UPDATE public.hostel_application_steps SET
  title = 'Hard-Copy Application Form',
  description = 'Applicants attending a physical interview receive the hard-copy form during the interview, complete it truthfully, and submit it with any required documents. Remote applicants follow management instructions for the hard-copy form.',
  sort_order = 40,
  is_active = true
WHERE step_number = 4;

UPDATE public.hostel_application_steps SET
  title = 'Screening Outcome & Approval',
  description = 'ALIF Management decides eligibility. Completing the application and interview is not automatic approval. Only approved applicants are instructed to proceed to payment.',
  sort_order = 50,
  is_active = true
WHERE step_number = 5;

UPDATE public.hostel_application_steps SET
  title = 'Hostel Fee Payment',
  description = 'After approval and official payment instructions, pay the prescribed fee in full, within the stipulated period, and only through the official channel. Do not pay unless management has instructed you.',
  sort_order = 60,
  is_active = true
WHERE step_number = 6;

UPDATE public.hostel_application_steps SET
  title = 'Official Payment Receipt',
  description = 'Immediately after payment, obtain and keep an official ALIF payment receipt as proof of payment.',
  sort_order = 70,
  is_active = true
WHERE step_number = 7;

UPDATE public.hostel_application_steps SET
  title = 'Confirmation & Room Allocation',
  description = 'Accommodation is confirmed only after payment is verified. The room is then allocated according to availability. Payment alone does not permit move-in.',
  sort_order = 80,
  is_active = true
WHERE step_number = 8;

UPDATE public.hostel_application_steps SET
  title = 'Joining the Designated WhatsApp Group',
  description = 'After payment is confirmed, the tenant is added to the designated ALIF Hostel WhatsApp group for announcements, rules and updates.',
  sort_order = 90,
  is_active = true
WHERE step_number = 9;

UPDATE public.hostel_settings SET
  contact_phone_1 = COALESCE(contact_phone_1, '0701 772 1666'),
  contact_phone_2 = COALESCE(contact_phone_2, '0810 001 5106'),
  updated_at = NOW()
WHERE id IS NOT NULL;
