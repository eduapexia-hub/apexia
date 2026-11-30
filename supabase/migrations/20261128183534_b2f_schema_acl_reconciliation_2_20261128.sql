REVOKE ALL PRIVILEGES ON TABLE public.apexia_editorial_blueprint_upload_chunks FROM anon, authenticated;
REVOKE ALL PRIVILEGES ON TABLE public.apexia_editorial_blueprint_versions FROM anon, authenticated;
GRANT SELECT ON TABLE public.apexia_editorial_blueprint_versions TO anon, authenticated;
