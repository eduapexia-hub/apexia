-- Apexia Step 531: Web Push subscriptions + send log (Sprint: Lightning Push).
-- Rows are written ONLY by the push-lifeline Edge Function (service_role).
-- RLS on, zero public policies: endpoints/keys never leak to the client.
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  endpoint text unique not null,
  subscription jsonb not null,
  targets text[] default '{}',
  alerts boolean default true,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  last_notified_at timestamptz
);
alter table public.push_subscriptions enable row level security;

create table if not exists public.push_log (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('news','reengage','deadline','test')),
  ref_key text unique not null,
  sent int default 0,
  created_at timestamptz not null default now()
);
alter table public.push_log enable row level security;

create or replace function public.push_sub_count()
returns integer language sql security definer set search_path = public as $$
  select count(*)::int from public.push_subscriptions where alerts;
$$;
grant execute on function public.push_sub_count() to anon, authenticated;
