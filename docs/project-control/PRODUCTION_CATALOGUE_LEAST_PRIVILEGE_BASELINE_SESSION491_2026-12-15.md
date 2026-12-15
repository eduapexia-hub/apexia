# Production catalogue and least-privilege baseline — Session 491

**Date:** 15 December 2026  
**Work ID:** `B2G9-3-LIVE-CATALOGUE-491`  
**Project:** `grpljrehqhauydoxvgwx` / Apexia / ACTIVE_HEALTHY / PostgreSQL 17.11  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**PR #32 code head tested:** `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`  
**Status:** BOUNDED READ-ONLY LIVE-CATALOGUE RECONFIRMATION; NOT A CLI SCHEMA-ONLY DUMP; NOT PRODUCTION MIGRATION AUTHORITY.

## 1. Purpose, continuity and limits

This session continues the production baseline and least-privilege work from Sessions 472–475, while respecting later repository progress through Sessions 476–489. It does not restart the 9.3 work or repeat the historical 53/53 R10 traceability joins.

The live Supabase connection was used only for SELECT statements against PostgreSQL catalogue views, project/migration metadata and the Security Advisor. The queries inspected relation identities/counts, RLS flags, effective SELECT privileges, ACL/default-ACL tuples, function metadata, view definitions, trigger definitions and security findings. No application rows, profiles, emails, message bodies, contact values, push endpoints, secrets or credentials were selected. No DDL, DML, GRANT, REVOKE, migration, maintenance operation, setting change, deployment or provider action was performed.

**Important limitation:** the Supabase migration-list API returns an empty list and `to_regclass('supabase_migrations.schema_migrations')` is false. The separate `auth.schema_migrations` relation exists and contains 85 internal Auth migration versions; that is not an application migration ledger and must not be represented as one. This session did not have a local repository checkout with Supabase CLI, `pg_dump`, `psql` or a local PostgreSQL runtime. Accordingly, this catalogue note is not the fresh CLI-generated schema-only baseline required to close F9.3-010.

## 2. Live project and relation inventory

| Schema | Base tables | Views | Sequences | RLS-enabled base tables | FORCE RLS |
|---|---:|---:|---:|---:|---:|
| `jobs` | 19 | 8 | 7 | 19/19 | 0 |
| `public` | 27 | 0 | 0 | 27/27 | 0 |

Bounded column inventory: Jobs base tables 180 columns; Jobs views 69 projected columns; public base tables 286 columns. These are aggregate counts only. This session did not compare types, nullability, defaults, generated/identity attributes, ordering, collation, comments, constraint expressions or full semantic definitions.

### Effective SELECT surface

| Schema / relation class | anon | authenticated | RLS |
|---|---:|---:|---|
| Jobs base tables | 3 of 19 | 3 of 19 | Enabled on all 19 |
| Jobs views | 8 of 8 | 8 of 8 | View security semantics differ from base-table RLS |
| Public base tables | 26 of 27 | 26 of 27 | Enabled on all 27 |

Jobs base tables with effective client SELECT are `job_notices`, `job_sources` and `jobs_live_version`. The 16 other Jobs base tables have no effective anon SELECT in the catalogue check. All eight Jobs views have effective SELECT for anon/authenticated.

The single public base table without effective anon/authenticated SELECT is `apexia_editorial_blueprint_upload_chunks`. The other 26 public tables have effective SELECT; RLS policies determine row-level visibility and are not equivalent to table-level least privilege.

## 3. Jobs view exposure and security semantics

The live definitions and Security Advisor identify all eight Jobs views as SECURITY DEFINER views. Their `reloptions` are NULL; none is explicitly configured as `security_invoker=true`.

| View | Material concern in its projection/definition |
|---|---|
| `jobs.authority_public` | Includes `contact` and `notes`; retirement predicate also retains rows with a host |
| `jobs.exam_public` | Exposes stages, subjects and posts-covered metadata |
| `jobs.notice_public` | Published-state predicate exists, but projection includes `memo` |
| `jobs.post_public` | Post/group/department identity and source URL |
| `jobs.register_public` | Aggregates register totals and member authority slugs |
| `jobs.source_public` | Includes `watch_urls` and `parser` configuration |
| `jobs.vacancy_public` | No publication-state predicate in its view definition |
| `jobs.watch_public` | Exposes listing URL, parser family, methods, TLS profile, deep links and district path |

These are object-definition and access findings. This session did not request view rows and does not claim that the listed fields were disclosed to a user.

## 4. Direct MAINTAIN ACL — exact current object sets

The fresh catalogue check reconfirms **104 non-owner MAINTAIN ACL tuples**. All are postgres-owned, granted by postgres and not grantable onward.

| Schema | Grantee | Objects | Count |
|---|---|---|---:|
| jobs | service_role | 19 base tables + 8 views | 27 |
| public | service_role | 27 base tables | 27 |
| public | anon | same 25 public tables listed below | 25 |
| public | authenticated | same 25 public tables listed below | 25 |

The 25 public tables with anon and authenticated MAINTAIN are:

`attempts`, `audit_logs`, `chapters`, `current_affairs`, `email_jobs`, `exam_families`, `exams`, `feed_items`, `follows`, `lesson_progress`, `lessons`, `mail_log`, `notifications_posts`, `plans`, `profiles`, `push_log`, `push_subscriptions`, `questions`, `resources`, `site_settings`, `sources`, `subjects`, `syllabus_map`, `test_questions`, `tests`.

The 27 Jobs relations with service_role MAINTAIN are:

`authority`, `authority_post`, `authority_public`, `department`, `exam`, `exam_authority`, `exam_post`, `exam_public`, `job_notices`, `job_sources`, `jobs_audit`, `jobs_live_version`, `notice_public`, `notice_vacancy`, `post`, `post_department`, `post_public`, `register`, `register_member`, `register_public`, `source_public`, `vacancy`, `vacancy_post`, `vacancy_public`, `vacancy_supersedes`, `watch_config`, `watch_public`.

The 27 public relations with service_role MAINTAIN are the same 25 public tables above plus `apexia_editorial_blueprint_upload_chunks` and `apexia_editorial_blueprint_versions`.

No anon/authenticated MAINTAIN tuple was found in Jobs. The 104-entry finding is a database ACL fact; no maintenance SQL or HTTP maintenance operation was attempted. It is not proof of API callability, abuse or breach.

## 5. Application-owned and provider-owned default ACLs

The live `pg_default_acl` expansion confirms:

| Default-ACL owner | Schema | Expanded entries | Disposition |
|---|---|---:|---|
| postgres | jobs | 11 | Application-owned; service_role table and sequence defaults |
| postgres | public | 48 | Application-owned; includes broad anon/authenticated future-object defaults |
| postgres | storage | 48 | Separate schema scope; do not fold into Jobs/public application remediation without provider/dependency review |
| supabase_admin | public | 48 | Provider-managed; preserve |
| supabase_admin | cron / extensions | 12 each | Provider-managed; preserve |
| supabase_admin | graphql / graphql_public | 48 each | Provider-managed; preserve |
| supabase_admin | realtime | 24 | Provider-managed; preserve |
| supabase_auth_admin | auth | 24 | Provider-managed; preserve |

The postgres-owned Jobs defaults currently give service_role all eight table privileges and sequence SELECT/UPDATE/USAGE for future objects in Jobs. Do not remove those by assumption; verify ingestion/maintenance consumers and preserve only the reviewed minimum.

The postgres-owned public defaults include anon and authenticated all eight table privileges on future tables, sequence SELECT/UPDATE/USAGE, and function EXECUTE; service_role and postgres also have explicit future-object entries. Session 475 previously reconciled the 47 Postgres-owned tuples represented in the 28-Nov snapshot against the 59 live tuples in public/jobs: 12 additional postgres self-grantee public defaults (function 1, sequence 3, table 8). The fresh current query confirms the 48 public + 11 Jobs expanded entries.

**Boundary:** `supabase_admin` and `supabase_auth_admin` defaults are provider-owned, including the 48 public defaults. Do not include them in application migrations or attempt to normalize them. The provider schemas and the postgres-owned `storage` defaults also remain outside this scoped Jobs/public remediation until separately assessed.

## 6. Security-definer functions, trigger dependencies and search_path

The current Security Advisor findings include seven SECURITY DEFINER functions executable by anon and authenticated:

| Function | Current reason to preserve / review individually |
|---|---|
| `jobs.search(q text)` | Client RPC; SECURITY DEFINER; no first-party browser consumer found in inspected Jobs search path, which uses generated static JSON; external consumers remain unknown |
| `public.apexia_current_profile_role()` | Used by the own-profile update policy; do not revoke without policy replacement and regression |
| `public.handle_new_user()` | Trigger function on `auth.users`; preserve trigger |
| `public.is_owner_admin()` | Used by multiple owner RLS policies; do not blanket-revoke |
| `public.mail_sent_today()` | Aggregate mail activity helper; consumer/authorization review required |
| `public.prevent_profile_role_escalation()` | Trigger function on `public.profiles`; preserve trigger and guard |
| `public.push_sub_count()` | Aggregate push-subscription helper; consumer/authorization review required |

The Advisor also reports two mutable-search_path functions: SECURITY INVOKER `jobs.bump_live_version()` and `public.touch_syllabus_map()`. Both are trigger routines, so preserve their existing triggers while evaluating fixed search_path and removal of unnecessary direct client/PUBLIC EXECUTE.

Four application triggers were confirmed:

1. `auth.users.on_auth_user_created` → `public.handle_new_user()`.
2. `jobs.job_notices.trg_job_notices_version` → `jobs.bump_live_version()`.
3. `public.profiles.trg_prevent_profile_role_escalation` → `public.prevent_profile_role_escalation()`.
4. `public.syllabus_map.syllabus_map_touch` → `public.touch_syllabus_map()`.

The seven SECURITY DEFINER functions are not a uniform revoke set. In particular, `is_owner_admin` and `apexia_current_profile_role` are policy dependencies; trigger functions must remain attached to their triggers. Candidate restriction of `jobs.search`, `mail_sent_today` and `push_sub_count` requires external/UI/worker consumer review and explicit authorization.

## 7. Separate Security Advisor items

The current live advisor output also includes:

- `security_definer_view`: critical, 8 objects (the eight Jobs views).
- `anon_security_definer_function_executable`: warning, 7 functions.
- `authenticated_security_definer_function_executable`: warning, 7 functions.
- `function_search_path_mutable`: warning, 2 functions.
- `auth_leaked_password_protection`: warning, leaked-password protection disabled.
- `extension_in_public`: warning, `pg_net` installed in `public` (0.20.4).

The Auth protection warning is a provider/Auth configuration item. The pg_net placement is an extension/dependency review item. Neither was changed or folded into the application ACL candidate.

## 8. Least-privilege disposition — proposed only, not approved for production

1. **Direct MAINTAIN:** candidate removal from anon/authenticated on the exact 25 public tables in Section 4. Keep service_role MAINTAIN as a separate 54-object review (27 Jobs + 27 public); do not blanket-revoke it.
2. **Future public objects:** candidate removal of blanket postgres-owned anon/authenticated defaults for future public tables, sequences and functions, followed by explicit per-object/per-column grants only after consumers and required writes are known. Test a future table, sequence and function in a disposable PostgreSQL 17 project. Preserve service_role and owner requirements where justified.
3. **Jobs API:** do not choose silently between (A) private Jobs operational schema plus generated static artifacts for first-party search, or (B) a separately versioned curated public API using safe fields, SECURITY INVOKER semantics and publication rules. External/partner consumers remain UNKNOWN. The project owner must choose after consumer inventory.
4. **Jobs views and direct base access:** for the private/static option, evaluate removal from Data API exposed schemas and anon/auth ACLs for the eight views, three base tables and `jobs.search`. If a public API is approved, create a separate safe contract; do not simply flip existing views to invoker while keeping broad table grants.
5. **Functions:** map each EXECUTE ACL and dependency; preserve policy helpers and triggers; restrict trigger-only direct execution only after exact trigger and function regression. Review mail/push aggregates and search RPC individually.
6. **Provider-owned ACL/defaults:** preserve all supabase_admin/supabase_auth_admin defaults and managed objects. Any provider-level adjustment requires a separate provider-supported plan and owner decision.
7. **Other Advisor warnings:** handle leaked-password protection and pg_net schema placement as separately scoped provider/configuration decisions, after dependency analysis.

### Exact rollback/recovery boundary

Before any future application migration, export exact current ACL state including relation/function/schema/default ACL owner, grantor, grantee, privilege, grant option, and ownership. A rollback must restore only the exact pre-change tuples on the exact objects, with original grant option and grantor context; it must not use generic `GRANT ALL`. Rehearse both forward and inverse changes on the recovered baseline in disposable PostgreSQL 17, compare before/after catalogues, test future-object default behavior, preserve provider defaults, and validate triggers/RLS/API consumers. Stop if ownership, provider defaults, function dependencies, route behavior or any out-of-scope ACL changes.

**No SQL remediation or rollback SQL was executed or applied in this session.** This document is an evidence-backed candidate plan, not an executable production migration.

## 9. Gates and next evidence

| Gate | Current status |
|---|---|
| F9.3-010 authoritative CLI baseline and migration provenance | OPEN — HARD BLOCKER for production DDL/ACL/RPC |
| F9.3-011 complete least-privilege/ACL/default-ACL remediation | OPEN — proposed disposition only |
| F9.3-007 Jobs API hostile-path and owner contract | OPEN — prior row-free HTTP proof remains historical; current-head probe blocked before HTTP |
| Jobs external/partner consumer inventory and API architecture choice | UNKNOWN / OWNER DECISION OPEN |
| Production changes | NONE |
| 9.3/9.4 progression seal | 9.3 owner-accepted with qualifications for development progression; 9.4 completed |
| M5 / M6 | M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE |

**Next:** obtain a secure CLI-enabled local checkout and generate a fresh read-only production schema-only baseline with Supabase CLI/pg_dump; reconcile the complete semantic definitions, ACLs, defaults, providers and dependencies; finish consumer inventory and obtain the explicit Jobs API architecture decision; then create a PG17-tested forward/rollback migration package for owner review. Until those steps and a separate explicit approval, production remains unchanged.
