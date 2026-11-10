-- Apexia Step 532: Students register support.
-- Approximate signup area (city/region from IP — coarse, no GPS) + optional
-- self-chosen district. Owner-only full read for the Admin Students register.
alter table public.profiles add column if not exists signup_city text;
alter table public.profiles add column if not exists signup_region text;
alter table public.profiles add column if not exists district text;
drop policy if exists "owner reads all profiles" on public.profiles;
create policy "owner reads all profiles" on public.profiles for select using (public.is_owner_admin());
