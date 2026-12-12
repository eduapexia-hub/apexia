\set ON_ERROR_STOP on
SET TIME ZONE 'UTC';

DO $contract$
DECLARE
  v_result text;
  v_ok boolean;
  v_expected timestamptz;
  v_actual timestamptz;
  v_config text[];
BEGIN
  -- Confirm the migration added the attempt column and backfilled only active states.
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'mail_log'
      AND column_name = 'last_attempt_at' AND data_type = 'timestamp with time zone'
  ) THEN
    RAISE EXCEPTION 'mail_log.last_attempt_at was not created as timestamptz';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE schemaname = 'public' AND indexname = 'mail_log_daily_attempt_status_idx'
  ) THEN
    RAISE EXCEPTION 'mail daily reservation index missing';
  END IF;

  SELECT created_at INTO v_expected FROM public.mail_log WHERE ref_key = 'fixture:sent';
  SELECT last_attempt_at INTO v_actual FROM public.mail_log WHERE ref_key = 'fixture:sent';
  IF v_actual IS DISTINCT FROM v_expected THEN
    RAISE EXCEPTION 'sent row was not backfilled from immutable created_at';
  END IF;

  SELECT created_at INTO v_expected FROM public.mail_log WHERE ref_key = 'fixture:pending';
  SELECT last_attempt_at INTO v_actual FROM public.mail_log WHERE ref_key = 'fixture:pending';
  IF v_actual IS DISTINCT FROM v_expected THEN
    RAISE EXCEPTION 'pending row was not backfilled conservatively';
  END IF;

  SELECT created_at INTO v_expected FROM public.mail_log WHERE ref_key = 'fixture:unknown';
  SELECT last_attempt_at INTO v_actual FROM public.mail_log WHERE ref_key = 'fixture:unknown';
  IF v_actual IS DISTINCT FROM v_expected THEN
    RAISE EXCEPTION 'unknown row was not backfilled conservatively';
  END IF;

  IF (SELECT last_attempt_at IS NOT NULL FROM public.mail_log WHERE ref_key = 'fixture:failed') THEN
    RAISE EXCEPTION 'failed row incorrectly reserved a daily slot';
  END IF;

  -- Existing sent/pending/unknown rows count; failed rows do not.
  INSERT INTO public.mail_log (id, kind, to_email, subject, ref_key, status)
  VALUES
    ('00000000-0000-4000-8000-000000000005', 'instant', 'fixture@example.test', 'candidate', 'fixture:reserve', 'pending'),
    ('00000000-0000-4000-8000-000000000006', 'instant', 'fixture@example.test', 'candidate', 'fixture:capped', 'pending');

  v_result := public.reserve_mail_daily_slot('00000000-0000-4000-8000-000000000005', 4);
  IF v_result <> 'reserved' THEN
    RAISE EXCEPTION 'expected reserved at slot four, received %', v_result;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.mail_log
    WHERE id = '00000000-0000-4000-8000-000000000005'
      AND status = 'pending'
      AND last_attempt_at >= (date_trunc('day', clock_timestamp() AT TIME ZONE 'UTC') AT TIME ZONE 'UTC')
      AND last_attempt_at < ((date_trunc('day', clock_timestamp() AT TIME ZONE 'UTC') + interval '1 day') AT TIME ZONE 'UTC')
  ) THEN
    RAISE EXCEPTION 'successful reservation did not stamp the current UTC day';
  END IF;

  v_result := public.reserve_mail_daily_slot('00000000-0000-4000-8000-000000000006', 4);
  IF v_result <> 'capped' THEN
    RAISE EXCEPTION 'expected capped at capacity, received %', v_result;
  END IF;
  IF (SELECT status FROM public.mail_log WHERE id = '00000000-0000-4000-8000-000000000006') <> 'failed' THEN
    RAISE EXCEPTION 'capped pending candidate was not failed closed';
  END IF;

  v_result := public.reserve_mail_daily_slot('00000000-0000-4000-8000-000000000006', 4);
  IF v_result <> 'not_pending' THEN
    RAISE EXCEPTION 'non-pending mail row was not rejected: %', v_result;
  END IF;

  BEGIN
    PERFORM public.reserve_mail_daily_slot('00000000-0000-4000-8000-000000000005', 0);
    RAISE EXCEPTION 'invalid mail cap was accepted';
  EXCEPTION WHEN SQLSTATE '22023' THEN
    NULL;
  END;

  -- Browser roles must not retain direct access to server-owned registries or RPCs.
  IF has_table_privilege('anon', 'public.mail_log', 'SELECT')
     OR has_table_privilege('anon', 'public.mail_log', 'INSERT')
     OR has_table_privilege('anon', 'public.mail_log', 'UPDATE')
     OR has_table_privilege('anon', 'public.mail_log', 'DELETE')
     OR has_table_privilege('anon', 'public.mail_log', 'TRUNCATE')
     OR has_table_privilege('anon', 'public.mail_log', 'REFERENCES')
     OR has_table_privilege('anon', 'public.mail_log', 'TRIGGER')
     OR has_table_privilege('anon', 'public.mail_log', 'MAINTAIN')
     OR has_table_privilege('authenticated', 'public.mail_log', 'SELECT')
     OR has_table_privilege('authenticated', 'public.mail_log', 'INSERT')
     OR has_table_privilege('authenticated', 'public.mail_log', 'UPDATE')
     OR has_table_privilege('authenticated', 'public.mail_log', 'DELETE')
     OR has_table_privilege('authenticated', 'public.mail_log', 'TRUNCATE')
     OR has_table_privilege('authenticated', 'public.mail_log', 'REFERENCES')
     OR has_table_privilege('authenticated', 'public.mail_log', 'TRIGGER')
     OR has_table_privilege('authenticated', 'public.mail_log', 'MAINTAIN') THEN
    RAISE EXCEPTION 'browser role retains a mail_log table privilege';
  END IF;

  IF NOT has_table_privilege('service_role', 'public.mail_log', 'SELECT')
     OR NOT has_table_privilege('service_role', 'public.mail_log', 'INSERT') THEN
    RAISE EXCEPTION 'mail migration removed required service_role table access';
  END IF;

  IF has_function_privilege('anon', 'public.mail_sent_today()', 'EXECUTE')
     OR has_function_privilege('authenticated', 'public.mail_sent_today()', 'EXECUTE')
     OR NOT has_function_privilege('service_role', 'public.mail_sent_today()', 'EXECUTE')
     OR has_function_privilege('anon', 'public.reserve_mail_daily_slot(uuid,integer)', 'EXECUTE')
     OR has_function_privilege('authenticated', 'public.reserve_mail_daily_slot(uuid,integer)', 'EXECUTE')
     OR NOT has_function_privilege('service_role', 'public.reserve_mail_daily_slot(uuid,integer)', 'EXECUTE') THEN
    RAISE EXCEPTION 'mail RPC/helper execute grants do not match the service-role-only contract';
  END IF;

  IF has_table_privilege('anon', 'public.push_subscriptions', 'SELECT')
     OR has_table_privilege('anon', 'public.push_subscriptions', 'DELETE')
     OR has_table_privilege('authenticated', 'public.push_subscriptions', 'SELECT')
     OR has_table_privilege('authenticated', 'public.push_subscriptions', 'DELETE')
     OR has_table_privilege('anon', 'public.push_log', 'SELECT')
     OR has_table_privilege('authenticated', 'public.push_log', 'SELECT') THEN
    RAISE EXCEPTION 'browser role retains direct push registry access';
  END IF;

  IF NOT has_table_privilege('service_role', 'public.push_subscriptions', 'SELECT')
     OR NOT has_table_privilege('service_role', 'public.push_subscriptions', 'INSERT')
     OR NOT has_table_privilege('service_role', 'public.push_subscriptions', 'UPDATE')
     OR NOT has_table_privilege('service_role', 'public.push_subscriptions', 'DELETE')
     OR NOT has_table_privilege('service_role', 'public.push_log', 'INSERT') THEN
    RAISE EXCEPTION 'push migration removed required service_role registry access';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_class
    WHERE oid = 'public.push_rate_limits'::regclass AND relrowsecurity
  ) THEN
    RAISE EXCEPTION 'push_rate_limits RLS is not enabled';
  END IF;

  IF has_table_privilege('service_role', 'public.push_rate_limits', 'SELECT')
     OR has_table_privilege('service_role', 'public.push_rate_limits', 'INSERT')
     OR has_table_privilege('service_role', 'public.push_rate_limits', 'UPDATE')
     OR has_table_privilege('service_role', 'public.push_rate_limits', 'DELETE')
     OR has_table_privilege('anon', 'public.push_rate_limits', 'SELECT')
     OR has_table_privilege('authenticated', 'public.push_rate_limits', 'SELECT') THEN
    RAISE EXCEPTION 'push rate-limit table is directly accessible instead of RPC-only';
  END IF;

  IF has_function_privilege('anon', 'public.consume_push_rate_limit(text,integer,integer)', 'EXECUTE')
     OR has_function_privilege('authenticated', 'public.consume_push_rate_limit(text,integer,integer)', 'EXECUTE')
     OR NOT has_function_privilege('service_role', 'public.consume_push_rate_limit(text,integer,integer)', 'EXECUTE') THEN
    RAISE EXCEPTION 'push rate-limit RPC execute grants do not match service-role-only contract';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_class c ON c.relname = 'push_rate_limits'
      AND c.relnamespace = 'public'::regnamespace
    WHERE p.oid = 'public.consume_push_rate_limit(text,integer,integer)'::regprocedure
      AND p.prosecdef
      AND p.proowner = c.relowner
  ) THEN
    RAISE EXCEPTION 'push rate-limit function is not SECURITY DEFINER under the table owner';
  END IF;

  -- Hash-only buckets are throttled atomically and the rolling window can reset.
  v_ok := public.consume_push_rate_limit(repeat('a', 64), 1, 60);
  IF v_ok IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'first push rate-limit request was not admitted';
  END IF;
  v_ok := public.consume_push_rate_limit(repeat('a', 64), 1, 60);
  IF v_ok IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'push rate-limit did not reject over-capacity request';
  END IF;
  UPDATE public.push_rate_limits
  SET window_started_at = clock_timestamp() - interval '61 seconds'
  WHERE bucket_key = repeat('a', 64);
  v_ok := public.consume_push_rate_limit(repeat('a', 64), 1, 60);
  IF v_ok IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'push rate-limit window did not roll over';
  END IF;

  BEGIN
    PERFORM public.consume_push_rate_limit('not-a-sha256-digest', 1, 60);
    RAISE EXCEPTION 'invalid push bucket key was accepted';
  EXCEPTION WHEN SQLSTATE '22023' THEN
    NULL;
  END;
END;
$contract$;
