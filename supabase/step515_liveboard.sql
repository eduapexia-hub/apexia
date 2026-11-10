-- Apexia Step 515 (Sprint S1): Live Board + Auto-Intelligence foundation.
-- ADDITIVE ONLY. Safe to run once in Supabase SQL Editor / Management API.
-- Existing rows and RLS are untouched; new columns are nullable/defaulted.

-- 1) notifications_posts: live-board + highlight engine fields
alter table public.notifications_posts
  add column if not exists highlight_level text default 'normal'
    check (highlight_level in ('normal','big','mega')),
  add column if not exists highlight_until date,
  add column if not exists exam_slugs text[] default '{}',
  add column if not exists result_date date,
  add column if not exists feed_status text default 'official'
    check (feed_status in ('official','reported','auto')),
  add column if not exists priority_score int default 0;

create index if not exists idx_notices_live
  on public.notifications_posts (status, apply_last, exam_date, published_date desc);

-- 2) Auto-Intelligence source registry (Sprint S2 engine reads this)
create table if not exists public.sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text not null,
  kind text default 'portal' check (kind in ('portal','rss','gazette','press')),
  exams text[] default '{}',
  poll_minutes int default 30,
  enabled boolean default true,
  last_checked_at timestamptz,
  last_hash text,
  last_status text,
  created_at timestamptz default now());

-- 3) Engine inbox: fetched -> classified -> scored -> routed items
create table if not exists public.feed_items (
  id uuid primary key default gen_random_uuid(),
  source_id uuid references public.sources(id) on delete set null,
  source_url text not null,
  title text not null,
  body text,
  item_type text default 'Notification'
    check (item_type in ('Notification','Admit Card','Answer Key','Result','Rule Change','Syllabus','Current Affairs')),
  notification_no text,
  apply_start date, apply_last date, exam_date date, result_date date,
  published_date date,
  exam_slugs text[] default '{}',
  priority_score int default 0,
  tier int default 2 check (tier in (0,1,2)), -- 0 ignore, 1 auto-publish, 2 approve
  status text default 'draft'
    check (status in ('draft','published','ignored','merged','archived')),
  dedup_key text unique,
  raw jsonb,
  created_at timestamptz default now(),
  last_verified_at date);

create index if not exists idx_feed_route
  on public.feed_items (status, tier, priority_score desc, created_at desc);

-- 4) Student targeting spine (Sprint S5 uses; harmless now)
alter table public.profiles
  add column if not exists target_exams text[] default '{}',
  add column if not exists category text,
  add column if not exists dob date,
  add column if not exists email_pref text default 'digest'
    check (email_pref in ('instant','digest','weekly','none')),
  add column if not exists email_consent boolean default false,
  add column if not exists last_seen_at timestamptz;

-- 5) Email queue (Sprint S6 uses; harmless now)
create table if not exists public.email_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  email text not null,
  kind text default 'digest' check (kind in ('instant','digest','weekly')),
  subject text not null,
  body_html text not null,
  exam_slugs text[] default '{}',
  priority int default 0,
  status text default 'queued' check (status in ('queued','sent','failed','skipped')),
  created_at timestamptz default now(),
  sent_at timestamptz);

-- RLS: public may read only published feed items; writes stay owner-only
-- (same is_owner_admin pattern as step14_bridge_policies.sql).
alter table public.sources enable row level security;
alter table public.feed_items enable row level security;
alter table public.email_jobs enable row level security;

drop policy if exists feed_items_public_read on public.feed_items;
create policy feed_items_public_read on public.feed_items
  for select using (status = 'published');

drop policy if exists sources_owner_all on public.sources;
create policy sources_owner_all on public.sources
  for all using (public.is_owner_admin()) with check (public.is_owner_admin());

drop policy if exists feed_items_owner_all on public.feed_items;
create policy feed_items_owner_all on public.feed_items
  for all using (public.is_owner_admin()) with check (public.is_owner_admin());

drop policy if exists email_jobs_owner_all on public.email_jobs;
create policy email_jobs_owner_all on public.email_jobs
  for all using (public.is_owner_admin()) with check (public.is_owner_admin());
