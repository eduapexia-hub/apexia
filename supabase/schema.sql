-- ============================================================
-- APEXIA · Supabase Production Schema v1  (run in Supabase → SQL Editor → New query → Run)
-- Design: content graph Exam → Stage → Syllabus → Subject → Chapter → Lesson → Question
-- Every official-fact table carries source + verification fields (Honesty System).
-- EN/BN/HI text columns built in from day 1. RLS enabled; public read of published rows,
-- writes only via service_role (Admin Studio server actions) — students write own progress.
-- ============================================================
create extension if not exists "pgcrypto";

create table if not exists public.exam_families (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  title_en text not null, title_bn text, title_hi text, icon text, sort int default 0,
  created_at timestamptz default now());

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  family_id uuid references public.exam_families(id),
  name_en text not null, name_bn text, name_hi text, body text, qualification text,
  exam_type text check (exam_type in ('FULL_PREP','SCREENING_PREP','INFO_ONLY')) default 'FULL_PREP',
  in_short_en text, in_short_bn text, in_short_hi text,
  status text default 'draft' check (status in ('draft','published','archived')),
  source_url text, notification_no text, published_date date, last_verified_at date, verified_by text,
  created_at timestamptz default now(), updated_at timestamptz default now());

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  name_en text not null, name_bn text, name_hi text, icon text, tagline_en text, sort int default 0);

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(), slug text not null,
  subject_id uuid references public.subjects(id) on delete cascade,
  title_en text not null, title_bn text, title_hi text, sort int default 0,
  unique(subject_id, slug));

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(), slug text not null,
  chapter_id uuid references public.chapters(id) on delete cascade,
  title_en text not null, title_bn text, title_hi text,
  in_short_en text, in_short_bn text, in_short_hi text,
  body_en text, body_bn text, body_hi text, -- structured JSON-as-text (sections) until rich editor ships
  is_free boolean default true, mins int default 10, sort int default 0,
  status text default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz default now(), unique(chapter_id, slug));

create table if not exists public.syllabus_map (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid references public.exams(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete cascade,
  chapter_id uuid references public.chapters(id) on delete cascade,
  weightage int, unique(exam_id, chapter_id));

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  q_en text not null, q_bn text, q_hi text,
  options_en jsonb not null, options_bn jsonb, options_hi jsonb,
  answer_idx int not null check (answer_idx between 0 and 3),
  why_en text not null, why_bn text, why_hi text,
  subject_id uuid references public.subjects(id), topic text,
  difficulty int default 1 check (difficulty between 1 and 3),
  source_type text default 'ORIGINAL' check (source_type in ('ORIGINAL','PYQ')),
  pyq_exam_id uuid references public.exams(id), pyq_year int, pyq_shift text,
  source_url text, status text default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz default now());
-- PYQ honesty constraint: a question may be PYQ only with exam + year
alter table public.questions add constraint questions_pyq_provenance
  check (source_type <> 'PYQ' or (pyq_exam_id is not null and pyq_year is not null));

create table if not exists public.tests (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  title_en text not null, title_bn text, exam_id uuid references public.exams(id),
  is_free boolean default true, minutes int not null, marks_per_q numeric default 1, negative numeric default 0.25,
  shuffle boolean default false, status text default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz default now());
create table if not exists public.test_questions (
  test_id uuid references public.tests(id) on delete cascade,
  question_id uuid references public.questions(id) on delete cascade,
  sort int default 0, primary key (test_id, question_id));

create table if not exists public.notifications_posts (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  exam_id uuid references public.exams(id), post_type text check (post_type in ('Notification','Admit Card','Answer Key','Result')),
  title_en text not null, title_bn text, body_en text,
  vacancy int, fee_text text, apply_start date, apply_last date, exam_date date,
  source_url text not null, -- NOT NULL = publish-block without source (enforced in Admin + API)
  notification_no text, published_date date not null, last_verified_at date not null,
  status text default 'draft' check (status in ('draft','published','archived')), created_at timestamptz default now());

create table if not exists public.current_affairs (
  id uuid primary key default gen_random_uuid(), ca_date date not null,
  category text not null, title_en text not null, title_bn text, title_hi text,
  points_en jsonb not null, why_en text, source_url text not null, source_name text,
  status text default 'draft' check (status in ('draft','published','archived')), created_at timestamptz default now());

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text, target_exam text, qualification text, lang text default 'en',
  role text default 'student' check (role in ('student','editor','admin','owner')),
  created_at timestamptz default now());
create table if not exists public.lesson_progress (
  user_id uuid references auth.users(id) on delete cascade, lesson_id uuid references public.lessons(id) on delete cascade,
  done_at timestamptz default now(), primary key (user_id, lesson_id));
create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade,
  test_id uuid references public.tests(id), score numeric, max_score numeric,
  answers jsonb, submitted_at timestamptz default now());
create table if not exists public.follows (
  user_id uuid references auth.users(id) on delete cascade, exam_id uuid references public.exams(id) on delete cascade,
  primary key (user_id, exam_id));
create table if not exists public.site_settings (key text primary key, value jsonb not null, updated_at timestamptz default now());
create table if not exists public.plans (
  id text primary key, name text not null, months int not null, price int not null, enabled boolean default true, sort int default 0);
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(), actor uuid, action text not null, entity text, entity_id text,
  detail jsonb, created_at timestamptz default now());

-- Row Level Security
alter table public.exams enable row level security;
alter table public.subjects enable row level security;
alter table public.chapters enable row level security;
alter table public.lessons enable row level security;
alter table public.questions enable row level security;
alter table public.tests enable row level security;
alter table public.notifications_posts enable row level security;
alter table public.current_affairs enable row level security;
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.attempts enable row level security;
alter table public.follows enable row level security;

create policy "public read published exams" on public.exams for select using (status='published');
create policy "public read subjects" on public.subjects for select using (true);
create policy "public read chapters" on public.chapters for select using (true);
create policy "public read published lessons" on public.lessons for select using (status='published');
create policy "public read published questions" on public.questions for select using (status='published');
create policy "public read published tests" on public.tests for select using (status='published');
create policy "public read published notices" on public.notifications_posts for select using (status='published');
create policy "public read published ca" on public.current_affairs for select using (status='published');
create policy "own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own progress" on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own attempts" on public.attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own follows" on public.follows for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- All content writes happen through service_role (Admin Studio server side), which bypasses RLS.
-- Seed plans (indicative, owner-editable, premium stays OFF until owner enables):
insert into public.plans (id,name,months,price,enabled,sort) values
 ('monthly','Monthly',1,99,true,1),('quarterly','Quarterly',3,249,true,2),
 ('half','Half-Yearly',6,399,true,3),('yearly','Yearly',12,599,true,4)
on conflict (id) do nothing;
