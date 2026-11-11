-- ============================================================
-- APEXIA · Step 579 — syllabus_map v2 (Architecture Directive Step 4)
-- ADDITIVE + IDEMPOTENT. No table is dropped, no row is deleted, the
-- original uuid FK columns (exam_id/subject_id/chapter_id/weightage)
-- remain untouched for backward compatibility.
-- New slug-based columns are the stable references to the Git-versioned
-- universe content (subject/chapter(unit) slugs), so one lesson set is
-- shared by many exams without duplication.
-- Run via Supabase Management API / SQL editor. Safe to run twice.
-- ============================================================

alter table public.syllabus_map add column if not exists requirement_key text;
alter table public.syllabus_map add column if not exists exam_slug text;
alter table public.syllabus_map add column if not exists subject_slug text;
alter table public.syllabus_map add column if not exists chapter_slug text;
alter table public.syllabus_map add column if not exists priority text
  check (priority in ('must','important','advanced'));
alter table public.syllabus_map add column if not exists coverage text
  check (coverage in ('full','partial','unique','shared')) default 'partial';
alter table public.syllabus_map add column if not exists depth_note text;
alter table public.syllabus_map add column if not exists source_ref text;
alter table public.syllabus_map add column if not exists verification_status text
  check (verification_status in ('verified','provisional','historical')) default 'provisional';
alter table public.syllabus_map add column if not exists verified_on date;
alter table public.syllabus_map add column if not exists syllabus_version text default '2026-cycle';
alter table public.syllabus_map add column if not exists status text
  check (status in ('draft','published','archived','superseded')) default 'draft';
alter table public.syllabus_map add column if not exists updated_by uuid;
alter table public.syllabus_map add column if not exists created_at timestamptz default now();
alter table public.syllabus_map add column if not exists updated_at timestamptz default now();

create unique index if not exists syllabus_map_requirement_key_uidx
  on public.syllabus_map (requirement_key) where requirement_key is not null;
create unique index if not exists syllabus_map_exam_subject_chapter_uidx
  on public.syllabus_map (exam_slug, subject_slug, chapter_slug)
  where exam_slug is not null;
create index if not exists syllabus_map_exam_status_idx
  on public.syllabus_map (exam_slug, status);
create index if not exists syllabus_map_chapter_idx
  on public.syllabus_map (subject_slug, chapter_slug);

-- RLS (table already has RLS enabled since Step 14): the world may read
-- PUBLISHED mappings (needed for the build-time static export with the
-- public publishable key); only owner/admin may write. Never weakened.
alter table public.syllabus_map enable row level security;
drop policy if exists "public read published syllabus_map" on public.syllabus_map;
create policy "public read published syllabus_map" on public.syllabus_map
  for select using (status = 'published');
drop policy if exists "owner write syllabus_map" on public.syllabus_map;
create policy "owner write syllabus_map" on public.syllabus_map
  for all using (public.is_owner_admin()) with check (public.is_owner_admin());

-- updated_at touch trigger (additive)
create or replace function public.touch_syllabus_map() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists syllabus_map_touch on public.syllabus_map;
create trigger syllabus_map_touch before update on public.syllabus_map
  for each row execute function public.touch_syllabus_map();
