# Production migration-baseline recovery manifest — Session 473

**Date:** 12 December 2026  
**Work ID:** `B2G9-3-MIGRATION-BASELINE-473`  
**Project:** `grpljrehqhauydoxvgwx` / apexia Project / ACTIVE_HEALTHY / PostgreSQL 17.11  
**Evidence source:** `supabase/migrations/20261128183255_b2f_schema_only_reconstruction_20261128.sql`  
**Snapshot blob:** `b5cf29aae63cc21d15372d62198e318718a2d7b0`  
**Current branch start:** `443e09e13ea614856651daf9b3cde96cff47cf11`  
**Status:** STRUCTURAL SNAPSHOT PARITY — BOUNDED / QUALIFIED; NOT AN AUTHORITATIVE MIGRATION BASELINE.

## 1. Purpose and boundary

This manifest records a read-only comparison of the 28 November production-catalogue schema snapshot against the current live public/Jobs catalogue on 12 December 2026. It is intended to reduce uncertainty before any CLI-generated baseline recovery work.

It does **not** certify a historical migration sequence, complete production dump, full database equivalence, current ACL equivalence, extension/provider equivalence, or safe production rollout. No migration-history row, SQL object, grant, policy, schema, function, trigger, data row or setting was changed.

## 2. High-confidence structural matches

The 28-Nov snapshot and the current live public/Jobs catalogue match at the bounded object identity/name level checked:

| Object family | Snapshot | Current live | Reconciliation |
|---|---:|---:|---|
| Base tables | 46 | 46 | Names and schemas match |
| Views | 8 | 8 | Names and schemas match |
| Sequences | 7 | 7 | Names and schemas match |
| Total relations including sequences | 61 | 61 | Relation identity/type set matches |
| Functions | 9 | 9 | Schema/name/identity-signature set matches |
| RLS policies | 45 | 45 | Schema/table/policy-name set matches |
| Declared table constraints | 161 | 161 | Constraint-name sets match; attachment/definition not compared |
| Explicit non-constraint indexes in snapshot | 17 | Present live | All 17 index names present; definitions not compared |
| RLS-enabled tables | 46 | 46 | Enabled-table set matches; no enablement mismatch |
| Application-owned triggers in snapshot | 4 | 4 observed live | Trigger names/table dependencies observed live |

### Column-name parity

All 46 snapshot table definitions were parsed and compared with live `information_schema.columns`. Each table has the same column-name set and count. The comparison did not check column order, data types, collation, nullability, identity/generated attributes, defaults, comments or constraints' expressions.

### Trigger qualification

The four snapshot application triggers are present live:
- `auth.users.on_auth_user_created`
- `jobs.job_notices.trg_job_notices_version`
- `public.profiles.trg_prevent_profile_role_escalation`
- `public.syllabus_map.syllabus_map_touch`

The live catalogue contains 13 additional non-internal triggers in cron/realtime/storage-managed schemas. The 28-Nov app-schema snapshot explicitly excludes provider-managed extension objects; these live triggers must be preserved and are not evidence of application drift by themselves.

### Index and constraint qualification

The 17 explicit indexes declared by the snapshot are present live. The live catalogue reports 87 indexes overall; the additional index identities include indexes backing primary-key and unique constraints. The snapshot and live catalogue also report 161 constraint names, but this session did not compare each constraint definition, owning table, validation state or backing index definition.

## 3. Important live state carried into the recovery baseline

- Production migration API returned an empty list.
- `to_regclass('supabase_migrations.schema_migrations')` is false; the production migration-history relation is absent.
- Current public/Jobs application catalogue contains 54 tables/views and 9 functions; the 7 Jobs sequences bring the relation total to 61.
- All 46 public/Jobs base tables have RLS enabled; RLS enablement does not prove least-privilege grants or safe view/function exposure.
- All eight Jobs legacy views currently have NULL `reloptions` (no explicit `security_invoker=true`). The three Jobs base-table SELECT grants and all eight view SELECT grants to anon/auth, `jobs.search`'s SECURITY DEFINER posture, and public mail/push operational-table ACLs remain open findings under F9.3-007/F9.3-011.
- Current live function metadata still includes the nine functions listed in the snapshot. Function bodies, ACLs and role dependencies require a separate semantic comparison.
- The 10-Dec mail/push candidate objects remain absent in production: `mail_log.last_attempt_at`, `reserve_mail_daily_slot`, `push_rate_limits`, `consume_push_rate_limit`.

## 4. What the snapshot does not establish

The snapshot header states it is a current schema snapshot captured 28-Nov, not a reconstructed historical chain. It also excludes provider-managed extension objects and `supabase_admin` default ACLs. The SQL archive does not include application row contents, Auth identities, Storage object bytes or provider configuration.

This session did not yet compare:
1. Every column's data type, length, nullability, default, collation, identity/generated expression, comments and order.
2. Every PK/FK/unique/check/exclusion constraint definition, deferrability, validation state and exact relation binding.
3. Every view definition and owner/options; every function body, language, volatility, security mode, search_path, owner and EXECUTE ACL.
4. Every trigger definition/enabled state and all trigger dependencies outside the four application-owned triggers.
5. Table, column, sequence, schema and function ACLs; grants/revokes; owner changes; PUBLIC grants; default privileges; role membership and provider-managed ACLs.
6. Extension versions, extension-owned objects, event triggers, publications, cron/net/storage/auth provider configuration and other Supabase-managed schemas/objects.
7. Sequence current values, large-object contents, data, Auth state, Storage bytes, Edge Function source/configuration, Cron payloads/secrets or external service state.

The SQL file contains 220 GRANT statements and 2 REVOKE statements. Their current live semantic equivalence has **not** been established in this session. The snapshot is not sufficient to infer that all grants/default privileges remain unchanged.

## 5. Source classification

| Repository artifact | Evidence class | Safe interpretation |
|---|---|---|
| `20261128183255_b2f_schema_only_reconstruction_20261128.sql` | Production-catalogue schema snapshot | Strong structural comparison candidate; not migration history; not a replay candidate |
| `20261128183433_...` and `20261128183534_...` | B2F ACL reconciliation archive | Validation/recovery evidence; not a production change record |
| `20261128184501_...` through `20261128185710_...` | B2F validation security/runtime migrations | Applied to isolated validation project only; never replay against production by assumption |
| `20261129125309_m5_stage1_stage2_persistence.sql` | Validation-only persistence migration | Not production evidence or authority |
| `20261129132705_...` and `20261129161814_...` | Validation-only ACL/resource and R-018 provenance | Validation evidence only |
| `20261106_apexia_profile_role_guard.sql` and `20261106_owner_only_policy.sql` | Original repository migration candidates | Definitions corroborate parts of live state; remote ledger absence means exact application/version history is unproven |
| `20261210113000_b2g9_mail_atomic_daily_cap_20261210.sql` and `20261210124000_b2g93_push_rate_limit_production_candidate_20261210.sql` | Unapplied B2G-9.3 source candidates | Not production schema; do not apply without new baseline, clean-PostgreSQL review and specific approval |
| `supabase/schema.sql` | Earlier “Production Schema v1” bootstrap | Not a complete current production baseline |

## 6. Recommended baseline-recovery sequence

1. Re-fetch the live production catalogue immediately before any baseline-generation action.
2. Complete the semantic comparison gaps in §4, beginning with table/column defaults and types, constraints, function/view definitions, ACLs and default privileges.
3. Reconcile the exact current catalog with the 28-Nov snapshot and the two original 6-Nov function/policy source migrations. Keep unreconciled or provider-managed objects explicitly excluded; do not fabricate historical migration versions.
4. Recreate a local Supabase CLI project/configuration through the normal repository workflow, verify supported CLI commands/version, and generate a fresh schema-only pull/dump. Compare the generated artifact to the 28-Nov snapshot and the live metadata.
5. Treat any command that records `supabase_migrations.schema_migrations` in production as a production metadata write. Obtain a specific owner approval and the required backup/rollback prerequisites before running it.
6. Do not apply the Session 34 validation remediation chain or either 10-Dec candidate migration during baseline reconstruction. Those are separate change candidates requiring exact review, clean PostgreSQL 17 testing, rollback and specific owner approval.

## 7. Acceptance truth

**F9.3-010 remains OPEN.** Structural parity is improved, but production migration history remains absent and the full semantic/ACL/provider baseline has not been reconciled. Production DDL, ACL, RLS, function, schema exposure or migration-history stamping remains blocked.

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 is NOT STARTED. M5 is NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.


## Session 474 addendum — direct ACL and default-privilege reconciliation (12 December 2026)

This read-only addendum extends the Session 473 structural manifest.

### Results

- The snapshot's direct table/sequence GRANT statements expand to 777 role/privilege tuples for anon, authenticated, service_role and PUBLIC. All 777 are present in the live catalogue.
- The live relation ACLs contain 104 additional `MAINTAIN` tuples not enumerated in the snapshot's per-object GRANT section:
  - Jobs: `service_role` has MAINTAIN on 27 Jobs relations (19 base tables + 8 views).
  - Public: `service_role` has MAINTAIN on 27 public tables; `anon` and `authenticated` each have MAINTAIN on 25 public tables.
- The 25 public tables with anon/authenticated MAINTAIN are: `attempts`, `audit_logs`, `chapters`, `current_affairs`, `email_jobs`, `exam_families`, `exams`, `feed_items`, `follows`, `lesson_progress`, `lessons`, `mail_log`, `notifications_posts`, `plans`, `profiles`, `push_log`, `push_subscriptions`, `questions`, `resources`, `site_settings`, `sources`, `subjects`, `syllabus_map`, `test_questions`, `tests`. All 25 have RLS enabled. The two remaining public MAINTAIN entries are service_role only.
- PostgreSQL 17 documents MAINTAIN as permitting VACUUM, ANALYZE, CLUSTER, REFRESH MATERIALIZED VIEW, REINDEX and LOCK TABLE ([official docs](https://www.postgresql.org/docs/17/ddl-priv.html)). This is a database privilege, not an observed row-read result. No maintenance operation or HTTP invocation was attempted.
- Snapshot schema ACL tuples (7) match live. Snapshot function EXECUTE ACL tuples (29) match live.
- All 47 snapshot Postgres-owned default-privilege tuples are present live. The current catalogue also contains 12 additional Postgres-grantee default-ACL tuples and 48 `supabase_admin` default-ACL tuples; the snapshot explicitly excludes provider-managed `supabase_admin` defaults.

### Interpretation and acceptance

The 104 additional MAINTAIN tuples are not represented in the snapshot's per-object GRANT statements even though MAINTAIN appears in the snapshot's future-object default-privilege declarations. Their exact provenance/timing is not established here. A fresh CLI-generated schema-only pull/dump must capture and explain this difference; the 28-Nov snapshot must not be replayed or stamped as a production baseline.

F9.3-010 remains OPEN / production DDL blocked. F9.3-011 remains OPEN. No production ACL, SQL, migration, RLS, schema, function, data, deployment or settings change occurred.

---


## Session 475 addendum — exact relation and default ACL disposition (12 December 2026)

This read-only catalogue delta extends Session 474. It did not write to the database.

### Direct MAINTAIN ACL tuples

The public/jobs catalogue query returned 158 MAINTAIN rows, including 54 postgres owner self-ACL rows. The 104 non-owner tuples are owner postgres, grantor postgres, with no grant option:
- service_role on 27 Jobs relations (19 base tables + 8 views);
- service_role on 27 public tables;
- anon on 25 public tables;
- authenticated on the same 25 public tables.

The 25 public relations with anon/authenticated MAINTAIN are: attempts, audit_logs, chapters, current_affairs, email_jobs, exam_families, exams, feed_items, follows, lesson_progress, lessons, mail_log, notifications_posts, plans, profiles, push_log, push_subscriptions, questions, resources, site_settings, sources, subjects, syllabus_map, test_questions and tests. All have RLS enabled. The 27 public service_role relations are these 25 plus apexia_editorial_blueprint_upload_chunks and apexia_editorial_blueprint_versions. The Jobs service_role list is: authority, authority_post, authority_public, department, exam, exam_authority, exam_post, exam_public, job_notices, job_sources, jobs_audit, jobs_live_version, notice_public, notice_vacancy, post, post_department, post_public, register, register_member, register_public, source_public, vacancy, vacancy_post, vacancy_public, vacancy_supersedes, watch_config and watch_public.

No maintenance SQL or HTTP operation was attempted. This is not evidence of row disclosure, DML, route callability or breach.

### Default ACL groups

Target schema live counts:
- postgres owner / jobs: 3 sequence + 8 table tuples = 11; service_role only.
- postgres owner / public: 4 function + 12 sequence + 32 table tuples = 48.
- supabase_admin owner / public: 4 function + 12 sequence + 32 table tuples = 48; provider-managed.

The 47 Postgres-owned defaults enumerated by the snapshot remain present. The 12 additional Postgres-owned entries are public self-grantee defaults to postgres: EXECUTE on future functions ×1, SELECT/UPDATE/USAGE on future sequences ×3, and eight table privileges on future tables ×1. Origin/timing is unresolved. The provider-owned supabase_admin public defaults are excluded from application migration writes. Defaults in cron, extensions, graphql/graphql_public, realtime, auth and storage are provider/system scope and were not changed.

The existing postgres-owned public defaults continue to grant anon/authenticated all eight table privileges (including MAINTAIN, TRUNCATE, REFERENCES and TRIGGER), sequence SELECT/UPDATE/USAGE and function EXECUTE for future objects created by postgres. This is an existing baseline risk, not the 12-tuple delta. It must be tested and narrowed through a separate approved default-privilege design. No provider default ACL is to be blanket-rewritten.

See Session 475 report and Jobs Data API least-privilege design for the object matrix, preconditions and rollback runbook. F9.3-010 remains open and blocks production DDL; F9.3-011 remains open.
