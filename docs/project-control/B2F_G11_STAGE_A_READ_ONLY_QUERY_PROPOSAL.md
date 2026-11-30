# B2F G-11 — Stage A read-only production catalog query proposal

**Status:** PROPOSED FOR OWNER REVIEW — NOT EXECUTED  
**Date:** 2026-11-30 (Asia/Kolkata)  
**Target:** Production Supabase PostgreSQL catalog only, after explicit approval  
**Purpose:** Build an object-level export manifest without reading application row contents.

## Scope and safety

This proposal contains metadata-only SELECT statements against PostgreSQL system catalogs and information-schema views. It does not select from application tables, Auth tables, Storage tables or user-content tables; it does not call mutating functions; it does not create temporary objects; and it does not export or modify data.

Even metadata can reveal internal schema/object names, role names, function names and access-policy expressions. Therefore the statements are not to be run against production until the owner explicitly approves this exact query set and the production project identity is confirmed immediately before execution.

Run each statement individually using a read-only database role. Do not paste connection strings, tokens, passwords, role secrets or result sets containing sensitive information into chat or GitHub. Save only redacted metadata results required for the manifest.

## Q1 — Server and session identity

```sql
SELECT
  current_database() AS database_name,
  current_user AS executing_role,
  session_user AS session_role,
  current_setting('server_version') AS server_version,
  current_setting('server_version_num') AS server_version_num,
  now() AS observed_at;
```

Purpose: confirm that the connection is to the expected PostgreSQL major version/database and record the read-only inspection time. The project ID must be separately matched against Supabase project metadata before running this query.

## Q2 — Schemas and schema ownership

```sql
SELECT
  n.nspname AS schema_name,
  pg_get_userbyid(n.nspowner) AS owner_name,
  n.nspacl::text AS schema_acl
FROM pg_namespace AS n
WHERE n.nspname NOT IN ('pg_catalog', 'information_schema')
  AND n.nspname NOT LIKE 'pg_toast%'
ORDER BY n.nspname;
```

Purpose: enumerate non-system schemas and schema ownership/ACLs. This does not imply that any schema is approved for export.

## Q3 — Relations and table-level security metadata

```sql
SELECT
  n.nspname AS schema_name,
  c.relname AS object_name,
  c.relkind AS relation_kind,
  c.relpersistence AS persistence_kind,
  pg_get_userbyid(c.relowner) AS owner_name,
  c.relispartition AS is_partition,
  c.relrowsecurity AS row_level_security_enabled,
  c.relforcerowsecurity AS row_level_security_forced,
  c.relacl::text AS object_acl
FROM pg_class AS c
JOIN pg_namespace AS n ON n.oid = c.relnamespace
WHERE n.nspname NOT IN ('pg_catalog', 'information_schema')
  AND n.nspname NOT LIKE 'pg_toast%'
  AND c.relkind IN ('r', 'p', 'v', 'm', 'f', 'S')
ORDER BY n.nspname, c.relkind, c.relname;
```

Purpose: enumerate tables, partitioned tables, views, materialized views, foreign tables and sequences, with ownership and RLS flags. It deliberately omits row counts and row contents.

## Q4 — Installed extensions

```sql
SELECT
  e.extname AS extension_name,
  e.extversion AS extension_version,
  n.nspname AS extension_schema,
  pg_get_userbyid(e.extowner) AS owner_name
FROM pg_extension AS e
JOIN pg_namespace AS n ON n.oid = e.extnamespace
ORDER BY e.extname;
```

Purpose: identify extension dependencies and schemas. It does not install, update or drop extensions.

## Q5 — Routine inventory and SECURITY DEFINER flags

```sql
SELECT
  n.nspname AS schema_name,
  p.proname AS routine_name,
  pg_get_function_identity_arguments(p.oid) AS identity_arguments,
  p.prokind AS routine_kind,
  pg_get_userbyid(p.proowner) AS owner_name,
  p.prosecdef AS security_definer,
  p.provolatile AS volatility,
  p.proconfig::text AS routine_settings,
  p.proacl::text AS routine_acl
FROM pg_proc AS p
JOIN pg_namespace AS n ON n.oid = p.pronamespace
WHERE n.nspname NOT IN ('pg_catalog', 'information_schema')
  AND n.nspname NOT LIKE 'pg_toast%'
ORDER BY n.nspname, p.proname, identity_arguments;
```

Purpose: identify function/procedure ownership, SECURITY DEFINER status, settings and ACLs. It deliberately does not retrieve function source text, which could contain embedded literals or implementation details.

## Q6 — Row-level security policy definitions

```sql
SELECT
  schemaname AS schema_name,
  tablename AS table_name,
  policyname AS policy_name,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
  AND schemaname NOT LIKE 'pg_toast%'
ORDER BY schemaname, tablename, policyname;
```

Purpose: inventory policy definitions needed to assess restore/security equivalence. Policy expressions are metadata and may expose internal rules; redact before sharing externally.

## Q7 — Database roles and role attributes (no credential fields)

```sql
SELECT
  rolname AS role_name,
  rolsuper AS is_superuser,
  rolinherit AS inherits_privileges,
  rolcreaterole AS can_create_roles,
  rolcreatedb AS can_create_databases,
  rolcanlogin AS can_login,
  rolreplication AS can_replicate,
  rolbypassrls AS bypasses_rls
FROM pg_roles
ORDER BY rolname;
```

Purpose: inventory role names and security-relevant attributes only. Do not query password hashes, authentication secrets or provider-managed credentials. Platform-managed roles must not be copied blindly into a restore.

## Q8 — Default privileges

```sql
SELECT
  n.nspname AS schema_name,
  pg_get_userbyid(d.defaclrole) AS grantor_role,
  d.defaclobjtype AS object_type,
  d.defaclacl::text AS default_acl
FROM pg_default_acl AS d
LEFT JOIN pg_namespace AS n ON n.oid = d.defaclnamespace
ORDER BY n.nspname NULLS FIRST, grantor_role, d.defaclobjtype;
```

Purpose: record default grants that can affect objects created after restore. A NULL schema means database-wide default privileges.

## Q9 — Publications and publication membership

```sql
SELECT
  p.pubname AS publication_name,
  p.puballtables AS publishes_all_tables,
  p.pubinsert AS publishes_inserts,
  p.pubupdate AS publishes_updates,
  p.pubdelete AS publishes_deletes,
  p.pubtruncate AS publishes_truncates,
  p.pubviaroot AS publishes_via_root,
  n.nspname AS schema_name,
  c.relname AS table_name
FROM pg_publication AS p
LEFT JOIN pg_publication_rel AS pr ON pr.prpubid = p.oid
LEFT JOIN pg_class AS c ON c.oid = pr.prrelid
LEFT JOIN pg_namespace AS n ON n.oid = c.relnamespace
ORDER BY p.pubname, n.nspname, c.relname;
```

Purpose: inventory logical publication configuration visible to the executing role. Realtime/platform settings may require separate supported platform inspection.

## Important limitations

- PostgreSQL catalog visibility is privilege-dependent. An empty or partial result does not prove that an object does not exist.
- These queries do not inspect application row data, Storage object bytes, Auth identities/provider configuration, Edge Functions, secrets, project settings, scheduled jobs, external integrations or all Supabase platform configuration.
- Q6 policy expressions and Q7 role names are metadata but should still be handled as internal project information.
- The result set is an inventory input, not an automatic export allowlist. A senior must classify each object and dependency; unresolved objects remain unresolved.
- No result may be used to construct a dump command until the owner approves the resulting object-level manifest.

## Approval requested

Approval, if granted, is limited to running Q1–Q9 as written against the confirmed production PostgreSQL database using a read-only role, solely to collect the metadata described above. It does not approve a production dump/export, application row reads, Auth/Storage extraction, DDL, writes, migration, upload, encryption, restore, rollback, Actions workflow or billing/resource changes.

If this exact read-only catalog inspection is not approved, do not run any of the queries.
