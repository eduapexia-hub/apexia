ALTER POLICY "own attempts" ON public.attempts
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY "own follows" ON public.follows
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY "own progress" ON public.lesson_progress
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY "apexia own profile delete" ON public.profiles
  USING ((SELECT auth.uid()) = id);
ALTER POLICY "apexia own profile insert" ON public.profiles
  WITH CHECK ((SELECT auth.uid()) = id AND role = 'student');
ALTER POLICY "apexia own profile read" ON public.profiles
  USING ((SELECT auth.uid()) = id);
ALTER POLICY "apexia own profile update" ON public.profiles
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id AND NOT (role IS DISTINCT FROM (SELECT public.apexia_current_profile_role())));
