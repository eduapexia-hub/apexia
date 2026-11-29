# R-018 — Validation-first public push hardening proposal

**Status:** IMPLEMENTATION DRAFT — NOT APPLIED TO ANY SUPABASE PROJECT  
**Date:** 2026-11-29 (Asia/Kolkata)  
**Code branch:** `senior/b2f-r018-hardening-2026-11-29`  
**Parent candidate:** PR #12 at `e5214702397edeb8da295342fd034efb7231cd7d`  
**Scope:** `push-lifeline` public subscribe, heartbeat and unsubscribe paths only.

## 1. Evidence and problem

Session 44's read-only production source review found:
- public `subscribe` and `heartbeat` modes run with `verify_jwt=false` and write through a service-role client;
- request JSON is parsed without an explicit body-size limit;
- subscription endpoints are not restricted to known HTTPS Web Push services;
- there is no function-level atomic rate limiter;
- heartbeat accepts an endpoint string without checking the stored subscription key material;
- there is no explicit unsubscribe mode.

The current validation project has no deployed Edge Functions. The production deployed function remains untouched. This branch is source-only and is not a deployment.

## 2. Candidate code changes

1. Bound all requests to 8 KiB, require POST + JSON, reject malformed/non-object JSON.
2. Validate subscription endpoint HTTPS scheme, known Web Push provider hostname, port, credentials and maximum length.
3. Validate Web Push key material and cap/normalise targets (maximum 12).
4. Rate-limit public operations atomically through a server-only database RPC, keyed by a SHA-256 digest of the Cloudflare client-IP header and operation. The raw IP is not stored.
5. Fail closed with HTTP 503 if the rate-limit RPC or trusted client-IP header is unavailable.
6. Require the browser's complete subscription object for heartbeat/unsubscribe, then compare endpoint + p256dh + auth against the stored row before update/delete.
7. Add explicit unsubscribe server mode and a client helper; change heartbeat to send the full browser subscription.
8. Revalidate stored endpoints before attempting outbound Web Push delivery.

Initial rate-limit ceilings proposed for owner review: 120 total public requests / 10 minutes / client IP; subscribe 5 / 10 minutes; heartbeat 60 / 10 minutes; unsubscribe 5 / 10 minutes. These are conservative initial values, not production-validated traffic thresholds.

## 3. Required validation database object — SQL proposal only

**Do not apply this SQL until the owner explicitly approves the validation-only migration.** The migration must be created with `supabase migration new` in a working Supabase CLI environment; this proposal is not a migration file and does not create migration history.

```sql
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
  if p_bucket_key is null or p_bucket_key !~ '^[0-9a-f]{64}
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
```

The function's atomic upsert serialises concurrent updates to a bucket. The table has RLS enabled, no client policies and no direct client/service-role table grants; only the SECURITY DEFINER RPC is executable by service_role. The function must be reviewed against the actual validation owner/default privileges and advisor output before application.

## 4. Required validation before any deployment

- Apply the reviewed migration to `apexia-b2f-validation` only, after owner approval.
- Verify table RLS, zero anon/authenticated/service_role direct table privileges, no policies, and service_role-only RPC EXECUTE.
- Test allowed and rejected endpoints, invalid/malformed/oversized bodies, target bounds, heartbeat ownership mismatch, unsubscribe ownership mismatch, successful unsubscribe, and atomic concurrent rate-limit exhaustion.
- Verify RPC failure and missing trusted-IP header fail closed.
- Run the Edge Function in a disposable local/validation harness with mocked push delivery; do not send real push notifications.
- Run the full M5/M4/build workflow on the exact resulting candidate SHA.
- Compare function source with deployed production only as a read-only parity check. Do not deploy.

## 5. Important limits

- No end-user delivery is proven by this patch.
- The unsubscribe helper is exported but no settings UI control is wired yet; a user-facing control must be added and reviewed before calling the feature complete.
- Rate-limit thresholds need observation against legitimate traffic before any production use.
- The current validation project has no deployed Edge Functions, so validation DB migration alone cannot prove a hosted function deployment.
- The backup/restore, external consumer inventory, production security compatibility and explicit owner acceptance gates remain independent blockers.

## 6. Approval boundary

Owner approval is required before:
- applying the new validation schema/function migration;
- deploying or invoking any Edge Function;
- changing production function code, cron, credentials, ACLs, RLS or settings.

Production must remain untouched. PR #12 must remain open/draft/unmerged until the wider B2F acceptance review and owner decision.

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
```

The function's atomic upsert serialises concurrent updates to a bucket. The table has RLS enabled, no client policies and no direct client/service-role table grants; only the SECURITY DEFINER RPC is executable by service_role. The function must be reviewed against the actual validation owner/default privileges and advisor output before application.

## 4. Required validation before any deployment

- Apply the reviewed migration to `apexia-b2f-validation` only, after owner approval.
- Verify table RLS, zero anon/authenticated/service_role direct table privileges, no policies, and service_role-only RPC EXECUTE.
- Test allowed and rejected endpoints, invalid/malformed/oversized bodies, target bounds, heartbeat ownership mismatch, unsubscribe ownership mismatch, successful unsubscribe, and atomic concurrent rate-limit exhaustion.
- Verify RPC failure and missing trusted-IP header fail closed.
- Run the Edge Function in a disposable local/validation harness with mocked push delivery; do not send real push notifications.
- Run the full M5/M4/build workflow on the exact resulting candidate SHA.
- Compare function source with deployed production only as a read-only parity check. Do not deploy.

## 5. Important limits

- No end-user delivery is proven by this patch.
- The unsubscribe helper is exported but no settings UI control is wired yet; a user-facing control must be added and reviewed before calling the feature complete.
- Rate-limit thresholds need observation against legitimate traffic before any production use.
- The current validation project has no deployed Edge Functions, so validation DB migration alone cannot prove a hosted function deployment.
- The backup/restore, external consumer inventory, production security compatibility and explicit owner acceptance gates remain independent blockers.

## 6. Approval boundary

Owner approval is required before:
- applying the new validation schema/function migration;
- deploying or invoking any Edge Function;
- changing production function code, cron, credentials, ACLs, RLS or settings.

Production must remain untouched. PR #12 must remain open/draft/unmerged until the wider B2F acceptance review and owner decision.
