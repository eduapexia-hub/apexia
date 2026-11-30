-- Reconcile the isolated schema-only baseline with the exact production ACL for the one public table whose ACL is narrower than the Free project's provider defaults.
-- No production changes. Preserve owner and service_role privileges.
REVOKE ALL PRIVILEGES ON TABLE public.apexia_editorial_blueprint_upload_chunks FROM anon, authenticated;
