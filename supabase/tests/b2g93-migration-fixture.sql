\set ON_ERROR_STOP on
SET TIME ZONE 'UTC';

CREATE ROLE anon NOLOGIN;
CREATE ROLE authenticated NOLOGIN;
CREATE ROLE service_role NOLOGIN;
CREATE ROLE supabase_auth_admin NOLOGIN;
CREATE ROLE supabase_admin NOLOGIN;
CREATE ROLE supabase_read_only_user NOLOGIN;

CREATE TABLE public.mail_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL,
  to_email text NOT NULL,
  subject text NOT NULL,
  ref_key text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);

CREATE FUNCTION public.mail_sent_today()
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $function$
  SELECT count(*)::integer
  FROM public.mail_log
  WHERE status = 'sent'
    AND created_at >= (date_trunc('day', clock_timestamp() AT TIME ZONE 'UTC') AT TIME ZONE 'UTC');
$function$;

CREATE TABLE public.push_subscriptions (
  endpoint text PRIMARY KEY,
  subscription jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE public.push_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  endpoint text,
  created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);

ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.push_log ENABLE ROW LEVEL SECURITY;

GRANT ALL PRIVILEGES ON TABLE public.mail_log TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.mail_sent_today() TO anon, authenticated, service_role;
GRANT ALL PRIVILEGES ON TABLE public.push_subscriptions, public.push_log TO anon, authenticated, service_role;

-- Three active rows must be conservatively backfilled; a failed row must not reserve capacity.
WITH today AS (
  SELECT (date_trunc('day', clock_timestamp() AT TIME ZONE 'UTC') AT TIME ZONE 'UTC')
         + interval '1 minute' AS created_at
)
INSERT INTO public.mail_log (id, kind, to_email, subject, ref_key, status, created_at)
SELECT v.id::uuid, 'instant', 'fixture@example.test', 'fixture', v.ref_key, v.status, today.created_at
FROM today
CROSS JOIN (VALUES
  ('00000000-0000-4000-8000-000000000001', 'fixture:sent', 'sent'),
  ('00000000-0000-4000-8000-000000000002', 'fixture:pending', 'pending'),
  ('00000000-0000-4000-8000-000000000003', 'fixture:unknown', 'unknown'),
  ('00000000-0000-4000-8000-000000000004', 'fixture:failed', 'failed')
) AS v(id, ref_key, status);
