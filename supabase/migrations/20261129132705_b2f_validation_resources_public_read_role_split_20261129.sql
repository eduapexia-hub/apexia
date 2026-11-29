-- B2F validation-only correction: isolate anonymous reads from owner helper execution.
-- Owner approved this exact change on 2026-11-29.
-- Apply ONLY to apexia-b2f-validation (pvrkpqtajiitmogvorwz).
-- Never apply this migration to production.

DROP POLICY IF EXISTS resources_public_read ON public.resources;
DROP POLICY IF EXISTS resources_public_read_anon ON public.resources;
DROP POLICY IF EXISTS resources_public_read_authenticated ON public.resources;

CREATE POLICY resources_public_read_anon
ON public.resources
FOR SELECT
TO anon
USING (status = 'published');

CREATE POLICY resources_public_read_authenticated
ON public.resources
FOR SELECT
TO authenticated
USING (status = 'published' OR public.is_owner_admin());

-- Intentionally preserve resources_owner_write (authenticated, ALL,
-- USING/WITH CHECK public.is_owner_admin()) without modification.
