-- R3 security patch. Additive, transaction-wrapped; no profile data changes.
-- Trusted role changes must use a database/service-role administrative session.
-- No authenticated account, including an existing owner, can change a profile role.
BEGIN;
CREATE OR REPLACE FUNCTION public.prevent_profile_role_escalation()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
DECLARE
  request_role text := current_setting('role', true);
  trusted boolean := request_role IN ('service_role', 'postgres', 'supabase_admin')
    OR (coalesce(request_role,'none') IN ('none','') AND session_user IN ('postgres','supabase_admin'));
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NOT trusted AND (NEW.role IS DISTINCT FROM 'student') THEN
      RAISE EXCEPTION 'permission denied: authenticated users cannot assign privileged roles' USING ERRCODE = '42501';
    END IF;
  ELSIF NOT trusted AND NEW.role IS DISTINCT FROM OLD.role THEN
    RAISE EXCEPTION 'permission denied: authenticated users cannot modify their own role' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.prevent_profile_role_escalation() FROM PUBLIC;
DROP TRIGGER IF EXISTS trg_prevent_profile_role_escalation ON public.profiles;
CREATE TRIGGER trg_prevent_profile_role_escalation BEFORE INSERT OR UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.prevent_profile_role_escalation();
CREATE OR REPLACE FUNCTION public.apexia_current_profile_role()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp AS $$
 SELECT role FROM public.profiles WHERE id = auth.uid()
$$;
REVOKE ALL ON FUNCTION public.apexia_current_profile_role() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.apexia_current_profile_role() TO authenticated;
DROP POLICY IF EXISTS "own profile" ON public.profiles;
DROP POLICY IF EXISTS "apexia own profile read" ON public.profiles;
DROP POLICY IF EXISTS "apexia own profile insert" ON public.profiles;
DROP POLICY IF EXISTS "apexia own profile update" ON public.profiles;
DROP POLICY IF EXISTS "apexia own profile delete" ON public.profiles;
CREATE POLICY "apexia own profile read" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "apexia own profile insert" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id AND role = 'student');
CREATE POLICY "apexia own profile update" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id AND role IS NOT DISTINCT FROM public.apexia_current_profile_role());
CREATE POLICY "apexia own profile delete" ON public.profiles FOR DELETE TO authenticated USING (auth.uid() = id);
COMMIT;
