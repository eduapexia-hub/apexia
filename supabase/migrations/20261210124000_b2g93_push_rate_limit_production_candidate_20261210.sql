-- B2G-9.3 push rate-limit / server-only registry privileges candidate.
-- This is a newly authored production-candidate migration, NOT a replay of the
-- R-018 validation-only migration. Do not apply until the live migration baseline
-- is reconstructed, this file is recreated/reviewed through the repository's
-- Supabase CLI workflow, a clean validation database passes, and the owner
-- explicitly approves the exact production change.
--
-- This is rate-limit bucket retention only. It does not define retention or
-- deletion of push_subscriptions, push_log, provider payloads, or browser data.

CREATE TABLE public.push_rate_limits (
  bucket_key text PRIMARY KEY
    CHECK (bucket_key ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz NOT NULL,
  request_count integer NOT NULL
    CHECK (request_count >= 1),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.push_rate_limits ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.push_rate_limits
  FROM PUBLIC, anon, authenticated, service_role;

CREATE INDEX push_rate_limits_window_started_at_idx
  ON public.push_rate_limits (window_started_at);

-- The public Edge Function uses service_role to call this RPC. Bucket keys are
-- SHA-256 digests of operation + subscription endpoint; raw endpoints are not stored.
CREATE OR REPLACE FUNCTION public.consume_push_rate_limit(
  p_bucket_key text,
  p_max_requests integer,
  p_window_seconds integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public', 'pg_temp'
AS $function$
DECLARE
  v_count integer;
  v_now timestamptz := clock_timestamp();
BEGIN
  IF p_bucket_key IS NULL OR p_bucket_key !~ '^[0-9a-f]{64}$'
     OR p_max_requests IS NULL OR p_max_requests < 1 OR p_max_requests > 1000
     OR p_window_seconds IS NULL OR p_window_seconds < 10 OR p_window_seconds > 3600 THEN
    RAISE EXCEPTION 'invalid rate-limit arguments'
      USING ERRCODE = '22023';
  END IF;

  -- ON CONFLICT locks the bucket row and makes increments/rollovers atomic.
  INSERT INTO public.push_rate_limits(bucket_key, window_started_at, request_count, updated_at)
  VALUES (p_bucket_key, v_now, 1, v_now)
  ON CONFLICT (bucket_key) DO UPDATE
    SET window_started_at = CASE
          WHEN public.push_rate_limits.window_started_at <= v_now - make_interval(secs => p_window_seconds)
          THEN v_now
          ELSE public.push_rate_limits.window_started_at
        END,
        request_count = CASE
          WHEN public.push_rate_limits.window_started_at <= v_now - make_interval(secs => p_window_seconds)
          THEN 1
          ELSE public.push_rate_limits.request_count + 1
        END,
        updated_at = v_now
  RETURNING request_count INTO v_count;

  -- This is a bounded operational TTL for hashed throttle buckets only.
  DELETE FROM public.push_rate_limits
  WHERE window_started_at < v_now - interval '24 hours';

  RETURN v_count <= p_max_requests;
END;
$function$;

REVOKE ALL ON FUNCTION public.consume_push_rate_limit(text, integer, integer)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_push_rate_limit(text, integer, integer)
  TO service_role;

-- Both registries are accessed by service-role Edge Functions, not browser clients.
-- RLS does not protect TRUNCATE/REFERENCES, so remove broad client table grants.
REVOKE ALL ON TABLE public.push_subscriptions
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.push_log
  FROM PUBLIC, anon, authenticated;
