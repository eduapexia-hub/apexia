CREATE OR REPLACE FUNCTION public.mail_sent_today()
RETURNS integer
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $function$
BEGIN
  IF NOT (public.is_owner_admin()
          OR coalesce(auth.role(), current_setting('role', true), '') = 'service_role') THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;
  RETURN (SELECT count(*)::int FROM public.mail_log
          WHERE status = 'sent' AND created_at >= date_trunc('day', now()));
END;
$function$;

CREATE OR REPLACE FUNCTION public.push_sub_count()
RETURNS integer
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $function$
BEGIN
  IF NOT (public.is_owner_admin()
          OR coalesce(auth.role(), current_setting('role', true), '') = 'service_role') THEN
    RAISE EXCEPTION 'not authorized' USING ERRCODE = '42501';
  END IF;
  RETURN (SELECT count(*)::int FROM public.push_subscriptions WHERE alerts);
END;
$function$;
