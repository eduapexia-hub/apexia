-- Apexia Step 527: Email Lifeline storage (Sprint S6).
-- alert_email: the address a student gave at onboarding for exam alerts.
alter table public.profiles add column if not exists alert_email text;

-- mail_log: one row per attempted send. ref_key unique = dedup wall
-- (same item is never emailed twice to the same student). NO public read —
-- it contains email addresses. Counts are exposed via the RPC below only.
create table if not exists public.mail_log (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('instant','digest','test')),
  to_email text not null,
  subject text not null,
  ref_key text unique not null,
  status text not null default 'sent',
  created_at timestamptz not null default now()
);
alter table public.mail_log enable row level security;
-- (no policies: only service_role, used by the mail-lifeline Edge Function, can touch it)

create or replace function public.mail_sent_today()
returns integer language sql security definer set search_path = public as $$
  select count(*)::int from public.mail_log
  where status = 'sent' and created_at >= date_trunc('day', now());
$$;
grant execute on function public.mail_sent_today() to anon, authenticated;
