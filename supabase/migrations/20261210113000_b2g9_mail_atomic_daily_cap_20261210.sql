-- B2G-9.3 mail daily-cap reservation candidate.
-- SOURCE ONLY: do not apply until the live production migration baseline has been
-- reconstructed, the mail_log schema and active mail jobs have been rechecked,
-- and the project owner has separately approved the exact production migration.
-- This is not a replay of the validation-only R-018 push migration.

ALTER TABLE public.mail_log
  ADD COLUMN IF NOT EXISTS last_attempt_at timestamptz;

COMMENT ON COLUMN public.mail_log.last_attempt_at IS
  'UTC-day quota accounting timestamp for the latest actual or in-flight mail attempt; created_at remains immutable.';

CREATE INDEX IF NOT EXISTS mail_log_daily_attempt_status_idx
  ON public.mail_log (last_attempt_at)
  WHERE status IN ('pending', 'sent', 'unknown');

-- Conservative cutover for rows created today that are still potentially accepted.
-- Do not infer attempts for historical failed rows; a retry will write a fresh timestamp.
WITH utc_boundary AS (
  SELECT date_trunc('day', clock_timestamp() AT TIME ZONE 'UTC') AT TIME ZONE 'UTC' AS day_start
)
UPDATE public.mail_log AS ml
SET last_attempt_at = ml.created_at
FROM utc_boundary AS b
WHERE ml.last_attempt_at IS NULL
  AND ml.status IN ('pending', 'sent', 'unknown')
  AND ml.created_at >= b.day_start;

CREATE OR REPLACE FUNCTION public.reserve_mail_daily_slot(
  p_mail_log_id uuid,
  p_daily_cap integer
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public', 'pg_temp'
AS $function$
DECLARE
  v_now timestamptz;
  v_utc_day date;
  v_day_start timestamptz;
  v_day_end timestamptz;
  v_reserved bigint;
BEGIN
  IF p_mail_log_id IS NULL
     OR p_daily_cap IS NULL
     OR p_daily_cap < 1
     OR p_daily_cap > 275 THEN
    RAISE EXCEPTION 'invalid mail daily-cap reservation arguments'
      USING ERRCODE = '22023';
  END IF;

  -- Re-check the UTC day after acquiring the lock, so a call queued at
  -- midnight cannot reserve against yesterday while stamping today's attempt.
  LOOP
    v_now := clock_timestamp();
    v_utc_day := (v_now AT TIME ZONE 'UTC')::date;

    PERFORM pg_advisory_xact_lock(
      hashtextextended('apexia:mail-daily-cap:' || v_utc_day::text, 0)
    );

    v_now := clock_timestamp();
    EXIT WHEN (v_now AT TIME ZONE 'UTC')::date = v_utc_day;
  END LOOP;

  v_day_start := v_utc_day::timestamp AT TIME ZONE 'UTC';
  v_day_end := (v_utc_day + 1)::timestamp AT TIME ZONE 'UTC';

  SELECT count(*)::bigint
  INTO v_reserved
  FROM public.mail_log
  WHERE id <> p_mail_log_id
    AND status IN ('pending', 'sent', 'unknown')
    AND last_attempt_at >= v_day_start
    AND last_attempt_at < v_day_end;

  IF v_reserved >= p_daily_cap THEN
    UPDATE public.mail_log
    SET status = 'failed'
    WHERE id = p_mail_log_id
      AND status = 'pending';

    IF NOT FOUND THEN
      RETURN 'not_pending';
    END IF;
    RETURN 'capped';
  END IF;

  UPDATE public.mail_log
  SET last_attempt_at = v_now
  WHERE id = p_mail_log_id
    AND status = 'pending';

  IF NOT FOUND THEN
    RETURN 'not_pending';
  END IF;

  RETURN 'reserved';
END;
$function$;

-- mail_log is server-only: RLS has no client policies, but TRUNCATE is
-- not governed by RLS, so remove unnecessary client table privileges explicitly.
REVOKE ALL ON TABLE public.mail_log
  FROM PUBLIC, anon, authenticated;

-- Keep the historical count helper available to the Edge Function's service role,
-- but do not expose aggregate delivery counts to browser/API client roles.
REVOKE ALL ON FUNCTION public.mail_sent_today()
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mail_sent_today()
  TO service_role;

REVOKE ALL ON FUNCTION public.reserve_mail_daily_slot(uuid, integer)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reserve_mail_daily_slot(uuid, integer)
  TO service_role;
