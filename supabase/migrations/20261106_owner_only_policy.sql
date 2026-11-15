-- Owner-only Admin Studio data boundary. No existing admin profiles were present at verification.
-- Existing RLS policies keep their names and use this helper; service-role bypass remains unchanged.
BEGIN;
CREATE OR REPLACE FUNCTION public.is_owner_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp AS $$
 SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'owner')
$$;
COMMIT;
