# Senior Session 475 — B2G-9.3 object-level least-privilege disposition

**Date:** 12 December 2026  
**Work ID:** B2G9-3-ACL-OBJECT-DISPOSITION-475  
**Workstream:** M5 / B2G-9.3 / F9.3-007, F9.3-010, F9.3-011  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g93-alert-runtime-truthfulness-2026-12-10  
**PR #32 start SHA:** df1c7c3dc729e2ddffcabdd772911178b76fdb32  
**PR base:** senior/control-centre-m5-m6-reset-2026-12-10 at b4f50c6ab5716a1365645298347e6cc46e63145b

## 1. Scope and continuity

Continued from Session 474 without repeating Sessions 468–474. Reused the 28-Nov structural snapshot, Sessions 472–474 Jobs API/ACL findings and the existing SECURITY DEFINER dependency review. This session performed only a targeted read-only pg_catalog delta for direct MAINTAIN ACLs and default ACLs, then prepared object-level dispositions and an approval-gated migration/rollback runbook.

The Supabase database connection was used only for SELECT catalogue queries. No application rows, personal data, contact details, endpoints, messages or credentials were selected. Excluded: production SQL/maintenance, grants/revokes/default ACL writes, migrations or migration-history stamping, RLS/policy/function/view/schema/Data API setting changes, deployment/provider actions, data deletion, PR lifecycle changes, Jobs API architecture choice, 9.4 start and M5 acceptance.

## 2. Method and hard boundary

Project grpljrehqhauydoxvgwx, PostgreSQL 17.11. Relation ACLs were expanded from pg_class.relacl with aclexplode and joined to pg_namespace/pg_roles, filtered to public/jobs and MAINTAIN. Default ACLs were expanded from pg_default_acl.defaclacl and grouped by default-ACL owner, schema, object type and grantee.

The Supabase migration-list API returned an empty array. The execution runtime has no Supabase CLI executable and no local repository checkout. Therefore no CLI schema-only pull/dump, full semantic baseline or clean-PostgreSQL validation was completed. Catalogue queries are useful live evidence but are not a substitute for the reproducible CLI baseline required by F9.3-010.

## 3. Direct MAINTAIN ACL results

The live query returned 158 MAINTAIN ACL rows, including 54 postgres owner self-ACL entries. The 104 non-owner tuples are all owned by postgres, granted by postgres and have no grant option:

| Schema | Grantee | Scope | Count |
|---|---|---|---:|
| jobs | service_role | 19 base tables + 8 views | 27 |
| public | service_role | 27 tables | 27 |
| public | anon | same 25 public tables listed below | 25 |
| public | authenticated | same 25 public tables listed below | 25 |

The 25 public tables with anon and authenticated MAINTAIN are: attempts, audit_logs, chapters, current_affairs, email_jobs, exam_families, exams, feed_items, follows, lesson_progress, lessons, mail_log, notifications_posts, plans, profiles, push_log, push_subscriptions, questions, resources, site_settings, sources, subjects, syllabus_map, test_questions and tests. All 25 have RLS enabled.

The 27 public relations with service_role MAINTAIN are those 25 tables plus apexia_editorial_blueprint_upload_chunks and apexia_editorial_blueprint_versions.

The 27 Jobs relations with service_role MAINTAIN are: authority, authority_post, authority_public, department, exam, exam_authority, exam_post, exam_public, job_notices, job_sources, jobs_audit, jobs_live_version, notice_public, notice_vacancy, post, post_department, post_public, register, register_member, register_public, source_public, vacancy, vacancy_post, vacancy_public, vacancy_supersedes, watch_config and watch_public.

No anon/authenticated MAINTAIN tuple was found in Jobs. No maintenance SQL or HTTP maintenance operation was attempted. This is database ACL evidence only; it does not prove HTTP callability, row disclosure, DML, misuse, exploit or breach.

**Disposition:** candidate removal of MAINTAIN from anon/authenticated on the exact 25 public relations, after fresh ACL baseline capture, consumer check, clean PostgreSQL validation and specific owner approval. Review service_role MAINTAIN separately against actual maintenance/worker use; do not blanket-revoke or assume it is needed. Preserve postgres ownership and provider-managed privileges.

## 4. Default ACL results and future-object risk

The target-schema default ACL counts are:

| Default-ACL owner | Schema | Object family | Count | Current grants |
|---|---|---|---:|---|
| postgres | jobs | sequences | 3 | service_role: SELECT, UPDATE, USAGE |
| postgres | jobs | tables | 8 | service_role: DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE |
| postgres | public | functions | 4 | anon, authenticated, postgres, service_role: EXECUTE each |
| postgres | public | sequences | 12 | anon, authenticated, postgres, service_role: SELECT, UPDATE, USAGE each |
| postgres | public | tables | 32 | anon, authenticated, postgres, service_role: DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE each |
| supabase_admin | public | functions | 4 | same four grantees: EXECUTE each |
| supabase_admin | public | sequences | 12 | same four grantees: SELECT, UPDATE, USAGE each |
| supabase_admin | public | tables | 32 | same four grantees: eight table privileges each |

All 47 Postgres-owned default ACL tuples in the 28-Nov snapshot remain present. The live catalogue has 59 Postgres-owned defaults in public/jobs: 11 in jobs and 48 in public. The 12 additional tuples are all explicit public-schema defaults to grantee postgres itself: function EXECUTE ×1, sequence SELECT/UPDATE/USAGE ×3, and the eight table privileges ×1. Their origin/timing is unresolved; do not infer their provenance or silently fold them into the archived snapshot.

The 48 supabase_admin public-schema default ACL tuples are provider-owned and excluded from application migration remediation. Other provider-managed defaults exist in cron, extensions, graphql/graphql_public, realtime, auth and storage; those schemas are outside this public/jobs application package and were not changed.

**Separate F9.3-011 finding:** postgres-owned public defaults give anon/authenticated all eight table privileges on future public tables, sequence SELECT/UPDATE/USAGE and function EXECUTE. This broad future-object policy is already present in the 28-Nov snapshot; it is not the 12-tuple difference. It applies only to future objects created by postgres, not retroactively to existing objects. RLS does not replace object-level privilege minimization and does not row-filter TRUNCATE or MAINTAIN.

**Target policy:** remove broad anon/authenticated defaults on future tables, sequences and functions only after app/migration dependency review; issue explicit per-object/column/function grants for approved use cases and appropriate RLS. Do not default-grant client MAINTAIN, TRUNCATE, REFERENCES or TRIGGER. Keep service-role access explicit and minimal. Do not alter provider-owned supabase_admin or supabase_auth_admin defaults.

## 5. Object-by-object application disposition

| Object group | Evidence-backed proposed target | Preconditions |
|---|---|---|
| 25 public anon/auth MAINTAIN grants | Revoke only MAINTAIN from those roles on the exact relations; preserve other privileges until separately reviewed. | Baseline capture, no client maintenance need, owner approval, exact before/after ACL comparison. |
| postgres-owned public defaults | Replace broad client defaults for tables/sequences/functions with no client defaults; add explicit grants per approved contract. | Enumerate all migrations/object creation paths; disposable PostgreSQL 17 future-object tests. |
| public service_role MAINTAIN | Retain only if documented maintenance consumers require it. | Cron/worker/operator maintenance inventory and service-role boundary review. |
| Jobs service_role MAINTAIN | Retain only minimum required for ingestion/maintenance. | Jobs ingestion/operator dependency map and owner API decision. |
| jobs.job_sources, job_notices, jobs_live_version | If private/static-only is selected, remove client Data API access; otherwise design a separate safe API projection. | External consumer inventory and explicit private/static-only vs curated public API owner decision. |
| Eight legacy Jobs SECURITY DEFINER views | Remove client access if private/static-only; if public API is required, use a separate versioned, safe security_invoker projection. | Owner API decision, consumer mapping, clean-DB tests and row-safe HTTP validation. |
| jobs.search(text) | Revoke anon/auth execution for private/static-only; if needed, replace with bounded invoker search over curated public data. | External consumers, bounded positive/negative HTTP tests and owner approval. |
| mail_log, push_log, push_subscriptions | Keep operational registries server-owned; remove browser-role table privileges/MAINTAIN only after verifying actual deployed function dependencies. | Deployed mail v4/push v3 role checks, migration ordering and exact candidate validation. |
| mail_sent_today(), push_sub_count() | Treat as admin/ops aggregates; remove public execution if no supported consumer or replace with an owner-authorized route. | UI/worker consumer inventory and replacement dashboard behavior. |
| is_owner_admin() | Preserve execution required by many RLS policies, including Storage; do not blanket revoke. | Separate function body/search_path and RLS/Storage regression review. |
| apexia_current_profile_role() | Preserve execution required by profiles own-update WITH CHECK policy. | Authenticated self-role and anon NULL policy tests. |
| handle_new_user(), prevent_profile_role_escalation() | Preserve triggers; restrict direct client execution only after trigger tests. | Auth-user creation, profile update and escalation regression tests. |
| jobs.bump_live_version() | Preserve trigger; review fixed search_path and direct execute ACL independently. | job_notices insert/update and live-version trigger regression. |

The earlier Sessions 469–472 function/view dependency analysis remains authoritative and was not repeated. No choice was made between the private/static-only and curated-public Jobs API alternatives.

## 6. Migration and rollback runbook — not executable SQL

No executable migration is issued. The migration ledger is empty; the 28-Nov schema snapshot is not historical migration provenance; PR #32 SQL files are unapplied hand-authored candidates, not a safe baseline.

Preflight:
1. In a local repository environment with the repo-supported Supabase CLI, verify CLI version and current db pull/help syntax; confirm the linked project identity before a schema-only pull/dump.
2. Capture relation and column ACLs, sequence/schema/function ACLs, role memberships, all default ACLs by owner/schema/object family, ownership, view definitions/options, function definitions/security/search_path, policies and trigger dependencies.
3. Compare this capture to the 28-Nov snapshot, Sessions 473–475 and the repository migration files. Keep missing historical migrations unknown; never fabricate or stamp migration rows.
4. Capture exact before-state ACL/default-ACL details for inverse SQL. Preserve provider-owned ACLs.
5. Resolve Jobs API consumer architecture with the owner. Generate the migration using the repository's normal CLI migration workflow, then validate against disposable PostgreSQL 17/Supabase before owner review.

Required tests:
- anon/authenticated/service_role positive and negative tests for each approved table/view/function/sequence;
- browser roles denied MAINTAIN/TRUNCATE where not required (do not test destructive operations against production);
- RLS and column projections for supported user paths, with no operational contact/notes/parser/watch/TLS/egress/diagnostic output;
- future-object tests that create disposable objects as the relevant owner and inspect resultant ACLs;
- RLS helpers, auth/profile/job-notice triggers, static Jobs JSON, Supabase Security Advisor, exact-candidate CI and clean restore/rollback;
- deployed route checks only after an approved deployment, without reading rows.

Rollback:
- Capture exact grantor/grantee/privilege/grant-option and owner state before change.
- Build inverse ACL/default-ACL statements from that exact capture; restore only exact prior privileges to exact objects/roles. Never use generic GRANT ALL as a shortcut.
- Preserve provider ACLs and ownership; rehearse on the clean PostgreSQL database.
- Deploy schema and Edge Function versions as a compatible pair; stop on unexpected route behavior, worker/trigger regression, out-of-scope ACL diff, provider-object drift, baseline mismatch or clean-test failure.

## 7. Acceptance truth and non-actions

| Gate | Session 475 disposition | Status |
|---|---|---|
| F9.3-007 | Prior row-free anonymous Jobs HTTP proof reused; complete hostile-path/object API review and Jobs contract decision remain open. No MAINTAIN HTTP test. | OPEN |
| F9.3-010 | Target ACL detail improved, but CLI schema-only baseline, full semantic definitions and migration provenance remain absent. | OPEN — production DDL blocked |
| F9.3-011 | Direct MAINTAIN and broad future public defaults enumerated; object-level targets documented but not implemented or clean-tested. | OPEN |
| Other 9.3 gates | No new deployed/manual/provider/data-rights/accessibility evidence in this package. | OPEN / unchanged |

Read-only pg_catalog queries completed; Supabase migration list returned empty. No application/test/workflow/build input changed, so no Actions run is claimed or required. No production SQL/write, grant/revoke/default-ACL change, RLS/policy/function/view/schema/Data API setting change, direct maintenance operation, data read/deletion, deployment, provider invocation, secret access, billing/spend, merge, PR close, retarget, force-push or branch rewrite occurred.

**Overall:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 NOT STARTED. M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**Next action:** obtain an authoritative CLI-generated current schema-only baseline in a local repository environment; reconcile semantic definitions/ACLs; get the owner Jobs API contract decision; then prepare exact clean-PostgreSQL-tested migration and inverse package for separate approval. Do not start 9.4 before 9.3 acceptance.
