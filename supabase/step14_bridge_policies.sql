-- ============================================================
-- APEXIA · Step 14 Live Bridge — RLS LOCK-DOWN MIGRATION
-- Run ONCE in Supabase → SQL Editor → New query → Run (or via Management API).
-- WHY: site_settings / plans / audit_logs were created in schema.sql BEFORE
-- RLS was enabled on them, so the public publishable key can currently write
-- them. This migration closes that: the whole world may READ, only a signed-in
-- owner/admin (profiles.role) may WRITE. Idempotent — safe to run twice.
-- AFTER RUNNING: sign in once at /login (or /admin owner panel) with the owner
-- email, then promote that account with the snippet at the bottom of this file.
-- ============================================================

-- 1) Enable RLS on the three tables schema.sql missed
alter table public.site_settings enable row level security;
alter table public.plans enable row level security;
alter table public.audit_logs enable row level security;
-- (test_questions & syllabus_map join tables too — no direct public access needed)
alter table public.test_questions enable row level security;
alter table public.syllabus_map enable row level security;

-- 2) Helper: is the current signed-in user an owner/admin?
-- SECURITY DEFINER so policy checks never recurse into profiles RLS.
create or replace function public.is_owner_admin()
returns boolean language sql security definer set search_path = public stable as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('owner','admin')
  );
$$;

-- 3) site_settings: everyone reads (homepage announcement/theme), owners write
drop policy if exists "public read settings" on public.site_settings;
create policy "public read settings" on public.site_settings for select using (true);
drop policy if exists "owner write settings" on public.site_settings;
create policy "owner write settings" on public.site_settings for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());

-- 4) plans: everyone reads (pricing display), owners write (prices stay owner-controlled)
drop policy if exists "public read plans" on public.plans;
create policy "public read plans" on public.plans for select using (true);
drop policy if exists "owner write plans" on public.plans;
create policy "owner write plans" on public.plans for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());

-- 5) audit_logs: owners append + read; nobody else touches the trail
drop policy if exists "owner audit insert" on public.audit_logs;
create policy "owner audit insert" on public.audit_logs for insert
  with check (public.is_owner_admin());
drop policy if exists "owner audit read" on public.audit_logs;
create policy "owner audit read" on public.audit_logs for select
  using (public.is_owner_admin());

-- 6) Content tables: keep public read of PUBLISHED rows (already in schema.sql),
--    add owner/admin full write so the Admin Studio can add/edit/delete live.
drop policy if exists "owner write exam_families" on public.exam_families;
create policy "owner write exam_families" on public.exam_families for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
alter table public.exam_families enable row level security;
drop policy if exists "public read families" on public.exam_families;
create policy "public read families" on public.exam_families for select using (true);

drop policy if exists "owner write exams" on public.exams;
create policy "owner write exams" on public.exams for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
drop policy if exists "owner write subjects" on public.subjects;
create policy "owner write subjects" on public.subjects for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
drop policy if exists "owner write chapters" on public.chapters;
create policy "owner write chapters" on public.chapters for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
alter table public.chapters enable row level security;
drop policy if exists "owner write lessons" on public.lessons;
create policy "owner write lessons" on public.lessons for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
drop policy if exists "owner write questions" on public.questions;
create policy "owner write questions" on public.questions for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
drop policy if exists "owner write tests" on public.tests;
create policy "owner write tests" on public.tests for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
drop policy if exists "owner write notices" on public.notifications_posts;
create policy "owner write notices" on public.notifications_posts for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
drop policy if exists "owner write ca" on public.current_affairs;
create policy "owner write ca" on public.current_affairs for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
drop policy if exists "owner write test_questions" on public.test_questions;
create policy "owner write test_questions" on public.test_questions for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());
drop policy if exists "owner write syllabus_map" on public.syllabus_map;
create policy "owner write syllabus_map" on public.syllabus_map for all
  using (public.is_owner_admin()) with check (public.is_owner_admin());

-- 7) Auto-create a student profile row for every new signed-in user,
--    so the owner account exists in profiles the moment it first logs in.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), 'student')
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users for each row execute function public.handle_new_user();

-- ============================================================
-- 8) ONE-TIME OWNER PROMOTION (run after the owner's first magic-link login;
--    replace the email with the owner's real login email):
--
-- update public.profiles set role = 'owner'
-- where id = (select id from auth.users where email = 'OWNER@EXAMPLE.COM');
--
-- Verify afterwards:
--   select email, role from auth.users u join public.profiles p on p.id = u.id;
-- From that moment, Admin "Publish to Live" writes pass RLS only for that
-- account; the public publishable key becomes read-only everywhere. ✅
-- ============================================================
