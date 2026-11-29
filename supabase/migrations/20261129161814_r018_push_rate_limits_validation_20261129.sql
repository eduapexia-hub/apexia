-- R-018 push subscription rate limiting
-- VALIDATION PROJECT ONLY. Recovered from the already-applied validation catalog
-- on 2026-11-30. This file restores migration provenance; DO NOT replay it against
-- the existing validation database and DO NOT deploy it to production.
--
-- The table is intentionally inaccessible to client roles and service_role.
-- The SECURITY DEFINER RPC is the only supported access path and is executable
-- only by service_role.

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

CREATE OR REPLACE FUNCTION public.consume_push_rate_limit(
  p_bucket_key text,
  p_max_requests integer,
  p_window_seconds integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  v_count integer;
BEGIN
  IF p_bucket_key IS NULL OR p_bucket_key !~ '^[0-9a-f]{64}$'
     OR p_max_requests IS NULL OR p_max_requests < 1 OR p_max_requests > 1000
     OR p_window_seconds IS NULL OR p_window_seconds < 10 OR p_window_seconds > 3600 THEN
    RAISE EXCEPTION 'invalid rate-limit arguments';
  END IF;

  INSERT INTO public.push_rate_limits(bucket_key, window_started_at, request_count)
  VALUES (p_bucket_key, now(), 1)
  ON CONFLICT (bucket_key) DO UPDATE
    SET window_started_at = CASE
          WHEN public.push_rate_limits.window_started_at <= now() - make_interval(secs => p_window_seconds)
          THEN now()
          ELSE public.push_rate_limits.window_started_at
        END,
        request_count = CASE
          WHEN public.push_rate_limits.window_started_at <= now() - make_interval(secs => p_window_seconds)
          THEN 1
          ELSE public.push_rate_limits.request_count + 1
        END,
        updated_at = now()
  RETURNING request_count INTO v_count;

  DELETE FROM public.push_rate_limits
  WHERE window_started_at < now() - interval '24 hours';

  RETURN v_count <= p_max_requests;
END;
$function$;

REVOKE ALL ON FUNCTION public.consume_push_rate_limit(text, integer, integer)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_push_rate_limit(text, integer, integer)
  TO service_role;

COMMENT ON TABLE public.push_rate_limits IS
  'Validation-only endpoint-derived push rate-limit buckets; no client-role table access.';
COMMENT ON FUNCTION public.consume_push_rate_limit(text, integer, integer) IS
  'Atomic validation-only push request counter; callable only by service_role.';
