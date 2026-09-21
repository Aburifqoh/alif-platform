-- ================================================================
-- ALIF — Programmes Seed Data
-- Run once in Supabase SQL editor. Safe to re-run (upsert on slug).
-- Replaces the former /api/seed-programmes endpoint and the
-- client-side seeding effect that ran on every homepage visit.
-- ================================================================

INSERT INTO public.alif_programmes
  (title, slug, description, category, icon_name, is_active, sort_order)
VALUES
  ('Islamic Education', 'islamic-education', 'Aqeedah · Fiqh · Hadith · Tafseer · Seerah', 'Education', 'BookOpen',      true, 10),
  ('Qur''an & Tajweed', 'quran-tajweed',     'Recitation · Memorisation · Hifdh · Tajweed rules', 'Education', 'Book',   true, 20),
  ('Arabic Language',   'arabic-language',   'Vocabulary · Grammar · Speaking · Writing', 'Education', 'GraduationCap', true, 30),
  ('Youth Programs',    'youth-programs',    'Mentorship · Leadership · Character development', 'Youth', 'Users',       true, 40),
  ('Da''wah',           'dawah',             'Lectures · Outreach · Friday Khutbah · Seminars', 'Da''wah', 'Mic',       true, 50),
  ('Welfare Services',  'welfare-services',  'Emergency aid · Scholarships · Medical support', 'Welfare', 'HandHeart',  true, 60),
  ('Hostel Management', 'hostel-management', 'Accommodation · Structured life · Discipline', 'Community', 'Globe',      true, 70),
  ('Competitions',      'competitions',      'Qur''an · Tajweed · Arabic · Islamic Quiz', 'Community', 'Award',         true, 80)
ON CONFLICT (slug) DO UPDATE SET
  title       = EXCLUDED.title,
  description = EXCLUDED.description,
  category    = EXCLUDED.category,
  icon_name   = EXCLUDED.icon_name,
  is_active   = EXCLUDED.is_active,
  sort_order  = EXCLUDED.sort_order;
