-- Institutional platform additions. Run in the Supabase SQL editor.
-- Public pages do not depend on this file being applied yet.
-- Headquarters address: No. 17 Orisunbare Street.

create table if not exists public.public_enquiries (
  id uuid primary key default uuid_generate_v4(),
  kind text not null check (kind in ('general', 'volunteer', 'partnership', 'membership', 'feedback')),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.public_enquiries enable row level security;

drop policy if exists "public can submit enquiries" on public.public_enquiries;
create policy "public can submit enquiries"
  on public.public_enquiries
  for insert
  to anon, authenticated
  with check (consent = true and char_length(message) >= 10);

-- Staff read access is intentionally not granted to anon.
-- Add a select policy for admin roles after the role helper used in this project is confirmed.

create table if not exists public.institutional_calendar_items (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  schedule_label text not null,
  notes text,
  timezone text not null default 'Africa/Lagos',
  publication_status text not null default 'draft'
    check (publication_status in ('draft', 'pending_review', 'published', 'archived')),
  created_at timestamptz not null default now()
);

insert into public.institutional_calendar_items (title, schedule_label, notes, publication_status)
select * from (values
  ('Programme commencement, including Madrasah', '6 November 2026', 'Confirm the session before publishing.', 'pending_review'),
  ('ALIF orientation', '13–15 November 2026', 'Proposed orientation block.', 'pending_review'),
  ('Jumu''ah at Lambo', 'Weekly', 'Does not imply ALIF owns the masjid.', 'pending_review'),
  ('Community outreach', 'Second and fourth weeks monthly', 'Proposed rhythm.', 'pending_review'),
  ('Sisters'' Circle', 'Wednesday evenings', 'Open to sisters within and outside ALIF.', 'pending_review'),
  ('Dawrah / seminar', 'Once per semester; 31 May–1 June 2027 noted', 'Convocation-week date needs confirmation.', 'pending_review')
) as seed(title, schedule_label, notes, publication_status)
where not exists (
  select 1 from public.institutional_calendar_items existing where existing.title = seed.title
);
