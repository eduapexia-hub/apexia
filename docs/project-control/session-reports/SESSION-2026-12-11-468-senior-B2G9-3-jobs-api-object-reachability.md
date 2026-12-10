# Senior Session 468 — B2G-9.3 Jobs-schema Data API reachability and object-level ACL audit

Date: 11 December 2026  
Role: Sole senior developer / controller  
Work ID: `B2G9-3-JOBS-API-468`  
Repository: `eduapexia-hub/apexia`  
Branch: `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
PR: [#32](https://github.com/eduapexia-hub/apexia/pull/32) — OPEN / DRAFT / UNMERGED  
Parent/base: PR #31 branch `senior/control-centre-m5-m6-reset-2026-12-10`, base SHA `b4f50c6ab5716a1365645298347e6cc46e63145b`  
Starting PR #32 HEAD: `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`  
Session 468 audit-record commit: `0e5f4c3f6c28d64bfac6f8831ac43e09fd6f8854` (the final control-doc wording correction is a documentation-only descendant; re-fetch PR #32 HEAD before further work).  
Last application/workflow SHA with exact-head CI evidence: `2032052718d0a5e3503beadf8e74b1b731bf36d0` (Actions run 48547797519 SUCCESS). This session changed no application or workflow source.

## 1. Takeover and frozen scope

Resumed directly from Session 467 and the latest PR #32 source/documentation checkpoint. Re-read the repository-root `ApexJobMasterGPT.md` v3.0 operating protocol, project-control entry points, latest current state, acceptance gates, master M5/M6 plan and Session 467 report. Re-fetched PR #30, #31 and #32 before the new documentation commit; all three were OPEN / DRAFT / UNMERGED and retain the #30 → #31 → #32 stack.

Frozen task: complete the next bounded delta in F9.3-007 and F9.3-011 by reconciling the owner-confirmed exposed `jobs` schema with exact PostgreSQL object privileges, SECURITY DEFINER views/functions, effective anonymous-role reads and the first-party Jobs source paths.

Reused the Session 466/467 production/runtime and source baselines. No broad 9.0–9.2 re-audit. F9.3-001…006 and 008…010 are not re-opened by this session except where their existing migration-baseline boundary constrains a future database fix.

## 2. Owner-confirmed Data API configuration

The owner confirmed that `jobs` is included in Supabase **Data API → Exposed schemas**. The owner’s settings screen also showed 25 of 54 tables and 7 of 9 functions exposed. This session mapped the Jobs-schema objects directly; the dashboard-wide 25/54 and 7/9 denominators have **not** been reconciled to the Jobs-only catalogue counts and must not be treated as the same inventory.

A database-setting query for `pgrst.db_schemas` / `pgrst.db_extra_search_path` returned no database-role default rows. That does not contradict the owner-confirmed dashboard setting: the queried PostgreSQL role-default setting is not a complete readout of the hosted PostgREST configuration.

## 3. Read-only production catalogue and effective-role findings

Supabase project `grpljrehqhauydoxvgwx` was ACTIVE_HEALTHY (PostgreSQL 17.11). All statements in this section were read-only catalogue/aggregate queries. No user-profile rows, recipient addresses, endpoint values, message bodies, secrets or credentials were selected.

### 3.1 Eight owner-privileged views

The live `jobs` schema contains 19 base tables, 8 views and 2 functions. All eight public-named views are owned by `postgres`, have `security_invoker=false` (owner-privileged view execution), and have effective SELECT for both `anon` and `authenticated`:

| View | Rows returned under effective `anon` role | Relevant projected fields |
|---|---:|---|
| `jobs.authority_public` | 268 | Includes authority `contact` JSON, `notes`, roles, status, host and source URL |
| `jobs.exam_public` | 35 | Exam names, authority slugs, stages, subjects and posts covered |
| `jobs.notice_public` | 7 | Published-notice fields; the view filters to `state='published'` |
| `jobs.post_public` | 348 | Post names, group, department and source URL |
| `jobs.register_public` | 4 | Register totals/named status and aggregated member authority slugs |
| `jobs.source_public` | 215 | Enabled source register including `watch_urls` and `parser` |
| `jobs.vacancy_public` | 7 | Vacancy and selection fields; the view has no additional state filter |
| `jobs.watch_public` | 218 | Enabled watch configuration including parser family, methods, TLS profile, deep links and district path |

The `authority.contact` JSON has address/email/phone/note/published/source key names in 255 non-empty contact records; 268 authority rows have non-empty notes. Only key names and counts were inspected, not contact values. These are therefore **potentially sensitive/public-contract fields**, not a claim that private-person data was viewed or misused. The exact permission fact is that the view makes these selected fields readable to `anon` under the owner’s view privileges.

The Supabase database linter separately reports all eight as SECURITY DEFINER views. Their owner-privileged execution bypasses the underlying relation’s row-policy boundary unless the view is deliberately designed and reviewed as a public projection.

### 3.2 Underlying table permissions and RLS

Effective `anon` and `authenticated` direct SELECT on Jobs base tables is limited to:
- `jobs.job_notices` — RLS enabled; public policy is SELECT for notices whose state is `published`.
- `jobs.job_sources` — RLS enabled; public policy is SELECT for the source register.
- `jobs.jobs_live_version` — RLS enabled; public policy is SELECT for the live version.

The other 16 of the 19 Jobs base tables deny direct SELECT to both client roles in the inspected privilege check. The Jobs schema had exactly those three SELECT policies in `pg_policies`.

No effective `anon` or `authenticated` INSERT, UPDATE, DELETE or TRUNCATE privilege was found on any of the 19 Jobs base tables or 8 views. This is a bounded object-privilege check, not proof that every possible function or privileged runtime path is safe.

### 3.3 Jobs functions

- `jobs.search(q text)` is SQL `SECURITY DEFINER`, owned by `postgres`, with a fixed `search_path=jobs, pg_temp`. Its explicit ACL allows EXECUTE to both `anon` and `authenticated`. It reads authorities, exams, posts and published notices under owner privileges and returns up to 40 search results. The function has no authentication/role check or minimum query-length check. An effective-role test called `jobs.search('')` as `anon` and received 40 rows.
- `jobs.bump_live_version()` is a SECURITY INVOKER trigger function rather than a SECURITY DEFINER RPC; the catalogue reports default/PUBLIC EXECUTE and no explicit function `search_path`. Its body increments the live version when invoked as a trigger. No direct trigger invocation or HTTP/RPC path was demonstrated. Record it as a separate ACL/search-path cleanup review item, not as a confirmed anonymous write path.

The owner’s dashboard figure of 7/9 functions is not the same as the Jobs-only catalogue count of two routines; the broader UI denominator remains unreconciled.

### 3.4 Effective anonymous-role simulation

Within a read-only transaction, `SET LOCAL ROLE anon` successfully counted rows from all eight views and called `jobs.search('')`. This confirms the PostgreSQL permission/role path. It is stronger than simply reading a linter warning, but it is **not** a live unauthenticated HTTPS/PostgREST request. The exposed-schema setting is owner-confirmed; this session did not send a real HTTP request to `/rest/v1` and therefore does not label the test DEPLOYED VERIFIED.

## 4. First-party consumer check and historical migration boundary

The inspected first-party Jobs search client `public/jobs/assets/search.js` loads the generated static `/jobs/search.json` index with credentials omitted. The paired Jobs page enhancement and the checked `app/jobs` build/search files do not reference these eight view names or call `jobs.search`. `components/DbPublic.tsx` is a separate learning/content bridge, not a Jobs-view consumer. Targeted repository inspection found no first-party consumer in these paths; GitHub code-search results were incomplete, and this is **not** proof that no uninspected route, partner or external client consumes the API.

The repository contains `supabase/migrations/20261128184501_b2f_staging_security_remediation_20261128.sql`. Its header explicitly restricts it to the isolated validation project and says it is not approved for production. It proposes invoker views and narrower projections, but also changes base-table ACLs/RLS and does not create a `watch_public_v2` replacement. It is historical design evidence only; it is not a live baseline or production-ready migration. Production migration listing remains empty, so no SQL from it or other guessed migration chain may be replayed.

## 5. Finding disposition

| Finding | Session 468 disposition |
|---|---|
| F9.3-007 — deployed/API/hostile-path security | **PARTIAL — permission-layer reachability confirmed; HTTP/hostile-path review remains open.** Owner confirms `jobs` is exposed; effective `anon` role can SELECT all eight views and call `jobs.search`. No HTTP exploit, breach or write path was demonstrated. Public payload intent, external consumer contract and a live HTTP negative/positive test remain unresolved. |
| F9.3-011 — least privilege and view/function access | **OPEN — confirmed owner-privileged public read surface requires disposition.** The eight views bypass underlying client table permissions and include contact/notes and watch/transport fields. `jobs.search` is a client-executable SECURITY DEFINER function. Direct client DML on the audited relations is denied. A least-privilege plan, external consumer inventory, authoritative production baseline and owner-approved change plan are still required. |

The exact risk is over-broad **read reachability and RLS bypass through owner-privileged projections**, not a demonstrated anonymous write, direct TRUNCATE endpoint, exploit, data breach or exfiltration incident.

## 6. Recommended remediation direction (not applied)

1. Decide whether the eight legacy views and `jobs.search` are an approved public API contract at all. The inspected first-party Jobs frontend currently uses static JSON, so there is no demonstrated need for it in that path; external consumers remain unknown.
2. If no authorised consumer exists, prepare a reviewed revocation plan for anonymous/authenticated access to unused legacy views and the search RPC. Preserve public access only for deliberately approved objects.
3. If a public Jobs API is required, replace owner-privileged broad projections with explicit, minimal public projections and a PostgreSQL-15+ `security_invoker=true` design. Then grant only necessary columns and define narrowly filtered RLS policies on underlying tables; test every view and function as both anon and authenticated. Do not simply flip `security_invoker` on the existing definitions: the current base-table grants/policies will make several views fail, and the old projections contain fields not covered by the intended public column set.
4. Reconstruct and independently validate the authoritative live migration baseline before any production DDL/ACL/RPC change. The current migration list is empty and the staging-only file is not production authority.
5. Keep `jobs.bump_live_version()` trigger-only and review explicit execute/search-path hygiene as a separate low-priority item.

No production changes are authorized by this read-only audit. Any production grant, policy, view, RPC, schema, migration or function change still needs its own concrete owner approval after a validated plan.

## 7. Validation, limits and non-actions

- **SOURCE REVIEWED:** targeted first-party Jobs static search and build files plus the existing validation-only security migration.
- **READ-ONLY CATALOG AUDIT:** relation owner/options/privileges, function security/ACL/definition, schema grants, RLS flags and `pg_policies`.
- **READ-ONLY ROLE SIMULATION:** effective `anon` view counts and blank search call; all succeeded.
- **NOT RUN:** unauthenticated HTTPS/PostgREST request, authenticated-role HTTP test, hostile input/rate-limit exercise, browser/manual accessibility/device checks, application tests or CI in this session.
- No SQL DDL/DML, grant, revoke, RLS/policy, Auth, function deployment, Cron, secret/provider, mail/push or deletion occurred. Only schema/function metadata and aggregate row counts were queried; no individual production/user/recipient/contact values were read. No deployment, paid resource, PR merge/close/ready-for-review or branch rewrite.
- No source baseline population or syllabus audit repeated; no app/workflow file changed. The previous exact-head CI result remains valid only for its recorded code SHA.

## 8. End state and next action

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. F9.3-007 and F9.3-011 remain open. B2G-9.4 has not started. B2G-8.3 remains separately OPEN; B2G-8.6 and D-B2G-031/034/035 qualified seals remain unchanged; B2-F G-11 remains deferred; M5 is NOT ACCEPTED; M6 is CLOSED / NOT ELIGIBLE.

**Next action:** prepare a minimal, object-by-object least-privilege remediation design from an authoritative production baseline, preserving only explicitly approved public Jobs API fields and consumers. Do not apply it or begin 9.4 without the required approvals and acceptance gates.

---
