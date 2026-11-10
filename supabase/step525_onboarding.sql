-- Apexia Step 525: target-exam onboarding columns on profiles.
-- Powers per-target dashboards + the S6 email lifeline (instant alerts by
-- target_exams + applicant_category + email preferences). RLS unchanged:
-- the existing "own profile" policy already covers these columns.
alter table public.profiles add column if not exists target_exams text[] default '{}';
alter table public.profiles add column if not exists applicant_category text;
alter table public.profiles add column if not exists email_alerts boolean default true;
alter table public.profiles add column if not exists email_digest boolean default true;
alter table public.profiles add column if not exists onboarded_at timestamptz;
