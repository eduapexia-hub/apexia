-- R-018 validation-only rate limiter.
-- Applied to apexia-b2f-validation (pvrkpqtajiitmogvorwz) only.
-- No production project is targeted by this migration.

create table public.push_rate_limits (
  bucket_key text primary key check (bucket_key ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 1),
  updated_at timestamptz not null default now()
);

create index push_rate_limits_window_idx
  on public.push_rate_limits (window_started_at);

alter table public.push_rate_limits enable row level security;
revoke all on table public.push_rate_limits from public, anon, authenticated, service_role;

create or replace function public.consume_push_rate_limit(
  p_bucket_key text,
  p_max_requests integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_count integer;
begin
  if p_bucket_key is null or p_bucket_key !~ '^[0-9a-f]{64}$'
     or p_max_requests is null or p_max_requests < 1 or p_max_requests > 1000
     or p_window_seconds is null or p_window_seconds < 10 or p_window_seconds > 3600 then
    raise exception 'invalid rate-limit arguments';
  end if;

  insert into public.push_rate_limits(bucket_key, window_started_at, request_count)
  values (p_bucket_key, now(), 1)
  on conflict (bucket_key) do update
    set window_started_at = case
          when public.push_rate_limits.window_started_at <= now() - make_interval(secs => p_window_seconds)
          then now()
          else public.push_rate_limits.window_started_at
        end,
        request_count = case
          when public.push_rate_limits.window_started_at <= now() - make_interval(secs => p_window_seconds)
          then 1
          else public.push_rate_limits.request_count + 1
        end,
        updated_at = now()
  returning request_count into v_count;

  delete from public.push_rate_limits
  where window_started_at < now() - interval '24 hours';

  return v_count <= p_max_requests;
end;
$$;

revoke all on function public.consume_push_rate_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.consume_push_rate_limit(text, integer, integer)
  to service_role;
