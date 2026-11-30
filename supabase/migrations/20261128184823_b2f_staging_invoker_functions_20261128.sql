CREATE OR REPLACE FUNCTION public.apexia_current_profile_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, pg_temp
AS $function$
  SELECT role FROM public.profiles WHERE id = auth.uid()
$function$;

CREATE OR REPLACE FUNCTION jobs.search(q text)
RETURNS TABLE(kind text, slug text, title text, subtitle text, url text, rank real)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = jobs, pg_temp
AS $function$
  WITH needle AS (SELECT '%' || lower(coalesce(q, '')) || '%' AS n),
  a AS (
    SELECT 'authority'::text AS kind, au.slug, au.name AS title,
           coalesce(au.category, '') || ' · ' || coalesce(au.host, 'listed body') AS subtitle,
           coalesce('https://' || au.host, '') AS url,
           (CASE WHEN lower(au.name) LIKE (SELECT n FROM needle) THEN 1.0 ELSE 0.0 END
            + CASE WHEN lower(coalesce(au.host,'')) LIKE (SELECT n FROM needle) THEN 0.5 ELSE 0.0 END)::real AS rank
    FROM jobs.authority au
    WHERE lower(au.name) LIKE (SELECT n FROM needle) OR lower(coalesce(au.host,'')) LIKE (SELECT n FROM needle)
  ),
  ex AS (
    SELECT 'exam'::text, x.slug, x.name, coalesce(array_to_string(x.authority_slugs, ', '), ''), '', 1.0::real
    FROM jobs.exam x WHERE lower(x.name) LIKE (SELECT n FROM needle)
  ),
  po AS (
    SELECT 'post'::text, y.slug, y.name, coalesce(y.group_code, ''), '', 0.9::real
    FROM jobs.post y WHERE lower(y.name) LIKE (SELECT n FROM needle)
  ),
  no AS (
    SELECT 'notice'::text, jn.item_key AS slug, jn.title,
           coalesce(jn.host, '') || coalesce(' · ' || jn.kind, '') AS subtitle,
           coalesce(jn.href, '') AS url, 0.8::real
    FROM jobs.job_notices jn
    WHERE jn.state = 'published' AND lower(jn.title) LIKE (SELECT n FROM needle)
  )
  SELECT * FROM (
    SELECT * FROM a UNION ALL SELECT * FROM ex UNION ALL SELECT * FROM po UNION ALL SELECT * FROM no
  ) r
  ORDER BY rank DESC, title ASC LIMIT 40
$function$;
