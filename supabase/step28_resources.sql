-- Apexia STEP 28 — Resources table + secure Storage bucket (APPLIED LIVE 2026-11-07 via Management API).
-- Architecture: public bucket for reading published files; writes ONLY by owner/admin session
-- (public.is_owner_admin()). Browser code uses the publishable key + owner auth — never a secret key.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resources','resources',true,20971520,ARRAY['application/pdf','image/png','image/jpeg','image/webp'])
on conflict (id) do update set public=true, file_size_limit=20971520;

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  file_url text not null,
  storage_path text,
  file_kind text not null default 'PDF',
  subject text,
  exam_slug text,
  is_premium boolean not null default false,
  status text not null default 'published' check (status in ('draft','published')),
  created_at timestamptz not null default now()
);
alter table public.resources enable row level security;
drop policy if exists resources_public_read on public.resources;
create policy resources_public_read on public.resources for select using (status='published' or public.is_owner_admin());
drop policy if exists resources_owner_write on public.resources;
create policy resources_owner_write on public.resources for all using (public.is_owner_admin()) with check (public.is_owner_admin());

drop policy if exists resources_storage_read on storage.objects;
create policy resources_storage_read on storage.objects for select using (bucket_id='resources');
drop policy if exists resources_storage_write on storage.objects;
create policy resources_storage_write on storage.objects for insert with check (bucket_id='resources' and public.is_owner_admin());
drop policy if exists resources_storage_update on storage.objects;
create policy resources_storage_update on storage.objects for update using (bucket_id='resources' and public.is_owner_admin());
drop policy if exists resources_storage_delete on storage.objects;
create policy resources_storage_delete on storage.objects for delete using (bucket_id='resources' and public.is_owner_admin());
-- VERIFIED LIVE: anon REST read 200 (published only), anon insert 401, anon storage upload blocked.
