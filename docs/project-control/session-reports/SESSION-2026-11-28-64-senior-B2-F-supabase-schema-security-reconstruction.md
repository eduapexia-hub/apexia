# Senior Session 64 — B2-F deployed Supabase schema and security dependency reconstruction

**Date:** 2026-11-28  
**Scope:** B2-F only.  
**Environment:** Existing Supabase project; read-only catalog/metadata access.  
**Budget:** Zero. No paid branch, upgrade, external database, or billable service.

## 1. Work performed

Used Supabase's existing table metadata and read-only PostgreSQL catalog queries to reconstruct deployed objects. Queried the project migration inventory, table metadata, columns/defaults/checks, primary/foreign keys, indexes, RLS flags, policies, grants, schema USAGE, view definitions/ACLs, function definitions/owners/security flags/search_path/ACLs, dependencies, triggers, and advisors. Read tracked `supabase/schema.sql` and both tracked migrations for comparison.

No SQL write or schema/configuration change was executed. No data, permissions, Auth settings, extensions, migration ledger, backup, restore, or deployment was touched.

## 2. Reconstructed catalog

- 46 base tables: 27 in `public`, 19 in `jobs`.
- 87 indexes and 45 RLS policies in the two schemas.
- Eight views in `jobs`, all anon/authenticated SELECT-granted and currently owner-executed (no `security_invoker=true` reloption).
- Seven SECURITY DEFINER functions plus two flagged mutable-path functions captured with full definitions/ACLs.
- Four relevant enabled triggers found when including `auth`: user-created profile trigger, profile role guard, syllabus map touch, and jobs notice live-version bump.
- All 46 base tables report RLS enabled.
- 20 RLS-enabled tables have no policies: 16 in jobs and four public operational tables.
- Only three jobs base tables have explicit anon/authenticated SELECT policies: `job_notices` (published rows), `job_sources` (true), and `jobs_live_version` (true). Client SELECT grants otherwise target the eight views.
- `public` schema USAGE is granted to PUBLIC; `jobs` schema USAGE is granted to anon and authenticated.
- No Supabase migrations are recorded in the migration inventory.

Full catalog-derived table metadata and security object definitions are preserved in:
`docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SUPABASE_SCHEMA_SECURITY_SNAPSHOT_2026-11-28.md`.

## 3. Security dependency findings

### Views
All eight public-facing jobs views have anon/authenticated SELECT and execute with owner privileges. Their projections include public-facing authority/exam/post/vacancy/notice information, but also potentially operational fields such as contact/notes, watch URLs, parser metadata, TLS profiles, deep links and district paths. Each view needs a column-level product-visibility decision. Blind conversion to SECURITY INVOKER is not safe because client roles do not have broad grants on underlying jobs base tables.

### Functions and trigger/policy dependencies
- `jobs.search(text)`: SECURITY DEFINER search RPC over authority, exam, post and published notices; fixed `search_path=jobs, pg_temp`; anon/authenticated EXECUTE.
- `public.apexia_current_profile_role()`: SECURITY DEFINER caller-role lookup; referenced by authenticated profile-update policy. Tracked migration intends PUBLIC revoke + authenticated grant; live ACL includes anon.
- `public.is_owner_admin()`: SECURITY DEFINER owner lookup; referenced by owner/admin policies on many public tables. Preserve authenticated policy execution unless a replacement policy strategy is proven.
- `public.handle_new_user()`: SECURITY DEFINER trigger on `auth.users`; direct client RPC access is unnecessary.
- `public.prevent_profile_role_escalation()`: SECURITY DEFINER trigger on `public.profiles`; tracked migration revokes PUBLIC, but live ACL still has anon/authenticated direct EXECUTE. Trigger firing does not require client EXECUTE.
- `public.mail_sent_today()` and `public.push_sub_count()`: SECURITY DEFINER aggregate helpers over operational tables; live ACL includes PUBLIC/anon/authenticated. Their intended callers and disclosure tolerance need decision.
- `public.touch_syllabus_map()` and `jobs.bump_live_version()`: mutable search_path advisor findings; the latter is attached to the jobs notice version trigger.

The policy-helper references and trigger graph are documented in the catalog audit. No blanket function revoke is appropriate.

### Public grants and RLS
Many public tables have anon/authenticated table grants, relying on RLS policies to separate public published content, owner/admin write access, and user-owned records. Four public operational tables are RLS-enabled with no policy and should fail closed under normal RLS enforcement; broad grants still merit least-privilege review. Do not confuse a grant with a successful row-access bypass.

## 4. Repo/live schema mismatch

Tracked `supabase/schema.sql` defines 18 public tables, whereas live public has 27. Nine live tables are absent from that file: resources, sources, feed_items, email_jobs, mail_log, push_subscriptions, push_log, apexia_editorial_blueprint_versions and apexia_editorial_blueprint_upload_chunks. Live `profiles` and `syllabus_map` also have expanded columns beyond the file. The 19-table `jobs` schema is not defined in the inspected tracked schema or the two migrations. The empty migration inventory remains unexplained.

This is a provenance gap, not permission to recreate or baseline the schema blindly. No historical migration records were inserted.

## 5. Zero-cost Supabase-only constraint

All work used the existing Supabase project's current metadata/catalog access. No Supabase branch, new project, upgrade, paid service, or external database was used. The next step remains inside Supabase: continue read-only review of object ACLs, advisor output and precise public projection requirements, then prepare candidate SQL as version-controlled review artifacts. Do not apply production DDL or ACL changes until each object has a proven dependency path and a safe free validation route. If Supabase does not provide a no-cost isolated validation/restore path on the current plan, leave that test blocked rather than incur cost or test destructively against production.

## 6. Acceptance disposition

- Schema/security dependency reconstruction: **PASS as read-only evidence capture**.
- Migration provenance: **OPEN / BLOCKED**.
- Object-by-object security disposition: **IN PROGRESS / NOT REMEDIATED**.
- Stage 1/2 persistence proof: **BLOCKED**.
- Backup/restore/rollback: **BLOCKED**.
- Browser/auth runtime: **BLOCKED**.
- B2-F: **IN_PROGRESS / BLOCKED / NOT ACCEPTED**.
- B2-G/H: **NOT STARTED**.

## 7. Next action

Continue read-only Supabase review of precise anon/authenticated/PUBLIC/service_role ACLs, default privileges, view output columns and function callers. Build a least-privilege decision matrix and candidate remediation SQL without executing it. Check available in-project Supabase features for free validation/export before any operation that could affect production.


## Default-privilege and client ACL review (Session 64)

Read-only inspection of `pg_default_acl`, relation grants and sequence ACLs revealed a significant additional least-privilege issue:

- For new tables created by either `postgres` or `supabase_admin` in `public`, default privileges grant all table privileges (`arwdDxtm`) to `anon`, `authenticated` and `service_role`.
- For new sequences in `public`, default privileges grant `SELECT/USAGE/UPDATE` to `anon`, `authenticated` and `service_role`.
- For new functions in `public`, default privileges grant `EXECUTE` to `anon`, `authenticated` and `service_role`.
- The `jobs` schema default privileges are materially narrower: tables and sequences default to service_role only.
- Existing public schema table grants currently give anon/authenticated all seven table privileges on 25 of 27 tables; SELECT is granted on 26 of 27. RLS policies are the effective row boundary. This is not by itself proof of successful unauthorised writes, but the privilege breadth is unnecessary for many tables and makes correct RLS policy maintenance essential.
- In `jobs`, anon/authenticated SELECT is granted to eight views plus `job_notices`, `job_sources`, and `jobs_live_version`; no client DML grants on jobs base tables were found. Authenticated also has SELECT/USAGE on `job_notices_id_seq` and `jobs_audit_id_seq`, which should be reviewed for necessity.
- This default ACL issue is systemic and should be addressed before adding further public-schema objects. Candidate fix is to narrow default privileges for both object-creating roles, then grant only required table/sequence/function privileges object-by-object. Do not apply until the existing application access matrix and migration ownership are fully reconciled.

