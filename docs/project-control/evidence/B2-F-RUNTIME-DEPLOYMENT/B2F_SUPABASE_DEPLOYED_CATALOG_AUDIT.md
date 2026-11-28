# B2-F — Deployed Supabase catalog and security audit

**Checked:** 2026-11-28 (read-only; database query timestamp 2026-11-28 16:07:38 UTC)  
**Project:** `apexia Project` (`grpljrehqhauydoxvgwx`)  
**Project state:** `ACTIVE_HEALTHY`; PostgreSQL 17.11.0.018; region `ap-northeast-2`  
**Scope:** Read-only catalog, migration inventory, grants, RLS/policy inventory and Supabase advisors. No database writes or configuration changes.

## Executive result

Supabase integration access is working: the project was enumerated, project health retrieved, table metadata listed, migration inventory queried, read-only SQL executed and security/performance/health advisors retrieved.

**The database is not yet cleared for B2-F acceptance or production-readiness sign-off.** The deployed catalog materially differs from the previously inspected repository SQL baseline; the Supabase migration inventory returned no project migrations; security advisors report eight SECURITY DEFINER views at ERROR level and seven SECURITY DEFINER functions executable by both `anon` and `authenticated` roles. Persistence and backup/restore/rollback evidence are still absent.

## 1. Deployed catalog observations

- 27 base tables exist in `public`.
- A separate `jobs` schema contains 19 tables, including:
  - `jobs.authority`: 268 rows
  - `jobs.exam`: 35 rows
  - `jobs.job_sources`: 215 rows
  - `jobs.job_notices`: 7 rows
  - `jobs.watch_config`: 218 rows
  - `jobs.exam_post`: 145 rows
- Relevant `public` objects include:
  - `public.exams`: 43 rows
  - `public.syllabus_map`: 6,015 rows
  - `public.feed_items`: 1,649 rows
  - `public.notifications_posts`: 0 rows
  - `public.apexia_editorial_blueprint_versions`: 6 rows
  - `public.apexia_editorial_blueprint_upload_chunks`: 795 rows

These are separate deployed populations; counts must not be conflated (for example, `jobs.exam` 35 versus `public.exams` 43).

## 2. Migration provenance and repository mismatch

- Supabase `list_migrations` returned an empty migration list (`[]`).
- The deployed database nevertheless contains the populated `jobs` schema and `jobs.job_notices` table.
- The repository's `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md` previously recorded that no `job_notices` DDL was found in the inspected repository SQL and that deployed state was unverified.
- Live state now confirms `jobs.job_notices` exists (7 rows), so the old statement remains valid only as a repository-SQL finding; it is superseded as a statement about deployed state.
- No authoritative migration chain was returned to explain how the deployed `jobs` objects were created. Do not infer manual creation, drift, or intended semantics without reviewing the actual SQL history and deployment provenance.

## 3. RLS and grants

A read-only catalog query found 46 tables in the `public` and `jobs` schemas with RLS enabled; 20 have no policies:

- 16 `jobs` base tables: `authority`, `authority_post`, `department`, `exam`, `exam_authority`, `exam_post`, `jobs_audit`, `notice_vacancy`, `post`, `post_department`, `register`, `register_member`, `vacancy`, `vacancy_post`, `vacancy_supersedes`, `watch_config`.
- 4 `public` tables: `apexia_editorial_blueprint_upload_chunks`, `mail_log`, `push_log`, `push_subscriptions`.

RLS enabled with no policies is fail-closed for ordinary roles, not proof of public data exposure. However, `anon` and `authenticated` have table privileges on some of the four `public` tables, so access depends on RLS continuing to deny rows. The 16 `jobs` base tables have service-role grants; the inspected client-role grants instead target explicit `*_public` views. The grant/policy combination must be preserved and tested under real anon/authenticated sessions before acceptance.

## 4. Supabase security advisor findings

Observed advisor results at 2026-11-28 16:07 UTC:

| Finding | Severity | Count | Assessment |
|---|---:|---:|---|
| SECURITY DEFINER views | ERROR | 8 | All eight `jobs.*_public` views are flagged; anon/authenticated have SELECT grants. Review each view's intended public projection and use an RLS-respecting view strategy where appropriate. |
| SECURITY DEFINER functions executable by anon | WARN | 7 | Same seven functions are flagged for public execution. |
| SECURITY DEFINER functions executable by authenticated | WARN | 7 | Same seven functions are flagged for signed-in execution. |
| RLS enabled, no policy | INFO | 20 | Fail-closed configuration; confirm intended client access model. |
| Mutable function search_path | WARN | 2 | `public.touch_syllabus_map`, `jobs.bump_live_version`. |
| Extension in public schema | WARN | 1 | `pg_net`. |
| Leaked-password protection | WARN | 1 | Auth protection setting not enabled. |
| Performance: unindexed foreign keys | INFO | 24 | Review query patterns and index needs; not changed. |
| Health advisor | — | 0 | No health lints returned. |

The eight flagged views are `jobs.watch_public`, `jobs.register_public`, `jobs.authority_public`, `jobs.exam_public`, `jobs.post_public`, `jobs.vacancy_public`, `jobs.notice_public` and `jobs.source_public`. All have SELECT grants for `anon` and `authenticated`. Their definitions select columns from the `jobs` base tables; several expose operational source/watch metadata. This is a review finding, not a conclusion that exploitation occurred.

The seven flagged SECURITY DEFINER functions are `jobs.search(text)`, `public.apexia_current_profile_role()`, `public.handle_new_user()`, `public.is_owner_admin()`, `public.mail_sent_today()`, `public.prevent_profile_role_escalation()` and `public.push_sub_count()`. Advisor flags indicate anon/authenticated EXECUTE access. Function intent, callable context and least-privilege grants require senior security review before any change.

## 5. B2-F runtime/deployment verification

- Exact-head GitHub Actions run [46163502678](https://github.com/eduapexia-hub/apexia/actions/runs/46163502678) **PASS** on `fb04230d3986c6f89a65a491eed3de3030f2bca6`.
- Static build, route/bank integrity, bundle budget, loopback HTTP and Cloudflare branch-preview HTTP smoke all passed.
- Cloudflare preview smoke followed redirects after the prior attempt failed on HTTP 308 for `/practice.html`; the corrected exact-head check returned HTTP 200 for all 13 checked paths/assets.
- Artifact [15269884077](https://github.com/eduapexia-hub/apexia/actions/runs/46163502678/artifacts/15269884077).
- Cloudflare bot reported successful deployment of `fb04230` to the branch preview: https://senior-m5-b2-identity-reconc.apexiawb.pages.dev.
- This proves static/HTTP edge reachability only. It does not prove interactive browser workflows, authentication, live Supabase client behaviour, persistence, production deployment or backup/restore.

## 6. Explicit non-actions and remaining gates

No DDL, migration, grant, RLS policy, function, view, extension, Auth setting, data row, secret, backup, restore, rollback or production deployment was changed.

B2-F remains **IN_PROGRESS / BLOCKED / NOT ACCEPTED** until:
1. The eight SECURITY DEFINER views and seven publicly executable SECURITY DEFINER functions receive a reviewed security disposition and required remediation is implemented/tested under explicit authorization.
2. Deployed schema and migration provenance are reconciled with version-controlled SQL; an empty migration inventory must be explained.
3. The authoritative M5 Stage 1/2 persistence contract is approved and a non-production persistence test is completed. Stage 1/2 remain in-memory; do not repurpose `feed_items.raw` or create a table by inference.
4. Backup, restore and rollback are demonstrated in a safe staging environment.
5. Browser-level interaction and authenticated/unauthenticated access checks are performed without exposing production data.

B2-G/H remain NOT STARTED. B2 overall and M5 remain NOT ACCEPTED. No acceptance gate is waived.


## 7. Repository SQL and migration path cross-check

The active repository tree was inspected for SQL and migration paths. The tracked `supabase/migrations/` directory contains two migration files: `20261106_apexia_profile_role_guard.sql` and `20261106_owner_only_policy.sql`. Other tracked Supabase SQL includes `supabase/schema.sql` and numbered `supabase/step*.sql` scripts for the legacy public application schema. The tree contains no tracked SQL migration defining the deployed `jobs` schema or `jobs.job_notices`; GitHub code search for `CREATE TABLE job_notices`, `CREATE VIEW watch_public` and `jobs.job_notices` returned no matches (search result marked incomplete, so absence is qualified to inspected tracked SQL paths and search result only).

The repository migration files do contain role/security functions in `public`, but the live advisor flags callable SECURITY DEFINER functions and the migration inventory is empty. The deployed ACL state must therefore be compared to the exact intended migration state; do not assume the two files have been applied or that their intended REVOKE/GRANT rules are active.



## 8. Session 62 independent catalog/ACL/policy recheck (2026-11-28)

The project, migration inventory, table metadata, PostgreSQL catalog, function definitions, view definitions, grants and `pg_policies` were re-queried read-only. Security advisor findings were re-observed at approximately 2026-11-28 16:49:47 UTC; performance advisor still reports 24 unindexed foreign keys and health advisor returns no lints.

### View exposure review

All eight views `jobs.authority_public`, `exam_public`, `notice_public`, `post_public`, `register_public`, `source_public`, `vacancy_public` and `watch_public` have SELECT privileges for anon and authenticated and currently execute as view owner (no `security_invoker=true` reloption). Notable projected fields include authority contact/notes, source URLs, job-source status/watch URLs/parser, and watch-config listing URL/parser family/methods/TLS profile/deep links/district path. Review these columns against the actual public product requirement. This is an exposure surface, not evidence that any actor has exploited it.

### Function ACL and tracked migration comparison

Live function definitions and ACLs were retrieved for:
- `jobs.search(text)`: SECURITY DEFINER, postgres owner, fixed `search_path=jobs, pg_temp`, anon/authenticated EXECUTE.
- `public.apexia_current_profile_role()`: SECURITY DEFINER, reads role for `auth.uid()`, fixed `search_path=public, pg_temp`; tracked `20261106_apexia_profile_role_guard.sql` revokes PUBLIC and grants authenticated, while live ACL also includes anon.
- `public.handle_new_user()`: SECURITY DEFINER trigger function; live ACL includes PUBLIC, anon and authenticated. Direct client EXECUTE is not needed for trigger invocation.
- `public.is_owner_admin()`: SECURITY DEFINER helper used by multiple owner/admin RLS policies; tracked `20261106_owner_only_policy.sql` creates/replaces it but does not revoke PUBLIC. Do not revoke authenticated without redesigning the policy helper path.
- `public.mail_sent_today()` and `public.push_sub_count()`: SECURITY DEFINER aggregate helpers over operational tables; both have PUBLIC/anon/authenticated EXECUTE in live ACL.
- `public.prevent_profile_role_escalation()`: SECURITY DEFINER trigger function; tracked role-guard migration explicitly revokes PUBLIC, but live ACL still includes anon/authenticated. Trigger invocation does not require direct client EXECUTE.

All seven functions are postgres-owned. The advisor's anon/authenticated findings are valid grant-state observations; per-function intended access must be decided individually. In particular, trigger-only routines should not be exposed as RPC endpoints, while role helpers referenced by RLS require authenticated execution or a reviewed alternative.

### RLS/policy observations

The 20 RLS-enabled/no-policy tables remain fail-closed for ordinary client roles unless a privileged path bypasses RLS. The `jobs` schema has explicit anon/authenticated SELECT policies on `job_notices`, `job_sources` and `jobs_live_version`; the eight public views have grants independent of base-table client grants. Four public operational tables without policies are upload chunks, mail_log, push_log and push_subscriptions. Test the combined table ACL, view behavior, RLS and policy-helper execution with actual anon/auth sessions before declaring the boundary safe.

### Remediation guardrail

Do not mass-convert the eight views to SECURITY INVOKER without first designing client access to their base tables; the jobs base tables are not directly granted to anon/authenticated, so a conversion alone may break intended public reads. Do not blanket-revoke authenticated from every flagged function because `apexia_current_profile_role` and `is_owner_admin` participate in RLS policy evaluation. Do not create a migration baseline from the empty ledger without recovering the actual deployed jobs-schema DDL/provenance. No remediation was applied in Session 62.


## Supplemental security dependency checks (Session 64)

- `public` schema USAGE is granted to PUBLIC; `jobs` schema USAGE is granted to anon and authenticated. This confirms the schema namespaces are reachable to API roles, but object ACLs and RLS still determine effective access.
- Client SELECT grants in `jobs` are limited to the eight `*_public` views plus the three policy-backed base tables `job_notices`, `job_sources`, and `jobs_live_version`. The 16 other jobs base tables have no client policy; service_role has operational table privileges.
- The live public schema has anon/authenticated table grants across numerous content and operational tables; RLS policies therefore remain a critical security boundary. Four public operational tables have RLS enabled and no policies: `apexia_editorial_blueprint_upload_chunks`, `mail_log`, `push_log`, and `push_subscriptions`. Their no-policy state is fail-closed under normal RLS enforcement, but broad grants warrant review; do not treat grant presence alone as data exposure.
- The public RLS policy dependency query found `public.is_owner_admin()` referenced by owner/admin policies across audit_logs, chapters, current_affairs, email_jobs, exam_families, exams, feed_items, lessons, notifications_posts, plans, profiles, questions, resources, site_settings, sources, subjects, syllabus_map, test_questions and tests. `public.apexia_current_profile_role()` is referenced by the authenticated profile-update policy. Neither helper can be indiscriminately revoked from authenticated without redesigning and retesting its policy path.
- Trigger inventory including `auth` found four enabled non-internal triggers relevant to reviewed functions:
  - `auth.users.on_auth_user_created` → `public.handle_new_user()` (AFTER INSERT)
  - `public.profiles.trg_prevent_profile_role_escalation` → `public.prevent_profile_role_escalation()` (BEFORE INSERT OR UPDATE)
  - `public.syllabus_map.syllabus_map_touch` → `public.touch_syllabus_map()` (BEFORE UPDATE)
  - `jobs.job_notices.trg_job_notices_version` → `jobs.bump_live_version()` (AFTER INSERT/UPDATE/DELETE, statement-level)
- Trigger-only functions do not need direct client RPC EXECUTE grants merely to fire through their trigger. The profile helpers have separate policy/trigger dependencies and must be evaluated separately.
- Full 46-table metadata, columns, defaults/checks, primary/foreign keys, 87 indexes, 45 policies, eight view definitions/ACLs, nine SECURITY DEFINER or flagged-path function definitions/ACLs, and three triggers within public/jobs are preserved in `B2F_SUPABASE_SCHEMA_SECURITY_SNAPSHOT_2026-11-28.md`. The separate auth.users trigger is recorded above.

## Repository baseline comparison (Session 64)

- The tracked `supabase/schema.sql` defines 18 public tables, while deployed public contains 27. Nine live public tables are not defined in that file: `resources`, `sources`, `feed_items`, `email_jobs`, `mail_log`, `push_subscriptions`, `push_log`, `apexia_editorial_blueprint_versions`, and `apexia_editorial_blueprint_upload_chunks`.
- Several live public tables have material column drift from `supabase/schema.sql`; examples include expanded `profiles` and `syllabus_map` definitions. The live snapshot is authoritative for what exists now; repo SQL is a partial design/bootstrap artifact, not a faithful complete dump of deployed state.
- Neither the two tracked public migrations nor `supabase/schema.sql` defines the deployed 19-table `jobs` schema. Supabase migration inventory is empty. No historical migration row has been fabricated.
- The schema snapshot is catalog-derived metadata, not executable restore SQL. It does not contain row data, secrets, auth users, storage objects, extension configuration, grants outside recorded object ACLs, or a complete database dump.

## Session 64 disposition

Read-only reconstruction only. No Supabase writes, DDL, DML, grants/revokes, policy changes, Auth setting changes, extension changes, migration operations, backup/restore, or deployment occurred. Zero-cost constraint observed. B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED.


## Default-privilege and client ACL review (Session 64)

Read-only inspection of `pg_default_acl`, relation grants and sequence ACLs revealed a significant additional least-privilege issue:

- For new tables created by either `postgres` or `supabase_admin` in `public`, default privileges grant all table privileges (`arwdDxtm`) to `anon`, `authenticated` and `service_role`.
- For new sequences in `public`, default privileges grant `SELECT/USAGE/UPDATE` to `anon`, `authenticated` and `service_role`.
- For new functions in `public`, default privileges grant `EXECUTE` to `anon`, `authenticated` and `service_role`.
- The `jobs` schema default privileges are materially narrower: tables and sequences default to service_role only.
- Existing public schema table grants currently give anon/authenticated all seven table privileges on 25 of 27 tables; SELECT is granted on 26 of 27. RLS policies are the effective row boundary. This is not by itself proof of successful unauthorised writes, but the privilege breadth is unnecessary for many tables and makes correct RLS policy maintenance essential.
- In `jobs`, anon/authenticated SELECT is granted to eight views plus `job_notices`, `job_sources`, and `jobs_live_version`; no client DML grants on jobs base tables were found. Authenticated also has SELECT/USAGE on `job_notices_id_seq` and `jobs_audit_id_seq`, which should be reviewed for necessity.
- This default ACL issue is systemic and should be addressed before adding further public-schema objects. Candidate fix is to narrow default privileges for both object-creating roles, then grant only required table/sequence/function privileges object-by-object. Do not apply until the existing application access matrix and migration ownership are fully reconciled.

