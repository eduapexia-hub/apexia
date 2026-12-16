# Authoritative current state — Session 500 (15 December 2026)

## Session 500 — GitHub Actions configuration and exact-head Jobs API probe

PR #32 remains **OPEN / DRAFT / UNMERGED** on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, based on `senior/control-centre-m5-m6-reset-2026-12-10` (`b4f50c6ab5716a1365645298347e6cc46e63145b`). Starting HEAD `e654b8bc7647213d766c4d9d790502fa07a88e02`; current code/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.

The owner's screenshot shows `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in **Repository Secrets** (values hidden); it does not establish whether same-named Variables also exist. Both the standalone and integrated read-only API probe workflows now prefer Repository Variables and fall back to these existing Secrets. No credential value was read or changed.

Exact candidate integrated PR Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) **SUCCESS — 6/6 jobs**. Standalone probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) **SUCCESS**. Current-head row-free Jobs API probe: nine anonymous routes/projections returned HTTP 200 (eight relation/column checks and one no-match RPC); negative control returned HTTP 401. Relation checks used HEAD/`limit=0`; no relation row bodies were returned; RPC returned an empty array. This proves tested route reachability only, not security acceptance. This probe directly exercised three of the eight flagged SECURITY DEFINER Jobs views (`authority_public`, `source_public`, `notice_public`) and only one of the seven flagged SECURITY DEFINER functions (`jobs.search`). The other five views and six functions were not individually exercised over HTTP. A fresh Supabase Security Issues check still reports 8 critical SECURITY DEFINER views, 7 anon-executable and 7 authenticated-executable SECURITY DEFINER functions, leaked-password protection disabled, `pg_net` in `public`, two mutable search paths and 20 RLS-enabled/no-policy tables; the project remains ACTIVE_HEALTHY / PG17.11 and the migration registry remains empty.

F9.3-007 remains OPEN pending the full hostile-path/API security assessment and object-contract disposition. F9.3-010 remains OPEN / HARD BLOCKER for production DDL/ACL/RPC/migration changes because the authoritative schema-only baseline and migration provenance are still absent. F9.3-011 remains OPEN for Jobs/public view/function exposure and least-privilege disposition. No production changes.

B2G-9.3 remains owner-accepted/sealed with qualifications for development progression only under D-B2G-036; B2G-9.4 is complete; 9.5 owner-accepted qualified; 9.6 technically complete qualified. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.**

Report: `session-reports/SESSION-2026-12-15-500-senior-b2g93-probe-config-and-exposure-reconciliation.md`. Read-only per-object view/function/trigger/role dispositions are documented in `JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md` (Session500 addendum). The preferred private operational Jobs schema plus static first-party artifacts remains a design recommendation only; no owner API-contract selection or production remediation is implied.
---

# Authoritative current state — Session 499 (15 December 2026)

## Session 499 — current Data API configuration and read-only security reconciliation (15 December 2026)

PR #32 remains OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, base `senior/control-centre-m5-m6-reset-2026-12-10`. Starting HEAD `bc7ad40cd6380707cc38e9eb20734d8827172968`; tested workflow candidate `357a3c690d4ec9d83b0b6e997b63e5ea635693ae` after a comment-only annotation in the existing probe workflow.

Fresh exact-candidate Actions: [integrated 49608276870](https://github.com/eduapexia-hub/apexia/actions/runs/49608276870) **5/6 PASS** (M5 Python, web regression, mail lifecycle, clean PostgreSQL 17 contract and B2G-7.3 synthetic suite); the sole API job failed closed before HTTP. [Standalone probe 49608276835](https://github.com/eduapexia-hub/apexia/actions/runs/49608276835) also failed before HTTP because both repository `vars` values were empty in the fresh event after the owner reported saving them. Logs state no request sent. [B2G-7.3 49608276774](https://github.com/eduapexia-hub/apexia/actions/runs/49608276774) PASS. No current-head HTTP proof.

Owner Dashboard evidence: Data API enabled (owner-reported; separate confirmation screenshot not attached); exposed schemas exactly `graphql_public`, `jobs`, `public` (3/3); 25/54 tables exposed; 7/9 functions exposed; automatically expose new tables ON. `net` and `extensions` are absent from the selected exposed-schema list. Owner confirms no third-party RPC consumers; only Apexia itself uses RPC. Do not confuse this with preventing anonymous internet callers from reaching public routes.

Read-only production catalog/Advisor checks: eight `jobs` SECURITY DEFINER views are `postgres`-owned and have anon/auth SELECT; their projections include contact/notes, notice memo and source/watch/parser/TLS/deep-link metadata. Seven SECURITY DEFINER functions have anon/auth EXECUTE; two are enabled trigger-return routines and must be preserved, while other ordinary-return routines require an object-by-object RPC/exposure review. Advisor also notes pg_net in public, leaked-password protection disabled, two mutable-search_path routines and 20 RLS-enabled/no-policy tables. No HTTP row reads or production changes.

F9.3-007 OPEN (current probe blocked before HTTP); F9.3-010 OPEN / HARD BLOCKER for production DDL/ACL/RPC/migrations (application migration registry empty; authoritative schema-only/provenance baseline absent); F9.3-011 OPEN (Jobs/public least-privilege findings remain). B2G-9.3 qualified owner seal only for development progression; B2G-9.4 complete; 9.5 owner-accepted qualified; 9.6 technical complete qualified. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.**

**Next:** owner sends a redacted screenshot of the repository's GitHub Actions **Variables** tab, showing only the two exact variable names; no values. Do not paste keys or URLs in chat. No production privilege/API setting change before F9.3-010 and specific approval.

Report: `docs/project-control/session-reports/SESSION-2026-12-15-499-senior-b2g93-data-api-config-and-security-reconciliation.md`.
---

## Previous checkpoint — Session 498 (15 December 2026)

## Session 498 — live-head configuration and relay integrity

PR #32 OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; base `senior/control-centre-m5-m6-reset-2026-12-10` at `b4f50c6ab5716a1365645298347e6cc46e63145b`. Starting HEAD `dc98d79328f63893b3a3d12065ee6fde1f03cce9`. Session497 → start is one documentation-only commit; no app/test/workflow/fixture/migration changes.

Exact-current-head integrated Actions [49592702433](https://github.com/eduapexia-hub/apexia/actions/runs/49592702433): **5/6 PASS** (M5 Python, mail lifecycle, disposable PostgreSQL17 contract, web regression, B2G-7.3 synthetic tests). Anonymous Data API job stops before HTTP because the required Actions Variables are missing; log explicitly says no request sent. Standalone [49592702407](https://github.com/eduapexia-hub/apexia/actions/runs/49592702407) has the same preflight blocker. B2G-7.3 standalone [49592702384](https://github.com/eduapexia-hub/apexia/actions/runs/49592702384) PASS. Historical row-free HTTP reachability remains evidenced by [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926) on `9e1039e11c04a2d5aa34d840398f995df5101828`; do not treat it as current-head CI or full security acceptance. Follow-on exact-ending-HEAD run [49596834780](https://github.com/eduapexia-hub/apexia/actions/runs/49596834780) completed with a preflight failure: both `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` were empty, and the log explicitly states no HTTP request was sent. No current-head HTTP result exists.

Primary Supabase project `grpljrehqhauydoxvgwx` ACTIVE_HEALTHY / PG17.11. Connected key listing returned an active legacy anon key but no modern `sb_publishable_` key (key value not recorded). Application migration list is empty. Session468's existing owner evidence confirms `jobs` is exposed; `net`/`extensions` exposure and per-function controls remain unknown. External RPC consumers remain unconfirmed. Dashboard settings and GitHub Actions Variables are not writable/readable through current connector actions.

Secondary `apexia-b2f-validation` project `pvrkpqtajiitmogvorwz` is INACTIVE; no restore, dump or use. Existing disposable PG17 CI fixture passed.

Canonical root manual is v3.0 and 326 lines at Session498 verification. Its Library mirror remains stale at 159 lines; replacement was attempted but not completed. Until a verified Library update is recorded, all seniors must use the repository-root manual at the current PR #32 head. Project-control and session-report indexes are corrected.

**Gates:** F9.3-011 OPEN; F9.3-010 OPEN / HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 historical reachability confirmed / security acceptance open, current probe pre-HTTP blocked. B2G-9.3 qualified owner seal for development progression; 9.4 complete; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.**

**Next:** obtain current Dashboard Data API settings (confirm `net`/`extensions` and per-function controls; `jobs` already owner-confirmed exposed) and external-client confirmation; generate modern publishable key in Dashboard and set URL/key as Actions Variables through secure UIs; rerun existing row-free probe. No production grants/API setting changes before F9.3-010 baseline and separate specific approval.

---

# Authoritative current state — Session 497 (15 December 2026)

## Session 497 — extension EXECUTE matrix and configuration reconciliation
PR #32 OPEN/DRAFT/UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, base `senior/control-centre-m5-m6-reset-2026-12-10` at `b4f50c6ab5716a1365645298347e6cc46e63145b`. Starting HEAD `d3336418f2ffa2a54771245cd99ab2429eb014de`. Documentation-only; no app source/test/workflow/migration/production change.

Actions [49587657460](https://github.com/eduapexia-hub/apexia/actions/runs/49587657460): **5/6 pass** (mail, web, M5 Python, PG17, B2G-7.3). Anonymous Data API probe stopped before HTTP because required Variables empty; no request sent. Standalone [49587657592](https://github.com/eduapexia-hub/apexia/actions/runs/49587657592) confirms both empty/no request. Not an HTTP result.

Project grpljrehqhauydoxvgwx ACTIVE_HEALTHY / PG17.11. Metadata lacks managed Data API settings. Current key listing returned no active modern sb_publishable_ key; no credentials changed.

Fresh read-only catalogue mapped 76/76 routines: pg_cron7, pg_net12, pg_stat_statements3, pgcrypto36, plpgsql3, vault5, uuid-ossp10. Effective EXECUTE anon 68, auth 68, service_role 71, read-only 68, dashboard 69, postgres 74. Anon/auth have schema USAGE on net/extensions and broad EXECUTE, conditional on unknown managed API config. Full matrix `docs/project-control/POSTGRES_EXTENSION_FUNCTION_EXECUTE_MATRIX_SESSION497_2026-12-15.md`; report `docs/project-control/session-reports/SESSION-2026-12-15-497-senior-b2g93-extension-function-execute-matrix.md`.

Reuse Sessions494–496 caller/cron evidence; no source scan or R10 joins repeated. F9.3-011 OPEN; F9.3-010 OPEN/HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 OPEN. B2G-9.3 qualified owner seal for development progression; B2G-9.4 complete; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.**

Next: owner supplies Data API evidence/external caller confirmation, creates modern publishable key and both Actions Variables through secure UIs, then rerun existing probe. No production grant/API change before authoritative baseline and separate approval.

---

# Authoritative current state — Session 496 (15 December 2026)

## Session 496 — extension schema and execution-consumer cross-check

PR #32: OPEN / DRAFT / UNMERGED. Branch senior/b2g93-alert-runtime-truthfulness-2026-12-10; starting HEAD 97560c9c7a41a6fa8c79fa64e59c4f080fa4a88a; base branch senior/control-centre-m5-m6-reset-2026-12-10 at b4f50c6ab5716a1365645298347e6cc46e63145b. Session496 publication is documentation-only. Re-fetch PR/head before any subsequent write.

Latest exact source/test validation: Actions 49580588858 ran on the exact starting source/test head 97560c9c7a41a6fa8c79fa64e59c4f080fa4a88a: 5/6 jobs passed (PG17 contract, web regression, M5 Python, mail/push and B2G-7.3). The only failure was read-only-anonymous-Data-API, whose log confirms both required GitHub repository Variables were empty and no HTTP request was sent. Standalone probe run 49580589076 stopped identically. This is not a Data API HTTP/security result. Session496 changed documentation only; do not claim a rerun on its later docs-only HEAD.

Production context: connected apexia Project is ACTIVE_HEALTHY / PostgreSQL 17.11.0.018. Read-only extension catalogue found 76 extension-member routines across pg_cron 7, pg_net 12, pg_stat_statements 3, pgcrypto 36, plpgsql 3, supabase_vault 5 and uuid-ossp 10. The 49 postgres-owned members in extensions (pgcrypto/uuid-ossp/pg_stat_statements) remain distinct from 27 provider-owned members.

Conditional API surface: anon/authenticated have schema USAGE on extensions and net; all 12 pg_net routines report EXECUTE for anon/authenticated/service_role/read_only/dashboard. The extension/uuid routines in extensions also have broad client EXECUTE. These are conditionally reachable only if the managed Data API exposed-schema and per-function settings include them. cron and vault deny anon/authenticated schema USAGE. No pgrst.db_schemas / pgrst.db_extra_search_path database/role override was found; that does not reveal the Dashboard setting.

Internal consumer evidence: five active cron.job records (apexia-feed, apexia-mail-instant, apexia-mail-digest, apexia-push-news, apexia-push-reengage) run as postgres, and each stored command references net.http_post. Command bodies were not read. pg_stat_statements shows normalized net.http_post calls (5,125 + 1) and cron.schedule (6) under postgres; Phase-15 digest publisher calls under postgres and verification SELECTs under supabase_read_only_user. These are role-level/normalized evidence, not a complete call audit.

Remaining unknowns: actual managed Data API enabled state, Exposed Schemas and per-function exposure; external RPC clients; exact per-file invocation history; future extension upgrade/install creator path; final function-by-function EXECUTE disposition. No PostgREST log source was available from connected project logs. Repository tree has no checked-in managed Data API allowlist.

Gates: F9.3-011 OPEN; F9.3-010 OPEN / HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 OPEN because the anonymous probe has not reached HTTP. B2G-9.3 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY under D-B2G-036; B2G-9.4 complete; 9.5 owner-accepted with qualifications; 9.6 technically complete with qualifications. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

Next: obtain an owner-authorized Data API settings export (enabled state, Exposed Schemas and per-function toggles), confirm external net/extensions RPC consumers, and configure the modern sb_publishable_ key plus project URL as GitHub Actions Variables before rerunning the existing HTTP probe. Do not change production grants/API settings until authoritative schema/migration baseline and separate explicit approval exist.

---
# Authoritative current state — Session 495 (15 December 2026)

## Session 495 — pg_stat_statements role cross-check

**PR #32:** OPEN / DRAFT / UNMERGED. Latest docs head before this update: `b30aa405c5fa3aeb979202b592d8d52bb41923d1`; validated source/test candidate remains `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`. This Session495 addition is documentation-only.

**Execution-role evidence:** read-only `pg_stat_statements` query found normalized `extensions.digest` insert CTE statement families under database role `postgres` (one statement family: 5 calls, stats since 2026-11-15 19:12:33+00; another: 1 call, stats since 2026-11-15 13:59:37+00). Normalized validation SELECT families containing `extensions.digest` appear under `supabase_read_only_user` (observed counters 13, 6, 5 and 1 across stats entries with stats_since from 15–16 Nov 2026). These role/time windows align with the Phase‑15 publish/verify artifacts and commit history. Since pg_stat_statements aggregates normalized statements and counters, it cannot precisely attribute every call to a specific SQL file or individual run. Treat this as corroborating role-level evidence, not a complete audit trail.

**Current function grants:** `extensions.digest(text,text)` and `extensions.digest(bytea,text)` are postgres-owned pgcrypto functions. Live `has_function_privilege` checks returned EXECUTE=true for `anon`, `authenticated`, `service_role`, `supabase_read_only_user`, `dashboard_user` and `postgres` on both signatures. The existing ACLs are not retroactively changed by default-privilege alterations.

**Remaining unknowns:** actual managed PostgREST exposed-schema setting; exact per-file execution timestamps/identity beyond aggregated roles; external clients and any other non-SQL callers; future extension update/install role/ACL behavior. No checked-in API allowlist exists in the PR tree.

**No changes:** no production SQL/DDL/DML, GRANT/REVOKE/default ACL, RLS, API exposure, runtime, data, secret, provider or deployment mutation; no source/test changes.

**Gates:** F9.3-011 remains OPEN pending external caller/API exposure/function grant disposition. F9.3-010 remains OPEN / HARD BLOCKER for production DDL/ACL/RPC. F9.3-007 remains OPEN. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

**Next:** secure the managed PostgREST exposed-schema export and any exact per-script execution logs/history; then complete the object-level EXECUTE matrix. No production ACL SQL before authoritative baseline and separate approval.

---

# Authoritative current state — Session 494 (15 December 2026)

## Session 494 — extension SQL caller inventory

**PR #32:** OPEN / DRAFT / UNMERGED; latest Session493 docs head `5df2871ac305e22ae53ed02e38770a1dedaf209e`. Tested source candidate remains `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`; any Session494 publication is documentation-only. Refetch live head before writing.

**New source finding:** tree-level review of all 35 SQL files in `supabase/` and `syllabus-engine-phase15/` (excluding the 3 MB generated seed dataset) found four direct `extensions.digest(...,'sha256')` callers in Phase‑15 publish/verify SQL. Live catalogue confirms both `extensions.digest(text,text)` and `extensions.digest(bytea,text)` are postgres-owned pgcrypto members with current EXECUTE for anon/authenticated/service_role. These existing ACLs are not retroactively modified by ALTER DEFAULT PRIVILEGES. The Phase‑15 SQL runtime execution role/history remains unverified; do not assume these scripts ran as postgres.

**UUID resolution:** the unqualified `gen_random_uuid()` references in Supabase step SQL resolve under current effective search_path `{pg_catalog,public,extensions}` to postgres-independent `pg_catalog.gen_random_uuid()` owned by supabase_admin. A separate `extensions.gen_random_uuid()` pgcrypto member exists. Keep these distinct.

**API exposure:** no checked-in `supabase/config.toml` or PostgREST allowlist was found in the PR tree. Connected project tools expose project health and database catalogue, not managed Dashboard API schema settings. `extensions` API exposure remains UNKNOWN; schema USAGE does not prove PostgREST exposure.

**Prior validation remains:** Session493 source candidate `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`; Actions [49574474560](https://github.com/eduapexia-hub/apexia/actions/runs/49574474560) 5/6 PASS, sole API failure before HTTP/no request. This Session494 work is source-inventory/control documentation, not a new CI or production change.

**Gates:** F9.3-011 OPEN until SQL script execution provenance, external consumers, API exposure and function-level grant decisions are resolved. F9.3-010 remains OPEN/HARD BLOCKER for production DDL/ACL/RPC. F9.3-007 OPEN. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**Next:** determine role/execution history for the four Phase‑15 SQL files and obtain the managed PostgREST exposed-schema value through an authorized settings export; continue object-level grant matrix. No production changes.

---

# Authoritative current state — Session 493 (15 December 2026)

## Session 493 — postgres global function-default creator boundary

**PR #32:** OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; base PR #31 at `b4f50c6ab5716a1365645298347e6cc46e63145b`. **Validated source/test candidate:** `cab0bb9e2d11689945a6240f2665b95dd55d7bfc`. Any Session493 control-record publication is documentation-only; refetch the live PR head before the next write.

**Test delta:** two test files only: the PG17 contract adds synthetic postgres-owned extension and provider-owned creator assertions; the fixture adds disposable `supabase_admin NOLOGIN`. Runner unchanged. Test transaction ends with one `ROLLBACK`.

**Exact Actions:** [49574474560](https://github.com/eduapexia-hub/apexia/actions/runs/49574474560) = **5/6 jobs PASS**, overall FAILURE only because anonymous Data API probe failed before HTTP. PG17 contract, web, M5 Python **294**, B2G-7.3, mail/push (**32/4**) pass. Probe log: missing `NEXT_PUBLIC_SUPABASE_URL` and current `sb_publishable_` GitHub Variable; **no request sent**. Standalone probe [49574474927](https://github.com/eduapexia-hub/apexia/actions/runs/49574474927) is similarly blocked.

**Live creator boundary:** PostgreSQL 17.11 catalogue shows **49 postgres-owned extension-member functions** in `extensions` (pgcrypto36, uuid-ossp10, pg_stat_statements3); 48 currently EXECUTE-able by anon/authenticated. A global postgres default EXECUTE revoke affects future postgres-created functions there and across public/Jobs/other schemas. Existing function ACLs and supabase_admin/supabase_auth_admin creator defaults are separate. Whether extensions is in PostgREST exposed schemas remains UNKNOWN; schema USAGE does not establish exposure. Bounded public/Jobs routine-body/dependency/default-expression checks found no direct extension dependency, but are not repo-wide or external-client coverage. See `POSTGRES_FUNCTION_CREATOR_BOUNDARY_SESSION493_2026-12-15.md`.

**Policy/trigger preservation:** `is_owner_admin()` has 21 RLS policy references; `apexia_current_profile_role()` is used by authenticated profile self-update; `auth.uid()` is provider-owned and referenced by seven own-record policies. Four application triggers and provider triggers remain mapped.

**Production:** all catalogue work was read-only. App migration list remains empty; no authoritative CLI schema-only dump/provenance. No production SQL/DDL/DML, grants/revokes/default ACL, RLS/policy, function/trigger, exposed-schema/API setting, deployment/provider/data/secret operation occurred.

**Gates:** F9.3-011 OPEN (consumer/exposure/object-grant matrix incomplete); F9.3-010 OPEN / HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 OPEN (current probe did not reach HTTP; external Jobs consumers/API choice unresolved). M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED. 9.3 remains owner-accepted with qualifications for development progression only under D-B2G-036; 9.4 completed; 9.5/9.6 unchanged.

**Next:** verify actual PostgREST exposed-schema configuration and complete bounded extension source/external-consumer inventory; continue exact object-level EXECUTE disposition. No production ACL SQL before authoritative baseline and separate explicit approval.

---

# Authoritative current state — Session 492 (15 December 2026)

## Session 492 — F9.3-011 PostgreSQL 17 least-privilege/default-ACL contract

**PR #32:** OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; base PR #31 at `b4f50c6ab5716a1365645298347e6cc46e63145b`. Exact tested code/workflow candidate `767022839f8fbf2c2af9e26d233a837d9c571ec4`; Session492 report and later relay commits are documentation-only.

**Session492 test delta:** added `supabase/tests/b2g93-least-privilege-contract.sql` and invoked it from `scripts/security/b2g93-postgres-migration-contract.sh`. The transactional synthetic fixture models all 25 public relations from Session491's anon/authenticated MAINTAIN list; it proves a narrow MAINTAIN-only revoke preserves the other seven table privileges and service_role maintenance, then exercises public future table/sequence/function defaults, global PUBLIC function EXECUTE behavior, a synthetic inverse, and final ROLLBACK. This is **test-only**; it is not a production migration or exact production ACL rollback.

**Important PostgreSQL finding:** schema-specific default EXECUTE revokes do not suppress inherited global PUBLIC EXECUTE on new functions. The PG17 contract proved that a global default-privilege revoke is needed to remove it. That global change affects future postgres-created functions across schemas, not public alone; the Jobs-schema test verifies the wider effect. Any proposal must map cross-schema function creation and consumers, then explicitly GRANT only required functions and preserve provider/trigger/policy dependencies. Do not apply a global default change by assumption.

**Exact Actions run:** [49562541296](https://github.com/eduapexia-hub/apexia/actions/runs/49562541296) completed **5/6 jobs PASS; overall FAILURE**. Passing: disposable PostgreSQL 17 migration/ACL/defaults contract, web regression, mail lifecycle (32/32), push validation (4/4), M5 Python readers/offline contracts (294), and B2G-7.3 isolated synthetic suite. The sole failed job was the read-only anonymous Jobs API probe; required `NEXT_PUBLIC_SUPABASE_URL` and current `sb_publishable_` repository Variables are absent; its log explicitly says **no request sent**. This is not HTTP evidence or a failed HTTP security test.

**Reused live production evidence:** Session491 and a fresh read-only pg_default_acl expansion reconfirm postgres-owned Jobs/public defaults and separate provider-owned supabase_admin/supabase_auth_admin defaults. App migration list remains empty; `supabase_migrations.schema_migrations` remains absent. No local CLI/pg_dump/psql/PostgreSQL/container environment was available, so no authoritative CLI schema-only baseline was produced.

**Current gates:** F9.3-011 remains OPEN (candidate contract verified, full object/consumer remediation and approval open); F9.3-010 remains OPEN / HARD BLOCKER for production DDL/ACL/RPC; F9.3-007 remains OPEN because current-head API probe did not reach HTTP and external Jobs API consumers/architecture remain unresolved. No production SQL/ACL/default-ACL/RLS/API setting/deployment/provider/data operation occurred.

**Milestones:** B2G-9.3 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY under D-B2G-036; 9.4 completed; 9.5/9.6 dispositions unchanged. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

**Next:** map postgres-owned global function-creation paths across all schemas and their callers, triggers, RLS policies and provider dependencies; exercise an explicit-grant design on disposable PostgreSQL 17. Do not create/apply production SQL before the authoritative schema-only baseline and separate explicit owner approval.

---

# Authoritative current state — Session 491 (15 December 2026)

## Session 491 — production catalogue and least-privilege reconciliation

**PR #32:** OPEN / DRAFT / UNMERGED; source/test head `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`; branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; base `senior/control-centre-m5-m6-reset-2026-12-10`. Session491 documentation is published in a later docs-only descendant; retain code/test SHA separately from control-document HEAD. PR #33 untouched.

**Session490 WBMSC regression correction:** commit `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f` updated the register generator and regression tests for `SOURCE_CAPTURED_REVIEW_PENDING`. It preserves NOT_ASSESSED pagination/profile and zero Stage-1-card limits, verifies same-host HTTPS, and checks committed capture bytes against SHA-256. Current M5 source-linked ground-truth CSV contains 139 rows across seven hosts; source-family/authority mapping remains reconstructed/open, and the sample is not population accuracy or inter-rater evidence.

**Exact-head validation:** Actions [49541201476](https://github.com/eduapexia-hub/apexia/actions/runs/49541201476) completed 5/6 jobs PASS; M5 Python readers/offline contracts **294 tests PASS**, web-regression PASS, disposable PostgreSQL17 migration contract PASS, mail-lifecycle PASS and B2G-7.3 network-disabled adapter PASS (isolated [49541201398](https://github.com/eduapexia-hub/apexia/actions/runs/49541201398)). The only integrated failure was the anonymous Jobs API probe, which stopped before HTTP because the required public URL and modern publishable-key GitHub Variables were absent; the log says **no request was sent**. Standalone probe [49541201542](https://github.com/eduapexia-hub/apexia/actions/runs/49541201542) likewise failed closed before HTTP. This is not API reachability or a security pass.

**Production catalogue:** project `grpljrehqhauydoxvgwx` remains ACTIVE_HEALTHY / PostgreSQL 17.11. Live inventory: Jobs 19 base tables + 8 views + 7 sequences; public 27 base tables. All 46 base tables have RLS enabled; none uses FORCE RLS. Effective anon/auth SELECT: Jobs 3 base tables + all 8 views; public 26/27 base tables (the only excluded public table is `apexia_editorial_blueprint_upload_chunks`). All eight Jobs views are SECURITY DEFINER and expose operational/internal projections (contact/notes, memo, parser/watch fields; vacancy lacks a publication predicate).

**ACL/default ACL:** live catalogue reconfirms 104 non-owner MAINTAIN tuples: service_role on 27 Jobs relations + 27 public tables; anon and authenticated each on the same 25 public tables. Postgres-owned defaults: Jobs 11, public 48; public future-object defaults include anon/auth all eight table privileges, sequence SELECT/UPDATE/USAGE and function EXECUTE. Provider-owned supabase_admin/supabase_auth_admin defaults are separately catalogued and must be preserved. Four application triggers and the seven SECURITY DEFINER function dependencies are recorded in the Session491 manifest.

**Migration baseline limitation:** the Supabase application migration-list interface is empty and `to_regclass('supabase_migrations.schema_migrations')` is false. `auth.schema_migrations` exists with 85 internal Auth entries; it is not the app migration history. No local Supabase CLI/pg_dump environment was available, so this is a bounded live catalogue, not the required authoritative CLI schema-only dump. F9.3-010 stays OPEN / HARD BLOCKER.

**Current dispositions:** F9.3-011 OPEN (object-level remediation proposed, not applied); F9.3-007 OPEN (prior row-free HTTP evidence is historical; current-head API probe blocked before HTTP); private/static-only versus curated public Jobs API remains an unresolved owner decision because external consumers are UNKNOWN. No production SQL, ACL, migration, API setting, secret, deployment or provider change occurred.

**Milestones:** B2G-9.3 remains owner-accepted/sealed with qualifications for development progression under D-B2G-036; B2G-9.4 completed. M5 NOT ACCEPTED; R7 PARTIAL / OPEN; R8 BLOCKED / NOT ACCEPTED; O1–O7 [ENG] proposals pending CF-M5-13 owner confirmation; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

**Next:** secure CLI-enabled checkout and fresh schema-only baseline; reconcile semantic definitions, ACL/default ACL and provider dependencies; complete external-consumer inventory and obtain owner Jobs API choice; test exact forward/rollback ACL package on disposable PostgreSQL17; obtain separate owner approval before any production action.

---

## Session 490 — WBMSC captured-but-unapproved register fix

- Exact implementation commit: `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`.
- Two files changed: register generator and its focused regression tests.
- Exact-head M5 Python suite: 294 tests PASS. Do not treat this as R7 acceptance or representative classifier accuracy.
- Integrated 5/6 is attributable only to the missing public Supabase GitHub Variables; no API HTTP request was sent.

---

# Authoritative current state — Session 489 (12 December 2026)

## Session 489 — M5 R7 captured-title classifier calibration

**PR #32:** OPEN / DRAFT / UNMERGED; current HEAD `d10399b925d945111ac7536a4794c29f3b57ba99` for implementation; docs-only relay commit follows; branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; base `b4f50c6ab5716a1365645298347e6cc46e63145b`. PR #33 remains OPEN / DRAFT / UNMERGED and untouched.

**R7 / CF-M5-12:** added a 71-row provisional single-pass manual title/subject regression sample from six existing captured issuer hosts and four P4 family labels. Labels: Application 24, Cancellation 2, Corrigendum 2, Panel 2, Result 15, Unclassified 26. The fixed-sample regression matches 71/71 at implementation SHA `d10399b925d945111ac7536a4794c29f3b57ba99`. This is not representative population accuracy, per-family performance or inter-rater evidence. There are zero real Admit card titles.

**Source/identity limits:** all P4 family/authority states remain `RECONSTRUCTED_CF_M5_07_OPEN`; the sample does not resolve CF-M5-07. WBCSC remains a one-page partial capture with incomplete pagination and zero Stage 1 cards. SHG-WBSCL is a historical 2015–2020 archive, not a current recruitment feed. Session276 source approval was not extended; only existing committed captures were used.

**Classifier changes:** Result list/appointment patterns precede broad recruitment matching; clear recruitment/contractual/walk-in invitations are Application; requisition/vacancy-status feedback or list/interview schedule titles fail closed to Unclassified; "revised" alone no longer yields Corrigendum. Existing generic Cancellation behavior, tender exclusions, category-only guard, Panel/Pannel handling and six-kind contract are preserved. The initial CI exposed two generic-cancellation compatibility regressions plus a scope-assertion wording mismatch; these were inspected and corrected before the implementation SHA above.

**Exact-candidate CI:** push run `48996545912` at implementation SHA `d10399b925d945111ac7536a4794c29f3b57ba99` completed **5/6 jobs (overall FAILURE)**. M5 Python 292/292 PASS; web, mail lifecycle, disposable PostgreSQL 17 contract and B2G-7.3 synthetic tests PASS. The only failed job, anonymous Jobs API, stopped before HTTP because modern public GitHub Variables were absent; its log says **no request sent**. See Session489 verification addendum. Prior run `48996409602` failed the first M5 attempt (2 pre-existing cancellation tests plus one WBCSC scope-assertion test); the anonymous API job separately failed closed before HTTP because the required modern public Variables were absent and no request was sent. Do not reuse revoked keys.

**Next:** finish/check exact-run CI; expand with a wider non-cherry-picked holdout including a real Admit card example and wider family coverage, only under separately authorized acquisition scope. Keep CF-M5-07 independent and O1–O7 pending explicit owner decision under CF-M5-13.

**Milestone truth:** M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

---

# Authoritative current state — Session 488 (12 December 2026)

## Session 488 — M5 R8 production persistence catalogue recheck

**PR #32:** OPEN / DRAFT / UNMERGED; starting live HEAD 62631687c1fc43a321ca19a956969e1b8112035b; branch senior/b2g93-alert-runtime-truthfulness-2026-12-10; base PR #31 head b4f50c6ab5716a1365645298347e6cc46e63145b. Fetch live PR/branch metadata before any next write.

**Session488 publication:** grouped documentation commit `5031e68965dd7c8fc710c4e79aa08f6eae5db3c5`; fetch-back verified current state, schema reconciliation addendum, R10 ledger addendum, blockers, work register, session log, report index and Session488 report.\n\n**R8 / WP-M5.6:** production catalogue uncertainty narrowed by a read-only Supabase check. Project grpljrehqhauydoxvgwx is ACTIVE_HEALTHY on PostgreSQL 17.11. The production migration-list interface returned no tracked migrations. Full non-system table inventory and targeted catalog query did not find m5_stage1_cards or m5_stage2_enrichments in any schema. Existing jobs.job_notices, public.notifications_posts, public.feed_items and public.sources are different contracts and must not be repurposed.

**Validation/production separation:** the 20261129125309_m5_stage1_stage2_persistence migration is explicitly validation-only. Session31 records owner approval and application to separate validation project pvrkpqtajiitmogvorwz, with SQL role/constraint/immutability tests and test-row cleanup. A fresh read-only validation-project query on 12-Dec returned “Database is possibly not accessible at the moment”; no retry or mutation occurred. Historical Session31 evidence is not a current validation-project check and is not production authority.

**Disposition:** R8 remains BLOCKED / NOT ACCEPTED. Production M5 tables are absent; migration list is empty; no approved production schema contract/migration, live writer/read-back or backup/restore/rollback evidence exists. No production DDL/DML, migration, grant, RLS, configuration, deployment, credential or provider change occurred. No table row data was read.

**R10 O1–O7:** Session487 evidence map remains published. O1/O2/O5 partial; O3 bounded rule/test evidence but representative accuracy unproven; O4 bounded metadata state coverage; O6 archive reader not implemented; O7 5/6 with API probe blocked before HTTP. All O1–O7 remain [ENG] proposals pending CF-M5-13 owner decision.

**Next:** keep R8/WP-M5.6 blocked pending separate owner-approved production contract and recovery prerequisites. Continue no writes to production. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

---

# Authoritative current state — Session 487 (12 December 2026)

## Session 487 — M5 R10 O1–O7 proposed-criteria evidence map

**PR #32:** OPEN / DRAFT / UNMERGED; starting live HEAD c5c94a6ecc4225013d0b197e8b76167a37015f85; Session487 grouped evidence-map publication commit 057ba57f273464c03eccf095f465e13a4f280d65 (fetched back); re-fetch the live PR head before any next write; branch senior/b2g93-alert-runtime-truthfulness-2026-12-10; base PR #31 head b4f50c6ab5716a1365645298347e6cc46e63145b.

**R10:** Session485/486 53/53 top-level evidence joins remain traceability only. Session487 maps the remaining O1–O7 criteria to their actual source, fixture, mocked-test and exact-CI evidence. O1–O7 are still [ENG] proposals pending explicit owner confirmation under CF-M5-13. No criterion was accepted or passed by this session.

**O1–O7 evidence position:** O1 PARTIAL (real S3WaaS ITEMS/EMPTY, selected real WordPress ITEMS, but no real EMPTY proof across all adopted families; custom/NIC gaps); O2 PARTIAL (selected real source-field tests, 50/62 parseable assignment rows NOT_ASSESSED); O3 bounded rule-based/unclassified code/test evidence but no representative real ground truth (CF-M5-12/B7 open); O4 bounded metadata states for 145 P4 rows and 62 assignments, not reader completion; O5 source order and fake/in-memory tests, but sequential partial-write window and no DB-backed validation (CF-M5-15/WP-M5.6 blocked); O6 archive reader not implemented; O7 remains 5/6 on exact current changed code candidate.

**R9 exact candidate:** application/config SHA 8722e9f050851005c2b1db7ea7c75d58338e0393; Actions 48984222318 completed 5/6 jobs. Web, mail, M5 Python (287/287), B2G-7.3 and disposable PostgreSQL 17 passed. API job failed closed before HTTP because GitHub repository Variables NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY are absent. Its log explicitly says no request was sent. Do not reuse old revoked keys or bypass the guard.

**Published artifacts:** map blob 39011f414c0bb8c8f9281232d583935f15c02c78; report blob 47c941d7f2b2cac92debf97481788367b3e45d82; grouped commit 057ba57f273464c03eccf095f465e13a4f280d65 (fetched back).\n\n**Validation:** Session487 changed documentation/evidence only; no tests were run. Compare from 8722e9f… to starting HEAD c5c94a6… contained only control and session-report documentation; the 287/287 M5 Python result remains bound to exact SHA 8722e9f….

**R0 register hygiene:** WORK_REGISTER.csv has 243 populated data rows and all parse to 11 columns. Four older repeated Work IDs remain documented in docs/project-control/IDENTIFIER_COLLISIONS.md (blob 30ec1f4faf02870c7f5bbcbdf1a09d94e1e6ba17); Session487 preserved those historical rows and checked the new Work ID M5-R10-O1-O7-MAP-487 as unique. No historical ID was rewritten or deleted.\n\n**Next:** obtain the owner's explicit confirm/amend/decline decision on O1–O7 under CF-M5-13. The R9 API job separately requires a fresh public Supabase URL and modern publishable key configured by the owner in GitHub Actions repository Variables. No secrets in chat or Git. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

---

# Authoritative current state — Session 486 (12 December 2026)

## Session 486 — M5 R10 row-level cross-package evidence joins

**PR #32:** OPEN / DRAFT / UNMERGED on senior/b2g93-alert-runtime-truthfulness-2026-12-10. Session486 began from live HEAD 789125cb02cfe965c92ef0582d6b59f4d53c345d; the grouped control/evidence publication must be fetched back and the live PR ref rechecked before any next write.

**R0 register hygiene:** Two pre-existing WORK_REGISTER.csv acceptance-field quote/comma boundaries were malformed and split two rows into extra columns. The two records were repaired without changing their intended status/evidence text; every populated CSV record now parses to the expected 11 columns.

**R10:** Matrix advanced from v0.3 to v0.4. Session485 A–P remains 16/16 first-pass traceability. Session486 adds R0–R9 10/10, B0–B8 9/9, B2G-5…9 5/5 parent rows with substage status, and G-01…G-13 13/13 first-pass row-level joins. The companion ledger records exact artifacts/blob SHAs, existing validation and residuals. These are traceability joins only; no criterion is promoted to PASS by linkage. R10 remains IN PROGRESS and M5 NOT ACCEPTED.

**Owner criteria and review:** O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13. D-B2G-037 makes the project owner the sole reviewer; owner review is not independent. D-B2G-038 accepts B2G-9.5 with qualifications, not M5.

**Cross-package status:** B0 completed with qualifications; B1 complete with qualifications; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 IN PROGRESS / production compatibility blocked. B2G-5 offline-only qualified seal; B2G-6 documentary strategy only; B2G-7.4–7.7 incomplete; B2G-8.3 OPEN / NOT SEALED; B2G-8.4–8.6 qualified owner seals; B2G-9.3 development-progression seal; 9.4 exact-SHA complete; 9.5 owner-accepted with qualifications; 9.6 technical complete with qualifications.

**G gates:** G-01–G-08 retain existing partial/fail/open dispositions; G-09 is validation-scope only; G-10 PASS is bound to its historical exact SHA; G-11 DEFERRED / OPEN / NOT SEALED under D-B2F-G11-014; G-12 PARTIAL; G-13 NOT ACCEPTED. No G gate was passed or waived by this traceability session.

**Exact validation reused, not rerun:** 9.4 candidate 0e2e94ed49c92b41ae6fcd3894a05116edacc236 / Actions 48974218163 SUCCESS 6/6. Latest changed code/config candidate 8722e9f050851005c2b1db7ea7c75d58338e0393 / Actions 48984222318 5/6; the API job failed closed before HTTP because required GitHub Variables were absent. No request was sent. PR #29 B2G-8.3 head dce3809140a7c990ffa41402282fbc29d9b529a1 / Actions 48986698214 SUCCESS; 8.3 remains open due unsigned/network-only build, non-atomic snapshot and device/production gates.

**Safety / next:** old Supabase keys remain revoked; never use or request them. The API workflow stays fail-closed until modern public URL/publishable configuration is securely provisioned by the owner. No secrets in chat/repository. Continue only against a specific residual in M5_R10_ROW_LEVEL_JOIN_LEDGER_SESSION486.md and the Session485 A–P ledger. Do not repeat prior research or rerun unrelated tests. M5 remains NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

# Authoritative current state — Session 485 (12 December 2026)

## Session 485 — M5 R10 first-pass A–P evidence joins and latest B2G-8.3 reconciliation

**B2G-9.5:** OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS (D-B2G-038 / Session 482). Sole-owner review under D-B2G-037; not independent.

**B2G-9.6:** TECHNICAL COMPLETE WITH QUALIFICATIONS; product-track report remains reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md.

**M5 R10:** IN PROGRESS. Matrix revision 0.3 and companion M5_R10_EVIDENCE_JOIN_LEDGER_SESSION485.md now provide first-pass artifact/blob-SHA/validation/residual joins for A–P. This closes only the initial traceability mapping for those baseline rows. Exact cross-package joins for R0–R9, B0–B8 and B2G work-register rows remain incomplete. O1–O7 remain [ENG] proposals pending explicit owner confirmation under CF-M5-13. No M5 acceptance.

**PR #32:** OPEN / DRAFT / UNMERGED on senior/b2g93-alert-runtime-truthfulness-2026-12-10. Session 485 bootstrap documentation head afc22b9178674cff190d099964c5794a5bee8a0e; grouped evidence/control update commit `b011e1e25023c298186f6f8f916e7f09e9499c27`. Re-fetch the live PR head before any next write. The latest tested application candidate remains 8722e9f050851005c2b1db7ea7c75d58338e0393; compare confirms later PR #32 commits are documentation-only. Actions 48984222318 completed 5/6 jobs: M5 Python suite 287/287, web/build, mail, B2G-7.3 and synthetic PostgreSQL 17 passed. The anonymous Jobs API probe failed closed before HTTP because required GitHub Variables were absent; no request was sent. No 6/6 claim or current HTTP result.

**PR #29 / B2G-8.3:** OPEN / DRAFT / UNMERGED, live head dce3809140a7c990ffa41402282fbc29d9b529a1. Actions 48986698214 SUCCESS on that exact head; Session 484 evidence covers release-pointer read-back, per-resource body/marker read-back, bounded owned-cache LRU and regression/build checks. B2G-8.3 remains NOT SEALED: build UNSIGNED_NETWORK_ONLY (1,327 resources / 81,678,878 decoded bytes), snapshot consistency NOT_PROVEN_NON_ATOMIC, no production signing key, real supported-device quota/rollback checks or deployment.

**M5 source/reader evidence:** P4 denominator remains 145 checked hosts: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER. Current 62-row assignment register has 4 verified WordPress reader profiles but all 4 assignment reconciliations remain open; 58/62 are RECONSTRUCTED_PROFILE_OPEN and 50 are NOT_ASSESSED. The remaining WP/custom/NIC and fixture/classifier/persistence gaps are recorded in the A–P join ledger and carry-forward register; no denominator has been reinterpreted as completion.

**Supabase configuration:** owner reports old keys deleted/revoked. PR #32 browser client requires modern sb_publishable_ configuration and fails closed without it. GitHub repository Variables for NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY remain unavailable to Actions. Owner configuration is still required; do not use revoked keys, request secrets in chat, or claim database-backed features are live.

**Credential cleanup:** PR #34 OPEN / DRAFT / UNMERGED; .env.example placeholders only; historical Git objects not rewritten. Brevo / 275 per-day cap / gold template source facts remain recorded; production mail v4/push v3 unchanged; no provider send or Outlook rendering test.

**Still open:** CF-M5-07, CF-M5-08, CF-M5-10…13, CF-M5-15, CF-M5-20…22; WP-M5.2…5 reader/host evidence residuals, WP-M5.6 persistence production gate, WP-M5.7/.8 acceptance; G-01…G-13 statuses as shown in R10; B2G-8.3; B2-F G-11; production migration/API/security/manual privacy/accessibility/data-rights checks. M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.

**Next:** continue cross-package evidence joins for R0–R9, B0–B8, B2G-5…9 and the thirteen G gates using existing reports, work-register rows and decisions. Do not repeat source research or re-run unrelated tests. Revisit the Supabase API workflow only after the owner securely configures the required public Variables. No production SQL, secret write, deployment, provider send, paid resource, merge or milestone acceptance.

---

# Authoritative current state — Session 483 (12 December 2026)

## Session 483 — R10 crosswalk v0.2 and safe Supabase configuration gate

**B2G-9.5:** OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS (D-B2G-038 / Session 482). Sole-owner review under D-B2G-037; not independent.

**B2G-9.6:** TECHNICAL COMPLETE WITH QUALIFICATIONS; product report remains `reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`.

**M5 R10:** IN PROGRESS. Working crosswalk v0.2: `M5_R10_CROSS_PACKAGE_ACCEPTANCE_MATRIX_SESSION482.md`. It maps R0–R11, B0–B8, B2G-5…9, G-01…G-13 definitions and evidence-backed dispositions, B0–B8/B2G/R0–R11 and carry-forward items. The A–P letter definitions are now transcribed from `docs/m5/M5_BASELINE.md`; row-by-row evidence joins remain incomplete, and O1–O7 are still [ENG] proposals pending owner confirmation (CF-M5-13). This is not final acceptance.

**Current PR #32 branch source head:** `8722e9f050851005c2b1db7ea7c75d58338e0393` at Session 483 start; Session 483 docs descendants follow it. PR remains OPEN / DRAFT / UNMERGED. Current candidate Actions [48984222318](https://github.com/eduapexia-hub/apexia/actions/runs/48984222318) ended **5/6 jobs PASS**: mail lifecycle, web regression/build, M5 Python, B2G-7.3 and synthetic PostgreSQL 17 passed. The anonymous Jobs API probe failed closed **before any HTTP request** because GitHub Variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are absent. Actions [48984222267](https://github.com/eduapexia-hub/apexia/actions/runs/48984222267) isolated B2G-7.3 suite SUCCESS. Do not claim current branch head has 6/6 pass.

**Supabase configuration:** owner reports the exposed old keys were deleted/revoked. PR #32 removes the source-committed URL/key fallback from `lib/supabase.ts`, requires a modern `sb_publishable_` browser key, and makes login report the actual configuration state. The API-probe workflow/script uses only explicit GitHub repository Variables and fails closed if missing. The current Supabase modern publishable-key configuration is not available to the workflow. Local study profiles remain local; database-backed features are unavailable pending secure configuration.

**Public credential cleanup:** PR #34 (`security/remove-exposed-env-example-key-2026-12-12`) OPEN / DRAFT / UNMERGED; current head `d2ed3decfb0a641965b7f97b96179ab4cc585620`. Fetched-back `.env.example` contains placeholders only and no `sb_secret_` format. The historical Git object remains; the old key must stay revoked. No history rewrite or PR merge occurred.

**Email:** Brevo / 275/day owner cap / yellow-gold Apexia template confirmed in production v4 and branch source. Production mail v4 and push v3 remain deployed; atomic reservation candidate is not deployed. No mail send/provider request; actual Outlook rendering and delivery remain unverified.

**Still open:** B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; G-01 NOT PASSED; G-02 FAIL / OPEN; B2/B3/B4/B5/B6/B7/B8 and R1–R8 remain at the dispositions shown in R10 v0.1; F9.3-010 blocks production DDL/SQL/migration/ACL/RPC; Jobs API security/consumer/API contract/full least-privilege, data-rights/retention, manual device/accessibility and production service verification remain open or unverified. M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.

**R10 G-gate update (Session 483):** the full G-01…G-13 definitions/statuses have now been transcribed from the legacy acceptance-gates table into matrix revision v0.2. G-01 partial/fail; G-02 fail; G-03 fail; G-04 partial; G-05 partial/fail global; G-06/G-07/G-08 fail; G-09 pass validation-only; G-10 pass old candidate only; G-11 deferred/open/not sealed; G-12 partial; G-13 not accepted. The A–P definitions are now transcribed from `docs/m5/M5_BASELINE.md`; exact evidence joins remain open. O1–O7 remain engineering proposals pending owner confirmation under CF-M5-13. R10 stays open.

**Next:** owner creates a new modern publishable key and configures the safe GitHub Actions / Cloudflare public variables and server-only Supabase Edge Function secrets in their respective provider consoles. Then run the exact-head anonymous API probe and current-candidate integrated suite. In parallel, continue R10 by recovering A–P and G definitions and joining existing evidence. No secret values in chat or Git.

---

# Authoritative current state — Session 482 (12 December 2026)

## Session 482 — B2G-9.5 owner acceptance; B2G-9.6 product disposition

**D-B2G-038:** Owner reviewed the 9.5 packet and prior reports and approved the work. B2G-9.5 is **OWNER-ACCEPTED — ACCEPT WITH EXPLICIT QUALIFICATIONS**. This is sole-owner review under D-B2G-037, not independent peer review.

**B2G-9.3:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY (D-B2G-036).

**B2G-9.4:** COMPLETED — exact tested source `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS, all six jobs.

**B2G-9.5:** OWNER-ACCEPTED WITH EXPLICIT QUALIFICATIONS — Session 482 / D-B2G-038. No second reviewer is required.

**B2G-9.6:** TECHNICAL COMPLETE WITH QUALIFICATIONS. Report: `reviews/B2G-9.6_PRODUCT_TRACK_DISPOSITION_2026-12-12.md`. Not M5 acceptance.

**Email configuration:** Source and deployed mail-lifeline v4 inspection confirm Brevo, `BREVO_API_KEY`, `APEXIA_FEED_KEY`, 275/day cap and Apexia yellow/gold HTML template. Brevo Free publishes 300 sends/day; 275 leaves 25 in reserve. Production v4 unchanged; atomic reservation candidate not deployed. Actual delivery, Outlook rendering and credential configuration after owner-reported key deletion are UNVERIFIED. No provider call or test send occurred.

**Public-repository security:** Draft PR #34 (`security/remove-exposed-env-example-key-2026-12-12`) replaces public `.env.example` values with placeholders. Owner reports exposed key deleted/revoked. Git history not rewritten; old key must remain revoked. Fresh keys are needed in secure stores before runtime verification.

**Remaining gates:** R10 IN PROGRESS / NOT COMPLETE; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; F9.3-010 hard block for production DDL/SQL/migration/ACL/RPC; Jobs API hostile-path/consumer/API-contract/full least privilege, deployed mail/push, retention/data-rights and manual device/accessibility remain open or unverified. M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.

**Next:** R10 cross-package evidence matrix from existing registers, decisions and reports. Do not repeat closed investigations absent a specific reopen trigger.

---

# Authoritative current state — Session 481 (12 December 2026)

## Session 481 — sole-owner review policy recorded; B2G-9.5 ready for owner (12 December 2026)

**Latest owner decision:** D-B2G-037. The project owner is the sole final reviewer and acceptance authority. No second reviewer, external senior or GitHub reviewer is to be requested or made a prerequisite. This is a forward-looking project policy; owner review must never be described as independent peer review.

**B2G-9.3:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY under D-B2G-036.

**B2G-9.4:** COMPLETED — exact tested source SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) SUCCESS, all six jobs passed. Session 480 report is the authoritative integrated test summary. The current branch head is later because only control/handoff updates have followed the tested source candidate.

**B2G-9.5:** re-scoped to OWNER-ONLY TECHNICAL REVIEW AND FINDING DISPOSITION. Status **READY FOR OWNER REVIEW / NOT STARTED / NOT PASSED**. No second reviewer is sought. Review packet: `reviews/B2G-9.5_OWNER_REVIEW_PACKET_2026-12-12.md`. The owner must inspect and explicitly record ACCEPT, ACCEPT WITH EXPLICIT QUALIFICATIONS, RETURN FOR SPECIFIC CORRECTION, or DEFER. This D-B2G-037 decision establishes reviewer policy; it does not imply the owner has already completed the 9.5 review.

**Next sequence:** owner review/disposition of 9.5 → 9.6 product-track disposition → R10 cross-package M5 acceptance matrix → explicit owner M5 acceptance → separate M6 scope/kickoff approval.

**Unchanged release and audit qualifications:** manual/user-route/device/accessibility/data-rights tasks remain NOT RUN / UNVERIFIED for final M5 audit; deployed production mail v4 and push v3 unchanged; Jobs API hostile-path/external-consumer/owner-contract review and complete least privilege remain open; F9.3-010 remains a hard production DDL/SQL/migration/ACL/RPC blocker pending authoritative read-only schema baseline/provenance. Synthetic PostgreSQL 17 does not replace this baseline. B2G-8.3 remains separately OPEN; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No production operations are authorised.

**Relay instruction:** next session must read D-B2G-037 and this Session 481 checkpoint first, then use the owner review packet. Do not re-investigate 9.3/9.4 or ask the owner to nominate a second reviewer. Continue forward from this exact point.

---

# Authoritative current state — Session 480 (12 December 2026)

## Session 480 — B2G-9.4 integrated exact-candidate regression complete (12 December 2026)

**Current disposition:** B2G-9.3 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY under D-B2G-036. B2G-9.4 is **COMPLETED — EXACT-CANDIDATE INTEGRATED CI PASS** on `0e2e94ed49c92b41ae6fcd3894a05116edacc236`. B2G-9.5 owner-only technical review is next under D-B2G-037; no second reviewer is required.

Actions [48974218163](https://github.com/eduapexia-hub/apexia/actions/runs/48974218163) completed SUCCESS, all six jobs: web/build/cross-package regression; mail/push Edge Function contracts; synthetic PostgreSQL 17 migration contract; B2G-7.3 network-disabled synthetic tests; M5 Python readers; row-free Jobs API probe. Key totals: B2G-7.3 74/74, Python 287, mail 32, push 4, M3 189, M4 31, B2G-2 component/layout/domain/accessibility 12/6/8/9, B2G-8.3–8.6 regressions 6/28/16/10/2; expected/generated/sitemap routes 688/688/688. B2G-1 artifact validator reported 24 checks, 6 warnings and zero failures.

Two stale tests were updated to reflect the accepted B2G-9.1 additive cycle-authority contract while preserving exact legacy-array compatibility. No app runtime or canonical source data was changed.

Owner-approved manual and operational checks remain unrun/unverified and deferred to final M5 audit. F9.3-010 remains a hard block for production DDL/SQL/migration/ACL/RPC only. Production mail v4/push v3, full Jobs API/security/least-privilege, data-rights and deployed verification remain release gates. No production action occurred.

PR #32 remains OPEN/DRAFT/UNMERGED; exact tested source SHA `0e2e94ed49c92b41ae6fcd3894a05116edacc236`; subsequent Session 480 updates are documentation-only. M5 NOT ACCEPTED; B2G-8.3 separately OPEN; B2-F G-11 deferred; M6 CLOSED/NOT ELIGIBLE.

**Next:** 9.5 sole-owner technical review under D-B2G-037, then 9.6 product disposition and R10/M5 cross-package acceptance.

---

## Session 479 — owner-approved qualified 9.3 seal; 9.4 progression authorised (12 December 2026)

**Current disposition:** B2G-9.3 **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS — DEVELOPMENT PROGRESSION ONLY** under D-B2G-036. B2G-9.4 **START AUTHORIZED**. This separates development progression from production release readiness.

The owner expressly approved deferring remaining owner-side/manual checks to the final M5 audit and directed progression through 9.4 onward. The deferral is not a claim that manual tests passed. Independent review remains assigned to 9.5. The Session 478 exact-candidate evidence remains the technical basis: Actions 48971269926 SUCCESS on source candidate `9e1039e11c04a2d5aa34d840398f995df5101828`, all four jobs passed; mail 32/32, push 4/4; full web regression; row-free API probe; synthetic PostgreSQL 17 candidate-migration contract passed.

**Hard release/production gates remain:** F9.3-003/004/005/006/007/008/009/010/011 residuals, including deployed mail v4/push v3, operational data-rights fulfilment, complete Jobs API/least-privilege review, manual accessibility/owner checks, and authoritative production schema-only baseline/provenance. F9.3-010 blocks production DDL/ACL/RPC, not source-level 9.4. No production changes are authorised.

PR #32 remains OPEN/DRAFT/UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; PR #33 untouched. M5 remains NOT ACCEPTED; B2G-8.3 remains separately open; B2-F G-11 remains deferred; M6 remains CLOSED / NOT ELIGIBLE.

---

## Session 478 — PostgreSQL 17 candidate-migration contract and exact-head validation

**Status:** B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. The existing mail and push SQL candidates now execute successfully against a clean synthetic PostgreSQL 17 fixture with ACL, quota, throttle-rollover and concurrent-cap assertions. This does not replace the authoritative production schema-only baseline; F9.3-010 remains the hard blocker.

- PR #32 remains OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, at exact candidate `9e1039e11c04a2d5aa34d840398f995df5101828` (parent `df64188ba671cd36a575c2a49f882bea28ac73fe`). PR #33 remains untouched.
- Actions [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926) SUCCESS on this exact SHA: all four jobs passed (web regression, mail lifecycle, row-free Jobs API and clean PostgreSQL 17 migration contract). Mail lifecycle/content: 32/32; push validation: 4/4. Standalone probe [48971269923](https://github.com/eduapexia-hub/apexia/actions/runs/48971269923) also passed.
- The new PG17 job applies both existing SQL candidates to a minimal synthetic fixture and verifies DDL, selected role grants, mail UTC reservation, push rate-limit rollover and concurrent caps. It is not a production schema dump, full schema compatibility proof, migration-history reconstruction or rollout approval.
- Read-only Supabase state: project ACTIVE_HEALTHY on PostgreSQL 17.11; production migration list empty; deployed mail-lifeline v4 and push-lifeline v3 remain unchanged.
- F9.3-003/009 gained synthetic PG17 execution/concurrency evidence; F9.3-011 narrow mail/push ACL candidate checks passed. F9.3-007 reachability is reconfirmed but security acceptance remains open. F9.3-010 remains the production DDL blocker. F9.3-001/002/004/005/006/008 and owner/manual/deployed gates retain Session 477 qualifications.
- No production SQL/DDL/ACL/RLS/API/Auth/provider/deployment/data action, secret access, billing, mail/push send or PR lifecycle change occurred.
- **Next:** obtain an authorised CLI-enabled repo environment and create/reconcile the fresh read-only production schema-only baseline. Do not apply production migrations or start 9.4 until the frozen 9.3 gates and owner acceptance are met.

---

## Session 477 — consolidated F9.3 disposition and current-head mail-content safety

**Status:** B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. The frozen F9.3-001…011 matrix is consolidated in [Session 477 report](session-reports/SESSION-2026-12-12-477-senior-B2G9-3-frozen-finding-matrix-and-mail-content-integration.md). F9.3-007 anonymous route reachability is confirmed but security acceptance is open; F9.3-010 remains the hard production DDL blocker; F9.3-011 least-privilege remediation remains open.

- PR #32 remains OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, stacked on PR #31 at `b4f50c6ab5716a1365645298347e6cc46e63145b`. The exact source candidate is `9e69680e12ca2aba62f20d63b5ceb2c417de7155`; later Session 477 relay commits are documentation-only. Re-fetch the live branch pointer before the next write.
- The PR #32 current-head source includes mail content safety re-applied from stale PR #33: dynamic instant/digest HTML escaping, HTTPS-only source URL validation with credential/control/non-standard-port rejection and Live Board fallback, safe subject sanitation, and Deno unit tests added to the existing lifecycle workflow.
- Exact candidate Actions push run `48960394976` completed SUCCESS: `web-regression`, `mail-lifecycle`, and `read-only-anonymous-Data-API` all passed. The run covered TypeScript, production build, B2G-8.3 service-worker, B2G-8.4 network/editor, B2G-8.5 installability and B2G-8.6 static audit regressions; truthfulness guard; mail lifecycle/content Deno tests; mail/push Edge Function checks; push validation; and the row-free Jobs API probe. Standalone probe run `48960399356` also passed. The overlapping PR-event run's duplicate web job was cancelled; it is not counted as a pass.
- PR #33 remains OPEN / DRAFT / UNMERGED / non-mergeable at `738d500dd2c900205d1e7b150b57208a5aa8316d`, based on stale PR #32 SHA `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`. No rebase, retarget, merge or close was performed. Its relevant mail-content source changes were reapplied to PR #32; PR #33 itself was left untouched.
- F9.3-001 is source-remediated / qualified; historical/alternate/provider/backup copies are not claimed deleted. F9.3-002 server-side owner boundary is source/catalogue reviewed; manual owner-route/write tests remain open. F9.3-003 push unsubscribe/rate-limit candidate is not deployed and retention/account cleanup decisions remain open. F9.3-004 owner/associate inbox monitoring is confirmed; mailbox/case/identity/escalation/fulfilment evidence remains open. F9.3-005 copy corrections are in source; deployed runtime/user-path/provider verification remains open. F9.3-006 manual responsive/accessibility/device checks remain unrun. F9.3-007 reachability is confirmed; API contract, hostile-path review and remediation remain open. F9.3-008 source lifecycle/content safeguards now pass exact candidate CI; deployed mail v4/provider verification remains open. F9.3-009 source accounting/reservation candidate exists; clean-Postgres concurrency proof and rollout remain open. F9.3-010 baseline reconstruction remains a hard blocker. F9.3-011 least-privilege changes remain unimplemented/clean-test open.
- Production mail v4 and push v3 remain unchanged. No production SQL/DDL/migration/ACL/RLS/Auth/API-setting/function/Cron/provider/data operation occurred. Existing D-B2G-030/031/034/035 qualifications/seals are preserved; B2G-8.3 remains separately OPEN; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- B2G-9.4 NOT STARTED. M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.

**Next:** obtain an authorised local repository environment with Supabase CLI and PostgreSQL 17 tooling; generate and reconcile a fresh read-only production schema-only baseline. Do not apply production DDL/ACL changes or start 9.4 until the required gates and explicit owner acceptance are complete.

---

# Authoritative current state — Session 476 (12 December 2026)

## Session 476 — current-head Jobs API reachability and relay verification

**Status:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F9.3-007 reachability is now confirmed at exact current PR #32 HEAD; F9.3-010 remains OPEN and blocks production DDL/ACL changes; F9.3-011 remains OPEN.

- PR #32 is OPEN/DRAFT/UNMERGED at current documentation HEAD `e7fe248842250d1cbcef3a2dc56b2ba8868e83b9`, branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, based on PR #31 at `b4f50c6ab5716a1365645298347e6cc46e63145b`. Its exact tested application-source SHA remains `c94a2bd72fea91879faa2845c549384d12e493fc`; Session 476's control/report commit `e7fe248842250d1cbcef3a2dc56b2ba8868e83b9` is docs-only.
- Actions `48956124042` SUCCESS on exact PR #32 HEAD; `read-only-anonymous-Data-API`, `web-regression` and `mail-lifecycle` passed.
- The exact-head row-free HTTP probe observed nine anonymous Jobs route/projection responses HTTP 200 and a negative-control `jobs.watch_config` response HTTP 401. Relation tests used HEAD/limit=0 and the RPC used a unique no-match query; no row contents were returned or inspected. Reachability is confirmed, not security acceptance or proof of data disclosure.
- PR #33 remains OPEN/DRAFT/UNMERGED/non-mergeable at `738d500dd2c900205d1e7b150b57208a5aa8316d`; its recorded base SHA is `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`, while the PR #32 target branch now resolves to `e7fe248842250d1cbcef3a2dc56b2ba8868e83b9`. Exact-head Actions `48591652171` passed. No PR stack/lifecycle operation was attempted.
- Mail content-safety source review confirms dynamic HTML escaping, HTTPS/credential/control/port checks, bounded subject handling and the `email_alerts` opt-out check on both parent and child source. PR #33 remains source-only; production mail v4 is unchanged.
- Bounded GitHub visibility: two owner repositories are accessible; both lack code-search indexing. External/partner Jobs API consumers remain UNKNOWN.
- Production project `grpljrehqhauydoxvgwx` is ACTIVE_HEALTHY / PostgreSQL 17.11; read-only migration list again returned empty.
- Current runtime has no local checkout, Supabase CLI, `psql`, `pg_dump`, PostgreSQL server or Docker/Podman. No authoritative CLI schema-only baseline or clean-PostgreSQL test could be generated.
- No application/workflow/test input changed; exact-head workflow evidence is reused. No production or PR lifecycle mutation occurred.

**Next action:** obtain an authorized CLI-enabled repository environment, generate a fresh read-only production schema-only baseline, and reconcile semantic definitions/ACLs/migration provenance against the 28-Nov snapshot and repository migration files. Then complete the owner Jobs API contract decision and prepare disposable-PostgreSQL-tested migration/rollback candidates for separate approval.

---

# Authoritative current state — Session 475 (12 December 2026)

## Session 475 — B2G-9.3 object-level least-privilege disposition (12 December 2026)

**Status:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F9.3-011 remains OPEN with exact direct MAINTAIN ACLs and public future-object default ACLs enumerated. F9.3-010 remains OPEN and blocks production DDL/ACL changes.

- PR #32 was OPEN/DRAFT/UNMERGED at session start SHA df1c7c3dc729e2ddffcabdd772911178b76fdb32, based on PR #31 at b4f50c6ab5716a1365645298347e6cc46e63145b. Session 475's grouped documentation commit is a4f7d5b5749395b028ac281ff2ea4e9f73c56136; re-fetch the branch pointer on takeover. PR #33 remains OPEN/DRAFT/UNMERGED with mergeable=false at the last refreshed state; no stack/lifecycle change.
- Read-only pg_catalog evidence: 104 non-owner direct MAINTAIN tuples, all owner/grantor postgres and no grant option: service_role on 27 Jobs +27 public relations; anon/authenticated each on the same 25 public tables. No anon/auth Jobs MAINTAIN tuple.
- All 47 snapshot Postgres-owned default ACL tuples remain. Live target schemas have 59 Postgres-owned tuples (12 additional postgres self-grantee entries in public: function 1, sequence 3, table 8) and 48 provider-owned supabase_admin public defaults.
- Existing postgres-owned public defaults still grant anon/authenticated all eight table privileges, sequence access and function EXECUTE for future public objects. This is distinct from the 12 self-grant difference and is an F9.3-011 policy risk requiring an owner-approved default-privilege redesign.
- Supabase migration list is empty; Supabase CLI/local repository checkout were unavailable in the runtime. No CLI baseline or clean PostgreSQL test performed.
- No production SQL/write, maintenance operation, ACL/default-ACL/RLS/policy/function/schema/Data API setting change, deployment, data action or PR lifecycle change occurred. Jobs API architecture remains an owner decision.

**Next:** obtain a CLI-generated current production schema-only baseline in a local repo environment; reconcile semantic definitions and exact ACLs; obtain owner Jobs API contract decision; then prepare exact clean-PostgreSQL-tested migration and inverse package for separate approval. See Session 475 report.

---


## Session 474 — B2G-9.3 ACL and default-privilege reconciliation

**Status:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F9.3-010 remains OPEN / production DDL blocked. F9.3-011 remains OPEN, with a confirmed additional database ACL finding: anon/authenticated have PostgreSQL MAINTAIN privileges on 25 public tables.

- PR #32 started this session at `25b7ec21a540ed7d19f9163de86e46c436fd7186`; branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; base PR #31 `b4f50c6ab5716a1365645298347e6cc46e63145b`. Fetch the live branch pointer before any next write.
- Snapshot comparison: all 777 direct table/sequence privilege tuples, 7 schema ACL tuples, 29 function EXECUTE tuples and 47 Postgres-owned default-privilege tuples expected from the 28-Nov snapshot are present live.
- Live relation ACLs contain 104 additional MAINTAIN tuples: service_role on 27 Jobs relations and 27 public tables; anon and authenticated each on 25 public tables. The 25 public tables have RLS enabled. The anon/auth list includes mail_log, push_log and push_subscriptions.
- Live also contains 12 additional Postgres-grantee default ACL tuples and 48 supabase_admin default-ACL tuples explicitly excluded by the snapshot. Do not blanket-rewrite provider-managed defaults.
- MAINTAIN is a separate relation-maintenance privilege, not evidence of row read or DML; no maintenance SQL or HTTP operation was attempted. API-callability is untested.
- No production ACL/SQL/RLS/policy/function/migration/settings/data/deployment change occurred. No migration history was stamped. B2G-9.4 NOT STARTED.

**Next action:** include MAINTAIN and provider-default ACLs in the fresh CLI-generated schema-only baseline; complete object-level privilege review and prepare least-privilege / rollback candidates. See [Session 474 report](session-reports/SESSION-2026-12-12-474-senior-B2G9-3-acl-and-default-privilege-reconciliation.md) and [Session 473 baseline manifest](PRODUCTION_MIGRATION_BASELINE_RECOVERY_MANIFEST_SESSION473_2026-12-12.md).

---

# Authoritative current state — Session 473 (12 December 2026)

## Session 473 — production migration-baseline structural reconciliation

**Status:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F9.3-010 remains OPEN / production DDL and ACL changes BLOCKED. The 28-Nov production-catalogue snapshot now has strong bounded structural parity with the live public/Jobs catalogue, but it is not a historical migration chain or full semantic/ACL baseline.

- PR #32 started this session at `443e09e13ea614856651daf9b3cde96cff47cf11`; branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; base PR #31 `b4f50c6ab5716a1365645298347e6cc46e63145b`. Fetch live branch head before any next write.
- Compared snapshot blob `b5cf29aae63cc21d15372d62198e318718a2d7b0` with current live public/Jobs catalogue: 46 tables, 8 views, 7 sequences; 61 relation identities match. All 46 tables have matching column-name sets/counts. Nine function identity signatures and 45 policy identities match; 161 constraint names match; 17 explicit snapshot indexes exist live; RLS-enabled table set matches (46); four app triggers are present live.
- Live also contains 13 additional non-internal triggers in cron/realtime/storage-managed schemas. The archived snapshot explicitly excludes provider-managed objects and `supabase_admin` default ACLs.
- The snapshot carries 220 GRANT statements and 2 REVOKE statements; current ACL/default-privilege equivalence has not yet been compared. Constraint/index definitions, function bodies/ACLs, view definitions/options and provider-managed object semantics remain open.
- Production migration list remains empty and `supabase_migrations.schema_migrations` is absent. The snapshot header expressly says it is not a reconstructed historical migration chain.
- No production schema/migration/ACL/RLS/policy/function/setting/data/deployment change occurred. No migration baseline was stamped. B2G-9.4 NOT STARTED.

**Next action:** finish the bounded semantic/ACL/default-privilege comparison; then prepare a CLI-generated fresh schema-only pull/dump and compare it to the [Session 473 baseline recovery manifest](PRODUCTION_MIGRATION_BASELINE_RECOVERY_MANIFEST_SESSION473_2026-12-12.md). Any production migration-history write requires specific owner approval and applicable backup/rollback prerequisites. See [Session 473 report](session-reports/SESSION-2026-12-12-473-senior-B2G9-3-production-baseline-structural-reconciliation.md).

---

# Authoritative current state — Session 472 (12 December 2026)

## Session 472 — B2G-9.3 Jobs API consumer and migration-baseline reconciliation

**Status:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F9.3-007 anonymous Jobs API reachability remains CONFIRMED; F9.3-010 migration baseline remains OPEN and blocks production DDL; F9.3-011 least privilege remains OPEN.

- PR #32 remains OPEN / DRAFT / UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; Session 472 started at `0eca60ea4db8ad2d30570bb61f3da74bf42e7f1d`; main report/control commit `1ef2034357a5a6d6fba87369f3aa9a55bc9c7f07`, relay checkpoint commits `79e732bc851fdb7d616e7bfd3e6deaac368eec28` and `9181133e96bb27ed1cb1ccbca8e0c8ad35c06ca5`; re-fetch the live branch pointer before any next write; base is PR #31 head `b4f50c6ab5716a1365645298347e6cc46e63145b`.
- PR #33 remains OPEN / DRAFT / UNMERGED, stale base `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`; it is not mergeable and was not changed.
- Session 471 corrected row-free probe remains applicable: Actions `48949985733` SUCCESS at source SHA `57337afe570dbbb036b3dd84ecc20cf457a06170`. Seven commits from the tested source SHA to the Session 472 relay checkpoint `9181133e96bb27ed1cb1ccbca8e0c8ad35c06ca5` are documentation/report-only (four preceding Session 472 and three Session 472 control/report alignment commits); no app/test/workflow/build input changed.
- First-party Jobs search uses generated static `/jobs/search.json` and `/jobs/search-terms.json`. External/partner API consumers remain UNKNOWN; GitHub code-search index availability is false for the two visible organisation repositories.
- Read-only production catalogue: 54 public/jobs relations, 9 functions, 45 policies; Jobs contains 19 base tables and 8 legacy views. Anon/auth SELECT is present on 3 Jobs base tables and all 8 views. `jobs.search` is SECURITY DEFINER and client-executable. Public mail/push registry tables have RLS/no policies but broad client table grants; no write exploit is claimed.
- Production migration list is empty and `supabase_migrations.schema_migrations` is absent. The 28-Nov schema snapshot is not a historical chain; 11 archived B2F migrations are validation-only evidence; the two 10-Dec mail/push migrations are unapplied source candidates.
- An unresolved architecture choice exists between the older B2F curated `security_invoker` v2 API plan and Session 469's private/static-only plan. No Jobs API choice exists in the owner decision register; do not treat either proposal as production approval.
- No production database/settings/function/ACL/RLS/deployment/PR-lifecycle change was made. No 9.4 work started.

**Next action:** finish owner-facing API-contract disposition and authoritative baseline recovery manifest; then generate and clean-PostgreSQL-validate only the selected production-specific migration/rollback package. See [Session 472 report](session-reports/SESSION-2026-12-12-472-senior-B2G9-3-jobs-api-consumer-and-migration-baseline-reconciliation.md) and the updated [Jobs Data API least-privilege design](JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md).

---

# Authoritative current state — Session 471 (12 December 2026)

## Session 471 — B2G-9.3 Jobs API HTTP confirmation and probe hardening

**Status:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED. Anonymous Jobs Data API reachability is CONFIRMED by production HTTP; the corrected row-free probe passes at the exact current source SHA. This is exposure evidence, not a security pass or a breach finding.

- PR #32 OPEN / DRAFT / UNMERGED; branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; latest tested source SHA `57337afe570dbbb036b3dd84ecc20cf457a06170`; grouped documentation commit `cbe8e91b7e5949d2d66066a6ea267b2a40058497` and subsequent metadata-only correction `20bf989fa0e62f7046e6d61b0514093152eed1f0`; re-fetch the live branch pointer before any next write; base PR #31 head `b4f50c6ab5716a1365645298347e6cc46e63145b`.
- PR #33 OPEN / DRAFT / UNMERGED at `738d500dd2c900205d1e7b150b57208a5aa8316d`; stale base `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`. Do not rebase/retarget/merge without approval.
- Session 471 changed only `scripts/security/b2g93-jobs-api-anon-http-probe.mjs`; tested source SHA `57337afe570dbbb036b3dd84ecc20cf457a06170`; documentation-only relay commits `cbe8e91b7e5949d2d66066a6ea267b2a40058497` and `20bf989fa0e62f7046e6d61b0514093152eed1f0`; ending blob `fcc3f37e1b43a1dd73c426ae65c08a317806a256`.
- Actions `48949985733` SUCCESS at exact source SHA `57337afe570dbbb036b3dd84ecc20cf457a06170`: nine anonymous routes/projections HTTP 200 without returning relation rows; negative control HTTP 401.
- Earlier Actions `48646292140` SUCCESS at `9a95980...` confirmed reachability but three Range 0-0 base-table requests returned one projected row each to the runner. The latest probe fixes this; do not describe the earlier run as row-free.
- F9.3-007 confirmed anonymous API reachability; hostile-path/security disposition remains OPEN. F9.3-011 least privilege OPEN. F9.3-010 production migration baseline OPEN and blocks DDL.
- Production Supabase migration list empty. Candidate SQL migrations remain unapplied and lack CLI/clean-PostgreSQL validation. No production changes.
- Production mail v4 and push v3 remain unchanged. F9.3-003/005/009 source candidates not deployed; F9.3-004 data-rights fulfilment and F9.3-006 manual accessibility/device QA remain open; F9.3-008 deployed mail lifecycle/provider verification remains open.
- No broad source/semantics/syllabus/exam/authority re-audit; accepted/qualified baselines and D-B2G-031/034/035 remain unchanged. B2G-8.3 separately OPEN.
- **Next action:** complete external/partner consumer disposition and reconstruct authoritative production schema/migration baseline; prepare least-privilege proposal for owner review. No production write or 9.4 start.
---

## Preserved historical records

# Authoritative current state — Session 470 (11 December 2026)

## Session 470 — B2G-9.3 Jobs API anonymous access review and probe preparation (11 December 2026)

**Scope and status:** continued Sessions 468–469 on PR #32. Read-only production catalog/role simulation and bounded first-party consumer review completed. A row-safe anonymous HTTP probe was added to the existing PR workflow, but **no Actions run or commit status exists for the new source/workflow candidate SHA**; live HTTP remains NOT RUN. No production changes.

- Session 470's latest source/workflow candidate is `42b0f3a663f63349aeb0e65bb105b0c14786da70`; all subsequent commits in this relay are documentation-only control-centre/report updates. Re-fetch PR #32's live HEAD before the next write; do not treat this source candidate as the live branch HEAD.

- PR #32: OPEN / DRAFT / UNMERGED; branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10`; final source/workflow candidate before this documentation update: `42b0f3a663f63349aeb0e65bb105b0c14786da70`; base PR #31 HEAD `b4f50c6ab5716a1365645298347e6cc46e63145b`.
- Session 470 commits: probe added at `37c98fc3be2b6ea90ec6b3ba62f5f5d6c528183d`; regex correction at `12fd15db22c89d5007c73af59bca83b617193f7e`; probe job integrated into the existing mail-lifecycle workflow at `42b0f3a663f63349aeb0e65bb105b0c14786da70`.
- Prior CI evidence only: Actions run `48635611405` passed both existing jobs on `915dc2839a0a2182490aec9127b4057df9e0b887`. It predates the new probe code and is **not** a pass for the current candidate. Actions runs/status queries for `42b0f3a663f63349aeb0e65bb105b0c14786da70` returned no run/status.
- Anonymous PostgreSQL role simulation (counts only; no records selected): `jobs.job_sources` 215 rows, `jobs.job_notices` 7 rows, `jobs.jobs_live_version` 1 row. All three tables have RLS enabled, no FORCE RLS, and anon/auth SELECT grants.
- Policies: `job_sources` uses `USING (true)`; `job_notices` uses `state = 'published'`; `jobs_live_version` uses `USING (true)`. All 215 source rows are currently enabled (0 disabled), so no additional disabled row was observed at this snapshot; this does not narrow the table's column privileges.
- Anonymous column-privilege metadata confirms access to `job_sources.watch_urls`, `parser`, `egress`, `diag_conclusion`, `diag_at`, `diag_detail`, and to `job_notices.memo`, `payload`, `signature`, `source_file`, `stage`. Definitions/metadata only; no corresponding values were retrieved. The 8 SECURITY DEFINER views and `jobs.search(text)` remain as documented in Sessions 468–469.
- First-party consumer inventory remains bounded: Jobs search page uses static `/jobs/search.json` generated by the Jobs build; the checked Jobs page/build files do not call Jobs views or `jobs.search`. Generic Supabase usage found in login/feed paths targets Auth and public-schema feed tables, not the Jobs schema. External/partner consumers remain UNKNOWN.
- The November 28 B2F hardening migration contains a narrower enabled-source policy, column-specific grants and curated `security_invoker` v2 views; its README explicitly labels it validation-only. Treat it as design evidence only—not a production baseline or replay candidate.
- Probe added at `scripts/security/b2g93-jobs-api-anon-http-probe.mjs`; it uses only the existing publishable key as an API key, sends no bearer Authorization token, makes HEAD/zero-row projection checks plus a unique no-match RPC, and does not print response bodies/row contents. The local environment could not resolve the Supabase host. The new workflow job is in `.github/workflows/b2g93-mail-lifecycle.yml`; a separate workflow file also supports future manual/future probe runs. No HTTP result is claimed.
- A separate open draft PR #33 was observed, based on an older PR #32 base SHA `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`, not the current PR #32 head. It was not modified or merged; reconcile its stack before any future merge.
- F9.3-007 remains PARTIAL / OPEN; F9.3-011 remains OPEN; F9.3-010 remains OPEN because the production migration registry is empty. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; 9.4 not started; M5 not accepted; M6 closed / not eligible.

**Next:** obtain a run for the exact probe candidate through an eligible GitHub Actions trigger and inspect status-only output; continue partner/external consumer inventory; reconstruct an authoritative production migration baseline before preparing any DDL/ACL change; obtain specific owner approval before a production change. No SQL, ACL, RLS, Data API schema setting, function, production data, deployment, merge or PR lifecycle change was made.

---

## Session 469 — current verified checkpoint

**Session 469 documentation:** design and relay updates are committed on PR #32; no workflow run was created for docs-only changes. Always re-fetch the live branch HEAD before the next write.

PR #32 remains OPEN/DRAFT/UNMERGED on senior/b2g93-alert-runtime-truthfulness-2026-12-10; starting head 83859da0965493a20e924cbc4a11af2e7669e268, design commit 94fb07c8d739a886688ef8676937777e4b75ef0b. This session adds control documentation only; no app/workflow or production DB changes. Re-fetch live PR #32 HEAD before the next write.

**Exact-head CI:** Actions [48632752034](https://github.com/eduapexia-hub/apexia/actions/runs/48632752034) SUCCESS on 83859da0965493a20e924cbc4a11af2e7669e268; web-regression and mail-lifecycle both passed. No SQL/HTTP runtime proof.

**Broader function dependency finding (Session 469):** Security Advisor lists seven anon-executable SECURITY DEFINER functions across public/jobs. Catalog review confirms `is_owner_admin()` is referenced by multiple RLS policies (including Storage objects) and `apexia_current_profile_role()` by the profiles own-update WITH CHECK policy; these must not be blanket-revoked. `handle_new_user()` and `prevent_profile_role_escalation()` are trigger functions; `mail_sent_today()` and `push_sub_count()` are aggregate-returning functions with no catalog policy/trigger dependency found. `jobs.bump_live_version()` is attached to a jobs.job_notices trigger. See expanded function matrix in JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md. No ACL/trigger/policy changes.

**F9.3-007 / F9.3-011:** Supabase Security Advisor reports eight Jobs SECURITY DEFINER views and explicitly maps anon-executable jobs.search(q text) to /rest/v1/rpc/search. This confirms advisor route mapping, not an actual unauthenticated HTTP response. Recommended target: keep operational jobs schema out of public Data API and continue first-party static /jobs/search.json. External/partner consumers UNKNOWN. Object-by-object design: [JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md](JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md).

Authority contact/notes, source parser/watch URLs, watch transport settings, internal register aggregates and vacancy rows without a publication predicate are not approved public API payloads. Remove anon/auth access to legacy views and jobs.search only after external consumer inventory and owner approval. No DDL/ACL/RLS/Exposed Schemas change.

Production migration registry remains empty; B2F SQL is validation-only. F9.3-010 remains a hard prerequisite for production DDL/ACL/schema changes.

**Acceptance:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED; F9.3-007 PARTIAL/OPEN; F9.3-011 OPEN; F9.3-010 OPEN; B2G-9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. Other 9.3 gates unchanged from Session 468.

**Next:** repository/external consumer inventory; HTTP test plan; authoritative live schema/migration baseline. Only then prepare exact owner-approved production changes.

---

## Historical checkpoint — Session 468

### Session 468 prior checkpoint

**Live PR stack:** PR #30 OPEN/DRAFT/UNMERGED at `d79ce579bff0ead40410d89149adca146bc1c472`; PR #31 OPEN/DRAFT/UNMERGED at `b4f50c6ab5716a1365645298347e6cc46e63145b`; PR #32 OPEN/DRAFT/UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, based on exact PR #31 head `b4f50c6ab5716a1365645298347e6cc46e63145b`. Session 468 starts at PR #32 HEAD `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`. This session adds control documentation only; no app/workflow code changes. Last application/workflow candidate remains `2032052718d0a5e3503beadf8e74b1b731bf36d0`, with Actions 48547797519 SUCCESS. Do not mislabel that CI as running on the later docs head.

**Session 468 audit record commit:** `0e5f4c3f6c28d64bfac6f8831ac43e09fd6f8854` (documentation-only; this checkpoint has a wording-correction descendant, so re-fetch live PR #32 HEAD before the next write).

**F9.3-007 / F9.3-011 Jobs API delta:** the owner confirms `jobs` is included in Data API Exposed Schemas. The Jobs catalogue contains 19 base tables, 8 owner-privileged SECURITY DEFINER views and 2 functions. `anon` and `authenticated` have schema USAGE and SELECT on all eight views; the effective `anon` role successfully read all eight views and invoked `jobs.search('')` (40 result rows). The views expose authority contact/notes fields and enabled source/watch configuration. Direct client INSERT/UPDATE/DELETE/TRUNCATE was not found on the 27 audited Jobs relations; only three base tables provide direct client SELECT, with their RLS policies. The actual unauthenticated HTTPS/PostgREST request was NOT RUN; no exploit/breach/write path is claimed.

**First-party dependency check:** inspected Jobs search loads static `/jobs/search.json`; the checked Jobs pages/build and public assets do not call these views or `jobs.search`. This is a targeted source check, not proof that no external/partner consumer exists. Owner dashboard figures 25/54 tables and 7/9 functions remain unreconciled to Jobs-only catalog counts (19 tables, 8 views, 2 routines).

**Migration safety:** production migration list remains empty. `20261128184501_b2f_staging_security_remediation_20261128.sql` explicitly says isolated validation only / not production-approved; it is not replayed or treated as a production baseline. F9.3-010 therefore remains an independent prerequisite for any DDL/ACL/RPC change.

**Other 9.3 gates unchanged:** F9.3-001 historical/external location scope; F9.3-002 manual owner-route/write tests; F9.3-003 production unsubscribe/rate-limit migration, live tests and retention/account-link/cleanup decision; F9.3-004 data-rights fulfilment; F9.3-005 provider delivery not guaranteed; F9.3-006 manual responsive/accessibility/device checks; F9.3-008 deployed mail v4/provider tests; F9.3-009 real DB/concurrency, baseline and approved rollout; F9.3-010 authoritative migration baseline; F9.3-007/011 API/least-privilege remediation. Independent review and explicit owner acceptance remain required.

**Acceptance truth:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-9.4 NOT STARTED. B2G-8.3 separately OPEN; B2G-8.6 retains D-B2G-030 qualified owner seal; D-B2G-031/034/035 unchanged; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No production change, merge, release or milestone acceptance.

**Next action:** design the least-privilege Jobs API disposition from a verified production baseline, with explicit public fields and consumer dependencies. Keep it as a reviewed candidate until separate production-change approval and validation.

Full detail: [Session 468 report](session-reports/SESSION-2026-12-11-468-senior-B2G9-3-jobs-api-object-reachability.md).

---

## Historical checkpoint — Session 467 (10 December 2026)

### Session 467 — current verified checkpoint

**Live PR stack:** PR #30 OPEN/DRAFT/UNMERGED; PR #31 OPEN/DRAFT/UNMERGED; PR #32 OPEN/DRAFT/UNMERGED on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`, stacked on exact PR #31 head `b4f50c6ab5716a1365645298347e6cc46e63145b`. Latest PR #32 head is a documentation-only descendant of the last code-changing/CI-tested SHA `2032052718d0a5e3503beadf8e74b1b731bf36d0`. No executable source changed after the successful workflow; fetch live PR metadata for the current documentation head. No PR was merged or closed.

**Exact-head CI:** Actions [48547797519](https://github.com/eduapexia-hub/apexia/actions/runs/48547797519) SUCCESS on the last code-changing SHA `2032052718d0a5e3503beadf8e74b1b731bf36d0`; subsequent PR commits add project-control/session documentation only. Both jobs/all steps passed: Node guard, mail Deno tests, mail/push Edge Function type-checks, push Deno validation tests, TypeScript, production build and B2G-8.3/8.4/8.5/8.6 regressions. This does not execute SQL or prove real PostgreSQL concurrency, provider delivery, deployment, device/accessibility or owner-operational acceptance.

**Source work:** F9.3-005 alert disclosure fix; F9.3-009 mail retry/quota candidate with immutable `created_at`, `last_attempt_at` and UTC-day advisory-locked `reserve_mail_daily_slot`; F9.3-003 push endpoint/key-matched unsubscribe and hashed-bucket `push_rate_limits`/`consume_push_rate_limit` candidate; narrow F9.3-011 mail/push registry ACL revocations. Push delivery modes news/re-engage/test remain disabled.

**Migration boundary:** candidates `20261210113000_b2g9_mail_atomic_daily_cap_20261210.sql` and `20261210124000_b2g93_push_rate_limit_production_candidate_20261210.sql` are unapplied. Hand-authored through GitHub APIs because no checkout/Supabase CLI was available; not CLI-generated, clean-Postgres parsed/executed, concurrency tested, baseline reconciled or independently reviewed. Recreate/review with normal Supabase CLI after reconstructing authoritative production migration baseline. Do not deploy as-is.

**Read-only production:** project ACTIVE_HEALTHY; mail-lifeline ACTIVE v4; push-lifeline ACTIVE v3; migration listing empty. Production lacks `mail_log.last_attempt_at`, `reserve_mail_daily_slot`, `push_rate_limits` and `consume_push_rate_limit`. mail_log/push_subscriptions/push_log have RLS enabled/no policies with broad anon/auth grants; mail_sent_today() remains SECURITY DEFINER and client-executable. Candidate revocations are unapplied. Eight SECURITY DEFINER jobs views, function execution warnings and PostgREST reachability review remain open; no HTTP exploit proven.

**Remaining 9.3 gates:** F9.3-001 historic/external data scope; F9.3-002 actual owner-route/write tests; F9.3-003 reviewed/approved production migration, live unsubscribe tests and owner retention/account-link/cleanup decision; F9.3-004 mailbox and data-rights case handling/secure fulfilment; F9.3-006 real responsive, keyboard, screen-reader, contrast, 200% zoom, no-JS and device checks; F9.3-007 API-schema/hostile-path review; F9.3-008 deployed mail v4/provider tests; F9.3-009 clean-DB/real concurrency validation, baseline and separately approved rollout; F9.3-010 authoritative baseline; F9.3-011 full least-privilege/API review; independent review and explicit owner acceptance. Passing CI does not close these gates.

**Other milestone truth:** B2G-8.3 OPEN / NOT SEALED; B2G-8.6 owner-sealed with qualifications under D-B2G-030; D-B2G-031/034/035 seals preserved; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. B2G-9.4 NOT STARTED; wait for explicit 9.3 acceptance.

Full detail: [Session 467 report](session-reports/SESSION-2026-12-10-467-senior-B2G9-3-scheduled-alert-truthfulness-remediation.md).

---
## Session 467 — current verified checkpoint

Live PR stack: PR #30 OPEN/DRAFT/UNMERGED at d79ce579bff0ead40410d89149adca146bc1c472; PR #31 OPEN/DRAFT/UNMERGED at b4f50c6ab5716a1365645298347e6cc46e63145b; PR #32 OPEN/DRAFT/UNMERGED on senior/b2g93-alert-runtime-truthfulness-2026-12-10. Source commit 9c8095050d27d6d96f625aefaa037a3a4751ca0c; guard-fix commit bd91d8cd0f67e124cd6df85adc3cd7166b7e74e5. Refresh PR #32 HEAD before the next write. No PR is merged or closed.

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Session 467 corrected disabled/inactive alert-delivery claims and unsupported Never miss / unconditional browser-removal wording across five app-facing surfaces, onboarding metadata and the source guard. Initial run 48543867615 failed at one over-specific assertion; web-regression passed. The guard wording was corrected and follow-up run 48544455783 was IN_PROGRESS at checkpoint. No CI pass is claimed.

Production refresh is read-only: project ACTIVE_HEALTHY, mail-lifeline ACTIVE v4, push-lifeline ACTIVE v3; migration listing empty. Security advisor reports eight SECURITY DEFINER jobs views, seven anon and seven authenticated function warnings, and 20 RLS-enabled/no-policy tables. Anon/auth have jobs schema USAGE and SELECT on all eight views. PostgREST exposure remains unverified because pgrst.db_schemas returned NULL; no HTTP exploit demonstrated.

Remaining 9.3 gates: F9.3-003 deployed unsubscribe/rate-limit mismatch; F9.3-004 data-rights fulfilment; F9.3-006 manual responsive/accessibility/device tests; F9.3-007 API/hostile-path security review; F9.3-008 deployed mail v4 mismatch; F9.3-009 retry undercount and non-atomic cap; F9.3-010 migration baseline; F9.3-011 least-privilege/API review; manual owner-path checks, independent review and explicit owner acceptance. The copy fix does not close these.

Other milestone truth: B2G-8.3 separately OPEN / NOT SEALED; B2G-8.6 owner-sealed with qualifications under D-B2G-030; D-B2G-031/034/035 seals preserved; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. B2G-9.4 has not started and must wait for 9.3 owner acceptance.

Full detail: [Session 467 report](session-reports/SESSION-2026-12-10-467-senior-B2G9-3-scheduled-alert-truthfulness-remediation.md).

---

## Historical checkpoint — Session 466 (10 December 2026)


**Live PR stack:** PR #30 remains OPEN / DRAFT / UNMERGED on `senior/b2g92-truthfulness-audit-2026-12-10`; PR #31 remains OPEN / DRAFT / UNMERGED on `senior/control-centre-m5-m6-reset-2026-12-10`, correctly stacked on PR #30. Session 466 report and control updates are documentation-only commits on PR #31; application/workflow source is unchanged. Re-fetch live PR metadata before the next write.

**B2G-9.3:** IN PROGRESS / NOT ACCEPTED / NOT SEALED. Read-only production inspection confirms deployed mail-lifeline v4 and push-lifeline v3 remain active, with four active mail/push Cron jobs. Scheduler histories are successful; the 12 latest retained matched instant-mail and 12 push-news responses report zero sends. Production has one profile with no alert email and zero push subscriptions. This is not proof that delivery capability is disabled or that no historical message was ever sent. Current push unsubscribe UI does not match deployed v3; branch push code depends on a missing production rate-limit RPC/table. The cross-day mail retry defect and non-atomic cap remain open.

**Security/data lifecycle:** broad anon/auth table grants remain; RLS is enabled, with no row policies on mail_log/push_subscriptions/push_log; no direct HTTP TRUNCATE path was demonstrated. Supabase flags eight SECURITY DEFINER views in `jobs`; anonymous HTTP/API schema exposure was not established. Production migration listing is empty and no migration registry is visible. Owner/associate inbox coverage is owner-confirmed; mailbox test, case controls, identity verification, escalation/response target and end-to-end fulfilment remain open.

**Automated evidence:** Actions [48504464082](https://github.com/eduapexia-hub/apexia/actions/runs/48504464082) SUCCESS at source/workflow SHA `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5`; it includes mail lifecycle and full web-regression build, TypeScript and B2G-8.3–8.6 suites. This does not close deployed or manual acceptance.

**Separate submilestones:** B2G-8.3 remains OPEN / NOT SEALED; B2G-8.6 remains owner-sealed with qualifications under D-B2G-030. D-B2G-031/034/035 seals are preserved. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

**Next action:** resolve and fix the 9.3 production/runtime mismatch, source-level mail cap and push unsubscribe/rate-limit dependency; complete scoped security/API review and real manual/accessibility/data-rights tests; obtain independent review and explicit owner acceptance. **Do not start 9.4 before 9.3 closes.** No production mutation, deploy, merge or acceptance occurred.

Full detail: [Session 466 report](session-reports/SESSION-2026-12-10-466-senior-B2G9-3-extended-production-and-scheduled-runtime-reconciliation.md).

---

## Historical checkpoint — Session 465

**Session 465 verification:** Library `/ApexJobMasterGPT.md` is v3.0 and its full fetched-back text exactly matches the repository-root manual on this branch (148 lines; repository blob `b2afdcf75b3af0fd6be382e27774552fd902edce`). The repository version remains on PR #31's draft branch; it is not yet merged into the default branch. Use the branch-specific manual link and refresh GitHub before editing.

**Control branch:** PR #31 OPEN / DRAFT / UNMERGED; branch `senior/control-centre-m5-m6-reset-2026-12-10`; Session 465 started from `1a9c5b8d5dbd8c5266bfa1497fea55334c6ae1d2`, stacked on PR #30's observed head `d79ce579bff0ead40410d89149adca146bc1c472`. Refresh the exact resulting branch HEAD after this documentation-only commit. PR #30 remains OPEN / DRAFT / UNMERGED; refresh both PRs before work.

**External Cloudflare status:** GitHub check run `149075839389` (`Cloudflare Pages`) for this documentation-only commit is **IN_PROGRESS — “Building”**; <https://dash.cloudflare.com/?to=/57b2e9329664cf6704da924f0d6eca8c/pages/view/apexiawb/09f8848d-0f5c-4819-b3f6-d263d2386e6a>. Push and pull_request GitHub Actions workflow-run queries returned no workflow runs. The available evidence does not identify whether the Pages target is a preview or production deployment. Do not call it deployed, successful or production-verified; owner/next senior must inspect the Cloudflare project status before making that claim. No direct Cloudflare deploy command was invoked.

**Identifier-integrity correction:** the Session 464 reset decision is now D-PC-027; historical D-PC-001 remains the 2026-11-25 development-base decision. Additional pre-existing decision/work-register collisions are documented in `IDENTIFIER_COLLISIONS.md`; historical entries are preserved and must be referenced by exact heading/title until a cross-reference-safe remap is completed.

**Milestone truth unchanged:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-8.3 separately OPEN / NOT SEALED; D-B2G-031/034/035 qualified seals preserved; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE. No merge, production change or milestone acceptance occurred.

**Next action:** refresh PR #30/#31 and complete the bounded F9.3-001…011 disposition matrix against frozen 9.3 criteria. Resolve whether mail-sending is within the frozen 9.3 product surface before implementing F9.3-009 work. Do not repeat accepted 9.0–9.2 audits or start M6.

---


**Control reset:** Repository-root `ApexJobMasterGPT.md` v3.0 is the canonical senior manual. `M5_M6_MASTER_EXECUTION_PLAN.md` is the consolidated execution WBS. The Library copy is a mirror, not the status authority. Every senior verifies live branch/PR/head and uses delta-only revalidation.

**PR stack at reset:** PR #30 OPEN / DRAFT / UNMERGED; branch `senior/b2g92-truthfulness-audit-2026-12-10`; base `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`; observed head `d79ce579bff0ead40410d89149adca146bc1c472`. The control reset is on a separate draft branch stacked on that head. Re-fetch before any further edit.

**Validation truth:** application/workflow candidate `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5` passed Actions run 48504464082, including mail-lifecycle and web-regression jobs, TypeScript/build and B2G-8.3–8.6 source suites. Later PR #30 descendants to the observed head were recorded as documentation-only. Do not claim the run executed on the later docs head; repeat only if relevant source/workflow/inputs changed or a gate requires it.

**Milestones:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-8.3 separately OPEN / NOT SEALED; B2G-9.0, 9.1 and 9.2 qualified owner seals D-B2G-031/034/035 preserved; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

**Immediate next action:** freeze and classify F9.3-001…011 against the accepted 9.3 criteria. Fix only confirmed in-scope defects; complete specific manual/accessibility/security checks; then 9.4 exact integration, 9.5 independent review and 9.6 product disposition. Do not redo 9.0–9.2 or unrelated source inventories absent a concrete trigger.

**Safety:** $0 only; no Termux; no production database/schema/Auth/RLS/ACL/RPC/secrets/deploy, merge, branch rewrite, paid resources or destructive data actions were performed or authorized by this reset.

---

## Senior Session 463 — B2G-9.3 takeover and exact-head validation (2026-12-10)

PR #30 remains OPEN / DRAFT / UNMERGED. The tested source/workflow candidate was `7e21aa8f0d0a158e3362b6c34c8252f67544c8b5`; exact-head CI run 48504464082 passed on that SHA. Session 463 project-control/report updates were committed afterward as documentation-only changes; no application-source changes followed the tested candidate. Fetch the live PR head before any further commit. The branch advanced during bootstrap from `da1192cb1d9cf1cb5e2f4e7c531576423c4476bd`; current PR metadata was re-fetched. Exact current-head GitHub Actions run [48504464082](https://github.com/eduapexia-hub/apexia/actions/runs/48504464082) completed SUCCESS: mail-lifecycle and web-regression jobs passed, including repository truthfulness guard, Deno lifecycle/mail-log/Supabase JS builder tests, Edge Function type-check, TypeScript, production build and B2G-8.3–8.6 regression suites. Earlier full CI run 48502085319 also passed at an older candidate; current-head run supersedes it.

Read-only production Supabase inspection: apexia Project `grpljrehqhauydoxvgwx` ACTIVE_HEALTHY; deployed mail-lifeline ACTIVE v4 remains old; production migration listing empty; validation project inactive. mail_log has RLS/no policies, unique ref_key, kind check, status default sent/no status check, and only created_at timestamp. anon/auth have all seven listed table privileges; this does not prove direct row access because no RLS policies exist. public.mail_sent_today() remains SECURITY DEFINER with search_path public and EXECUTE for anon/auth/service_role.

**New P1 F9.3-009:** prior-day failed-row retry preserves old created_at while daily quota count filters by current-day created_at. After the retry is accepted today, subsequent invocations still omit it from today's count. This is separate from the non-atomic concurrent-invocation cap. Add an attempt timestamp/ledger and atomic reservation; do not repurpose created_at. No production/schema/RLS/grant/RPC/function/deployment/mail/data mutation. B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-8.3 separately open; B2-F G-11 deferred; M5 not accepted; M6 closed. See Session 463 report.

---

## Session 462 — Supabase JS builder CI and production security inspection (2026-12-10)

Exact full CI run [48502085319](https://github.com/eduapexia-hub/apexia/actions/runs/48502085319) SUCCESS at candidate `3d5a97846c29b759a33e50bef0651214552b766b`: 61 Node truthfulness assertions PASS; Deno lifecycle/fake-client/real Supabase JS builder tests 19/19; npm ci, TypeScript, production build/static export PASS (1,300/1,300 pages, 2/2 export); B2G-8.3 6/6, B2G-8.4 network 28/28/admin 16/16, B2G-8.5 10/10, B2G-8.6 2/2 PASS.

Read-only active production Supabase inspection materially confirms: `mail-lifeline` ACTIVE v4 still contains old pre-send insert/default-sent/failure-not-transition behavior; `mail_log` RLS enabled with no policies, unique ref_key constraint, default status `sent`, and all table privileges granted to anon/authenticated; `mail_sent_today()` is SECURITY DEFINER with search_path public and EXECUTE for anon/authenticated/service_role. Production migration listing returned empty; B2F validation project is inactive. Repo B2F security migration is staging-only, not applied to production. No production SQL/grant/policy/function/data/deployment changes.

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Critical next gates: reconcile production migration history; project-specific reviewed production ACL/RLS/RPC plan and approval; deploy corrected mail-lifeline only after isolated validation/explicit approval; atomic daily cap; stale-pending/provider reconciliation; retention/data-rights/export-delete; real browser/device/a11y. See Session 462 report.

---

## Session 462 full repository CI — PASS (2026-12-10)

Actions run [48500854617](https://github.com/eduapexia-hub/apexia/actions/runs/48500854617) completed SUCCESS at exact tested source/workflow SHA `aead21fd1a34138f0ba5926e7025ba307936638a`. Mail job: Node 22 truthfulness guard 61 assertions PASS; Deno 2 lifecycle/mail-log fake-client tests 16/16 PASS. Web job: `npm ci`, `npx tsc --noEmit`, `npm run build` PASS; Next compiled in 26.9s, generated 1,300/1,300 static pages, exported 2/2; snapshot/numbers/perf/R18/gallery/editable reasoning checks PASS. Adjacent regression suites: B2G-8.3 service worker 6/6; B2G-8.4 network UX 28/28 and admin editors 16/16; B2G-8.5 installability 10/10; B2G-8.6 static audit 2/2. This materially closes automated source/build validation gaps but not deployed Supabase query/RLS/ACL, Brevo/mailbox, global cap concurrency, stale pending/reconciliation, retention/data-rights/export-delete or real browser/device/assistive-tech gates. No production mutation. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. See Session 462 report.

---

## Session 462 final branch verification

Final PR #30 head is `165f021175556d2840549bbc3714fa20cd5849b6`. GitHub compare from tested code/workflow SHA `5eb86c61488821dfecafe3b869a7a1e1c32cfd5f` shows only project-control documentation/report changes. Actions run [48500453846](https://github.com/eduapexia-hub/apexia/actions/runs/48500453846) completed SUCCESS on the exact final HEAD; Node truthfulness guard and Deno lifecycle/mail-log suites passed again. PR #30 remains OPEN/DRAFT/UNMERGED. Full TS/build/regression and deployed/manual acceptance remain open.

---

## Senior Session 462 — mail-log orchestration tests and expanded CI (2026-12-10)

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. Extracted mail-log claim/retry/finalization orchestration into `mail-log.ts`, added fake fluent-client tests and explicit lookup-error logging, and expanded focused CI to run Node 22 repository truthfulness assertions plus Deno 2 lifecycle and mail-log suites. GitHub Actions run [48500203820](https://github.com/eduapexia-hub/apexia/actions/runs/48500203820) completed SUCCESS at exact tested source/workflow SHA `5eb86c61488821dfecafe3b869a7a1e1c32cfd5f`; Node guard reported 61 assertions PASS and Deno suites PASS. Fake-client tests do not prove deployed Supabase query/RLS behavior. Full TypeScript/build/regression, deployed Edge Function/provider/mailbox, global cap concurrency, stale-pending recovery, retention, data-rights/export-delete, browser/device/a11y remain open. PR #30 OPEN/DRAFT/UNMERGED. No DB/production/secrets/deployment/merge action. B2G-8.3 separately OPEN; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 NOT ELIGIBLE. See Session 462 report.

---

## Session 461 exact CI result — focused lifecycle tests PASS

GitHub Actions run [48499107776](https://github.com/eduapexia-hub/apexia/actions/runs/48499107776) completed SUCCESS on exact PR head `acdd1501f239435e774f5bb074c5f6f3ad11ebca`. Deno 2 setup, checkout and `deno test supabase/functions/mail-lifeline/lifecycle.test.ts` passed. This validates pure helper tests only, not Supabase adapter/runtime/provider, concurrency, retention, deployed security or overall B2G-9.3. Later branch commits are project-control documentation only.

---

## Session 461 verification addendum — exact workflow state

The focused Deno workflow was extended to trigger on pushes to the active PR branch for mail-lifecycle paths (workflow commit `eb30c5f`). Exact push and pull_request queries for that SHA returned zero runs; commit status is pending with zero status records. Workflow execution remains NOT VERIFIED; no test pass is claimed. Later commits are control-document updates only.

---

## Senior Session 461 — B2G-9.3 mail-cap fail-closed correction and focused CI (2026-12-10)

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Session 461 found that Session 460's RPC-error handling still converted a successful but malformed/null `mail_sent_today()` payload to zero, which could fail open. Added strict non-negative safe-integer parsing; invalid values throw before sends. Expanded Deno unit cases and added a read-only Deno 2 PR workflow limited to lifecycle tests. Source commits: `72b07d7`, `71ee59d`, `44304c8`; workflow commit `c165053`. Exact SHA `44304c8` has zero pull_request/push workflow runs and no status records; workflow commit run pending verification. Deno/Node/TS/build/regression, browser/device/a11y, live ACL/RLS, deployed function/provider/mailbox, retention and export/delete remain NOT RUN / UNVERIFIED. No production/DB/secrets/data/merge action. See Session 461 report. PR #30 OPEN/DRAFT/UNMERGED; B2G-8.3 separately OPEN; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED.

---

## Session 459 clarification — staging-only ACL remediation boundary

The B2F staging security remediation migration explicitly says “Apply only to the isolated validation project; not approved for production.” Its restrictive mail_log grants/owner-only policy and SECURITY INVOKER aggregate RPC are not a production-approved baseline. Do not characterize live production as having failed to apply that staging migration. Live production remains RLS enabled/no policies, broad anon/auth table grants, and SECURITY DEFINER `mail_sent_today()` with public EXECUTE returning only an aggregate count. No recipient-row exposure is proven. Any production hardening requires separate review and approval; do not apply the staging migration.

---

## Senior Session 459 — B2G-9.3 live mail-log ACL and delivery lifecycle (2026-12-10)

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Read-only live Supabase catalog inspection confirms `public.mail_log` RLS enabled with no policies, but broad SELECT/INSERT/UPDATE/DELETE grants to anon/authenticated. This is a least-privilege concern, not proof of direct row access under RLS. Deployed `mail-lifeline` v4 source shows instant/digest rows inserted before delivery with default `status='sent'`; failed sends are not marked failed and unique ref keys can suppress retries. New F9.3-008 recorded. `mail_sent_today()` is SECURITY DEFINER and exposes an aggregate count only in inspected definition. No recipient rows/secrets queried. No DB/ACL/function changes. Exact PR-head workflow runs/statuses: zero returned. Node/TS/build/tests/browser/device/a11y/mailbox/provider-retention/export-delete remain NOT RUN. PR #30 OPEN/DRAFT/UNMERGED; B2G-8.3 separate/open; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED.

Addendum: `docs/b2g/B2G-9.3_SESSION459_LIVE_MAIL_LOG_ACL_AND_DELIVERY_RECONCILIATION_2026-12-10.md`; report: `docs/project-control/session-reports/SESSION-2026-12-10-459-senior-B2G9-3-live-mail-log-ACL-and-delivery-lifecycle-reconciliation.md`.

---

## Session 455 — B2G-9.3 source lifecycle reconciliation (2026-12-10)

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Session 455 reconciled browser-local lifecycle keys and truncation semantics; discovered and documented the apexia-progress-legacy-backup-* store; reconciled onboarding profile writes against schema artifacts without inferring deployed state; corrected a stale Supabase-sync comment and added three guard assertions. Node/TS/build/tests/CI/browser/device/deployed/mailbox validation remain NOT RUN. The addendum is `docs/b2g/B2G-9.3_SESSION455_SOURCE_LIFECYCLE_RECONCILIATION_2026-12-10.md`; report is `docs/project-control/session-reports/SESSION-2026-12-10-455-senior-B2G9-3-source-lifecycle-reconciliation.md`. Source inspection also confirms the profile schema artifacts are not uniform: the older `supabase/schema.sql` profile definition is narrower than the B2F schema-only reconstruction and current onboarding upsert. The reconstruction includes historical `signup_city`/`signup_region` columns; no deployed migration state or historical values were inspected. PR #30 remains OPEN/DRAFT/UNMERGED. Exact-head pull_request workflow runs and combined status records: zero returned. No Node/TS/build/tests/Actions/browser/device/a11y/deployed DB/RLS/Auth/function/provider/mailbox validation. No SQL/schema/security/production/data deletion/merge action. B2G-8.3 separately OPEN; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED.

---
## Session 453 — B2G-9.3 comprehensive truthfulness remediation (2026-12-10)

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Session 453 corrected unsupported account-sync, cross-device history, member PDF vault, first-to-know alerts and guaranteed deadline claims in login; corrected local study profile vs account sign-in setup, dashboard alert/target messaging, and contact-page disclosure that no verified monitored help/data-rights channel currently exists. Regression source guard expanded; 25 focused exact-branch source assertions PASS as meta-check, not repository Node script execution. See report `docs/project-control/session-reports/SESSION-2026-12-10-453-senior-B2G9-3-comprehensive-truthfulness-remediation-and-lifecycle-reconciliation.md`.

Push retention remains undecided; R-018 24h deletion is validation-only rate-limit bucket behavior, not push registry/log policy or production evidence. Full data map and push_log lifecycle remain incomplete. Session 452 SOP is draft; inbox owner monitoring and collective associate coverage confirmed, but mailbox test, named backup, restricted case system, identity verification, SLA/escalation and secure fulfilment remain unverified/unapproved. No full account export/delete supported. No runtime/Node/TS/build/Actions/browser/device/a11y/live DB/deployed/mailbox checks. PR #30 OPEN/DRAFT/UNMERGED; B2G-8.3 separately OPEN; B2-F G-11 deferred; M5 not accepted; M6 closed.

---
## Senior Session 452 — B2G-9.3 data-rights SOP draft (2026-12-10)

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** PR #30 re-fetched OPEN/DRAFT/UNMERGED at starting HEAD `b84077e9a5d8d716a48402b5da0ad343680c73e2`. Session 452 created `docs/b2g/B2G-9.3_DATA_RIGHTS_REQUEST_HANDLING_SOP_DRAFT_SESSION452_2026-12-10.md` as DRAFT FOR OWNER REVIEW / NOT APPROVED / NOT OPERATIONAL. It records owner-supplied `edu.apexia@gmail.com`, owner-confirmed primary monitoring and associates' collective backup coverage, while preserving mailbox delivery/access test, named backup, restricted case handling, identity verification, response targets, escalation and complete data map/export/delete as open. No public contact/policy copy changed. Documentation-only; no app/DB/schema/RLS/Auth/Edge Function/production/deployment/data deletion or runtime test. Session 452 report is indexed; exact ending head must be verified after control-doc commits. B2G-8.3 remains separately OPEN, B2-F G-11 DEFERRED, M5 NOT ACCEPTED, M6 CLOSED.

---
## Senior Session 448 — B2G-9.3 retention and data-rights proposal (2026-12-10)

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Reconciled live PR #30 at exact head `58b061bf34a73c2030801bb02c755a6bf44b24a9` (OPEN/DRAFT/UNMERGED). Prepared a documentation-only proposal: `docs/b2g/B2G-9.3_PUSH_RETENTION_AND_DATA_RIGHTS_WORKFLOW_PROPOSAL_SESSION448_2026-12-10.md`.

Source findings: the inspected push migration stores endpoint, subscription keys, targets and timestamps without an auth-user ownership column; the inspected Edge Function supports subscribe/heartbeat/unsubscribe and has no visible age-pruning path; push delivery modes remain disabled. The Contact page says the Help/Contact form and official email are future work, so no monitored data-rights channel is currently evidenced.

Recommended interim posture: keep current-browser removal, introduce no automatic pruning or invented retention period, and keep the current truthful privacy disclosure until an owner-confirmed monitored destination and operating process exist. The proposal records the missing full writer/deleter and deployed-state inventory, owner decisions and acceptance evidence. No application/SQL/DB/auth/RLS/Edge Function/production/Actions/deployment/billing/merge changes; no data deletion.

PR #30 exact-head pull-request workflow runs: 0 returned; combined status checks: 0 returned. These are absent results, not passes. Next: obtain owner decision on the proposed interim posture and a real monitored request destination/owner; continue source-only inventory of push-log/rate-limit lifecycle and data map. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED.

---

## Session 445 addendum — contact/data-rights route verification

Exact-head `app/contact/page.tsx` says the Help/Contact form is arriving with student account sync and the official email will be published at launch. No working contact/request channel is evidenced; F9.3-004 policy fallback is therefore not operationally supported by the inspected route. Preserve as P1 open; no copy or contact behavior changed.

---
## Current checkpoint — Senior Session 445 (2026-12-10)

**B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Session 445 completed a read-only account-data and push-lifecycle inventory at PR #30 head `1eb2493c2daff3c2dfe4e77e88d78d91c3dec3a5`. The detailed inventory is `docs/b2g/B2G-9.3_ACCOUNT_DATA_AND_PRIVACY_LIFECYCLE_INVENTORY_SESSION445_2026-12-10.md`; session report is indexed.

- Confirmed source distinction: local profile/follows/study days/test history/mistakes/lesson progress remain browser-local; onboarding upserts a limited profile subset when signed in. Local study/progress/history sync to Supabase was not evidenced in inspected modules; schema tables alone do not prove app use or deployment.
- F9.3-001: signed-in onboarding fetches IPAPI city/region and stores profile values; no visible consent/opt-out; provider/retention/deployed behavior unverified. Owner decision required before changing collection.
- F9.3-002: local PIN is plaintext localStorage and only a client-side UI lock; OwnerGate checks owner role. Safe copy correction proposed; no auth/RLS changes.
- F9.3-003: push Edge Function has endpoint+key-matched unsubscribe/delete; UI has no removal path; table not keyed to auth user in inspected migration; retention/account-delete cleanup not evidenced.
- F9.3-004: privacy policy's broad sync/export/delete promises are unsupported by inspected login/dashboard/routes; no Settings route or dashboard export/delete UI in route inventory. Contact-request workflow not verified.
- F9.3-005: PushSetup copy corrected in Session 444; exact-source meta-check 17/17 PASS, repository Node guard/runtime NOT RUN. 9.2 remains narrowly reopened for this issue only.
- F9.3-006/007 responsive/a11y/manual and deployed security/runtime checks remain NOT RUN/UNVERIFIED.
- No app, SQL, DB, auth/RLS, secrets, production, Actions, deployment, billing, merge or close changes. B2-F G-11 deferred; M5 not accepted; M6 closed.
- PR #30 remains OPEN/DRAFT/UNMERGED; PR #29 (B2G-8) also remains OPEN/DRAFT/UNMERGED. B2G-8.3 remains not sealed; 8.4–8.6 remain owner-sealed with qualifications.

---
## Current checkpoint — Senior Session 444 (2026-12-10)

**B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.2: NARROWLY REOPENED FOR F9.3-005 ONLY; D-B2G-035 BOUNDED SEAL OTHERWISE PRESERVED.**
- Corrected PushSetup copy: registration is described as browser subscription registration only; exam-alert delivery is explicitly stated as disabled; prior “Never miss” and free live-alert claims removed. Success state no longer implies delivery.
- Added five assertions to `scripts/assert-b2g92-truthfulness.mjs`; exact-source content meta-check across four fetched files: 17/17 PASS. Repository Node script itself, TS/build and runtime NOT RUN.
- Source commits: `746e4b7c0f9cdfbca0d07262703480bf2e397fee` (PushSetup), `f12a618919a36812abccde9c6d32c74ef5ac4c39` (guard). Session report 444 indexed.
- No Node/TS/build/browser/device/accessibility/live push/Actions validation. No DB/schema/auth/RLS/Edge Function/secrets/production/deployment/merge/PR-close changes.
- F9.3-005: SOURCE COPY REMEDIATED; ASSERTIONS AUTHORED; RUNTIME NOT RUN. F9.3-001..004 and F9.3-006..007 remain open/unverified. PR #30 remains draft/unmerged.

---
## Current checkpoint — Senior Session 443 (2026-12-10)

**B2G-9.2: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (D-B2G-035). B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Session 443 completed a source-level privacy/security/accessibility QA audit against the B2G-9 blueprint; no app changes or runtime tests.

- Live PR #30 rechecked OPEN/DRAFT/UNMERGED, branch `senior/b2g92-truthfulness-audit-2026-12-10`, base `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, head at session start `b259c5e5f6a2ba1d78162504561f534370268219`.
- P1 source findings: IPAPI city/region collection with no visible onboarding disclosure/opt-out and policy gap; client-side plaintext localStorage Admin PIN is convenience lock, not security boundary; push endpoint/key/target retention with no in-app unsubscribe in inspected UI/no age pruning visible; policy data-sync/export/delete guarantees unverified; PushSetup advertises alerts while Edge Function delivery modes are disabled.
- P2: responsive/keyboard/screen-reader/contrast/200% zoom/no-JS/device checks not run; deployed RLS/function configuration, live auth, logs and runtime remain unverified.
- Exact source audit report Session 443 added; B2G-9.3 stays open until P1 defects fixed or owner-dispositioned and exact-candidate/manual validation evidence is reconciled. B2G-9.2 may be narrowly reopened for confirmed Push alert copy contradiction under its existing qualification.
- No application source, SQL, DB/schema/auth/RLS, secrets, production, deployment, Actions, PR merge/close or live external testing changed/run. PR #30 remains draft/unmerged.

---
## Current checkpoint — Senior Session 442 (2026-12-10)

**B2G-9.2: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS. B2G-9.3: NEXT / RELEASED.** Owner explicitly directed sealing 9.2 and proceeding. Closure is limited to the evidenced Sessions 440–441 truthfulness corrections/source guard; it does not imply whole-app audit, runtime/build/regression or privacy clearance.

- Corrected TestPlayer session-only answers/no device persistence and loss warning; Tests page mock-equivalence copy and local-only history/account-sync disclosure; onboarding target-update completeness overclaim; email-alert delivery/preferences overclaims.
- Session 441 repaired assertion script/package JSON newline corruption, registered check:b2g92-truthfulness, and added 12 source assertions. Exact-branch source meta-check 10/10 PASS, JSON/command registration PASS. Repo Node script itself NOT RUN.
- Full app claim inventory, exact checkout TypeScript/build/regression, browser/device/service runtime NOT RUN. No exact-head PR workflow runs returned; no Actions dispatch.
- Privacy remains UNVERIFIED: IPAPI city/region lookup and profile storage, admin PIN boundary, push subscription retention/deletion are 9.3 entry gates. No privacy clearance.
- D-B2G-035 and Session 442 report record owner-qualified seal and 9.3 release. PR #30 remains OPEN/DRAFT/UNMERGED at head c4cd52a53b4273546fd211cc2a8089cf4ed453af at disposition; no merge/close.
- 9.4 exact-SHA regression/validation, 9.5 independent review and 9.6 final disposition remain later; residual full-inventory/runtime checks carry forward and may trigger narrow 9.2 reopen on concrete defect.
- B2G-9.1 remains sealed with qualifications; B2G-8.3 separately open; 8.4–8.6 sealed; B2-F G-11 deferred; M5 not accepted; M6 closed.

---
## Current checkpoint — Senior Session 441 (2026-12-10)

**B2G-9.2 remains IN PROGRESS / NOT SEALED.** Session 441 continued the truthfulness audit and repaired gaps in Session 440's source guard/copy correction:
- Removed remaining mock-test exam-hall equivalence claims in `app/tests/page.tsx` (metadata title and landing-page chip/instruction now say timed practice).
- Fixed literal backslash-n corruption in `scripts/assert-b2g92-truthfulness.mjs` and `package.json`; package JSON now parses and `check:b2g92-truthfulness` is registered correctly.
- Added five Tests-page assertions to the guard; it now covers 12 checks and no longer falsely prints a 10-assertion count.
- Exact branch source re-fetch and 10/10 meta-checks PASS; full repository Node script, TypeScript/build/regressions and runtime/browser/device remain NOT RUN. No Actions dispatch.
- New report: `docs/project-control/session-reports/SESSION-2026-12-10-441-senior-B2G9-2-truthfulness-audit-continuation-and-guard-repair.md`; archive README updated.
- Commits: `b4331621147dc52a687bf1bdc45556741edec650`, `73fae199f06abc1d5ca3d1f49f1d430bcb888323`, `aee47862d1daaa9b7cce7fbec94779bc4d3864f7`, `2eb12eb21a90a7d64ed44483435238ad2211742f`, followed by report/index commits `23db91c0514773ead904d95cad4fdd9786190881` and `21ea8dec49ea2502d7581bb27ada588edb82eca4`.
- Existing privacy escalation (IP-derived city/region) remains for 9.3; no privacy clearance or change to geo behavior. Full inventory audit and exact checkout/build validation remain open.

---

## Current checkpoint — Senior Session 440 (2026-12-10)

**B2G-9.1: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS** under Session 439 / D-B2G-034. Do not reopen absent regression or separately approved narrow correction. **B2G-9.2: IN PROGRESS / NOT SEALED**; Session 440 made bounded user-facing truthfulness copy corrections and added a source assertion, but full audit/runtime/privacy gates remain open.

- Active B2G-9.2 branch: `senior/b2g92-truthfulness-audit-2026-12-10`, based on the B2G-9.1 relay branch. PR #30: OPEN / DRAFT / UNMERGED, stacked on B2G-9.1. Current PR #30 head SHA: `2b8f02b0fb4c7b622359f839de6075c1b68a7df8`; later report/control commits continue on the same branch, so fetch current head before further work.
- Corrected TestPlayer false “answers auto-save as you tap” claim: answers are session-only, not device-storage persisted; instructions now direct users to Save & Next / Mark for Review & Next and disclose refresh/leave loss risk.\n- Corrected Tests landing page: removed unsupported real-exam-hall equivalence and false test-history account-sync promise; history is local-only and browser-storage clearing may remove it.
- Corrected onboarding overclaim “nothing missed”; target selection personalizes supported surfaces but cannot guarantee all updates are detected.
- Corrected email-alert copy: preferences only; delivery not active; no spam/unsubscribe/frequency guarantees. Existing preferences/profile save logic is not represented as live email delivery.
- Added `scripts/assert-b2g92-truthfulness.mjs` and package command `check:b2g92-truthfulness`. 10 source assertions evaluated against fetched exact-branch files via V8: PASS. The repository Node script itself, TypeScript/build, exact-candidate CI, browser/device, email/Supabase runtime and privacy review NOT RUN.
- Privacy escalation: onboarding optionally calls IPAPI for city/region only in signed-in path, then stores these in Supabase profile upsert. Not privacy-cleared; carry to B2G-9.3 for disclosure/consent, minimization, third-party, retention, purpose and deletion review. No code removal/change to geo behavior.
- No canonical/frozen/generated data, database/schema/auth/RLS, secrets, billing, production/deployment, PR merge/close or Actions dispatch. B2G-8.3 remains separately IN PROGRESS / NOT SEALED; 8.4–8.6 sealed. B2-F G-11 deferred; M5 not accepted; M6 closed.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-10-440-senior-B2G9-2-truthfulness-audit-and-copy-corrections.md`.

Next: inventory-driven remaining truthfulness audit; execute new assertion plus exact-candidate TypeScript/build/regressions in permitted no-cost validation; prepare 9.2 exit matrix. Continue sequentially; 9.3 privacy/security/responsive/accessibility, 9.4 exact-SHA regression, 9.5 independent review and 9.6 disposition follow later.

---

## Current checkpoint — Senior Session 438 (2026-12-10)

B2G-9.1 remains **IN PROGRESS / NOT SEALED**, with a technical exit-gate review prepared for qualified owner acceptance. Session 438 moved only PSC JE identity row #48 from evidence-open to source-ready/owner-decision-held. No canonical data changed.

- PR #28: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, OPEN / DRAFT / UNMERGED. Audit commit `e19c0f777930ad6470105f1122e00e99262147f9`.
- Exact push run [48378119192](https://github.com/eduapexia-hub/apexia/actions/runs/48378119192) and PR run [48378135847](https://github.com/eduapexia-hub/apexia/actions/runs/48378135847) both PASS at the same SHA: focused cycle-authority contract, B2G-1 validator, B2G-9.1 validator and Jobs static build.
- Fixed 37-row F07 disposition: **16 cycle-bound / 9 evidence-open / 9 source-ready owner-decision-held / 3 contradicted**. #41 remains one additional held row outside the denominator.
- F07 #48 (`sae-psc`) is PSC Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination 2022, Advt. 09/2022. Proposed rename/cycle is prepared but unapplied pending owner approval.
- Evidence-open rows: #18, #20, #22, #23, #24, #34, #35, #36, #46. Source-ready held rows: #1, #15, #17, #19, #21, #37, #48, #50, #57. Contradicted rows: #5, #40, #42.
- 27 cycles / 27 role edges: 20 verified / 7 review_required. 59 legacy exam-authority edges and 35 exam authority-slug values preserved. 525 structural relation pairs complete; 525 semantic rows have explicit nonblank dispositions. LOW 147/147 and lexical-only 95/95 have source review/disposition.
- Notice-vacancy lineage remains 7/7 metadata reconciled; no vacancy-post edge. Three filename/body mismatches, Purulia Memo 3158 date distinctions and four additional Bankura PDFs without local byte hashes remain qualified.
- Owner second-review input from Session 432 is recorded. Repository KPS remains Krishi Prayukti Sahayak, distinct from WBPRB KPS. External independent senior review remains open; owner second review has not been recorded as a waiver.
- B2G-8.3 PR #29 remains OPEN/DRAFT/UNMERGED at `94d05271779181fb623d51b2fe496c57824f194b`; code candidate `68f777ae3408251a1d2126993bf301fa3c16569e` has successful push/PR runs 48375001284/48375020039. Offline integration 17/17, worker safety 7/7, inherited 8.4 28/28 and AdminEditors 16/16, 8.5 source regression 10/10; TypeScript/build/route/bundle/artifact checks PASS. B2G-8.3 remains NOT SEALED: production key/device/browser/storage, compressed-size, release-wide atomicity, quota eviction/retry and read-back gates remain open. 8.4–8.6 remain sealed.
- No merge, production deployment, database/schema/auth/RLS write, billing change or secret action. B2-F G-11 remains deferred; M5 not accepted; M6 not started.

See `docs/b2g/B2G-9.1_SESSION438_EXIT_GATE_MATRIX.md` and the Session 438 report in the session archive.

---

## Current checkpoint — Senior Session 437 (2026-12-09)

B2G-9.1 remains **IN PROGRESS / NOT SEALED**. Session 437 recovered issuer-authored text from the exact WBMSC application-portal PDFs for Advertisement 12/2025 and Advertisement 02/2026, cross-checked the named Development Authorities against UDMA first-party pages and the repository authority catalogue, and advanced two F07 rows to source-ready owner decision. No canonical data changed.

- New source register: `docs/b2g/B2G-9.1_WBMSC_SOURCE_CAPTURE_SESSION437_2026-12-09.csv` (16 rows / 27 columns). Advertisement 12/2025 covers AE Civil, SAE Civil and Draftsman under Changrabandha Development Authority; the SAE Civil scheme is 200 written + 40 Personality Test. Advertisement 02/2026 covers Computer Assistant under 13 Development Authorities; method/syllabus are deferred by the advertisement.
- The 13 Development Authority names in Advertisement 02/2026 map to 13 existing canonical authority records: 10 exact-name matches and three first-party UDMA spelling variants (Tarakeswar/Tarkeshwar, Changrabandha/Changra Bandha, Gazaldoba/Gazoldoba). No new authority entities or alias records are required.
- New disposition: `docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION437_2026-12-09.csv`. Historical 37-row denominator remains fixed: 16 cycle-bound; **10 evidence-open; 8 source-ready/owner-decision-held within the denominator; 3 contradicted/no-positive-role**. #41 remains source-ready held outside the denominator.
- F07 #37 and #57 are source-ready only for the exact captured WBMSC cycles and await a separate owner decision. The WBMSC 09/2025 NKDA original remains unverified. The owner decision packet is `docs/b2g/B2G-9.1_SESSION437_WBMSC_CYCLE_OWNER_DECISION_PACKET.md`.
- Both portal PDF texts were retrieved, but raw PDF bytes were not retained locally; SHA-256 and Git blob fields remain blank. Do not claim binary custody.
- No exam cycle, exam-cycle-authority, exam-post, authority-post, post, authority, alias or canonical relation was changed. D-B2G-032 remains limited to its exact 35 approved rows.
- Validator updated to require the Session 437 source register and new 16/10/8/3 disposition. Exact push run 48372783709 and PR run 48372803193 both PASS at tested code candidate `7863a83c7b58534da9ce717670a6834883187c72`: focused cycle-authority contract PASS; B2G-1 validator 24 checks / 6 warnings / 0 failures; B2G-9.1 source/legacy-parity validator PASS; Jobs build 688 pages / 732 sitemap URLs PASS. Later descendants are project-control/report-only through branch head `current PR #28 head at handoff (retrieve exact SHA from PR metadata; all descendants after tested code candidate are project-control/report-only)`.
- PR #28 remains OPEN / DRAFT / UNMERGED.
- Cross-stream B2G-8.3: owner authorization D-B2G-033 is recorded; PR #29 push/PR CI both pass (17 offline integration, 7 worker safety, inherited 8.4/8.5 regressions). The implementation candidate is not sealed: production build remains unsigned/network-only, and physical-device, storage, release-wide atomicity and quota-lifecycle gates remain open. B2G-8.4/8.5/8.6 implementation remains sealed. Four additional Bankura official PDFs still lack local byte hashes; three filename/body mismatches and Purulia Memo 3158 date/application/publication distinctions remain explicit. Residual semantic/source review and external independent senior review remain open.

Next: obtain the owner's explicit decision on the bounded #37/#57 WBMSC proposal; continue the remaining 10 evidence-open and 8 held rows; recover missing PDF bytes/hashes if a permitted route becomes available; complete external independent review. Do not seal B2G-9.1 yet.

---

## Current checkpoint — Senior Session 434 (2026-12-09)

B2G-9.1 remains **IN PROGRESS / NOT SEALED**. Session 434 recovered the official Bankura original DCPU notices and the separate House Father UR/ST panel attachments from Bankura District's government website. It also corrected the DCPU panel memo prefix from DPCS to **DCPS** using the original PDF images and official listing metadata.

- Active branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`; final tested code candidate: `dfc85a40b96297f0500fe56e95df760327731285`; PR #28 remains OPEN/DRAFT/UNMERGED.
- Official source recovery: 1342/DCPS/BNK original DCPU notice (4 pages); 1343/DCPS/BNK original Sumangalam Home notice (4 pages); Protection Officer panel (1 page); Counsellor panel (1 page); House Father UR panel (1 page); House Father ST panel (1 page).
- Original notices confirm 1342 and 1343 are distinct DCPU recruitment notices dated 11-12-2025. 1342 covers Protection Officer and Outreach Worker; 1343 covers Counsellor and House Father (ST-1, UR-1). Their application window is 12-12-2025 to 01-01-2026; tentative exam date 17-18 January 2026.
- The 1343 panel page lists three separate attachments: Counsellor (148 KB), House Father UR (138 KB) and House Father ST (142 KB). The two House Father PDFs each show four panel candidates (one selected, three empanelled) and validity up to 08-02-2028. The earlier uploaded 148 KB PDF is Counsellor-only; the separate House Father attachments resolve the source-level scope gap.
- New source register: `docs/b2g/B2G-9.1_BANKURA_DCPU_NOTICE_AND_PANEL_SOURCE_CAPTURE_SESSION434_2026-12-09.csv` (6 rows / 17 columns). Two panel PDFs are already archive/branch-hash verified. Four additional official PDFs (two original notices and House Father UR/ST) were visually inspected from the official page/PDF, but bytes were not retrieved into the runtime; SHA-256/Git blob fields remain blank.
- Memo correction: original notices and panel PDFs show `1342/DCPS/BNK` and `1343/DCPS/BNK`, not the earlier `DPCS` transcription. The original notice lineage and custody manifest now use the verified `DCPS` prefix.
- Final tested code candidate `dfc85a40b96297f0500fe56e95df760327731285` passed push run [48355302124](https://github.com/eduapexia-hub/apexia/actions/runs/48355302124) and PR run [48355322868](https://github.com/eduapexia-hub/apexia/actions/runs/48355322868). All workflow steps passed: focused cycle-authority contract, B2G-1 validator (24 checks / 6 warnings / 0 failures), B2G-9.1 source/custody validator (PASS), and Jobs static build (688 pages / 732 sitemap URLs). The intervening run 48355174425 exposed a validator comment-escaping error; the declaration scope was corrected in dfc85 and both final exact runs passed. Later commits are project-control/report-only; no code or canonical data changed after dfc85.
- No canonical exam/authority/post/relation/cycle/vacancy mutation, no PR merge, no deployment, no DB/schema/auth/RLS/secrets/billing or paid-service action.
- B2G-9.1 still has 12 evidence-open F07 cycle gaps; six source-ready held edges within the 37-row denominator and #41 outside it; three contradicted/no-positive-role rows; three filename/body mismatches; Purulia Memo 3158 date/application/publication distinctions; remaining semantic/source gaps; and no external independent senior review. F07 KPS rows #30/#31 remain held pending a separate historical WBSSC entity/role approval.
- B2-F G-11 remains DEFERRED. M5 remains NOT ACCEPTED; M6 remains ineligible.

Next: retrieve binary bytes/hashes for the four additional official PDFs if a permitted route becomes available; continue the remaining F07 and semantic/source gaps; preserve all audit-only distinctions and do not mutate canonical data without the exact owner-approved change plan. B2G-9.1 remains open.

---

## Current checkpoint — Senior Session 433 (2026-12-09)

B2G-9.1 remains **IN PROGRESS / NOT SEALED**. Session 433 resolved the KPS acronym mismatch through owner clarification and repaired the deterministic notice-lineage integrity validator to match the Session 432 evidence extension.

- Active branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`; starting HEAD `7006b3a68e0a116a63344a2907b0dbd59a77873f`; validator code HEAD `ab880bb35e514f372343d69b55ac7d10dc21032e`; PR #28 remains OPEN/DRAFT/UNMERGED.
- Owner clarification: repository `kps` is **Krishi Prayukti Sahayak**, distinct from the KPS examination under WBPRB. The WBPRB note does not apply to this row. Existing evidence remains WBSSC-conducted / WBPSC-finalized; no WBPRB relation is to be attached. This resolves acronym identity only; the detailed 2016 advertisement/subject reconciliation remains open. F07 proposal rows #30/#31 remain held: #30 requires a reviewed historical WBSSC authority entity and separately approved successor-finalising role; #31's PSC legacy-host alias/duplicate-edge action is coupled to that change. No canonical action is authorized by the clarification.
- CI repair: Session 432 expanded notice-vacancy lineage from 24 to 42 columns. Validator now checks the 18 appended PDF-body fields, seven SHA-256 values, seven upload-branch Git blob hashes, three filename/body mismatches, one explicit Purulia Memo 3158 contradiction and two panel memo captures from PDF bodies.
- Exact push run [48351230910](https://github.com/eduapexia-hub/apexia/actions/runs/48351230910) and PR run [48351249358](https://github.com/eduapexia-hub/apexia/actions/runs/48351249358) **SUCCESS** at `ab880bb35e514f372343d69b55ac7d10dc21032e`; all workflow steps passed. B2G-1 validator: 24 checks / 6 warnings / 0 failures. Jobs build: 688 pages / 732 sitemap URLs.
- Earlier failing runs were preserved in history: 48346362251 (stale 24-column contract), 48350495235 / 48350518090 (memo disposition overly strict), and 48350966771 / 48350988780 (combined listing/PDF memo status not accepted). The final validator now explicitly handles the recorded evidence states rather than suppressing discrepancies.
- No canonical exam/authority/post/relation/cycle/vacancy mutation, no PR merge, no deployment, no DB/schema/auth/RLS/secrets/billing or paid-service action.
- Remaining blockers: 12 evidence-open F07 cycle gaps; six source-ready held edges within the historical 37-row denominator and #41 outside it; three contradicted/no-positive-role rows; House Father panel evidence absent; three filename/body mismatches; Purulia date/application/publication distinctions; remaining semantic/source gaps; no external independent senior review. Owner-performed second review is not an external independent review.
- B2-F G-11 remains DEFERRED. M5 remains NOT ACCEPTED; M6 remains ineligible.

Next: continue source recovery for the missing House Father panel and the remaining F07 evidence-open gaps; reconcile the Purulia notice metadata as audit-only evidence; complete remaining semantic/source reviews without unsupported canonical edges. B2G-9.1 remains open until its full exit gate and owner acceptance are met.

---

## Current checkpoint — Senior Session 432 (2026-12-09)

B2G-9.1 remains **IN PROGRESS / NOT SEALED**. Session 432 retrieved and inspected the seven remaining notice/panel PDFs from the owner archive/upload branch and reconciled the six owner review documents.

- Owner upload branch: owner-review-b2g91-documents-2026-12-09 at 3b48ab7b83bb35c24d3a276860658ea7b8a1bb0d; it is a standalone branch, not a separate PR. PR #28 remains the active B2G-9.1 PR and is OPEN/DRAFT/UNMERGED.
- Archive apexiaReview.zip: 6,426,586 bytes; SHA-256 2dc8e28c73dfd1938370720d98548ac3ee2751a71431685a6e68081e17520e93.
- 13 PDFs (six review notes + seven notice/panel documents) extracted. All 13 Git blob SHA-1 values match the upload branch tree. Seven notice PDFs have body inspection and SHA-256 entries in docs/b2g/B2G-9.1_OWNER_REVIEW_PACKET_CUSTODY_SESSION432_2026-12-09.csv.
- PDF custody: **PASS WITH QUALIFICATION** for archive/branch byte parity; upstream CDN byte identity was not fetched. Body-to-row mapping is **PARTIAL**: three filenames are wrong; the Counsellor PDF does not contain House Father; Purulia Memo 3158 PDF memo date 16-11-2026 contradicts existing memo metadata 26-11-2026; PDF application start is 17-11-2026 while 19-11-2026 is the source-page posted/listing date. The PDF is a re-engagement notice restricted to retired BCW&TD / extension / clerical employees; panel memo fields were blank but bodies show 1342/1343.
- Owner second-review input received per explicit owner instruction. This is owner-performed second review, not an external independent review.
- Owner semantic review: PSC sae-psc is a JE 09/2022 record, while distinct SAE posts belong under WBMSC; MVI Technical/Non-Technical must remain separate; ICDS direct 08/2019 and AWW/CW promotion selection are distinct and full scheme recovered; repository KPS means Krishi Prayukti Sahayak (WBSSC original, WBPSC finalization), so owner note assigning it to WBPRB conflicts; Miscellaneous Services 13/2024 has 19 post titles but no post-wise appointing authorities in the detailed ad; WBFS/WBSFS are separate services in a combined exam.
- Row-level owner reviews: Calcutta LDA 2024 names Formflix as application portal; WBBPE notice 1082/WBBPE/2025 confirms old domains wbbpe.org and wbbprimaryeducation.org; WBMSC municipal post distinctions preserved; HRB domain wbhealthprotal.org remains unverified pending government cross-link.
- Historical F07 disposition unchanged from Session 429: 16/37 cycle-bound, 3/37 contradicted, 6/37 source-ready held and 12/37 evidence-open; #41 source-ready outside the 37-row denominator. Seven held edges (#1/#15/#17/#19/#21/#41/#50) remain source-ready pending owner decision.
- No canonical data mutation, cycle/role/post/employer/appointing-authority change, DB/schema/auth/RLS/secrets change, PR merge, deployment, billing or paid-service action in Session 432.

See [Session 432 report](session-reports/SESSION-2026-12-09-432-senior-B2G9-1-owner-review-and-pdf-custody.md).

---

## Current checkpoint — Senior Session 425 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Review/disposition coverage is 147/147 LOW-confidence semantic rows and 95/95 lexical-only exam-post rows. This is not acceptance; partial and unresolved source/title mappings remain.

- Semantic ledger: 525 rows / 28 columns (Session 424: 86 source reviews; Session 425: 61).
- F07 ledger: 59 rows / 132 columns (Session 424: 32 annotations; Session 425: 10; 41 unique F07 rows annotated).
- Historical exact-cycle/notice-unbound denominator: 37/59; 37x12 gap-candidate ledger maps every gap.
- F07 canonical role proposal: 59 rows / 18 columns, one-to-one with all legacy F07 edges, exact zero-based JSON pointers. 35 OWNER_DECISION_READY; 24 HOLD_SOURCE_OR_IDENTITY_GAP; all 59 PROPOSED_NOT_APPLIED.
- Owner approval packet: `docs/b2g/B2G-9.1_F07_OWNER_APPROVAL_PACKET_SESSION425_2026-12-09.md`. It requests a decision only on the 35 ready rows and excludes the 24 held rows.
- Read ApexJobMasterGPT.md v2.0, archive README, latest reports, current controls, D-B2G-031, B2G-7.3 and B2G-1 F07 contracts. J-SOURCE-003 remains READY but has no junior assigned; no junior work started.
- Final tested candidate before the latest proposal/readiness-only updates: `9f334a4487cc1866fb48807c65246ef8b7bee41a`; push #48260610123 and PR #48260617457 PASS. Latest validator now also checks 18 columns, exact pointers and 35/24 readiness and requires a fresh exact-head run.
- PR #28 remains OPEN / DRAFT / UNMERGED.
- See [Session 425 report](session-reports/SESSION-2026-12-09-425-senior-B2G9-1-low-confidence-and-cycle-gap-disposition.md).

Next: validate the final 18-column role proposal, obtain owner decision on the 35 ready rows, finish remaining cycle/source adjudication, verify seven notice PDF bodies/hashes and arrange independent review. B2G-9.0 qualified seal and B2-F G-11 deferred status remain unchanged; M5 remains unaccepted and M6 ineligible.

---

## Current checkpoint — Senior Session 424 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Session 424 added 86 primary-source source-review annotations across the 525-row semantic ledger (now 24 columns) and 32/59 F07 exam-authority annotations (now 128 columns). The 37 exact-cycle/notice-unbound F07 rows remain unbound; no canonical cycle IDs or relations were created.

Evidence strengthened:
- WBPRB official mandate supports 20 of 24 mixed-family authority-post rows; fire-service and Probation-cum-After Care Officer rows remain unresolved under that mandate.
- WBBPE official notices support six primary/primary-special-education post rows; five secondary/upper-primary/higher-secondary/Clerk/Group-D rows are WBBPE-scope mismatch candidates with WBSSC evidence; Headmaster and Librarian remain unresolved.
- PSC issuer-hosted notices support Clerkship 2023, Food SI 2018, ICDS 2019, Miscellaneous Services 2023, MVI 2018, Fire Operator 2018 and Forest Service 2018. Other post/service matches are marked exact, partial or still unresolved without over-normalising.
- High Court's official 2024 LDA notice explicitly uses Formflix for e-admit cards; Formflix is a portal, not conducting authority. This is a canonical role-correction candidate, not applied.
- WBMSC statutory remit and utility employer/cycle distinctions are carried forward; official WBMSC original ad recovery remains open.

The original 147 LOW-confidence rows remain the denominator; 86 received Session 424 source review, 61 remain untouched. Of 95 lexical-only exam-post rows, 49 received Session 424 review and 46 remain untouched. These are review counts, not acceptance counts.

Updated deterministic validator requires semantic 525x24 / 86 source-reviewed and F07 59x128 / 32 source-reviewed, preserves 37 exact-cycle gaps and asserts no unapproved cycle rows. Exact-head push run 48258423163 and PR run 48258434055 both PASS at `1af433b3e179e231cd02147022a7ef8315bf98a2`.

No canonical relation/role/identity/cycle mutation, DB write, deployment, billing or PR merge. PR #28 remains OPEN/DRAFT/UNMERGED. See [Session 424 report](session-reports/SESSION-2026-12-09-424-senior-B2G9-1-primary-source-cycle-and-authority-reconciliation.md). B2G-9.0's qualified seal and B2-F G-11 deferred status remain unchanged.

---

## Current checkpoint — Senior Session 423 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Session 423 reverified the official Government of West Bengal Co-operation Department Rules 104A–106 and 152, strengthening the statutory distinction between co-operative-society recruitment/WEBCSC and the municipal commission. F07 #5 now has append-only first-party statutory evidence; official webcsc.org notice originals and exact bank/post/cycle mapping remain open. F07 is 59 rows / 124 columns with 37 exact-cycle/notice-unbound edges unchanged.

Added a 525-row / 12-column proposal-only remediation register: 53 alias duplicate candidates, 36 contradiction/scope candidates, 10 eligibility relation-type candidates, six unsupported PSC-SAE holds, five conflicting route reviews, 95 lexical-only source reviews and 320 other scoped source reviews. Every row remains PROPOSED_NOT_APPLIED. Added a deterministic Node 22 GitHub Actions validator; exact-head push run 48257054400 and PR run 48257067941 both PASS at `bb2b562970a8e106c682e71c064c4c54dbe2f5ca`. The gate verifies source snapshot and audit-artifact integrity only, not semantic source truth or application runtime.

The seven notice-vacancy metadata rows remain PASS, but PDF body/hash verification is still open. No canonical relation/identity/cycle changes, database writes, deployment, billing or PR merge. PR #28 remains OPEN/DRAFT/UNMERGED. See [Session 423 report](session-reports/SESSION-2026-12-09-423-senior-B2G9-1-cooperative-rules-and-reconciliation-integrity.md). B2G-9.0's qualified seal and B2-F G-11 deferred status are unchanged.

---

## Current checkpoint — Senior Session 422 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED. Session 422 strengthened F07 #5: official UDMA Order 127(Law) confines WBMSC recruitment remit to ULBs, Development Authorities and UDMA organisations; issuer-authored WEBCSC 2025 advertisement copies identify separate co-operative bank/society recruitment. F07 #23 current HRB official host and six post families were reverified from the Board's archive; historical hrb.wb.gov.in alias remains unproven. F07 #24 wbhrb.in remains unresolved. F07 crosswalk now 59 rows / 120 columns, 3 Session 422 rows annotated, 56 not reverified; 37 exact-cycle/notice-unbound unchanged. Six HRB authority-post rows refined in the 525-edge semantic audit. No canonical changes, cycle IDs, tests/build/Actions, DB changes or deployment.

---

## Current checkpoint — Senior Session 421 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED on PR #28 OPEN/DRAFT/UNMERGED. Session 421 added a 525-row / 20-column semantic triage inventory for all 380 authority-post and 145 exam-post legacy edges. The inventory distinguishes employer, recruiter/conducting body, portal, legacy host, eligibility-test and post-family semantics; it does not mutate canonical relations. Structural uniqueness/orphan results are inherited from Session 419. High-confidence exceptions include 53 exact alias-duplicate edges (46 PSC legacy host + 7 WBSSC old host), 12 DLSA/WBSLSA-to-Panchayat contradictions, two WBERC utility-employer contradictions, eight non-Group-D WBGDRB edges and two WBSSC post-family contradictions. 37 of 59 F07 edges remain unbound to exact cycle/notice. The 95 exam-post lexical text matches are not source verification. No canonical changes, tests/build/Actions, DB changes or deployment.

---

## Current checkpoint — Senior Session 420 (2026-12-09)

B2G-9.1 remains IN PROGRESS / NOT SEALED on PR #28 OPEN/DRAFT/UNMERGED. All seven existing notice-vacancy links resolve by notice_key and vacancy_slug; titles, source URLs, start dates and memo references match exactly. The reused Purulia CMOH notice slug is disambiguated by distinct notice_key values. The four recruitment-to-application-window mappings are confirmed as distinct notice-document and vacancy-listing taxonomies by the build contract; no taxonomy blocker remains. PDF bodies/hashes were not independently inspected. No canonical changes or vacancy-post joins.

---

# Current State — Apexia Jobs

**As of:** 2026-12-09, Senior Session 421  
**Repository:** `eduapexia-hub/apexia`  
**Active branch:** `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`  
**Pull request:** [#28 — B2G-9.1](https://github.com/eduapexia-hub/apexia/pull/28), OPEN / DRAFT / UNMERGED

## Milestone status
- B2G-9.0: SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-031.
- B2G-9.1: IN PROGRESS / NOT SEALED. Identity, cycle, route and relation reconciliation remains read-only.
- B2G-8 overall: NOT SEALED.
- B2-F G-11: DEFERRED / OPEN / NOT SEALED.
- M5: NOT ACCEPTED. M6 must not begin before owner acceptance of M5.

## Verified Session 419 results
- F07 #37: official UDMA 2019 Development Authority rules support Municipal Service Commission direct recruitment for SAE Civil/Electrical/Mechanical in Development Authority establishments. MKDA Advertisement 17/2025 is available only as a third-party-hosted issuer-authored copy; official WBMSC-hosted original remains outstanding.
- F07 #48: PSC Advt. 09/2022 is Junior Engineer, not SAE. No exact first-party PSC SAE cycle notice recovered; #48 remains unresolved and unbound.
- F07 crosswalk: 59 rows, 116 columns; Session 419 annotated #37/#48 only; 57 not reverified; 37 exact-cycle/notice-unbound remain.
- Legacy relation structural inventory: 380 authority-post + 145 exam-post rows = 525. Zero duplicate pairs and zero unresolved endpoint references on exact source snapshot. Semantic and cycle/notice meaning remains unreviewed; no canonical graph changes.
- Source populations: 268 authorities, 35 exam families, 348 posts. Public `exam_cycles`, `exam_cycle_authority` and `vacancy_post` arrays remain empty in the reviewed export; do not infer joins.

## Important artifacts
- Session report: `docs/project-control/session-reports/SESSION-2026-12-09-419-senior-B2G9-1-SAE-municipal-source-and-legacy-relation-structural-review.md`
- 525-edge inventory: `docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_STRUCTURAL_RECONCILIATION_SESSION419_2026-12-09.csv`
- F07 crosswalk: `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`
- Population baseline: `docs/b2g/B2G-9.1_RELATION_POPULATION_BASELINE_SESSION393_2026-12-09.csv`

## Next actions
1. Recover first-party WBMSC-hosted SAE/municipal notices and exact archive locators.
2. Continue evidence review of remaining F07 edges; preserve unresolved and contradicted states.
3. Semantically review 380 authority-post and 145 exam-post legacy pairs; structural validity is not semantic acceptance.
4. Trace all seven notice-vacancy links to exact source notices and vacancy entities; do not invent vacancy-post links.
5. Complete B2G-9.1 exit review and request owner acceptance only when evidence and exclusions are fully documented.

## Safety boundary
No canonical JSON, app code, database/schema/auth/RLS/secrets, live writes, Actions dispatch, deployment, billing, merge, or destructive Git action. PR #28 remains draft/unmerged. The qualified B2G-9.0 seal is untouched.

---

## Prior checkpoint — Senior Session 418 (2026-12-09)

## Current verified checkpoint — Senior Session 418 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28 (OPEN / DRAFT / UNMERGED); no owner acceptance or seal.
- Session 418 confirms WBBPE conducts Primary TET-2022 and TET-2023. TET is an eligibility test, not an appointment/recommendation; primary teacher recruitment cycles remain distinct downstream processes.
- Official WBBPE government site and issuer notices identify `wbbprimaryeducation.org` as Board website/portal. The separate observed domain `wbbeprimary.org` presents Board-labelled portal content, but no first-party ownership, migration or redirect proof was found. Keep its identity unresolved; do not merge.
- F07 #47 WBBPE exam-conducting role confirmed, test/cycle bounded; #46 alternate host remains unresolved. No cycle IDs, alias identities or canonical graph relations created.
- F07 ledger: 59 rows / 112 columns, uniform widths; 37 exact-cycle/notice-unbound rows remain unbound. Session 418 annotated #46/#47 only. Ledger commit: `c9a147b720e4103d5335890e1b25024c3c9d9f8a`.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-418-senior-B2G9-1-primary-TET-cycle-and-domain-identity-boundary.md`.
- No app/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Qualified B2G-9.0 seal remains untouched.
- Next: continue F07 SAE/PSC and municipal notice provenance; resolve alternate-domain identity only with first-party proof; then relation inventories and notice-vacancy lineage.

---

## Current verified checkpoint — Senior Session 417 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28 (OPEN / DRAFT / UNMERGED); no owner acceptance or seal.
- Session 417 established power-sector entity boundaries from Department of Power: WBERC is the regulator; WBSETCL is transmission utility; WBSEDCL distribution utility; WBPDCL generation entity.
- WBSETCL REC/2026/04 directly recruits its own JE (Electrical) Gr-II and Office Executive. WBSEDCL MPP/2025/04 recruits JE (Electrical) Gr-II; WBSEDCL MPP/2017/04 and MPP/2018/05(ii) concern its own Office Executive cycles.
- F07 #40/#42 WBERC conducting edges are contradicted for the reviewed utility recruitment cycles; #43 is supported only within WBSEDCL's exact OE cycle(s), while the broad power-OE family spans utilities and years. No canonical replacement relations or cycle IDs created.
- F07 ledger: 59 rows / 108 columns, uniform widths; 37 exact-cycle/notice-unbound rows remain unbound. Session 417 annotated #40/#42/#43 only. Ledger commit: `1f556b3b50b4b9652596f817d7ba866e404821b8`.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-417-senior-B2G9-1-power-utility-regulator-and-employer-boundaries.md`.
- No app/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Qualified B2G-9.0 seal remains untouched.
- Next: continue F07 Primary TET and SAE/municipal provenance gaps, then 380 authority-post and 145 exam-post relation inventories and notice-vacancy lineage.

---

## Current verified checkpoint — Senior Session 416 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28 (OPEN / DRAFT / UNMERGED); no owner acceptance or seal.
- Session 416 reverified UDMA Order 127(Law), 03-03-2025, which routes recruitment for ULB/Development Authority establishments through WBMSC while preserving the employer distinction.
- F07 #34: candidate WBMSC Advertisement 03/2022, FSO under Kolkata Municipal Corporation. #36: candidate WBMSC Advertisement 04/2025, Conservancy Mazdoor under KMC. #37: candidate WBMSC Advertisement 17/2025, SAE Electrical under Midnapore Kharagpur Development Authority.
- The three advertisement copies are issuer-authored documents hosted on third-party mirrors; official WBMSC-host copies are still needed before canonical cycle promotion. #35 Junior Assistant remains untouched due to insufficient exact notice evidence. No cycle IDs, employer authority identities or graph relations created.
- F07 ledger: 59 rows / 104 columns, uniform widths; 37 exact-cycle/notice-unbound rows remain unbound. Session 416 annotated #34/#36/#37 only. Ledger commit: `bf62bf1e463b3e881e8822d4a3ecf15f32e6ba8f`.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-416-senior-B2G9-1-municipal-FSO-mazdoor-and-SAE-employer-scope.md`.
- No app/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Qualified B2G-9.0 seal remains untouched.
- Next: retrieve official WBMSC-host copies and exact Junior Assistant evidence; continue municipal and power-sector contradictions, Primary TET and SAE boundaries, then relation inventories and notice-vacancy lineage.

---

## Current verified checkpoint — Senior Session 415 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28 (OPEN / DRAFT / UNMERGED); no owner acceptance or seal.
- Session 415 reverified WBPRB's recruitment mandate and exact Excise Constable 2019 drive. WBPRB is the recruiting/selection board for that Subordinate Excise Service / Finance Department recruitment, not the appointing employer.
- The Board's official index confirms distinct drives: WBP Constables 2024; WBP SI (UB/AB) 2024; Kolkata Police Constables/Lady Constables 2024; Kolkata Police SI/Sub-Inspectress (UB), SI (AB) and Sergeant 2023. The umbrella F07 constable/SI family rows must not collapse these distinct services and years.
- F07 #6/#44/#45 annotated; no cycle IDs, aliases, employer identities or canonical graph relations created. Ledger: 59 rows / 100 columns; 37 exact-cycle/notice-unbound rows remain unbound. Session 415 annotated three rows only. Ledger commit: `8affd5983f5fe5261955008869b7ed87994581f4`.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-415-senior-B2G9-1-WBPRB-excise-and-police-service-cycle-separation.md`.
- No app/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Qualified B2G-9.0 seal remains untouched.
- Next: continue F07 municipal, power-sector, Primary TET and SAE gaps, then 380 authority-post and 145 exam-post relation inventories and notice-vacancy lineage.

---

## Current verified checkpoint — Senior Session 414 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28 (OPEN / DRAFT / UNMERGED); no owner acceptance or seal.
- Session 414 reverified WBMSC Advertisement 02/2026 for Computer Assistant under 13 Development Authorities and the UDMA rules/order governing the Commission's recruitment route. The Development Authorities are the employing establishments; WBMSC is the recruitment commission, not the universal employer. The similarly named wbmsc.gov.in site identifies West Bengal Medical Services Corporation Ltd., not the Municipal Service Commission.
- F07 #57 annotated with one exact candidate advertisement; the broad wbmsc-services family remains unbound to a single cycle. No cycle IDs, aliases, canonical identities or graph relations created.
- F07 ledger: 59 rows / 96 columns, uniform widths; 37 exact-cycle/notice-unbound rows remain unbound. Session 414 annotated #57 only. Ledger commit: `d9ed6955aa37375d411cf0287ff08b127020d734`.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-414-senior-B2G9-1-WBMSC-2026-advertisement-and-employer-boundary.md`.
- No app/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Qualified B2G-9.0 seal remains untouched.
- Next: continue F07 exact-cycle and role gaps, then 380 authority-post and 145 exam-post relation inventories and notice-vacancy lineage.

---

## Current verified checkpoint — Senior Session 413 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28 (OPEN / DRAFT / UNMERGED); no owner acceptance or seal.
- Session 413 reverified WBHRB's live official-host statement and recruitment-notice scope. The Board labels `wbhealthprotal.org` its "Only Official Website"; its homepage lists post-specific advertisements and HRB SEC / Department of H&FW follow-up notices. The separate `hr.wbhealth.gov.in/ApplicantLogin` page identifies itself as a Department of Health and Family Welfare online application portal; it does not establish ownership/redirect relationships with WBHRB alternate domains.
- F07 #23 (`hrb.wb.gov.in`) and #24 (`wbhrb.in`) have bounded evidence annotations, but both candidate alternate-domain provenance questions remain unresolved. No alias merge, canonical identity, cycle ID, employer mapping or graph relation created.
- F07 ledger: 59 data rows / 92 columns, all widths consistent; 37 exact-cycle/notice-unbound rows remain unbound. Session 413 annotated #23/#24 only; 57 rows not reverified in this session. Ledger commit: `c209c3c2576b869eea859b0358e7535d32481284`.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-413-senior-B2G9-1-WBHRB-current-host-and-domain-boundary-reverification.md`.
- No app/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Qualified B2G-9.0 seal remains untouched.
- Next: continue remaining F07 authority/exam edge evidence gaps; then reconcile 380 authority-post and 145 exam-post edges and notice-vacancy lineage.

---

## Current verified checkpoint — Senior Session 408 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28 (OPEN / DRAFT / UNMERGED). Session 408 reverified PSC ICDS Supervisor and Miscellaneous Services cycle evidence.
- F07 #25: PSC detailed Advertisement 8/2019 confirms direct recruitment to ICDS Supervisor (Female only) under Women & Child Development and Social Welfare Department; PSC conducts preliminary, written and viva-voce stages. 2,954 vacancies stated. Earlier official final-result/residual-panel evidence is retained. Family-level edge remains unbound to a canonical cycle.
- F07 #32: PSC detailed Miscellaneous Services Recruitment Examination 2023 Advt. 11/2023 and 2024 Advt. 13/2024 establish distinct annual cycles, both spanning multiple post families/departments. PSC is conducting body, not universal employer. Keep cycle and post/employer distinctions.
- Session 408 appended four evidence columns to the 59-row F07 ledger; #25/#32 annotated, other 57 explicitly not reverified; exact-cycle-unbound count remains 37; no canonical IDs/relations created.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-408-senior-B2G9-1-ICDS-and-Miscellaneous-cycle-reconciliation.md`.
- No application/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Next: continue remaining F07 evidence gaps (including High Court identity/portal distinctions), then 380 authority-post and 145 exam-post relation reviews.

## Current verified checkpoint — Senior Session 407 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 407 reverified PSC Fire Operator Advertisement 15/2018.
- F07 #7: issuer-authored detailed advertisement identifies direct recruitment of permanent Fire Operator posts in West Bengal Fire Services under Fire & Emergency Services Department, through PSC written, physical measurement, endurance and personality-test stages. Current PSC-hosted 2021 recommendation list confirms 1,452 posts. 2023 provisional/final merit and objection actions comply with Calcutta High Court orders but remain under the same 15/2018 advertisement; 2024 recommendations for 167 and 9 non-joining vacancies are also expressly under 15/2018, not new cycles.
- PSC is conducting/selection/recommendation body; West Bengal Fire Services / Fire & Emergency Services Department is the employing service/department context. Detailed appointing-authority chain remains open.
- Session 407 appended four columns; F07 CSV now 59 rows / 68 columns, #7 annotated, 58 not reverified, zero malformed widths; 37 exact-cycle-unbound unchanged. No canonical IDs/relations created.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-407-senior-B2G9-1-fire-operator-2018-cycle-and-lifecycle.md`; CSV commit `794d7cb151b663c9f3c8e8ed10b5a0dbc9a2bafb`.
- No app/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Next: PSC ICDS Supervisor/Miscellaneous Services and High Court identity rows, then 380 authority-post and 145 exam-post relation reviews.

## Current verified checkpoint — Senior Session 406 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 406 reviewed PSC Forest Service and engineering-family evidence.
- F07 #11: issuer-authored PSC Advertisement 14/2018 identifies a combined West Bengal Forest Service and West Bengal Sub-ordinate Forest Service Examination 2018, with prelim/main/personality test. PSC current recommendation index and current-host personality-test schedule corroborate the 2018 cycle. WBFS and WBSFS remain distinct services; PSC is exam/recommendation body, Forests Department is service context. Detailed service rules and appointing chain remain open.
- F07 #48: PSC Advt. 09/2022 is explicitly a Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination for West Bengal Sub-ordinate Service of Engineers. It is not proof of a Sub-Assistant Engineer cycle; no exact SAE first-party notice recovered. Do not bind or relabel SAE as JE.
- Session 406 added four append-only columns. F07 CSV: 59 rows / 64 columns; #11 and #48 annotated, 57 not reverified; zero malformed widths; 37 exact-cycle-unbound unchanged. No canonical IDs/relations created.
- Report: `docs/project-control/session-reports/SESSION-2026-12-09-406-senior-B2G9-1-forest-service-and-sae-identity-review.md`; CSV commit `814cb4a8fddcb97462f3d26aefc5eb114ab809fc`.
- No app/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Next: continue remaining F07 rows with exact first-party evidence, then 380 authority-post and 145 exam-post relation reviews.

## Current verified checkpoint — Senior Session 405 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 405 reverified official PSC Audit & Accounts evidence: open recruitment 2022 Advt. 13/2022 (detailed advertisement and scheme); 2023 Advt. 18/2023 (official 2025 annual calendar); and 2024 Advt. 10/2024 (indicative advertisement dated 07-12-2024).
- PSC's official departmental-exam index separately lists LDE Advt. 10/2022 and LDE for the 2024 service-year Advt. 01/2025; the latter detailed ad confirms eligibility is restricted to serving Government employees for promotion. Half-yearly professional exams for officers are another separate population. PSC is examination/selection administrator; Finance Department is the named service department in the detailed 2022 ad.
- F07 edge #1 annotated with four append-only Session 405 columns. CSV: 59 rows / 60 columns; one row annotated, 58 not reverified; zero malformed row widths; exact-cycle-unbound count remains 37. Edge #1 remains unbound; no canonical cycle IDs or graph joins.
- Session 405 report: `docs/project-control/session-reports/SESSION-2026-12-09-405-senior-B2G9-1-audit-accounts-recruitment-and-promotion-cycle-separation.md`. Crosswalk commit: `f4862a9eee9e20111293be292754dafe1ae04ecf`.
- No application/DB/schema/canonical changes, tests/Actions/build/runtime checks, deployment, billing, merge or PR closure. Next: recover detailed PSC Forest Service and SAE evidence, then continue remaining F07 and relation inventories.

## Session 404 extension — Food SI evidence

- Session 404 also reverified PSC's official result/recommendation for Sub-Inspector in Subordinate Food & Supplies Service, Grade-III, 2018, Advt. 26/2018, and PSC's 2020-21 annual report entry recording exam date 27-01-2019. Food & Supplies Department is the named department/service context; PSC result/recommendation is evidence of its selection involvement, not employer identity. Original detailed advertisement/rules and appointing authority remain unresolved.
- Session 404 crosswalk now has two annotated rows (#3 Clerkship, #9 Food SI), 57 not reverified; still 59 rows / 56 columns / zero malformed widths. Latest CSV commit: `00d651fb2b889ccf0d56c3f1064a5fb8f1640e52`.

## Current verified checkpoint — Senior Session 404 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 404 verified the official PSC index's 23-12-2024 listing for Clerkship Examination 2024, Advt. 12/2024, and the separate detailed 2023 advertisement, Advt. 13/2023. The 2023 detailed notice explicitly states PSC conducts the exam and recruitment is to LDA/LDC and similar posts across Secretariat, Directorates, District Offices and regional offices. These are separate cycles; PSC is the examination/selection body, not a single employer.
- F07 edge #3 received append-only Session 404 evidence. The 2024 detailed notice/post list and later cycle documents remain un-recovered; 2023 notice is not substituted for 2024. Edge remains broad-family/cycle-unbound.
- Session 404 crosswalk: 59 rows, 56 columns; one row annotated (#3), 58 not reverified this session; zero malformed row widths. No cycle ID or canonical relationship created.
- Session 404 report: `docs/project-control/session-reports/SESSION-2026-12-09-404-senior-B2G9-1-PSC-clerkship-cycle-separation.md`. CSV commit: `1360bf8c4a10c69db40b8dfa32c531e949aec779`.
- No canonical/app/DB/schema changes, tests/Actions/build/runtime, deployment, billing, merge or PR closure. Next: continue other unreviewed F07 evidence, then 380 authority-post and 145 exam-post reconciliation.

## Current verified checkpoint — Senior Session 403 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 403 reverified P&RD Notification I/488949/2024 (27-02-2024) for 6,652 direct-recruitment vacancies across Gram Panchayat, Panchayat Samiti, Zilla Parishad and Siliguri Mahakuma Parishad establishments. Each district DLSC and a separate GTA hill-area DLSC is directed to act under extant rules; P&RD is issuer/administrative department, DLSCs are selection actors, PR-body establishments are employers. DLSA/WBSLSA edges #13–14 remain contradicted.
- Upper Primary evidence: an issuer-authored 2016 Central School Service Commission notification copy states TET 2011 and TET 2015 conducted by the Commission were accepted as 40-mark weightage in the separate 1st SLST(AT) Upper Primary 2016 appointment process. Copy host is a non-Commission helpdesk domain; original TET notices/first-party archive locator remain unresolved. WBBPE's official index labels its TET-2022/2023 as Classes I-V Primary. Rows #53–54 remain cycle-unbound; no TET/SLST cycle ID inferred.
- Session 403 appended four columns to the 59-row F07 crosswalk (52 columns total), annotating rows #13, #14, #53 and #54; 55 rows marked not reverified this session. Structural check: 59 rows, 52 columns, zero malformed widths. The 37 prior exact-cycle-unbound count is unchanged.
- Session 403 report: `docs/project-control/session-reports/SESSION-2026-12-09-403-senior-B2G9-1-panchayat-and-upper-primary-evidence-reconciliation.md`. CSV commit: `7a62e295d6ca27d554008809167db00310fa1b5c`.
- No canonical IDs/relations/JSON, app code, DB/schema, tests/Actions/build/runtime, deployment, billing, merge or PR closure. Next: continue remaining F07 rows, then 380 authority-post and 145 exam-post relationship reconciliation.

## Current verified checkpoint — Senior Session 402 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 402 reverified WBSSC current/old host and cycle boundaries plus WBCSC SET/recommendation remit.
- WBSSC current portal lists separate 2nd SLST(AT) 2025, 1st SLST(SPL EDU) 2025 and 1st SLST(NTS) 2025 streams; old host is explicitly referenced for AT 2025 notices. Old-host official notices also evidence 1st SLST(NTS) Group D 2025 and 1st SLST(AT) Upper Primary 2016 counselling. Upper Primary appointment selection is not TET eligibility testing.
- WBCSC official About page distinguishes SET-conducting from selection/recommendation for Assistant Professors, Librarians and Principals. 27th SET Advt. 27/SET is an eligibility-test cycle, not an appointment cycle. Inherited WBP/KP role-note text on F07 edge #50 is unrelated and explicitly disavowed in Session 402 evidence.
- Six F07 edges (#50–54, #58) received append-only Session 402 annotations. The 59-row crosswalk now has 48 columns; 6 reviewed / 53 explicitly not reverified this session. No canonical IDs, identities, public relations, DB/schema or app code changed.
- CSV commit: `8477eb8b3711e27191c1819abb7760ff6eb57973`; report: `docs/project-control/session-reports/SESSION-2026-12-09-402-senior-B2G9-1-WBSSC-and-WBCSC-identity-cycle-reconciliation.md`.
- No tests, Actions, builds, runtime checks, deployment, billing, merge or PR closure. B2G-9.0 qualifications remain active. Next: exact primary-source Upper Primary eligibility-test and remaining municipal relationship triage.

## Current verified checkpoint — Senior Session 401 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 401 reverified first-party UDMA Order 127(Law), 03-03-2025, confirming WBMSC recruitment framework for ULBs, industrial township authorities, Development Authorities and other UDMA organisations; requisition routes differ by employer type.
- F07 edges #34–37 and #57 now carry bounded statutory/cycle evidence. KMC FSO, Junior Assistant, Conservancy Mazdoor and SAE advertisements are distinct cycles/post groups; WBMSC remains commission, named KMC/NKDA/other Development Authorities remain employers. WBMSC umbrella Ads 09/2025, 12/2025 and 02/2026 each have distinct employer/post scope.
- WBMSC main domain returned a verification challenge; historical/2025 ads include secondary-mirror and Commission application-portal copies. Provenance limitations remain; no mirror promoted to canonical source_url. See docs/project-control/session-reports/SESSION-2026-12-09-401-senior-B2G9-1-WBMSC-statutory-and-municipal-cycle-recheck.md.
- No cycle IDs or canonical graph/DB mutations; no tests, Actions, deployment, billing, merge or PR closure.

## Current verified checkpoint — Senior Session 400 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 400 reverified official WBPRB sources for Excise Constable 2019 (#6), WBP and KP Constable 2024 (#44), and WBP SI 2024 / KP SI 2023 (#45).
- Constable family must split WBP vs KP: WBP Constable 2024 uses one written exam; KP Constable 2024 uses preliminary screening plus a separate final written exam. SI family must split WBP 2024 vs KP 2023. WBPRB's examination/recommendation role is distinct from appointing authority; WBP Constable 2024 rules expressly place recruitment with the Directorate's appropriate authority on Board recommendations.
- Session 400 evidence annotations and report: docs/project-control/session-reports/SESSION-2026-12-09-400-senior-B2G9-1-WBPRB-police-cycle-reconciliation.md. No canonical cycle IDs or graph mutations; no tests, Actions, DB operations, deployment, billing, merge or PR closure.

## Current verified checkpoint — Senior Session 399 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 399 reverified WBBPE's 2025 official website migration notice and Primary TET notice index, plus current WBHRB identity/mandate/archive through first-party search-indexed pages.
- WBBPE's migration notice names wbbpe.org and wbbprimaryeducation.org as old official sites replaced by wbbpe.wb.gov.in; it does not name wbbeprimary.org. Primary TET-2022 and TET-2023 are separate Board-conducted eligibility-test cycles, not teacher appointment recruitment.
- WBHRB's current site self-identifies as 'Only Official Website' at wbhealthprotal.org and its mandate is selection/recommendation; appointing authority remains H&FW Government or subordinate authority. hrb.wb.gov.in and wbhrb.in remain unverified historical/alternate host observations, not second authorities. Direct page-open retrieval for WBHRB failed; search-index evidence limitation is recorded.
- Session 399 CSV annotations and report: docs/project-control/session-reports/SESSION-2026-12-09-399-senior-B2G9-1-WBBPE-and-WBHRB-domain-and-cycle-recheck.md. No canonical graph, cycle, identity or DB mutations; no tests, Actions, deployment, billing, merge or PR closure.

## Current verified checkpoint — Senior Session 398 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 398 reverified official power-utility and cooperative statutory sources for F07 edges #5, #40, #42 and #43.
- WBERC's section 86 role is regulatory, not utility-company recruitment; WBSETCL REC/2026/04 directly recruits Office Executives and JE Electrical, while WBSEDCL MPP/2025/04 covers Assistant Managers and JE Electrical but not Office Executive. Existing power family rows must split by company and exact cycle.
- Co-operative Societies Rules 2011 confirm multiple recruitment routes; MSCWB remains unsupported, but WEBCSC is not a universal replacement. Exact employer/post/CCE/reportability remain unknown.
- Session 398 CSV annotations and report: docs/project-control/session-reports/SESSION-2026-12-09-398-senior-B2G9-1-power-utility-and-cooperative-authority-recheck.md. No canonical edge/cycle/authority mutation; no tests, Actions, DB operations, deployment, billing, merge or PR closure.

## Current verified checkpoint — Senior Session 397 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 397 reopened first-party PSC notices for eight F07 edges: Audit & Accounts (#1), Clerkship (#3), Fire Operator (#7), ICDS Supervisor (#25), Judicial Service (#28), Miscellaneous Services (#32), MVI (#38), and WBCS (#55).
- Candidate advertisement evidence now distinguishes exact cycles and subtypes: AAS 12/2021; Clerkship 12/2024; Fire Operator 15/2018; ICDS 08/2019; Judicial Service 9/2024; Miscellaneous Services 13/2024; MVI Technical 18/2024 and Non-Technical 17/2024; WBCS 08/2024.
- These remain candidate-cycle evidence only. No canonical cycle IDs or public relation rows were populated because several exam records are multi-cycle families and role/employer/appointment boundaries remain. See docs/project-control/session-reports/SESSION-2026-12-09-397-senior-B2G9-1-PSC-exam-family-cycle-evidence-review.md.
- The reconciliation CSV retains 59 rows and all prior Session 394–396 fields; Session 397 adds four evidence columns for eight rows. No tests, Actions, DB operations, canonical mutations, deployment, billing, merge or PR closure. B2G-9.0 remains owner-accepted sealed with qualifications.

## Current verified checkpoint — Senior Session 396 (2026-12-09)

- B2G-9.1 remains IN PROGRESS on PR #28. Session 396 reverified the PSC's official 01-02-2024 domain-migration announcement: `wbpsc.gov.in` was retired in favour of `psc.wb.gov.in`. Twelve F07 PSC legacy-domain rows now carry bounded source provenance; they remain aliases, not extra Commission identities.
- Reopened official P&RD Order 5198 (28-08-2023), confirming district-level selection committee structure for Panchayat-body recruitment, including a distinct GTA hill-area structure. Edges #13–14 remain contradiction-only; exact 6,652-post 2024 notice was not reverified from an official locator, so no district/cycle identity is inferred.
- Session 396 append-only annotations are in the Session 394 reconciliation CSV. See docs/project-control/session-reports/SESSION-2026-12-09-396-senior-B2G9-1-PSC-domain-alias-and-Panchayat-DLSC-framework-review.md. B2G-9.0 remains owner-accepted sealed with qualifications; no B2G-9.1 closure.
- No tests, Actions, DB operations, canonical mutations, deployment, billing, merge or PR closure. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Current verified checkpoint — Senior Session 395 (2026-12-09)

- B2G-9.0 remains SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-031); PR #27 remains open/draft/unmerged.
- B2G-9.1 remains IN PROGRESS on PR #28. Session 395 re-opened two first-party notices for court-family role scope: High Court Notification 6785-RG verifies a bounded Appellate/Original Side LDA recruitment and Formflix application portal; Bankura Employment Notification 01-2024 verifies a separate judgeship recruitment led by its named District Recruitment Committee.
- F07 court edges #15–22 are now annotated with exact limited claims and remaining gaps in the Session 394 row-level CSV. The generic High Court conducting role is overbroad for composite court families; Formflix is an application portal only for the exact High Court LDA workflow, not a generic conducting authority.
- No cycle/event IDs or public relation changes. Remaining 37 edges still need exact-cycle/notice evidence; no inference from family labels or portal similarity. See docs/project-control/session-reports/SESSION-2026-12-09-395-senior-B2G9-1-court-authority-and-portal-scope-evidence-review.md.
- No tests, Actions, DB operations, deployment, billing, merge or PR closure. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Current verified checkpoint — Senior Session 394 (2026-12-09)

- B2G-9.0 remains SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-031).
- B2G-9.1 IN PROGRESS on PR #28. Session 394 exact structural join: 59/59 public exam_authority edges match the prior F07 ledger by exam_slug|authority_slug; 59/59 public roles equal ledger current_role. All rows are carry-forward only, not re-verified.
- 37/59 edges remain unbound to an exact cycle or notice. Twelve PSC legacy-domain alias rows are preserved as alias dispositions, not extra Commission identities. Other contradiction, composite-scope, role, successor and legacy-host dispositions remain unchanged.
- New row-level artifact: `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`. Next: evidence triage for unbound/role-misclassified rows; no guessed cycle IDs or relation mutations.
- PR #27 and #28 remain OPEN/DRAFT/UNMERGED. No tests, Actions, DB operations, deployment, billing or merge were performed. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Current verified checkpoint — Senior Session 393 (2026-12-09)

- **B2G-9.0: SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-031)** on PR #27. Session 391 inventory and six evidence artifacts retained; qualifications remain active.
- **B2G-9.1: IN PROGRESS** on isolated branch `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, draft PR #28 stacked on PR #27. Session 393 read-only baseline: 268 authorities / 268 unique slugs; 35 exam families / 35 unique slugs; 348 posts / 348 unique slugs; authority_post 380; exam_post 145; exam_authority 59; exam_cycles 0; exam_cycle_authority 0; vacancy_post 0; notice_vacancy 7.
- Immediate next action: row-level reconciliation of the 59 exam_authority edges against the F07 ledger and primary-source cycle evidence; preserve legacy relations; no unsupported identity merges or inferred vacancy-post/authority-role edges.
- PR #27 remains OPEN/DRAFT/UNMERGED; PR #28 remains OPEN/DRAFT/UNMERGED. No merge, deployment, Actions run, DB write, schema change or billing action.
- B2G-8.6 remains SEALED WITH QUALIFICATIONS; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

---

## Senior Session 391 — B2G-9.0 complete product-surface traceability inventory (2026-12-09)

- B2G-9.0 inventory gate: **TECHNICALLY COMPLETE WITH QUALIFICATIONS — READY FOR OWNER ACCEPTANCE**. No 9.1 start until owner disposition.
- 732 sitemap URLs / 0 duplicates: 688 Jobs URLs exactly equal 688 committed generated Jobs HTML route targets; 44 app URLs exactly equal 44 app sitemap allowlist entries. Search index 662 rows / 659 distinct URLs / 0 missing generated targets; four register rows share one route; seven notice fragments use the notices index.
- Inventory coverage: 37 app page sources + one JSON route handler; 38 Life Engine HTML routes separately excluded from sitemap; 40 shared components; 22 client state/persistence surfaces; 16 findings/orphan dispositions. Every route/component/state surface has a named Senior B2G-9.4 test owner and planned test contract.
- Exact 9.0 artifacts: `B2G-9.0_COMPLETE_SITEMAP_ROUTE_TRACEABILITY_SESSION391_2026-12-09.csv`, `B2G-9.0_APP_ROUTE_SOURCE_AND_TEST_OWNER_MATRIX_SESSION391_2026-12-09.csv`, `B2G-9.0_LIFE_ENGINE_NON_SITEMAP_ROUTE_INVENTORY_SESSION391_2026-12-09.csv`, `B2G-9.0_SHARED_COMPONENT_CONSUMER_AND_TEST_OWNER_SESSION391_2026-12-09.csv`, `B2G-9.0_COMPLETE_CLIENT_STATE_PERSISTENCE_INVENTORY_SESSION391_2026-12-09.csv`, `B2G-9.0_FINDINGS_ORPHANS_AND_FOLLOWUP_DISPOSITION_SESSION391_2026-12-09.csv`.
- Qualifications: Next per-path export audit inventory is not retained (8.6 CI reported aggregate 2,024 HTML); no 9.0 tests were run; browser/HTTP/device/accessibility/privacy/security runtime checks remain NOT RUN; TestPlayer autosave wording, onboarding IP lookup, admin local-PIN boundary and push retention are assigned to later gates. No code changes.
- PR #27 OPEN/DRAFT/UNMERGED on `senior/b2g90-product-surface-inventory-2026-12-09`; PR #26 remains OPEN/DRAFT/UNMERGED. No merge/deployment/DB/auth/RLS/secrets/Actions/billing action.
- B2G-9.1 remains gated pending owner acceptance. B2G-8.6 D-B2G-030 unchanged; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.
- Report: session-reports/SESSION-2026-12-09-391-senior-B2G9-0-complete-product-surface-traceability-inventory.md.

---

## Senior Session 390 — B2G-9.0 client state and persistence inventory (2026-12-09)

- Added 12-row `docs/b2g/B2G-9.0_CLIENT_STATE_AND_PERSISTENCE_INVENTORY_SESSION390_2026-12-09.csv`.
- Source-confirmed device/session/browser/remote surfaces: profile/follows/study days/lesson progress/mistakes/test history in localStorage; language and push dismissal in localStorage; LiveBoard 60-second sessionStorage snapshot; PushManager subscription + Supabase push endpoint; onboarding profile upsert only when signed in. No sync identified for several student-progress surfaces.
- Candidate B2G-9.2 finding: TestPlayer says answers auto-save as tapped, but inspected code keeps in-progress answers in component state and writes result history only after submission. No per-answer persistence found in that component. Logged for later truthfulness disposition; no fix in 9.0 inventory.
- Optional `ipapi.co/json` city/region lookup in signed-in onboarding sync requires privacy/consent review. Service worker remains network-only; LiveBoard session snapshot is not offline cache.
- B2G-9.0 remains IN PROGRESS / PARTIAL; full storage API search, read/write/deletion caller mapping, privacy-policy crosswalk, shared components, dynamic route/build-output, orphan/test-owner matrix remain open. 9.1 gated.
- Report: session-reports/SESSION-2026-12-09-390-senior-B2G9-0-client-state-and-persistence-inventory.md.

---

## Senior Session 389 — B2G-9.0 search-index and sitemap target audit (2026-12-09)

- `public/jobs/search.json`: 662 rows / 659 distinct URLs. All 662 rows resolve to committed generated HTML targets (0 missing). Four register entries intentionally share `/jobs/registers/`; seven notice fragments map via M4 D6 to vacancy detail routes. Created `docs/b2g/B2G-9.0_SEARCH_INDEX_TARGET_AUDIT_SESSION389_2026-12-09.csv` with all rows and target evidence.
- `public/sitemap.xml`: 732 URLs, 688 Jobs URLs, zero duplicate URL strings. All 688 Jobs URLs resolve to generated HTML files. The remaining 44 non-Jobs Next routes need build-output reconciliation; this source-tree check does not claim their rendered build/HTTP success.
- B2G-9.0 remains IN PROGRESS / PARTIAL. Remaining: dynamic concrete URL and Next build output reconciliation; UI consumer semantics; detail/source/freshness/learning/syllabus links; saved/progress/notification/admin storage; shared component and orphan inventory; test owner assignment. 9.1 gated.
- Report: session-reports/SESSION-2026-12-09-389-senior-B2G9-0-search-index-and-sitemap-target-audit.md.

---

## Senior Session 388 — B2G-9.0 route and Jobs inventory checkpoint (2026-12-09)

- Exact tree: 37 app page entry files + one `route.ts` endpoint. Committed `public/sitemap.xml`: 732 URLs, including 688 Jobs URLs. `public/jobs/search.json`: 662 rows (268 authority, 35 exam, 348 post, 4 register, 7 notice), 659 distinct URL strings, seven notice fragments; three repeated URL occurrences require adjudication.
- Added `docs/b2g/B2G-9.0_PRODUCT_SURFACE_ROUTE_INVENTORY_SESSION388_2026-12-09.csv` (38 source-entry rows). It is an initial source register, not complete surface/consumer acceptance.
- M4 legacy route classification (133 pre-policy app entries; 44 include / 89 exclude) is explicitly source-level with rendered build not obtained; retain as historical evidence, not current runtime proof. D6 maps seven notice fragments to seven vacancy detail routes.
- Remaining: concrete dynamic URL/sitemap reconciliation; all search-row target/duplicate audit; generated Jobs orphan/discovery mapping; shared component and storage/persistence consumers; source/freshness and syllabus/learning crosswalk; test owners and orphan list.
- B2G-9.0 remains IN PROGRESS / INVENTORY PARTIAL; B2G-9.1 gated. No app/data/generated/runtime changes.
- Report: session-reports/SESSION-2026-12-09-388-senior-B2G9-0-route-and-generated-jobs-inventory-reconciliation.md.

---

## Senior Session 387 — B2G-9.0 product surface inventory (2026-12-09)

- B2G-8.6 remains SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-030. B2G-9.0 START AUTHORIZED.
- B2G-9.0 is IN PROGRESS on `senior/b2g90-product-surface-inventory-2026-12-09`, draft PR #27 stacked on B2G-8.6 PR #26 branch. PR #27: https://github.com/eduapexia-hub/apexia/pull/27.
- Initial read-only source map recorded in Session 387: home/Jobs hub/search/generated detail contracts; exams/tests/learning/practice/resources/syllabus; PWA/offline. Full 37-route/sitemap/consumer mapping, saved-state ownership and orphan inventory remain OPEN.
- No application/canonical/generated data changes, Actions dispatch, DB/auth/secrets, production, deployment, cache enablement or billing.
- Next: complete route-to-surface traceability matrix and list orphan/undocumented consumers. 9.1 remains gated until 9.0 exit review.
- B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.
- Report: session-reports/SESSION-2026-12-09-387-senior-B2G9-0-product-surface-inventory-kickoff.md.

---

## Senior Session 386 — B2G-8.6 qualified seal; B2G-9.0 released (2026-12-09)

- Owner decision D-B2G-030: **B2G-8.6 SEALED WITH QUALIFICATIONS — OWNER ACCEPTED**; **B2G-9.0 START AUTHORIZED**.
- Exact candidate 7b0470bccd369ee39c94a87cedd1973391d5e787; Actions 48237461428 SUCCESS, all 14 steps and 62/62 explicit tests. PR #26 current head 2bf9a444eb4cdd311b2b3aa3eb0292b005119ae6 is 21 docs/control-only commits ahead of tested candidate.
- Static audit: 2,024 generated HTML, 67 JS chunks, 1 CSS, zero missing local JS/CSS refs. Admin chunk 1,911,989 raw / 773,993 gzip / 692,283 Brotli remains a warning.
- NOT RUN qualifications: no-JS browser; fresh CWV/HTTP/network/image/font/memory/storage metrics; physical Android/browser install; rendered accessibility/zoom/keyboard/screen-reader/contrast; offline/API retry/storage/SW lifecycle/push/deep-link. Network-only worker; no Cache Storage content reads/writes; offline cache N/A.
- Next: B2G-9.0 Product Surface Inventory and Traceability, per the B2G-7-to-9 blueprint. Inventory hub/search/filters/detail/syllabus/learning/source evidence/saved/navigation/PWA/offline/error surfaces and map each to canonical data, generated artifacts, source contract, route and owning milestone; list orphan consumers. No 9.1 until 9.0 gate reconciled.
- PR #25/#26 OPEN/DRAFT/UNMERGED. No merge/deploy/DB/auth/secrets/cache/billing changes. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.
- Report: session-reports/SESSION-2026-12-09-386-senior-B2G8-6-owner-qualified-seal-and-B2G9-0-kickoff.md.

---

## Senior Session 385 — B2G-8.6 automated technical completion (2026-12-09)

- **B2G-8.6 automated technical exit gates: COMPLETE / PASS; owner acceptance PENDING.** Exact candidate `7b0470bccd369ee39c94a87cedd1973391d5e787`; successful run [48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428), all steps 1–14 pass.
- Build/TypeScript/route-bank/bundle/audit-fixture/static-audit and inherited suites all PASS. Explicit test totals: audit fixture 2/2; B2G-8.3 6/6; B2G-8.4 network UX 28/28; AdminEditors 16/16; B2G-8.5 installability/accessibility source 10/10 (62/62 total).
- Static export: 2,024 generated HTML files, 67 JS chunks, 1 CSS, 0 missing discovered local references. Raw/gzip/Brotli-5 bytes: HTML 63,122,800 / 14,094,242 / 12,415,470; JS 3,485,886 / 1,257,027 / 1,147,221; CSS 53,946 / 9,949 / 9,218.
- Largest admin JS chunk: 1,911,989 raw / 773,993 gzip / 692,283 Brotli; bundle gate passed with explicit WARN(admin) 1,867 KB. admin.html referenced gzip sum 1,021,798 bytes. Retain warning; not a browser metric.
- Tested candidate compared to current PR #26 head: 11 commits ahead / 0 behind; intervening changes are project-control/session report docs only. No app/test/package/workflow changes after tested candidate.
- Remaining NOT RUN qualifications: no-JS browser execution; fresh CWV/LCP/CLS/HTTP waterfall/third-party/image/font/device-storage evidence; physical Android/browser install/standalone, rendered zoom/accessibility, keyboard/screen-reader/contrast, offline/API retry, storage, worker lifecycle, push/deep-link runtime. Historical baselines dated 2026-11-20.
- Current worker remains network-only; no Cache Storage content reads/writes; offline cache completeness N/A. 37 source routes, 13 named smoke paths and 2,024 generated HTML outputs are distinct denominators.
- Session 385 report indexed. PR #25/#26 OPEN/DRAFT/UNMERGED. B2G-8.6 ready for qualified owner acceptance but NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Session 384 — current rerun after stale test correction

- Test-only correction commit `7b0470bccd369ee39c94a87cedd1973391d5e787` aligns B2G-8.3 offline notice assertion with current truthful PwaSetup copy.
- Exact rerun [48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428): setup/npm ci/TypeScript PASS; build IN_PROGRESS; later steps pending.
- Prior exact candidate e6ff51b passed build, route/bank, bundle, fixture and static audit (2,024 HTML, 67 JS, 1 CSS, 0 missing refs), but B2G-8.3 suite failed only on stale copy expectation (5/6); later suites skipped. See Session 384.
- No-JS browser and fresh CWV/HTTP remain NOT RUN; B2G-8.6 IN PROGRESS / NOT SEALED.

---

## Session 384 addendum — exact audit metrics and stale regression assertion (2026-12-09)

- Run 48237067468 candidate e6ff51b: build, route/bank, bundle, fixture and static audit PASS; audit reports 2,024 HTML routes, 67 JS chunks, 1 CSS file, 0 missing local references.
- Aggregate raw/gzip/Brotli-5 bytes: HTML 63,122,800 / 14,093,953 / 12,414,415; JS 3,485,886 / 1,257,027 / 1,147,221; CSS 53,946 / 9,949 / 9,218.
- Largest JS chunk is admin page bundle: 1,911,989 raw / 773,993 gzip / 692,283 Brotli. Largest route estimate admin.html 1,021,796 gzip. Existing bundle gate passed; retain admin as performance warning.
- Run failed at B2G-8.3 regression: 5/6 passed; remaining assertion expected stale offline copy. Actual PwaSetup copy accurately says live requests may fail and no offline content is guaranteed. Updated test expectation in commit `7b0470bccd369ee39c94a87cedd1973391d5e787`.
- Workflow steps 12–14 skipped after step 11. Rerun on new exact head pending; no inherited suite pass claimed.
- No-JS browser and fresh CWV/HTTP evidence remain NOT RUN.

---

## Senior Session 384 — B2G-8.6 audit correction and replacement CI (2026-12-09)

- Candidate `e6ff51bbeee51e9c06da8d260a5c58a5664c2e19`; exact run [48237067468](https://github.com/eduapexia-hub/apexia/actions/runs/48237067468). Latest poll: setup, npm ci, TypeScript PASS; production build IN_PROGRESS; all later gates pending.
- Static audit fixed: shared JS/CSS file metrics memoized; inline JS reported separately and excluded from external JS subtotal; Brotli quality 5/gzip level 9; full generated HTML path inventory emitted.
- New fixture test `tests/b2g86/static-artifact-audit.test.mjs` covers no inline-JS double count, generated route inventory, and missing local assets. Intermediate run 48236783051 passed this fixture (steps 1–9) but was cancelled during audit after Brotli optimization; no inherited suite pass claimed.
- Prior run 48234137643 was cancelled during audit; steps 1–8 passed, later regression steps skipped.
- Historical source route inventory = 37 entries; named output smoke check = 13; revised audit will emit full generated HTML denominator for the exact export, not a one-to-one source-route mapping.
- Approved 8.1 freshness/privacy contract unchanged; worker remains network-only, no Cache Storage content reads/writes. Offline asset cache N/A. No-JS browser and fresh CWV/HTTP evidence NOT RUN; 8.5 manual qualifications carry.
- Session 384 report indexed. B2G-8.6 IN PROGRESS / NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Session 383 static-audit accounting addendum (2026-12-09)

- Source review found the per-route combined-size estimate double-counts inline JS (already within HTML, then added again to JS). Treat per-route combined totals as provisional; correct with a fixture regression after run 48234137643 reaches terminal status. No code change during active run.
- Global HTML and external JS/CSS inventory totals are not affected by this specific accounting issue.

---

## Senior Session 383 — B2G-8.6 route/freshness/offline boundary checkpoint (2026-12-09)

- Exact candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`; Actions run [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643) remains IN_PROGRESS. Steps 1–8 PASS; step 9 static artifact audit IN_PROGRESS; steps 10–13 PENDING. Logs unavailable while active; no terminal conclusion/metrics.
- Route denominators: prior Session 344/355 source inventory = 37/37 route entry files; current `check:routes` = 13 named output paths plus question-bank integrity. Full generated-export route count/reconciliation remains OPEN. Do not infer current 1,300 page count from prior builds.
- Re-read approved 8.1 contract: network-required default; personal/account/admin/owner/mutation and Supabase-published content excluded from SW cache; `checkedAt` and `publishedAt` remain distinct. Current worker is network-only, no Cache Storage content reads/writes; offline asset-cache completeness is NOT APPLICABLE, not a pass.
- No-JS browser execution, fresh Core Web Vitals/HTTP waterfall and all 8.5 manual device/browser/accessibility/storage/worker/push qualifications remain NOT RUN.
- Session 383 report added and indexed. No app/test/package/workflow change. B2G-8.6 IN PROGRESS / NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Senior Session 382 — B2G-8.6 exact-run follow-up (2026-12-09)

- Live PR #26 remains OPEN/DRAFT/UNMERGED on `senior/b2g86-performance-regression-2026-12-09`; PR #25 remains OPEN/DRAFT/UNMERGED. At the review checkpoint, PR #26 head was `73d5358f8e72b736dbbc3f53b726f6a756bb7208`; Session 382 report and archive index are committed and visible.
- Exact candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`; Actions run [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643) remains IN_PROGRESS. Steps 1–8 PASS; static artifact audit step 9 IN_PROGRESS; service-worker, network UX, AdminEditors and 8.5 source regressions steps 10–13 PENDING. No terminal result or artifact metrics yet.
- Independent diff confirms the 10 commits after the tested candidate are documentation-only. Source review reconfirms the worker remains network-only with no Cache Storage content reads/writes; only the exact legacy namespace is deleted at activation.
- Static audit scope is HTML/JS/CSS raw/gzip/Brotli + SHA-256 + discovered local JS/CSS reference resolution. It is not browser/Core Web Vitals, HTTP waterfall, image/font transfer, decoded memory or device storage evidence. Existing route check covers 13 named paths, not the complete generated-route denominator.
- Both committed performance baselines are dated 2026-11-20; existing assert-perf is not a fresh browser/network measurement. No fresh LCP/CLS or third-party request evidence.
- B2G-8.5 manual device/browser/accessibility/network/storage/worker/push/no-JS qualifications remain NOT RUN. B2G-8.6 IN PROGRESS / NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Senior Session 381 — B2G-8.6 performance/integrity/regression kickoff (2026-12-09)

- Started B2G-8.6 on isolated branch `senior/b2g86-performance-regression-2026-12-09`, based on B2G-8.5 branch head `badd9691833b36ccfe4c27ba1604201e906150b7`; draft PR #26 targets the 8.5 branch. PR #25 remains open/draft/unmerged.
- Initial candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`; exact push Actions run [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643) was IN PROGRESS at checkpoint (locked install PASS; TypeScript running).
- Added `scripts/b2g86-static-artifact-audit.mjs` and `npm run audit:b2g86-static`: exact static-export HTML/JS/CSS raw/gzip/Brotli, per-route local JS/CSS references, SHA-256 and missing-reference detection. It expressly does not claim browser performance or Core Web Vitals.
- Added `b2g86-performance.yml` exact-SHA workflow: locked install, TypeScript, full build/repository assertions, post-build route/bank integrity, bundle bound, static artifact audit, and B2G-8.3/8.4/8.5 regression suites.
- Added service-worker regression proving activation fails closed if deletion of the exact legacy cache rejects. Current `public/sw.js` remains network-only with no fetch handler or Cache Storage content reads/writes.
- Performance evidence issue: `docs/PERF_BASELINE.json` and `docs/m2b/PERF_M2B_LOCAL.json` are measured 2026-11-20. `assert-perf.mjs` consumes committed measurements, not the current build; its current candidate mapping assigns an empty third-party list rather than measuring network requests. It is not fresh browser-performance evidence. `check:bundle` and `check:routes` existed but were not part of the package build sequence; new workflow runs them after build.
- 8.3 historical inventory: 762 public files / 22,218,709 Git blob bytes; not HTTP transfer, decoded-memory or device-quota measurements. No path allowlist is admitted; large blueprint remains excluded. Current worker and manifest blob identities match the previously inventoried values.
- B2G-8.5 manual/device/browser/assistive-tech/network/storage/worker/push/no-JS qualifications remain NOT RUN and carry forward. No Cache Storage enablement, production/deployment/DB/schema/RLS/auth/secrets/billing action.
- **Next:** poll run 48234137643 to terminal result, inspect every step and static-audit output; correct defects without weakening gates. Then refresh performance measurements only with reproducible zero-cost browser tooling if available; otherwise retain Core Web Vitals as NOT RUN and report exact static metrics only.
- Report: `session-reports/SESSION-2026-12-09-381-senior-B2G8-6-performance-integrity-regression-kickoff.md`.

---

## Senior Session 380 — B2G-8.5 qualified seal; B2G-8.6 next (2026-12-09)

- Owner expressly directed closure of B2G-8.5 and progression to 8.6. Recorded D-B2G-029: **SEALED WITH QUALIFICATIONS — OWNER ACCEPTED**; this does not convert unrun manual checks into passes.
- Exact source/test candidate `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`; Actions run [48232456888](https://github.com/eduapexia-hub/apexia/actions/runs/48232456888) SUCCESS: 10/10 B2G-8.5 source assertions, inherited network UX/AdminEditors suites, TypeScript, production build and repository assertions PASS.
- Compared candidate `fc3ebf9` to last verified preview commit `6ea9fb089cd348f18bc32de6e4a4fc8709b4030b`: 20 commits ahead, with only project-control/report documentation files changed; no application/test/workflow delta after tested source candidate. Cloudflare branch preview successful at `6ea9fb0`; preview only, not production or device acceptance.
- Manual/device/browser installation, standalone launch, rendered zoom/reflow/safe-area, keyboard/screen reader/TalkBack, computed contrast, offline/API retry, storage, worker lifecycle, push/deep-link and no-JS checks remain NOT RUN and are explicitly carried forward.
- PR #25 remains OPEN/DRAFT/UNMERGED. No merge, production deploy, DB/schema/RLS/auth/secrets/billing changes. B2G-8.4 qualified seal under D-B2G-028 unchanged; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.
- **Next:** begin B2G-8.6 performance, integrity and regression work on a new isolated branch based on the B2G-8.5 branch; preserve all 8.5 qualifications in the 8.6 acceptance matrix. B2G-8 overall remains NOT SEALED.
- Full report: `session-reports/SESSION-2026-12-09-380-senior-B2G8-5-qualified-seal-and-B2G8-6-release.md`.

---

## Senior Session 379 — B2G-8.5 safe-area-aware install prompt bounds (2026-12-09)

- Continued from Session 378; verified live PR #25 and reconciled stale Session 378 report head reference. PR #25 remains OPEN/DRAFT/UNMERGED on `senior/b2g85-device-accessibility-validation-2026-12-09`.
- Source review found the prior fixed max-height did not subtract the measured notice-stack offset and safe-area insets. Updated install prompt max-height to account for measured stack, top/bottom safe areas and spacing; no-notice fallback now reserves bottom safe area.
- Added source assertions for dynamic displaced-prompt bounds, internal scrolling and both notice/no-notice height branches.
- Latest source/test SHA: `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`; source implementation commit `360925046f1bc6fa5778d3be8b5bf5af3cea4c43`; test commit `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`.
- Exact Actions run `48232456888` SUCCESS at source/test SHA `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`: locked install, all 10 B2G-8.5 source tests, inherited network UX/AdminEditors suites, TypeScript, production build and repository assertions PASS. See live PR #25 for the final task-branch HEAD after relay updates.
- Full report: `session-reports/SESSION-2026-12-09-379-senior-B2G8-5-safe-area-aware-install-prompt.md`.
- Android/browser installability, rendered layout/200% zoom, keyboard/screen reader/TalkBack, computed contrast, offline/API retry, storage, service-worker lifecycle, push/deep-link and no-JS manual checks remain NOT RUN. Source assertions/CI are not device/browser proof.
- No deployment, production/DB/schema/RLS/auth/secrets/billing/merge/branch rewrite. No junior assignment or independent human review.
- B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8.4 SEALED WITH QUALIFICATIONS; B2-F G-11 DEFERRED; B2G-8 overall NOT SEALED; M5 NOT ACCEPTED; M6 ineligible.

## Senior Session 367 — B2G-8.4 attached-question request-order correction (2026-12-09)

- Found TestsEditor attached-question reads shared the general list error state and lacked request-order/unmount invalidation; delayed results could replace the linked set for a newer selected test.
- Added independent `linkedLoadError`, a generation-guarded `loadLinked(testId)`, effect cleanup invalidation and combined retry wiring. Added one AdminEditors source-contract assertion.
- Candidate HEAD: `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766`. Component commit `b2bb2a4523a8282d725cedb09dc5aa7e42069c92`; test commits `0f23025da8171e38d3a1ef7ba5fa46b865f80e41` and `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766`.
- Exact candidate Actions lookup returned no associated push or pull_request run; no local npm execution was available. Validation is PENDING; do not reuse Session 366's pass as evidence for this newer candidate.
- Full report: `session-reports/SESSION-2026-12-09-367-senior-B2G8-4-attached-question-request-ordering.md`.
- Still OPEN: rendered React delayed-response tests; non-production API fault injection; durable orphan-storage recovery; native BN/HI review; offline/reconnect and service-worker lifecycle; B2G-8.5 device/accessibility; B2G-8.6 performance; npm audit triage (8 previously reported vulnerabilities).
- No production/DB/schema/RLS/auth/secrets/billing/deployment/merge changes. Worker remains network-only. PR #24 OPEN/DRAFT/UNMERGED. B2G-8.4 IN PROGRESS / NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Senior Session 366 — B2G-8.4 nested editor retry-order remediation (2026-12-09)

- Continued from Session 365 on `senior/b2g84-admineditors-audit-2026-12-08`; PR #24 remains OPEN / DRAFT / UNMERGED.
- Found a residual race in manual `retryLoad`: delayed chapter/lesson retry responses could overwrite lists after the selected subject/chapter changed, despite the normal effects already having generation/lifecycle guards.
- Added synchronous selected-ID refs, shared chapter/lesson request-generation guards, retry selection checks after awaited reads, and cleanup invalidation on selection change/unmount. Added one AdminEditors regression assertion and updated prior assertions to verify generation-aware cleanup/guards.
- Exact code/test candidate: `e3821d1d72e25ecdaa1d4062ff22c58dbc566261`. Actions run #236 (`48146684143`) SUCCESS: network UX 28/28, AdminEditors 15/15, TypeScript PASS, production build PASS, 1,300/1,300 static pages and repository build assertions PASS. Snapshot manifest 10/10, NUMBERS 138 values/11 identities/6 files, performance, R18, gallery and editable reasoning export assertions PASS.
- Earlier runs #229/#230 and #232 failed only stale source-test expectations after the implementation changed from boolean cleanup to generation-aware invalidation; those expectations were corrected, not removed. The final exact candidate passed.
- `npm ci` reports 8 vulnerabilities (1 moderate, 7 high); no uncontrolled upgrades.
- Still OPEN: rendered delayed-response component/browser tests, live non-production API fault injection, durable storage-cleanup recovery, genuine native BN/HI review, browser/service-worker lifecycle, B2G-8.5 device/accessibility and B2G-8.6 performance/regression. Static tests/build are not runtime proof. Package/lockfile inspection found no React component/browser test harness (Testing Library, React Test Renderer, Playwright, Puppeteer, jsdom, Vitest, Jest or happy-dom); no dependency was added.
- No live DB/schema/RLS/auth/secrets/billing/production deployment/Cloudflare production-control/merge changes. Worker remains network-only. No junior assignment; no independent human review claimed.
- B2G-8.4 remains IN PROGRESS / NOT SEALED; B2-F G-11 DEFERRED; B2G-8 overall and M5 NOT ACCEPTED; M6 ineligible.
- Full report: `session-reports/SESSION-2026-12-09-366-senior-B2G8-4-nested-editor-retry-order-remediation.md`.

## Senior Session 365 addendum — scoped nested list errors (2026-12-09)

- Fixed the remaining source-level LessonsEditor cross-list error coupling: subject, chapter and lesson reads now own independent error state; each success clears only its own error; the retry banner aggregates remaining errors; the lesson empty-state uses only lesson-load failure.
- Exact code/test candidate `0a82ec09719361ab84923d6c28d5f460b580704b`. Actions run #216 (`48141169333`): network UX 28/28, AdminEditors 14/14, TypeScript PASS; production build/repository assertions PASS: exact-head run #216 SUCCESS, 1,300/1,300 pages and repository assertions PASS. Earlier run #213 failed two stale assertions expecting shared loadError; corrected.
- Latest PR #24 remains OPEN/DRAFT/UNMERGED. Do not rely on earlier run #194 as validation of this newer candidate.
- Runtime delayed-response browser/component test, live API fault injection, native BN/HI review, durable cleanup recovery and B2G-8.5/8.6 gates remain open. B2G-8.4 NOT SEALED.

## Senior Session 365 — B2G-8.4 nested editor request-order correction (2026-12-09)

- **Candidate:** `e0d99096b1d2f0b861901f234b304a2c5767f117` on `senior/b2g84-admineditors-audit-2026-12-08`; PR #24 OPEN / DRAFT / UNMERGED.
- Fixed stale nested chapter/lesson read responses in `components/AdminEditors.tsx`: effect cleanup invalidates prior requests; stale success/error continuations cannot overwrite current selections; old lesson rows clear while the new chapter loads.
- Added regression source-contract test. First run #192 (`48139687192`) exposed an assertion-count error only (12 existing AdminEditors tests + network 28/28 passed); corrected the expected cleanup count. Corrected exact-head Actions run #194 (`48139885920`) SUCCESS on `e0d99096b1d2f0b861901f234b304a2c5767f117`: network UX 28/28, AdminEditors 13/13, TypeScript, production build, 1,300/1,300 pages and repository assertions PASS.
- Remaining known source residual: LessonsEditor still shares one load-error string across subjects, chapters and lessons; sibling success can clear another list's error. Need scoped errors and runtime delayed-response testing.
- Native Bengali/Hindi review, durable cleanup recovery, browser/API fault injection, B2G-8.5 device/accessibility, B2G-8.6 performance remain open. B2G-8.4 NOT SEALED; no production/DB/merge changes.
- Report: `session-reports/SESSION-2026-12-09-365-senior-B2G8-4-nested-editor-request-ordering.md`.

## Senior Session 364 — B2G-8.4 AdminEditors initial-load empty-state correction (2026-12-09)

- **Verified branch/head:** `senior/b2g84-admineditors-audit-2026-12-08` at `be21011aac728b46a4f9d3748a5a89369564f220`; PR #24 OPEN / DRAFT / UNMERGED, base `senior/b2g84-network-status-live-region-2026-12-08`.
- Found five AdminEditors empty-state expressions that could announce an empty database before initial reads completed. Added `loaded` gates to all five; all seven editor empty states now require initial load completion. Added a regression assertion enumerating all seven conditions.
- Exact Actions run #183 (`48137696265`) SUCCESS on the exact head: network UX 28/28, AdminEditors 12/12, TypeScript PASS, production build PASS, 1,300/1,300 static pages, repository assertions PASS. `npm ci` still reports 8 vulnerabilities (1 moderate, 7 high).
- Full report: `session-reports/SESSION-2026-12-09-364-senior-B2G8-4-empty-state-loading-guard.md`.
- **Remaining:** rendered browser/API fault injection; AdminEditors nested request-order/error-state runtime review; genuine native Bengali/Hindi review; durable resource-cleanup recovery strategy; B2G-8.5 device/browser/installability/accessibility; B2G-8.6 performance/regression. No production data, schema, RLS/auth, secrets, deployment or merge changes.
- **Disposition:** B2G-8.4 IN PROGRESS / NOT SEALED; PR #24 remains draft/unmerged. B2-F G-11 DEFERRED; B2G-8 overall and M5 NOT ACCEPTED; M6 ineligible.

## Senior Session 361 — B2G-8.4 request-state and lifecycle hardening (2026-12-08)

**Current disposition: B2G-8.4 IN PROGRESS / NOT SEALED.** Exact tested HEAD `649f168ae98c02821116170ffd955817afe3c5e2` on `senior/b2g84-network-status-live-region-2026-12-08`; PR #23 OPEN / DRAFT / UNMERGED. Push run 48125440377 and PR run 48125455507 focused-and-build jobs SUCCESS at this exact SHA: 28/28 B2G-8.4 source-contract tests, TypeScript no-emit, production build, 1,300/1,300 static pages and repository assertions PASS.

Session 361 hardens PushSetup heartbeat/subscription failures and duplicate POST guards; login OTP and OwnerGate auth states; stale live-data disclosure; strict LiveBoard reads; question-bank retry cache eviction and mock route states; optional live supplement disclosure; admin count retry; Practice duplicate result-write protection; PWA registration/update retry without forced activation. Report: `session-reports/SESSION-2026-12-08-361-senior-B2G8-4-push-auth-live-refresh-mock-retry-and-lifecycle-hardening.md`.

**Remaining:** AdminEditors nested create/update/import/delete audit and duplicate-mutation/busy/error/retry guards; native Bengali/Hindi review; live API/browser fault injection, offline/reconnect and service-worker multi-tab lifecycle tests; B2G-8.5 Android/browser/accessibility gates; B2G-8.6 performance gates. `npm ci` still reports 8 vulnerabilities (1 moderate, 7 high). Worker remains network-only; no Cache Storage reads/writes. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Senior Session 360 — B2G-8.4 request-state recovery and exact-head validation (2026-12-08)

**Current disposition: B2G-8.4 IN PROGRESS / NOT SEALED.** Exact tested branch HEAD `fbf0e5cd33e1db0a7a61884c2f98c155db44e9aa` on `senior/b2g84-network-status-live-region-2026-12-08`; PR #23 OPEN / DRAFT / UNMERGED, based on `senior/b2g85-device-accessibility-validation-2026-12-08`. GitHub Actions run [48118871169](https://github.com/eduapexia-hub/apexia/actions/runs/48118871169) passed at this exact SHA: 17/17 B2G-8.4 source-contract tests, `npx tsc --noEmit`, and production build with 1,300/1,300 static pages plus repository assertions. Tests cover truthful offline/live states, retry behavior, LiveBoard fallback provenance, shared strict DB reads, daily quiz date pinning across midnight, and onboarding local-save vs account-sync outcome.

Session 360 fixed the LiveBoard escaped-apostrophe test assertion and DbExamExtras nullable hub rendering. The daily quiz now pins its IST day key for the mounted session; onboarding now inspects the Supabase upsert error result and explicitly reports device-local save vs account-sync outcome, with duplicate-submit guard. Report: `session-reports/SESSION-2026-12-08-360-senior-B2G8-4-request-state-recovery-and-exact-head-validation.md`.

**Remaining:** complete nested child/form and route-local request-state/input-preservation/mutation guard audit; finish PushSetup operation-specific status review; native Bengali/Hindi copy review; real browser/Android/service-worker lifecycle, keyboard/screen-reader, contrast, 200% zoom/reflow and reduced-motion validation (B2G-8.5); performance/regression gates (B2G-8.6). Static tests/build do not prove runtime behavior. `npm ci` reports 8 dependency vulnerabilities (1 moderate, 7 high), not addressed here. Worker remains network-only with no Cache Storage reads/writes. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

---

## Senior Session 357 — B2G-8.4 first network UX implementation (2026-12-08)

**B2G-8.4: IN PROGRESS / NOT SEALED.** First bounded application changes are published on branch `senior/b2g84-network-status-live-region-2026-12-08`, stacked on Session 356 branch `senior/b2g85-device-accessibility-validation-2026-12-08`. Session 357 report and contract addendum are indexed.

Changes: `components/PwaSetup.tsx` offline notice now has polite atomic status semantics and truthful no-offline-guarantee copy with wrapping; `app/practice/page.tsx` removes unsupported cache availability claim; `app/daily-quiz/page.tsx` distinguishes request rejection from empty questions and retries same date; `components/DbPublic.tsx` owner resources catches failure and retries; `tests/b2g84/network-ux-source.test.mjs` has four static checks and package script `test:b2g84-network-ux`.

Tests/build/Actions/browser/device/a11y/zoom/reflow/performance NOT RUN. This is not runtime validation or 8.4 acceptance. Live exam/test routes now distinguish request rejection from successful missing lookup and retry the same URL slug; `lib/livepool.ts` was corrected to propagate Supabase transport errors rather than silently converting them to null/empty, enabling the UI distinction. Syllabus prototype and BlueprintInspector have same-data retry with existing filters/selections retained in React state. Remaining broader DbPublic/LiveStrips/LearnJourney/onboarding/push state handling, full form/input-preservation and mutation guard review remain open. 8.5 real-device/browser/accessibility remains NOT SEALED; B2G-8 overall NOT SEALED. Worker stays network-only, no Cache Storage read/write. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

Next: exact-head diff/test review, run narrow source-contract test without full build, then continue remaining route/component fixes.

### Session 355 addendum — 37-route entry audit

Enumerated all 37 Next.js route page entry points and inspected high-risk request paths. Additional defects: /exams/live and /tests/live conflate request failure with missing/unpublished; /daily-quiz converts sampler failure to empty questions; /practice retry copy overstates offline caching; /resources does not catch rejected resource fetches; /syllabus-prototype has no retry. See B2G-8.4 contract §9. Nested child/form behavior remains open; design only, no implementation.

### Session 355 addendum — shared-component failure audit

Focused exact-source review of LiveBoard, DbPublic, LiveStrips, LearnJourney, BlueprintInspector, OnboardingWizard and PushSetup found: LiveBoard has a 60-second sessionStorage entry (not SW Cache Storage) and falls back to SYSTEM_ITEMS when live requests fail; DbPublic/LiveStrips swallow several errors and render nothing; LearnJourney exposes an error but lacks retry; BlueprintInspector has error/loading but no retry; OnboardingWizard treats remote sync as best-effort; PushSetup failures are separate from page connectivity. See B2G-8.4 contract §8. This is not exhaustive route coverage. Next: complete route-level error/loading/empty/retry/input-preservation inventory before implementation.

## Senior Session 355 — B2G-8.4 UX design baseline (2026-12-08)

**B2G-8.3:** safety interlock CLOSED WITH QUALIFICATIONS — OWNER ACCEPTED; offline-cache delivery NOT COMPLETE / NOT SEALED; Cache Storage reads/writes disabled. **B2G-8.4:** DESIGN BASELINE COMPLETE WITH QUALIFICATIONS — SOURCE INVENTORY / UX CONTRACT ONLY; NOT IMPLEMENTED. New contract: docs/b2g/B2G-8.4_OFFLINE_POOR_NETWORK_AND_LIFECYCLE_UX_CONTRACT_SESSION355_2026-12-08.md. Branch senior/b2g84-offline-lifecycle-ux-2026-12-08, starting SHA 84afba456d307809edb77d96f62ff8af0dcfb2de; see Session 355 report.

Key findings: PwaSetup relies on navigator.onLine (not proof of origin/API availability), current offline notice lacks explicit live-region semantics, and update-ready/waiting-worker/rollback UX is not implemented. Cache-dependent states are NOT APPLICABLE / NOT IMPLEMENTED while the worker is network-only. Route-level retry/input-preservation inventory, native-language review, implementation, browser/device/accessibility/performance validation remain open.

**Next:** finish route/component retry and input-preservation inventory, then prepare a bounded implementation packet and deterministic tests. Do not enable cache reads/writes or imply offline content. B2G-8.5 device/accessibility and 8.6 performance/regression/qualified close remain downstream. B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Senior Session 354 — B2G-8.3 qualified safety closure and B2G-8.4 handoff (2026-12-08)

**B2G-8.3 safety interlock: CLOSED WITH QUALIFICATIONS — OWNER ACCEPTED (Session 353). B2G-8.3 offline-cache delivery: NOT COMPLETE / NOT SEALED.** Cache Storage reads/writes remain disabled. PR #20 remains OPEN/DRAFT/UNMERGED at source HEAD 79f6ea6bdc68de05b951e3bca814dac5e550a233 at Session 354 start. Exact source review confirms network-only worker, exact legacy-cache deletion only, retained push/deep-link handlers and truthful offline notice. Five focused mocked Node VM tests are present (5/5 inherited from Session 347; NOT rerun in Session 354). Exact-SHA Actions lookup and combined status are empty; Cloudflare reports a successful branch preview for this commit, not production or offline runtime proof. See Session 354 report.

**Next: B2G-8.4 offline/poor-network states and lifecycle UX**, beginning with repository-only state inventory, UX matrix, copy/accessibility contract and deterministic test design. Cache-dependent states must remain explicitly unavailable while 8.3 is network-only; no cache functionality, signing key/secret, DB, deployment or production action without separate scope/security approval.

B2G-8.0 COMPLETE WITH QUALIFICATIONS; 8.1 COMPLETE WITH QUALIFICATIONS; 8.2 DESIGN BASELINE COMPLETE WITH QUALIFICATIONS. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED; M6 remains ineligible.

## Senior Session 348 — B2G-8.3 trust-root and resource inventory (2026-12-08)

B2G-8.3 remains IN PROGRESS / NOT SEALED. Exact-head tree: 762 public blobs / 22,218,709 Git bytes; `public/jobs/` 739 / 3,816,241; `public/data/` 14 / 17,803,753; blueprint 17,365,709 bytes excluded. These are repository bytes, not transfer/device measurements. No cache path allowlist or numeric budget is approved. Same-origin digests or a key in a replaceable same-origin worker cannot protect against compromised-origin/deployment substitution. No key created; keep worker network-only. PR #20 head `9595bdc445f60925d534dccf501c02a3e966cb0a`, 0 reviews/comments; Cloudflare exact-head check IN_PROGRESS when queried. See Session 348 report and assessment. No test/build/Actions/runtime/DB/auth/production/billing action.

## Senior Session 347 — B2G-8.3 initial fail-closed cache-safety implementation (2026-12-08)

**B2G-8.3 is IN PROGRESS — FAIL-CLOSED SAFETY INTERLOCK IMPLEMENTED; OFFLINE CACHE IMPLEMENTATION NOT COMPLETE / NOT SEALED.** Owner explicitly approved B2G-8.3 implementation in Session 347. The isolated branch replaces the broad same-origin service-worker cache with a network-only worker, removes only the exact known legacy cache after activation, preserves push notification delivery, and corrects the offline banner so it no longer promises saved pages/lessons. Five focused Node VM tests pass (5/5) on fetched-back source copies. This is not browser/Android or deployed runtime evidence.

Implementation record: `docs/b2g/B2G-8.3_FAIL_CLOSED_SERVICE_WORKER_CACHE_SAFETY_IMPLEMENTATION_2026-12-08.md`. Session report: `session-reports/SESSION-2026-12-08-347-senior-B2G8-3-fail-closed-cache-safety-implementation.md`. Branch: `senior/b2g83-cache-safety-baseline-2026-12-08`. Exact current branch head is the Session 347 closeout commit recorded in its report and PR #20.

Trusted release-manifest authenticity/key custody and numeric byte budgets remain OPEN. The 17,144,211-character blueprint JSON is excluded from precache. Lesson/topic, seed-test, bank-shard and hashed-build-asset caching are NOT IMPLEMENTED; the worker is network-only. No build, Actions, browser/device/offline, accessibility/performance, deployment, DB/Supabase, auth/RLS, secrets or billing action occurred. PR #19 remains OPEN/DRAFT/UNMERGED; PR #20 is the isolated B2G-8.3 draft stacked on PR #19.

B2G-8.0 remains COMPLETE WITH QUALIFICATIONS — source-level inventory; 8.1 COMPLETE WITH QUALIFICATIONS — owner-authorised contract baseline; 8.2 DESIGN BASELINE COMPLETE WITH QUALIFICATIONS. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED; M6 remains ineligible.

## Senior Session 346 — B2G-8.2 design baseline (2026-12-08)

**Current B2G track:** 8.0 COMPLETE WITH QUALIFICATIONS — source-level inventory; 8.1 COMPLETE WITH QUALIFICATIONS — owner-authorised offline contract baseline; 8.2 DESIGN BASELINE COMPLETE WITH QUALIFICATIONS — cache integrity/privacy/security/update design, not implemented or runtime-validated. Governing design: `docs/b2g/B2G-8.2_CACHE_INTEGRITY_PRIVACY_SECURITY_AND_UPDATE_DESIGN_2026-12-08.md`. Session report: `session-reports/SESSION-2026-12-08-346-senior-B2G8-2-cache-security-update-design.md`.

PR #19 remains OPEN / DRAFT / UNMERGED; branch `senior/b2g80-close-b2g81-entry-2026-12-08`. Session 346 began at exact SHA `6308b79556b34fb163b328d7fdd9f9142d64bc85`; see PR head for current publication SHA. No merge/deployment.

8.3 implementation is NOT AUTHORIZED. Before proposing it: reconcile exact current worker/manifest source; specify trusted manifest authenticity/key custody; measure asset sizes and define byte budgets; prepare file-scoped implementation/test/rollback plan; obtain explicit owner approval. No code/runtime/DB/auth/production/billing action. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED; M6 ineligible.

## Senior Session 343 — B2G-8.0 route sensitivity sample (2026-12-08)

Continued the read-only PWA inventory by inspecting 11 representative route sources. Login imports Supabase and profile persistence; dashboard reads local profile/progress/history/follows/mistakes; admin uses OwnerGate plus local/session storage and dynamic editor/live-bridge components; desk redirects to admin; onboarding, notifications, exam, test, lesson, practice and syllabus routes mix static shells with client components or live/data fetches. Exact paths/SHAs and qualifications are in Session 343.

The current service worker excludes /api, /admin and /auth only. /login, /dashboard, /desk and /onboarding are not explicitly excluded. This is a cache-eligibility concern, not proof private server responses are cached. Explicit route and response/data allowlisting is required before implementation. B2G-8.0 remains IN PROGRESS / PARTIAL SOURCE REVIEW / NOT SEALED; inspect remaining routes and child components, then define 8.1/8.2 contracts. No code/runtime/tests/build/device/deployment action.

## Senior Session 342 — B2G-8.0 first-pass PWA inventory (2026-12-08)

B2G-7.3 remains SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-026; independent human review was WAIVED BY OWNER — NOT PERFORMED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED.

B2G-8.0 is now IN PROGRESS — FIRST-PASS REPOSITORY INVENTORY RECORDED, NOT COMPLETE / NOT ACCEPTED / NOT SEALED. Starting source checkpoint was branch `senior/b2g73-integrated-design-2026-12-07`, SHA `c37d2006f00bd9226890c5a6a267d79bbbf85f62`. Found existing `public/manifest.json`, `public/sw.js`, `components/PwaSetup.tsx`, `components/PushSetup.tsx`, root integration in `app/layout.tsx`, and 37 Next app route/page entry files. Session 342 records blob SHAs and source-level findings.

Priority risks/questions for 8.0 completion: service worker runtime-caches broadly all same-origin GETs outside /api, /admin and /auth; route classes including /login, /dashboard and /desk need explicit classification; cache freshness/age/quota/eviction and response validation are not visible; update lifecycle is immediate skipWaiting + old-cache deletion; offline banner wording may overstate actual cached coverage. These are source observations, not runtime findings. No build/tests/browser/device/offline simulation or code changes were run.

Next: finish route/data sensitivity classification and exact cache allowlist inventory, then prepare 8.1 offline/freshness contract. Do not implement or deploy in 8.0. See Session 342 report.

## Senior Session 341 — B2G-7.3 owner-reviewed qualified seal (2026-12-08)

**B2G-7.3: SEALED WITH QUALIFICATIONS — OWNER ACCEPTED.** The owner explicitly stated they had personally reviewed the work, found it satisfactory and approved proceeding without a second reviewer. This is an owner-approved exception: independent human review is **WAIVED BY OWNER — NOT PERFORMED**; PR #18 review endpoints remain zero reviews / zero threads. No independent review is claimed.

Accepted technical evidence remains pinned to tested code/workflow SHA `5ce88423cd35964f0c323ad9073dbddec7c410d2`, Actions run `48022165810`: 97/97 per-case, 12/12 global, H0–H6 PASS with H6 scope qualification, 74/74 tests and 5/5 legacy CSV parity. Session 340 checkpoint was `644a1e2b85ae4f0365426c9f949164da35e98c24`; ten intervening commits to that checkpoint were documentation/control-only. See Session 341 report.

**B2G-8: GATE RELEASED FOR ITS OWN CONTROLLED ENTRY/PLANNING ONLY.** Recover its plan, entry criteria and dependencies before selecting work. No B2G-8 implementation, production adoption, schema freeze, canonical data, DB/Supabase, consumer switch, deployment, billing, PR merge or M5 acceptance is authorized by this qualified seal. **B2-F G-11 remains DEFERRED. M5 remains NOT ACCEPTED.**

## Senior Session 340 — final B2G-7.3 independent-review handoff (2026-12-08)

All executable semantic and harness gates pass: A01–A30 97/97, GLOBAL-01–12 12/12, H0–H6 PASS with H6 scope qualification. Exact tested code/workflow SHA `5ce88423cd35964f0c323ad9073dbddec7c410d2`; Actions run `48022165810`, 74/74 tests, 5/5 static CSV parity, Docker `--network=none` execution with only loopback and zero routes. Legacy JSON/CSV baseline unchanged. Final independent human review packet: `docs/b2g/B2G-7.3_FINAL_INDEPENDENT_HUMAN_REVIEW_REQUEST_SESSION339_2026-12-08.md`. Session 340 handoff report: `session-reports/SESSION-2026-12-08-340-senior-B2G7-3-final-human-review-handoff.md`. PR #18 review endpoints: zero reviews, zero threads; OPEN/DRAFT/UNMERGED. Independent natural-person review and owner acceptance are the only remaining formal acceptance gates. B2G-7.3 NOT SEALED; B2-F G-11 DEFERRED; B2G-8 GATED; M5 NOT ACCEPTED. No production actions.

## Senior Session 339 — H0–H6 test gates and legacy parity completed (2026-12-08)

Branch `senior/b2g73-integrated-design-2026-12-07`; exact tested code/workflow SHA `5ce88423cd35964f0c323ad9073dbddec7c410d2`; Actions run `48022165810`, final job SUCCESS. Full suite 74/74 passed, 0 failed. H0 Node v22.23.5 preflight PASS; H1 pinned fixture/oracle blob hashes PASS; H2 97/97 per-case + 12/12 global semantic assertions PASS; H3 namespace/provenance/hierarchy PASS within isolated synthetic scope; H4 pinned legacy JSON/CSV projection parity PASS (5/5 CSV byte-identical and git diff no-change); H5 injected pre/post-commit failure rollback PASS; H6 disposable temp-root containment, traversal/symlink rejection, SHA-256 attestation, sentinel cleanup and Docker `--network=none` execution PASS WITH SCOPE QUALIFICATION (network check: only lo, zero routes; checkout/image pull occur before container isolation). Coverage matrix records H0–H6 and exact evidence. Independent human review of exact final HEAD remains OUTSTANDING; PR #18 review endpoints show zero submitted reviews and zero threads. Owner acceptance outstanding. B2G-7.3 remains NOT SEALED; B2-F G-11 deferred; B2G-8 gated; M5 not accepted. Report: `session-reports/SESSION-2026-12-08-339-senior-B2G7-3-h0-h6-and-legacy-parity.md`. No production actions.

## Senior Session 338 — 97/97 per-case + 12/12 global semantic assertions passed (2026-12-08)

Branch `senior/b2g73-integrated-design-2026-12-07`; exact tested SHA `c9d7b004427a924a86e64daedf4ace819e6225fb`; Actions run `48020178519`, final job SUCCESS; full TAP summary 61/61 passed, 0 failed. Recovered the 12 canonical global assertions from Session 326's oracle `globalAssertions` property; Session 337's earlier source discrepancy was an incomplete lookup and is corrected. Added `tests/b2g73/global-invariants.test.mjs`, adapter reference checks and stricter evidence-backed verified denominator. Coverage matrix records all 97/97 A01–A30 per-case assertions and 12/12 global assertions PASS. H2 pure semantic execution PASS; H3 namespace/provenance/hierarchy PASS within isolated synthetic fixture scope. H4 pinned legacy output parity NOT VERIFIED; H5 failure injection/rollback NOT IMPLEMENTED/VERIFIED; H6 disposable-root/hash/cleanup/hard network isolation NOT VERIFIED. H0/H1 full source hash/attestation qualification remains for independent confirmation. Exact-HEAD independent human review and owner acceptance outstanding. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated; M5 not accepted. Report: `session-reports/SESSION-2026-12-08-338-senior-B2G7-3-global-invariants-execution.md`. No production actions.

## Senior Session 337 — all A01–A30 per-case semantic predicates passed (2026-12-08)

Branch `senior/b2g73-integrated-design-2026-12-07`; exact tested SHA `8c945f41022da0ad22ea70cdf356841a14386651`; Actions run `48019192596`, final job SUCCESS. Added 21 one-to-one A25–A30 semantic predicates, bringing per-case oracle execution to 97/97 across A01–A30. Coverage matrix records all 97 as implemented/executed PASS with exact test refs/SHA/run. This is not a milestone seal. Important unresolved source discrepancy: earlier Session 332 handover claimed 12 global invariants, but canonical machine-readable matrix has an empty globalInvariants array and governing hierarchy contract §8 lists ten validation targets; exact canonical source of the claimed 12 was not located. Do not invent or mark these complete. H3 remains partial; H4 legacy parity, H5 failure injection/rollback, H6 disposable-root/hash/cleanup/network isolation remain open; independent human review and owner acceptance outstanding. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated; M5 not accepted. Report: `session-reports/SESSION-2026-12-08-337-senior-B2G7-3-semantic-oracle-a25-a30.md`. No production actions.

## Senior Session 336 — A18–A24 semantic oracle predicates executed (2026-12-08)

Branch `senior/b2g73-integrated-design-2026-12-07`; exact tested SHA `d5e6212d83d7ff3bc28635f4c03469924ff07d06`; Actions run `48018764642`, final job SUCCESS. Added one-to-one executable predicates for A18–A24 (21 additional assertions), covering retained-byte identity reconciliation vs unproven non-deduplication, partial source inspection denominator, distinct source states, namespace ID separation, study requirement map vs official claims, editorial-only lesson mapping, and issuer plus four explicit authority role capacities. Coverage matrix records 76/97 per-case predicates PASS (A01–A24); 21/97 remain NOT IMPLEMENTED/NOT EXECUTED (A25–A30). Twelve global invariants remain incomplete; H3 partial; H4/H5/H6 open; exact-HEAD independent human review outstanding. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated; M5 not accepted. Report: `session-reports/SESSION-2026-12-08-336-senior-B2G7-3-semantic-oracle-a18-a24.md`. No production actions.

## Senior Session 335 — A09–A17 semantic oracle predicates executed (2026-12-08)

Branch `senior/b2g73-integrated-design-2026-12-07`; exact tested SHA `a7e7656ba9387c14a1fb0e2a630b534f6268c1ae`; Actions run `48018308706`, final job SUCCESS. Added one-to-one executable predicates for A09–A17 (31 additional assertions), including LIFE_ENGINE namespace separation, application-window non-inference, legacy preservation, unresolved official-item source handling, explicit selection facts, distinct same-title hierarchy nodes, direct topic/paper and subject/stage parents, and conflicting source versions without latest-date-wins. Coverage matrix records 55/97 per-case predicates PASS (A01–A17); 42/97 remain NOT IMPLEMENTED/NOT EXECUTED. Twelve global invariants remain incomplete; H3 partial; H4/H5/H6 open; exact-HEAD independent human review outstanding. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated; M5 not accepted. Report: `session-reports/SESSION-2026-12-08-335-senior-B2G7-3-semantic-oracle-a09-a17.md`. No production actions.

## Senior Session 334 — A01–A08 semantic oracle predicates executed (2026-12-08)

On branch `senior/b2g73-integrated-design-2026-12-07`, added executable predicates for all 24 expected assertions across A01–A08. Adapter now returns explicit route/post/authority rows and emits `ROUTE_IDENTITY_UNRESOLVED` for an event retained without any route/cycle. Added a one-to-one assertion-ID coverage guard; workflow now runs all `tests/b2g73/*.test.mjs`. Exact tested SHA `433c1209d2455e51afc8fe4bca813fdd95866161`; Actions run `48015140692`, final job SUCCESS. Coverage matrix now records 24/97 semantic predicates PASS; 73/97 remain not implemented/not run. Twelve global invariants remain incomplete; H3 partial; H4/H5/H6 open; exact-HEAD independent human review outstanding. B2G-7.3 IN PROGRESS / NOT SEALED. B2-F G-11 deferred; B2G-8 gated; M5 not accepted. Report: `session-reports/SESSION-2026-12-08-334-senior-B2G7-3-semantic-oracle-a01-a08.md`. No production actions.

## Senior Session 333 — A05/A24 oracle-fixture reconciliation; isolated CI green (2026-12-08)

Branch `senior/b2g73-integrated-design-2026-12-07`; exact tested/current HEAD `5335adb169270a68671b4bd24c311e413955c584`. Reconciled two specification mismatches without relaxing requirements: A05-E01 now explicitly counts four cycle-targeted evidence links, excluding the separate event-identity link; A24-E01 counts the event issuer plus four explicit authority-role links as five distinct role capacities. Updated the expected-output oracle and coverage matrix; added two test guards. GitHub Actions run `48014535889` completed SUCCESS on exact HEAD; 14 authored Node test cases. This is fixture/oracle consistency plus existing harness only, not execution of 97 semantic predicates. 97 predicates and 12 global invariants remain incomplete; H3 partial, H4/H5/H6 open; human independent review absent. PR #18 review endpoints return zero reviews and zero threads. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated; M5 not accepted. Report: `session-reports/SESSION-2026-12-08-333-senior-B2G7-3-oracle-fixture-reconciliation.md`. No production actions.

## Senior Session 332 — first green isolated runtime, semantic coverage still open (2026-12-08)

On branch `senior/b2g73-integrated-design-2026-12-07`, test-only commits corrected three failures found by actual Actions execution: absent optional legacyRelations normalization, A29's fixture `from`/`to` lineage format, and cross-Version evidence-span/locator binding. Exact tested code SHA: `c171d43266f1bc982dfba429c73e0e3c71e31ef0`. GitHub Actions push run `47998336224`: **12/12 pass, 0 fail**, Node 22.23.5. This verifies only the existing 12 harness tests. The 97 per-case oracle assertions and 12 global invariants are not fully implemented/executed; H3 semantic matrix, H4 parity, H5 rollback, H6 disposable-root/hash/cleanup/network isolation and exact-HEAD independent human review remain open. B2G-7.3 IN PROGRESS / NOT SEALED. Report: `session-reports/SESSION-2026-12-08-332-senior-B2G7-3-runtime-corrections-and-green-ci.md`. B2-F G-11 remains deferred; B2G-8 gated; M5 not accepted. No production actions.

## Senior Session 329 — isolated test workflow added (2026-12-08)

Added a read-only GitHub Actions workflow to execute only `node --test tests/b2g73/evaluate-b2g73-fixture.test.mjs` on Node 22. Exact PR #18 HEAD after workflow commit: `23359e90c1592fa5c2105ce82ba08ac6282389ec`. No workflow run currently available; test execution remains NOT RUN. GitHub-hosted runner does not prove OS-level network isolation; account-side Actions cost/free allowance NOT VERIFIED. No production schema/canonical data/DB/Supabase/consumer/deployment/billing/merge action. See Session 329 report. B2G-7.3 IN PROGRESS / NOT SEALED.

## Senior Session 327 — owner-approved initial test-only adapter implementation (2026-12-08)

Owner provided a separate exact-scope implementation authorization in chat. Implemented initial pure test reference adapter `tests/b2g73/evaluate-b2g73-fixture.mjs` and Node harness `tests/b2g73/evaluate-b2g73-fixture.test.mjs`. Adapter preserves event/cycle identity, legacy projection, default namespace isolation; excludes unresolved route candidates and rejects cyclic lineage. Initial tests cover 30 fixture IDs/oracle presence, deterministic repeated evaluation/input immutability, legacy preservation, no automatic crosswalk, denominator exclusion and fail-closed lineage. No runtime execution was available in this session: tests remain NOT RUN. The 97 per-case oracle assertions and 12 global invariants are not yet fully executable; H3–H6 remain partial/not implemented. OS-level network isolation NOT PROVEN. No production schema/canonical/DB/Supabase/consumer/deployment/billing action occurred. Report: `session-reports/SESSION-2026-12-08-327-senior-B2G7-3-initial-adapter-and-harness-implementation.md`. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 deferred; B2G-8 gated.

## Senior Session 324 — adversarial design review (2026-12-08)

Completed a fresh pinned-HEAD AI adversarial design review at `5842202d57d9000f45b38e67974b90548d4a4c69`. Verdict: CONDITIONAL — owner-approved design direction is coherent, but A18 positive byte-identity fixture is inadequate, A27/A29 need fixture clarification, machine-readable A01–A30 expected-output oracle is missing, compatibility/H4 parity remains bounded/unrun, and OS-level no-network isolation is not proven. H2 NOT READY; no adapter/semantic execution. Reviewer is GPT-6 AI, not a natural person; this report does NOT satisfy the formal independent-person review gate. PR #18 has zero reviews/threads; PRs #15–#17 also have zero reviews/threads. Report: [Session 324](`session-reports/SESSION-2026-12-08-324-senior-B2G7-3-adversarial-design-review.md`). B2G-7.3 remains IN PROGRESS / NOT SEALED; human independent review and separate owner implementation decision remain required.

## Senior Session 323 — review-scope reconciliation (2026-12-08)

Verified development branch `senior/b2g73-integrated-design-2026-12-07` is exactly at `5dcf396c6b9899ea2126cb4429535cadbb71f3b4`. PR #18 review endpoints still show zero submitted reviews and zero inline threads. The review SHA previously supplied in chat (`29850e115ea707c31bf75d2afbf2211c10c7d342`) is 106 commits behind current HEAD; intervening design additions include the approved identity/provenance contract, Phase 1.5 reconciliation, 30 structured fixtures, H0–H6 harness contract, pure adapter assertions and Session 321 packet. A review only of 29850e... cannot certify the current packet/HEAD. Complete independent review and separate owner implementation decision remain outstanding. Phase 1.5 remains the preferred incomplete candidate baseline; no parallel hierarchy or implementation. B2G-7.3 IN PROGRESS / NOT SEALED. See Session 323 report.

## Senior Session 322 — live gate recovery (2026-12-07)

Reverified PR #18 and the Session 321 review packet against GitHub. PR #18 is OPEN / DRAFT / UNMERGED at the Session 321 HEAD; no reviewer is requested, zero submitted reviews and zero review threads. No combined status entries were returned. Independent design review remains NOT PERFORMED; adapter implementation and semantic execution remain NOT STARTED / NOT RUN. A separate owner implementation decision is still required after review. B2G-7.3 remains IN PROGRESS / NOT SEALED. See Session 322 report.

## Senior Session 321 — independent review packet (2026-12-07)

Prepared a review packet with 23 questions across identity/event grouping, source roles/claim scope, hierarchy, namespace isolation, denominator, legacy compatibility and harness safety. Includes exact reading set and reviewer response template. Review NOT YET PERFORMED; implementing senior cannot self-certify. 7.2-only exception does not apply. B2G-7.3 remains IN PROGRESS / NOT SEALED.

## Senior Session 320 — pure adapter interface proposal (2026-12-07)

Proposed a pure deterministic test function boundary and provisional result envelope; no filesystem/network/database/clock/random/global state or ID minting. Published explicit A01–A30 semantic output assertions and 12 global invariants covering route/event identity, source claim scope, namespace isolation, hierarchy, denominator, legacy parity and determinism. Design-only; no adapter exists or was run. H2 remains NOT RUN; independent review outstanding; separate owner implementation decision required. B2G-7.3 IN PROGRESS / NOT SEALED.

## Senior Session 319 — structured fixture input draft (2026-12-07)

Original A01–A30 `input` fields were descriptive strings. A separate test-only structured JSON draft now supplies 30 input objects with arrays for route/event/cycle/source/provenance/hierarchy/namespace/editorial cases. Exact original IDs, titles, descriptions, expected outcomes and invariant arrays are preserved 30/30. Final QA: 8/8 structural/fidelity assertions PASS; zero unintended core route/cycle/event/source/locator/span/link reference problems. Intentional negative cases remain. The file remains `STRUCTURED_SYNTHETIC_INPUT_DRAFT_NOT_EXECUTED`; production schema not frozen; no semantic execution. See Session 319.

## Senior Session 318 — offline harness contract (2026-12-07)

H0–H6 specification published: pinned preflight, fixture integrity, semantic execution, namespace/provenance checks, legacy parity, failure injection/rollback, cleanup/attestation. Includes A01–A30 coverage mapping and strict temporary-root/no-network/input-hash/determinism rules. Jobs build may only run in a disposable staged root; Life generator needs a repository-shaped disposable copy; npm build/Supabase generator/editor and old candidate-tests script remain prohibited. H2 cannot run until an executable reviewed adapter/reference contract exists. H2–H6 NOT IMPLEMENTED/NOT EXECUTED. B2G-7.3 remains IN PROGRESS / NOT SEALED.

## Senior Session 317 — B2G-7.3 source-content and generated-output pass (2026-12-07)

Pinned PR #18 HEAD `664c6d040d64cbb2c4bcfd72c70a6534da0f9284`; recursive tree `cdca38e8e2d578e08be26f0dd603ec42096d202a` (3,445 blobs; not truncated). Bounded source inspection confirmed 739 tracked `public/jobs/` files, 13 `public/data/jobs/` files, 35 Jobs exam families, zero Jobs `exam_cycles`/`exam_cycle_authority`, and 268 authorities. Jobs generator recursively deletes/rebuilds `public/jobs`; feeds writes vacancies CSV/RSS/sitemap; Life generator writes Life catalogue/pages/service worker; package `npm run build` calls Supabase-fetching/file-writing syllabus generator; SyllabusMapEditor has live DB update/publish; candidate-tests hard-codes `/home/user/` and imports a missing case-sensitive uppercase path. No generator, build, test, DB or network operation executed. 7.3 remains IN PROGRESS / NOT SEALED. Full details in Session 317 report/addendum.

## Senior Session 316 — current B2G-7.3 relay state (2026-12-07)

Verified PR #18 OPEN / DRAFT / UNMERGED at `23db2f2b839de08eb4fa474f5b0b1a310063264d`; base PR #15 head `bd954198ea2f1665bb6d98a23d0b6126f88f6a52`. Fixture JSON blob `b70add6f14976e66707c86d77db13a26b46dae44` passed 10/10 structural assertions only. No semantic fixture runner, adapter, candidate validator, build, generator, DB, runtime or deployment action was executed. 7.3 remains IN PROGRESS / NOT SEALED. Next: bounded remaining consumer/write search; safe temporary-root offline harness specification; parity/failure-injection design; independent review; separate owner implementation approval. See Session 316 report. B2-F G-11 DEFERRED; B2G-8 gated; M5 NOT ACCEPTED.

## Session 312 addendum — route/cycle cardinality review (2026-12-07)

30 Phase 1.5 cycles reference 26 routes; four routes have multiple cycles over time. A shared general WBPSC index URL covers seven different advertisements across seven routes and does not prove one common recruitment event. Hooghly DRP July/October 2025 records remain separate; October references July but no legal supersession is established. Senior recommendation: one route per route-scoped Cycle, multiple cycles per Route, optional RecruitmentEvent group only with exact notice evidence. See B2G-7.3_PHASE15_CANDIDATE_REGISTRY_RECONCILIATION_SESSION312_2026-12-07.md.

## Session 312 addendum — Phase 1.5 editorial artifact parity gap (2026-12-07)

The committed public blueprint, Phase 1.5 canonical editorial blueprint and learning-engine topic index share identical ordered IDs: 260 topics / 2,306 unique sub-concepts. Separate Wave 3 Part 3 candidate tests/seal verification report 260 / 2,081 for bundle `ae57...`; the 225-record difference is unresolved and no hash match proves it is the same committed artifact. Candidate release gate NOT_READY. See `docs/b2g/B2G-7.3_PHASE15_EDITORIAL_ARTIFACT_PARITY_GAP_SESSION312_2026-12-07.md`. No blueprint/index mutation.

## Session 312 addendum — consolidated B2G-7.3 model drafted (2026-12-07)

Published `docs/b2g/B2G-7.3_CONSOLIDATED_HIERARCHY_MODEL_DRAFT_SESSION312_2026-12-07.md`. Preferred direction is to reconcile/reuse the Phase 1.5 candidate registry rather than create a second hierarchy. The model separates official source-backed items, learning taxonomy, Supabase StudyRequirementMap, Phase 1.5 editorial blueprint, Life Engine eligibility/window model and Jobs family compatibility. Multi-route notice/cycle cardinality remains open. Bounded registry integrity subset: zero duplicate IDs, zero broken primary references, zero route authority/family mismatches, zero officialItem stage/scheme cycle mismatches and zero duplicate route-cycle/scheme keys. This is not execution of Phase 1.5 engine validator/full release gate. No canonical/runtime mutation.

## Session 312 addendum — Phase 1.5 candidate registry reconciliation (2026-12-07)

Found existing Phase 1.5 candidate registry (2026-11-06 open/incomplete snapshot) with 30 cycles, 41 stages, 23 review-required schemes, 257 official items (231 unresolved), 142 provisional mappings, 38 provisional lesson mappings and zero review decisions. Wave3-part3 release gate NOT_READY; official export fail-closed. The Session 311 schema is a reconciliation draft only; reuse/reconcile the existing candidate model rather than create a parallel hierarchy. See `docs/b2g/B2G-7.3_PHASE15_CANDIDATE_REGISTRY_RECONCILIATION_SESSION312_2026-12-07.md`. No validator or live DB action.

## Session 312 addendum — Supabase internal syllabus map discovered (2026-12-07)

The initial consumer inventory omitted `public.syllabus_map` and its owner/editor, generator, export and draft seed. Session 312 correction/addendum is recorded in the B2G-7.3 inventory, field map, logical schema and report. The committed export is provisional `examPaths-fallback`; generated SQL has 6,015 draft/provisional rows across 43 exam slugs and 6 profiles; only 7 exact slug intersections with the 35 Jobs families. No live Supabase query or mutation. Keep official SyllabusNode, internal StudyRequirementMap and Life Engine eligibility/window records separate.

## Session 312 addendum — B2G-7.3 field mapping and fixture review (2026-12-07)

Published `docs/b2g/B2G-7.3_FIELD_TO_EVIDENCE_MAPPING_SESSION312_2026-12-07.md` and Session 312 report `docs/project-control/session-reports/SESSION-2026-12-07-312-senior-B2G7-3-field-evidence-mapping-and-fixture-review.md`. Mapped all proposed schema fields to current evidence. Static snapshot reconciliation: 35 unique exam families, 268 authorities, 348 posts, 145 legacy exam-post edges, 59 legacy exam-authority edges, zero Jobs cycles/role edges; 30 Life Engine rules across 8 cycle IDs; 8 windows with 4 cycle IDs, all four shared with rules; 35 syllabus rows all have zero topic corpus entries. Shared Life Engine IDs are not Jobs cycle mappings. All 24 fixture expectations reviewed for design consistency only; no executable tests run. 7.3 remains IN PROGRESS. Next: repository-wide consumer/output compatibility map, executable fixtures, reversible adapter/rollback, independent review. No canonical/runtime mutation.

## Session 311 addendum — B2G-7.3 logical schema draft published (2026-12-07)

Published `docs/b2g/B2G-7.3_LOGICAL_SCHEMA_AND_FIELD_DICTIONARY_DRAFT_SESSION311_2026-12-07.md`: storage-neutral candidate model for recruitment cycles, cycle-specific post routes, typed syllabus nodes, immutable revisions, source/evidence spans and explicit Life Engine crosswalk. Includes proposed cardinalities, state semantics and 24 adversarial fixture cases. No IDs, cardinalities, schema version or storage technology frozen; no fixtures/tests executed; no canonical data/schema/DB/app/runtime/generated output changed. Next: map proposed fields to evidence, validate fixtures and compatibility, independent 7.3 review.

## Session 311 addendum — B2G-7.3 hierarchy consumer inventory and sequence reconciliation (2026-12-07)

Read-only inventory published at `docs/b2g/B2G-7.3_EXISTING_HIERARCHY_CONSUMER_INVENTORY_SESSION311_2026-12-07.md`. Controlling sequence confirmed: 7.2 official scheme/syllabus extraction; 7.3 canonical hierarchy/schema; 7.4 coverage denominator/gap matrix. The short sequence summary in the 2026-12-06 blueprint had a numbering typo and was corrected to match its own detailed §7.3/§7.4 and D-B2G-022 / D-B2G-026. Key risk: Jobs cycle arrays are empty while Life Engine rules/windows carry a separate cycle model; IDs/populations are not proven equivalent. Legacy Next.js exam seed is editorial/provisional and separate. Updated 7.3 draft now links consumer inventory and questions. No tests run; no canonical/schema/DB/app/generated data mutation.

## Session 311 addendum — B2G-7.3 initial contract draft published (2026-12-07)

B2G-7.2 remains SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-026. B2G-7.3 is active at scope/contract-design-only. Initial read-only inspection found family-like free-text `exams.json` stage/subject/post fields and empty `exam_cycles` / `exam_cycle_authority` arrays in `relations.json`; current family-level relations remain intact. Published `docs/b2g/B2G-7.3_CANONICAL_HIERARCHY_AND_NORMALIZATION_CONTRACT_DRAFT_2026-12-07.md`. This is a proposal, not a canonical schema or implementation. Next: full consumer/relationship inventory and compatibility map. No canonical/schema/DB/app/runtime/Actions/deployment/billing changes.

## Senior Session 311 — B2G-7.2 owner-qualified seal; B2G-7.3 started (2026-12-07)

**Owner decision:** Explicit approval to seal B2G-7.2 with the six qualifications recorded in Session 311, accept the independent-review exception for 7.2 only, and proceed to 7.3.

**B2G-7.2: SEALED WITH QUALIFICATIONS — OWNER ACCEPTED.** This is a controlled scope exit. Independent review was not performed; its exception applies only to 7.2. Source-byte custody and detailed syllabus extraction remain partial/open. Recruitment-cycle and syllabus denominators remain NOT FROZEN. Candidate associations remain provisional. B4C-066/B4C-067 overlap remains unresolved across three distinct court cycles. No completeness certification is implied.

**B2G-7.3: STARTED — SCOPE / CONTRACT DESIGN ONLY.** Next: repository-only reconciliation of existing canonical data structures and contracts, then propose canonical hierarchy/schema, stable identity, cycle scoping, provenance/versioning, validation and compatibility. No canonical data/schema/database/app/runtime/Actions/deployment/billing mutation is authorized by this kickoff.

B2-F G-11 remains DEFERRED / OPEN / NOT SEALED; M5 remains NOT ACCEPTED; PR #15 remains OPEN / DRAFT / UNMERGED; strict $0 boundary remains. Report: `docs/project-control/session-reports/SESSION-2026-12-07-311-senior-B2G7-2-owner-qualified-seal-and-B2G7-3-start.md`.

## Session 310 control-register structural QA addendum (2026-12-07)

Post-publication fetch-back found eight inherited B2G-5.1..5.8 rows in WORK_REGISTER.csv had nine parsed fields against the existing eleven-column header. No values were inferred or rewritten: two empty trailing cells were appended to each of those eight legacy rows. The new Session 310 row already matched all eleven header fields. Quote-aware parser now confirms 161 rows including header, all 11 columns, and the Session 310 work ID is present. This was a structural alignment only; the eight prior work-item meanings/statuses were not changed.

## Senior Session 310 — NP-01..NP-10 crosswalk reconciliation and reviewer-packet update (2026-12-07)

Reconciled Session 309 evidence into both existing crosswalks without changing any provisional B4C candidate link. The Session 305 NP-to-prior-register crosswalk now has 13 rows × 13 columns; the Session 303 NP-to-17-group/69-candidate crosswalk has 13 rows × 16 columns. NP-01..NP-10 carry Session 309 deltas; NP-11/NP-12 are explicitly outside that pass. All ten in-scope rows record candidate_association_changed=false and denominator_changed=false. B4C-066/067 overlap and the three distinct court cycles are preserved.

Extended docs/b2g/B2G-7.2_INDEPENDENT_REVIEW_PACKET_SESSION306_2026-12-07.md with Session 309 reviewer instructions and created docs/b2g/B2G-7.2_SESSION309_INDEPENDENT_REVIEW_ADDENDUM_2026-12-07.csv (10 NP rows; all PENDING_NOT_REVIEWED). No independent reviewer has been engaged or review performed. No new source bytes, extraction, candidate adjudication or denominator freeze. B2G-7.2 remains IN PROGRESS / NOT SEALED. Report: docs/project-control/session-reports/SESSION-2026-12-07-310-senior-B2G7-2-crosswalk-and-review-packet-update.md.

## Senior Session 309 — approved NP-01..NP-10 residual official-source follow-up (2026-12-07)

Owner-approved bounded $0/read-only public official-source follow-up completed for NP-01..NP-10. Published `docs/b2g/B2G-7.2_NP01-10_APPROVED_RESIDUAL_FOLLOWUP_PASS_2026-12-07.csv` (10 records, 10 columns; parser confirms 11×10 including header). New findings: PSC official index lists Audit & Accounts 18/2023 but not 10/2024; 2024 indicative ad says scheme later. MVI Technical 18/2024 and Non-Technical 17/2024 indicative PDFs re-opened; detailed schemes not in current index. WBSSC NTS Gazette Rules 2025 and official downstream Clerk/Group-D notices corroborate origin memo 1803/7014/CSSC/ESTT/2025 dated 09-10-2025; originating notice/syllabus still open. HRB homepage/archive corroborate Pharmacist 10/2023, HMO 5/2024 and Physiotherapist 03/2021; direct PDFs inaccessible. WBMSC official portal blocked; P&RD official portal links wbprms but does not authenticate Secretary GP Blob PDF; KPS 2016 historical identity appears in WBAT judgment but intended candidate cycle remains unresolved. No new source-byte custody/hash or full scheme extraction; no candidate mapping or denominator change. B2G-7.2 remains open/not sealed; independent review outstanding. Report: docs/project-control/session-reports/SESSION-2026-12-07-309-senior-B2G7-2-approved-NP01-10-residual-followup.md.

## Senior Session 308 — crosswalk structural-integrity correction (2026-12-07)

Repository-only QA found the Session 303 NP-12 row in `docs/b2g/B2G-7.2-NP-01-12_TO_17_GROUP_69_CANDIDATE_RECONCILIATION_2026-12-07.csv` had one unquoted comma in the disposition, parsing as 12 fields against the 11-field header. Quoted the full disposition; no semantic text or mapping changed. Post-correction quote-aware QA: 13 rows × 11 columns; 12 unique NP IDs. Six-artifact QA also confirmed expected row counts/widths for Session 305 crosswalk (13×8), source pass (14×10), extraction register (9×8), normalized source register (89×25), and custody manifest (89×17). Historical Session 303 state is not overridden by later Session 305 evidence. B2G-7.2 remains open/not sealed; independent review outstanding; no candidate adjudication/denominator freeze. Report: docs/project-control/session-reports/SESSION-2026-12-07-308-senior-B2G7-2-crosswalk-structural-integrity.md.

## Senior Session 307 — B2G-7.2 independent-review packet prepared (2026-12-07)

Prepared reviewer packet `docs/b2g/B2G-7.2_INDEPENDENT_REVIEW_PACKET_SESSION306_2026-12-07.md` from the corrected Session 306 source package. It enumerates eight extraction IDs, exact issuer locators/page references, 12 NP residuals, the provisional NP-11/NP-12 B4C-066/067 overlap, source-authenticity and syllabus/denominator checks, and required independent reviewer outputs. This is preparation only; independent review NOT PERFORMED. No candidate adjudication, denominator freeze, source-byte custody, canonical/runtime/DB/production change or 7.2 seal. B2G-7.2 remains IN PROGRESS / NOT SEALED; custody/syllabus PARTIAL/OPEN; denominators NOT FROZEN; independent review OUTSTANDING. Session 307 report: docs/project-control/session-reports/SESSION-2026-12-07-307-senior-B2G7-2-independent-review-packet.md.

## Senior Session 306 — semantic review and locator correction (2026-12-07)

Senior-owned review of Session 305 source extracts and crosswalk. Verified starting development-branch HEAD `a416e7967b7c4500433e2569b61f43025cbcf54b`; PR #15 remains OPEN / DRAFT / UNMERGED. Corrected exactly two Purba Medinipur extract URL host typos (PURBA-02 and PURBA-04) from `.gov.cn` to the verified `.gov.in` host. Direct issuer PDF open confirms Employment Notification 01/DRC/Purba Medinipur dated 30-01-2025 and page-located §5 scheme on PDF pp.4–6; mistyped host failed. Quote-aware CSV QA: 9 total rows, 8 columns each, four Purba rows on canonical host. Crosswalk review confirms B4C-066/067 overlap remains provisional across NP-11/12; keep Bankura, Purba Medinipur and City Civil cycles distinct; no candidate adjudication or denominator change. City Civil PDF could not be independently re-opened by the current reader; rely only on Session 305's recorded inspection, with qualification.

Report: docs/project-control/session-reports/SESSION-2026-12-07-306-senior-B2G7-2-semantic-review-and-locator-correction.md.

No source bytes retained/hashed; no new source acquisition; no canonical data/schema/overlay/app/DB/runtime/Actions/secrets/deployment/billing/merge/production changes. This is senior semantic QA, not independent review. B2G-7.2 remains IN PROGRESS / NOT SEALED; source-byte custody and detailed syllabus coverage PARTIAL/OPEN; cycle/syllabus denominators NOT FROZEN; independent review OUTSTANDING. B2G-7.1 remains owner-accepted/sealed with qualifications; B2-F G-11 deferred; M5 not accepted; M6 gated.

## Senior Session 305 — approved residual source pass (2026-12-07)

Owner approved the exact Session 304 P0/P1 official-source-only manual $0/read-only pass. Session 305 assessed all 12 named target groups and opened/extracted official 10-page Purba Medinipur 01/DRC 2025 scheme (four posts, PDF pp.4–6) and official 7-page City Civil Court 01-2024 scheme (two posts, pp.2–3). Opened 9-page WBSSC Special Educator 1st SLST 2025 notification and extracted selection scheme, not detailed syllabus. Opened one-page Secretary GP 2024-25 bulletin and extracted syllabus, but issuer Blob control remains unverified. Official WBPSC indicative ads, HRB archive IDs and WBSSC NTS downstream memo were corroborated. Bankura original, NTS detailed scheme, MVI detailed schemes, Audit & Accounts 10/2024 scheme, HRB Pharmacist original, WBMSC originals, P&RD host control, KPS exact cycle and HRB candidate mapping remain open.

Artifacts:
- docs/b2g/B2G-7.2_RESIDUAL_P0P1_OFFICIAL_SOURCE_PASS_2026-12-07.csv
- docs/b2g/B2G-7.2_RESIDUAL_OFFICIAL_SCHEME_EXTRACTS_2026-12-07.csv
- docs/project-control/session-reports/SESSION-2026-12-07-305-senior-B2G7-2-approved-residual-official-source-pass.md

No source bytes retained or hashed; no canonical data/schema/overlay/app/DB/runtime/Actions/secrets/deployment/billing/merge/production changes; no automated tests, source authenticity hashing or semantic independent review claimed; quote-aware CSV structural QA passed after publication. 7.2 remains IN PROGRESS / NOT SEALED; source-byte custody and detailed syllabus coverage PARTIAL/OPEN; cycle and syllabus denominators NOT FROZEN; independent review OUTSTANDING. B2G-1 owner-sealed with qualifications; B2-F G-11 deferred; M5 not accepted; M6 gated; PR #15 open/draft/unmerged. Post-publication quote-aware CSV QA passed (13×10 source-evidence register across 12 approved NP groups, 8×8 extraction register). A 12-row source-to-prior ACQ/candidate association reconciliation is published at docs/b2g/B2G-7.2_SESSION305_SOURCE_TO_PRIOR_REGISTER_RECONCILIATION_2026-12-07.csv; no candidate adjudication or denominator change. Next: independent semantic review of the source extracts/crosswalk and residual package.

## Senior Session 304 — B2G-7.2 residual owner decision packet (2026-12-07)

Recovered master ApexJobMasterGPT.md v2.0 and prepared owner decision packet docs/b2g/B2G-7.2_OWNER_DECISION_PACKET_RESIDUAL_SOURCE_ACQUISITION_2026-12-07.md. It outlines a bounded P0/P1 official-issuer-only manual $0 read-only pass for remaining exact notice/scheme/syllabus/identity gaps, with explicit source-byte custody approval, stop conditions and no canonical/production changes. Session 304 report: docs/project-control/session-reports/SESSION-2026-12-07-304-senior-B2G7-2-residual-owner-decision-packet.md.

No new external search/download/source retrieval in Session 304. Packet requests owner decision: A) authorize proposed bounded official-source pass; B) no new pass, pursue qualified residual acceptance/independent review; C) narrow target IDs. It is not itself approval.

B2G-7.2 remains IN PROGRESS / NOT SEALED; source custody and detailed syllabus extraction PARTIAL/OPEN; denominator NOT FROZEN; independent review OUTSTANDING. B2G-7.1 owner-sealed with qualifications; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 GATED; PR #15 OPEN/DRAFT/UNMERGED. No canonical data/schema/overlay/app/DB/runtime/Actions/secrets/deployment/billing/merge/PR lifecycle change.

## Senior Session 303 — B2G-7.2 NP / 17-group / 69-candidate reconciliation (2026-12-07)

Re-fetched and reconciled the 12-row NP follow-up register, 17-group ACQ register, 69-candidate source/cycle/syllabus gap matrix and 88-row 7.1 custody manifest. CSV QA confirms 12/17/69/88 rows respectively; NP and ACQ IDs unique and complete. Published provisional target/group/candidate crosswalk docs/b2g/B2G-7.2-NP-01-12_TO_17_GROUP_69_CANDIDATE_RECONCILIATION_2026-12-07.csv and report docs/b2g/B2G-7.2-E_NP17_69_CANDIDATE_RESIDUAL_RECONCILIATION_2026-12-07.md. Session 303 report: docs/project-control/session-reports/SESSION-2026-12-07-303-senior-B2G7-2-NP17-69-candidate-reconciliation.md.

This is repository evidence association only, not candidate adjudication, cycle/syllabus denominator freeze or completeness certification. No new source bytes or syllabus extraction; ACQ-09 remains the sole official source-verbatim extraction (12 HRB GNM 7/2025 headings from PDF page 1), ACQ-06 notice inspection only. NP-11/12 court overlaps and exact candidate/cycle mapping are qualified; WBSSC NTS/Special Educator remain separate; WBMSC originals, P&RD bulletin/Blob control, KPS, HRB unresolved candidate identity, MVI detailed source and other gaps remain open.

**B2G-7.2-E reconciliation COMPLETE WITH QUALIFICATIONS — repository-only.** 7.2 remains IN PROGRESS / NOT SEALED; source-byte custody and page-level extraction PARTIAL/OPEN; denominator NOT FROZEN; independent review OUTSTANDING. B2G-7.1 owner-sealed with qualifications; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 GATED; PR #15 OPEN/DRAFT/UNMERGED. No external search/download, canonical data/schema/app/DB/runtime/Actions/secrets/deployment/billing/merge/PR lifecycle change. Next: owner decision packet for exact new bounded source scope or residual acceptance with qualifications. No seal by implication.

## Senior Session 295 — B2G-7.1 residual and acceptance assessment (2026-12-07)

Published the consolidated [B2G-7.1 residual and acceptance review](../b2g/B2G-7.1_RESIDUAL_AND_ACCEPTANCE_REVIEW_2026-12-07.md). The 88-row normalized register/custody manifest, 146-link lineage crosswalk, 69 candidate IDs, 35 family slugs, 51 source role/provenance/custody mappings and two retained PDF hashes are reconciled. Seven candidate IDs without overlay entries remain explicitly unadjudicated; 9 family outcomes remain partial and 5 blocked; source-byte custody remains incomplete for non-retained observations. Recommendation: **technical package COMPLETE WITH QUALIFICATIONS — READY FOR INDEPENDENT REVIEW AND OWNER DECISION; NOT SEALED**. Independent review and owner acceptance are pending. Do not start 7.2. Session 295 report: `docs/project-control/session-reports/SESSION-2026-12-07-295-senior-B2G7-1-residual-and-acceptance-assessment.md`.

## Senior Session 294 — development-branch publication correction (2026-12-07)

A Session 293 report-create call omitted the explicit branch argument and committed exactly one documentation-only file to default branch `main`: `docs/project-control/session-reports/SESSION-2026-12-07-293-senior-B2G7-1-provenance-lineage-and-retained-hash-review.md`, commit `27b5b9d3c34c6ec42b19ce5d5ff4cec54b4dde9f`. No application/canonical/DB/workflow/deployment/billing path was changed by that commit. Exact report content has been copied to the development branch at commit `f7b8932c8498ff81235f362c3aa79f08855a6003`. No further main writes. Deletion of the accidental main copy is pending explicit owner approval because it requires a destructive file-deletion commit. See Session 294 report. Continue all work only on the named development branch.

## Senior Session 293 — B2G-7.1 provenance, lineage and retained-byte review (2026-12-07)

Completed the bounded role/provenance/custody reconciliation of the 51 source observations: zero classification/state mismatches; the one malformed P&RD source row remains repaired only in the derived view. Published a 146-link candidate-to-observation/overlay/family crosswalk covering all 69 B4C IDs and 35 family slugs; seven candidate IDs have no overlay entry and remain explicitly unadjudicated. Independently re-hashed both retained repository PDFs: exact byte sizes and SHA-256 values match `docs/m3/notices/SHA256SUMS.txt`; Git blob SHA-1 also matches GitHub. Updated both 7.1 CSVs with verified hash status. Current register blob `cc2e3c6ba9654fe45a229a16033f10b0d840c4e6`; custody blob `53fa7ad1f49076ed5eee513ec45e6379540b75da`. Final residual review, independent review and 7.1 closure/owner acceptance remain pending; no 7.2 extraction. Report: `docs/project-control/session-reports/SESSION-2026-12-07-293-senior-B2G7-1-provenance-lineage-and-retained-hash-review.md`.

## Senior Session 292 — B2G-7.1 duplicate source-ID reconciliation (2026-12-07)

Reconciled Session 291's 88-row register and custody manifest against the original source ledger, 35-family matrix and 69-row B4C inventory. Found three original source evidence IDs duplicated as identical rows. Preserved both observations and the immutable source ledger; assigned unique derived occurrence keys to the second row in each pair and aligned custody keys. Fetch-back confirms 88/88 unique IDs in both files, 88/88 key parity, zero unmapped candidate IDs and zero candidate/family mismatches. Corrected blob SHAs: register `0cf30ca03cd37dfb1b2247af6bfd87cab78ddb6e`; custody `4ec83db556a21a860a6b0f506b40a10f64628d4d`. This is a bounded structural correction, not 7.1 acceptance. Role/provenance, custody attempt, version/supersession and independent-review gates remain open. Report: `docs/project-control/session-reports/SESSION-2026-12-07-292-senior-B2G7-1-duplicate-source-id-reconciliation.md`.

## Senior Session 291 — B2G-7.1 source-register normalization pass 1 (2026-12-07)

**Starting HEAD:** `4904531bd0d2bd362890099b20c2fcc250c299f7`. Created a normalized source register and custody manifest from existing repository evidence only. Inputs: 51 nonblank evidence-ledger rows (50 structurally valid; one P&RD title row repaired in the derived view only), 35 family-index review rows, 69-row B4C inventory for candidate-to-family annotation, and two repository-retained issuer-document assets identified by the existing checksum manifest. Outputs: `docs/b2g/B2G-7.1_NORMALIZED_SOURCE_REGISTER_2026-12-07.csv` (88 rows) and `docs/b2g/B2G-7.1_SOURCE_CUSTODY_MANIFEST_2026-12-07.csv` (88 rows). All 69 candidate IDs mapped to existing family slugs; no new IDs or denominator inferred. Original evidence ledger, family matrix, B4C inventory, overlay and canonical data remain unchanged. Six blank lines in the original evidence CSV were excluded; one unquoted comma shifted the P&RD Gazette title and was repaired only in the normalized projection, with a note. Existing retained PDF SHA values were copied from `SHA256SUMS.txt`, not re-hashed in this session. 7.1 remains IN PROGRESS pending structural/source-lineage reconciliation and custody-state review; no 7.2 extraction, schema/canonical/DB changes, external acquisition, Actions/runtime, deployment, billing, or PR lifecycle action.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-291-senior-B2G7-1-source-register-normalization-pass1.md`.

## Senior Session 290 — B2G-7.0 qualified close; B2G-7.1 started (2026-12-07)

**Owner direction:** The owner explicitly directed the senior developer to make the milestone decision, seal B2G-7.0 and move to B2G-7.1, citing repeated review loops. Decision D-B2G-022 records the owner-directed qualified close.

**Disposition:** B2G-7.0 **CLOSED WITH QUALIFICATIONS — OWNER-DIRECTED SCOPE EXIT**. This closes the readiness/triage phase; it does not claim that recruitment-cycle or syllabus denominators are frozen, that family completeness is certified, or that M5 gates pass. The 69-row B4C register remains a candidate/lead inventory, not a verified cycle denominator. Session 289's 35-family review remains 21 matches, 9 partial and 5 blocked. B4/R4 PARTIAL; B5/R5 OPEN; independent review outstanding; source-byte custody incomplete.

**B2G-7.1:** OPEN / IN PROGRESS, limited to source-register normalization and evidence-custody reconciliation. Bulk syllabus extraction (7.2), canonical hierarchy/schema (7.3), coverage denominator freeze (7.4), learning-engine handoff (7.5), independent QA (7.6) and final package (7.7) remain gated by their own contracts. No canonical data, DB, runtime, Actions, deployment, billing, PR lifecycle, M5 or M6 changes.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-290-senior-B2G7-0-qualified-close-and-7-1-start.md`.

## Senior Session 289 — 35-family official-index completeness review (2026-12-07)

Owner explicitly approved a separate bounded manual/read-only review of the exact 35 family slugs in the existing crosswalk. Verified starting branch HEAD: `6e7bc8711ad7b9af4182535d9f246bedfcdc7bee`; branch matched this SHA before work. Published `docs/b2g/B2G-7.0_35_FAMILY_OFFICIAL_INDEX_COMPLETENESS_REVIEW_2026-12-07.csv` (35 rows, 12 columns) and Session 289 report. Dispositions: 21 REVIEWED_MATCHES_FOUND; 9 REVIEWED_PARTIAL; 5 BLOCKED_ISSUER_INDEX (all WBMSC families). The bounded review pass is complete, but family completeness is NOT certified. Important leads include Primary TET 2023, 25th/26th/28th SET, WBPSC Miscellaneous 2023, Audit & Accounts 2025, Judicial Service 2025 indicative, additional WBHRB post-specific routes and district-court Employment Notification 01-2025. These remain family-level leads pending exact B4C-to-cycle reconciliation; no candidate inventory, family crosswalk or canonical application data changed.

**Gate remains NOT MET:** B4/R4 PARTIAL; B5/R5 OPEN; 35-family bounded review PASS AS A DOCUMENTED REVIEW DELIVERABLE WITH 14 PARTIAL/BLOCKED OUTCOMES; distinct recruitment-cycle denominator NOT FROZEN; stage/paper/component/subject/topic denominator NOT FROZEN; independent review OUTSTANDING. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. PR #15 OPEN / DRAFT / UNMERGED. Do not seal B2G-7.0 or start 7.1 prematurely.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-289-senior-B2G7-0-35-family-official-index-review.md`.

## Senior Session 288 — KPS, co-operative route and P&RD portal lineage (2026-12-07)

Continued only the Session 276-approved 29-candidate source scope. Exact official-domain searches for B4C-065 Krishi Prayukti Sahayak did not return an issuer-hosted advertisement/scheme/syllabus or cycle index entry; B4C-065 remains UNVERIFIED. For B4C-068, official Co-operation Rules 2011 Rule 105/105A/106 and Appendix confirm society/employer-specific recruitment processes, not a universal co-operative examination; no exact employer/post notice was recovered, so B4C-068 remains UNVERIFIED. For B4C-033/069, the legacy P&RD portal `wbprd.wb.gov.in` explicitly identifies itself as the official Department site and links to the new official portal `prd.wb.gov.in`; appended evidence S288-PNRD-PORTAL-001. This does not establish the Secretary GP 2024–25 bulletin or control of `pnrdblob.blob.core.windows.net`; that host was not opened. No candidate adjudication, base inventory/crosswalk/canonical data or denominator changed; no raw bytes/hash claimed.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; recruitment-cycle/stage/paper/subject/topic denominator NOT FROZEN; independent review outstanding. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. Do not seal 7.0 or start 7.1 prematurely.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-288-senior-B2G7-0-KPS-cooperative-PNRD-portal.md`.

## Senior Session 287 — WBSSC and P&RD source follow-up (2026-12-07)

Continued only the Session 276-approved finite 29-candidate source scope. Rechecked Commission-hosted downstream notices for B4C-028 and B4C-029: Memo 1956 (30.10.2026) cites Special Educator Notification 1702/7002/CSSC/ESTT/2025 dated 09.09.2025; Clerk Memo 2037 and Group-D Memo 2036 (both 05.11.2026) cite the same 1st SLST(NTS) 2025 Notification 1803/7014/CSSC/ESTT/2025 dated 09.10.2025. Original notices and complete schemes remain unrecovered. For B4C-057, inspected official 114-page 3rd RLST NT 2016 tainted-candidate list; appended evidence S287-WBSSC-057-DOWNSTREAM-001 and append-only overlay. B4C-057 remains REVIEW_REQUIRED pending original notice and scheme. P&RD official notification index page 226 contains an unrelated 2012 contractual retired-employee GP Secretary/NS entry, not the target 2024–25 bulletin. Official-site searches did not locate the target bulletin or establish Azure Blob issuer control. No base inventory/crosswalk/canonical data or denominator changed; no raw bytes/hash claimed.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; recruitment-cycle/stage/paper/subject/topic denominator NOT FROZEN; independent review outstanding. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. Do not seal 7.0 or start 7.1 prematurely.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-287-senior-B2G7-0-WBSSC-PNRD-source-followup.md`.

## Senior Session 286 — WBMSC primary-source recovery attempt (2026-12-07)

Continued only the exact Session 276-approved 29-candidate manual/read-only scope, prioritising B4C-036–048. Rechecked the WBMSC issuer root (`mscwb.org` / `www.mscwb.org`), the exact frozen B4C-040 download locator, and exact candidate searches scoped to the issuer and application/document host. The issuer root and direct locator remained inaccessible to the available reader; scoped searches returned no matching first-party document. Additional third-party issuer-authored-looking copies remain discovery-only and were not promoted. No new primary evidence, source-quality upgrade, adjudication, base inventory/crosswalk change, canonical data mutation or denominator change. No source bytes/hash claimed. PR #15 remains OPEN / DRAFT / UNMERGED; branch start HEAD `3ccfe170646218e8722e438422039c8cd63c0445`; report publication begins at `cde11a4ee15aced322dc0b4feb30564408545ff7`.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; recruitment-cycle/stage/paper/subject/topic denominator NOT FROZEN; independent review outstanding. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. Do not seal 7.0 or start 7.1 prematurely.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-286-senior-B2G7-0-WBMSC-primary-source-recovery-attempt.md`.

## Session 285 correction — WBHRB historical domain attribution (2026-12-07)

Session 279 previously described `wbhealthprotal.org` as the official HRB homepage/archive. Session 285 verified the Board's issuer portal at `https://www.hrb.wb.gov.in/`, whose homepage identifies WBHRB and states “Only Official Website”. The prior `wbhealthprotal.org` issuer attribution is not substantiated and is corrected append-only; do not treat its archive/PDFs as primary evidence unless independently authenticated. This does not assert the domain is malicious. B4C-063 Pharmacist 10/2023 official original/scheme remains unrecovered and REVIEW_REQUIRED. B4C-062 GNM 7/2025 has official downstream corroboration only; original ad/full scheme/syllabus remains open. See Session 285 report addendum and evidence S285-WBHRB-003.

## Senior Session 285 — WBHRB primary portal and GNM downstream verification (2026-12-07)

Session 285 continued only within the exact Session 276-approved 29 candidate IDs. The actual issuer portal is `https://www.hrb.wb.gov.in/`; `wbhrb.in` redirects to a general exam-information site and is not the issuer portal. Official HRB Memo 278 dated 16.02.2026 confirms B4C-062's GNM 7/2025 advertisement identity/date, CBT dates and scorecard fields. Evidence S285-WBHRB-002 and append-only overlay row added. This is downstream corroboration only: original ad/full scheme/syllabus remain unresolved, so B4C-062 remains REVIEW_REQUIRED. Official HRB index evidence for B4C-064 added as a family-level observation only; B4C-064 remains unresolved. B4C-063 Pharmacist 10/2023 original ad/scheme not recovered; a different 11/2025 cycle was not substituted or added. No original bytes/hash/custody manifest claimed.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; cycle/stage/paper/subject/topic denominator NOT FROZEN; independent review outstanding. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. Do not seal 7.0 or start 7.1 prematurely.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-285-senior-B2G7-0-WBHRB-primary-portal-and-GNM-downstream-verification.md`.

## Senior Session 284 — B2G-7.0 bounded official-index search follow-up (2026-12-07)

Session 284 continued only the approved manual/read-only source scope. P&RD Secretary GP bulletin surfaced on an Azure Blob host with issuer control unverified; a third-party P&RD 27.02.2024 notification copy and third-party WBHRB GNM 7/2025 / Pharmacist 10/2023 copies are discovery-only. Three discovery-only rows appended to the source ledger; no candidate adjudication, base inventory, 35-family crosswalk, canonical data or denominator changed. No raw bytes/hash claimed. WBSSC originating notices/schemes, WBMSC originals, KPS exact source and employer-specific co-operative route remain unresolved.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; cycle/stage/paper/subject/topic denominator NOT FROZEN; independent review outstanding. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. Do not seal 7.0 or start 7.1 prematurely.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-284-senior-B2G7-0-bounded-official-index-search-followup.md`.

## Senior Session 283 — B2G-7.0 WBSSC Special Educator official downstream cross-reference (2026-12-07)

Official WBSSC downstream Memo 1956/L-11110/CSSC/ESTT/2026 dated 30.10.2026 expressly identifies Special Education Teachers recruitment under 1st SLST 2025 and cites originating Notification Memo 1702/7002/CSSC/ESTT/2025 dated 09.09.2025, plus applicable Rule 156-SE(S)/4A-40/2022 dated 21.01.2025. The official candidate portal independently lists Special Educator and NTS as separate tracks. This corroborates B4C-028 notification identity only; original notice, detailed terms, scheme/syllabus and source-byte custody remain open. B4C-028 stays REVIEW_REQUIRED.

Re-opened official WBPSC MVI Technical 18/2024 indicative notice: it confirms the Transport Department post identity but defers detailed recruitment information. Re-opened Co-operative Societies Rules 2011 Rule 105: recruitment/selection is society-specific and does not establish a universal co-operative examination. WBMSC `mscwb.org` issuer access remains unavailable; secondary copies remain discovery-only. No exact KPS source recovered.

Appended evidence row `S283-WBSSC-SPL-EDU-DOWNSTREAM-001` and append-only B4C-028 adjudication. No base inventory, family crosswalk or canonical application data changed. Original PDF bytes/hash not retained. No tests, Actions, runtime, DB/schema/canonical writes, secrets, deployment, billing, paid services, merge or PR closure. No independent review.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; recruitment-cycle/stage/paper/subject/topic denominator NOT FROZEN. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE.

Report: `docs/project-control/session-reports/SESSION-2026-12-07-283-senior-B2G7-0-WBSSC-Special-Educator-cross-reference-and-official-index-followup.md`. Continue exact Session 276-approved candidate scope, then perform bounded 35-family official-index completeness review and independent denominator reconciliation. Do not seal 7.0 or start 7.1 early.

## Senior Session 280 — B2G-7.0 WBSSC NTS official downstream cross-reference (2026-12-07)

Continued only the Session 276 owner-approved manual/read-only source scope. Commission-hosted WBSSC preliminary-interview PDFs for Clerk (Memo 2037/7052/CSSC/ESTT/2026) and Group-D (Memo 2036/7053/CSSC/ESTT/2026), both dated 05.11.2026, expressly cite the same originating 1st SLST (NTS) 2025 Notification 1803/7014/CSSC/ESTT/2025 dated 09.10.2025. This corroborates one bounded NTS notification identity with separate Clerk and Group-D post streams; do not count them as two cycles. Original notification and detailed post-wise scheme remain unresolved. Official WBSSC portal separately lists 1st SLST(SPL EDU) 2025 Special Educator; portal identity only, originating notice/scheme not inspected.

Appended three official downstream/portal evidence rows and two append-only candidate adjudications (B4C-029 and B4C-028). No raw PDF bytes or SHA-256 retained. Base 69-row inventory, 35-family crosswalk and canonical app data unchanged. Full report: SESSION-2026-12-07-280-senior-B2G7-0-WBSSC-NTS-official-cross-reference.md.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; cycle/stage/paper/subject/topic denominator NOT FROZEN. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. No tests, Actions, runtime, DB/canonical writes, secrets, deployment, billing, paid services, merge or PR closure.

## Senior Session 279 — B2G-7.0 issuer-source follow-up (2026-12-07)

Continued only the exact Session 276 owner-approved one-time/manual/read-only candidate scope. The official WBHRB archive identifies Pharmacist Grade III Advertisement R/Pharmacist Grade III/10/2023 dated 24.03.2023; the Board's official homepage notice list identifies follow-up Memo 1027/HFW-53099/22/2023-HRB dated 21.06.2024 for that same advertisement. Both linked PDF targets were inaccessible, so this corroborates cycle identity only, not detailed scheme or source-byte custody. The retrieved official HRB archive page did not list GNM 7/2025; third-party copies remain discovery-only. A third-party-hosted issuer-authored copy of WBSSC 3rd RLST NT 2016 notification identifies Memo 666/6855/CSSC/ESTT/2016 and Advertisement 01/NT/2016 (08.08.2016), but is not primary evidence. The frozen WBMSC B4C-040 issuer-domain download locator also remained inaccessible.

Appended five documentary/discovery rows and three custody-attempt rows to the Session 277 evidence ledger; appended four candidate adjudications. No base 69-row inventory, 35-family crosswalk or canonical data changed. No source bytes or hashes claimed.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; cycle/stage/paper/subject/topic denominator NOT FROZEN. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. No tests, Actions, runtime, DB/canonical writes, secrets, deployment, billing, paid services, merge or PR closure. See SESSION-2026-12-07-279-senior-B2G7-0-issuer-source-followup.md.

## Senior Session 278 — B2G-7.0 primary-source acquisition continuation (2026-12-07)

Continued only the exact Session 276 owner-approved one-time/manual/read-only 29-candidate scope. Inspected two exact official Calcutta High Court notice-repository PDFs: Bankura Judgeship Employment Notification 01-2024 (22-05-2024) and Purba Medinipur Judgeship Employment Notification 01/DRC/Purba Medinipur (30-01-2025). These establish two distinct bounded district-judgeship cycles with separate post-specific schemes under B4C-066/067; they do not establish an exhaustive court-family denominator. Also inspected the official WBSSC-hosted 3rd RLST NT 2016 downstream tainted-candidate notice (B4C-057; original scheme still unresolved) and official Co-operation Department Rules 2011 (B4C-068; framework only, employer-specific cycle unresolved).

Appended four rows to the Session 277 evidence ledger and one pending-independent-review court-cycle adjudication to the append-only overlay. The 69-row base candidate inventory, 35-family crosswalk and canonical application data were not changed. Original PDF/HTML bytes were not retained; new ledger rows explicitly state raw_bytes_retained=false and no hashes are claimed.

**Current gate:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; cycle/stage/paper/subject/topic denominator NOT FROZEN. WBMSC, WBHRB, detailed WBPSC schemes/KPS, exact P&RD bulletin host/district routes, WBSSC originating notices/scheme, co-operative employer-specific routes and source-byte custody remain open. No tests, Actions, runtime, DB/canonical writes, secrets, deployment, billing, merge or PR closure. B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE.

Full report: `docs/project-control/session-reports/SESSION-2026-12-07-278-senior-B2G7-0-primary-source-acquisition-continuation.md`.


## Senior Session 277 — approved B2G-7.0 primary-source acquisition (2026-12-06)

Owner explicitly approved the exact Session 276 source-acquisition scope. Approval record: docs/b2g/B2G-7.0_SOURCE_ACQUISITION_APPROVAL_2026-12-06.md. Session 277 began manual/read-only inspection and published a primary-source evidence ledger plus append-only candidate adjudications. Official WBPSC indicative notices establish three separate 2024 route identities (B4C-008, 011, 012), but do not establish detailed scheme/syllabus. Official WBSSC portal confirms separate Special Educator and NTS 2025 tracks; NTS official brochure/process notices confirm Clerk and Group-D streams but exact originating notification/scheme remains incomplete. Official City Civil Court Employment Notification 01-2024 establishes a bounded recruitment notification with separate Stenographer and Group-D examination schemes (B4C-056); append-only overlay recommends bounded-verified status subject to independent review. Official P&RD Rules 2004 are a framework, not a recruitment cycle. WBMSC and WBHRB exact first-party sources were not recovered in this pass; third-party copies were not promoted. Specific P&RD bulletin is hosted on an Azure Blob host whose issuer ownership was not established, so acquisition stopped under the approved boundary.

**Source-custody qualification:** original PDF/HTML bytes could not be retained in the current environment; raw_bytes_retained=false and SHA-256/file metadata remain blank for every Session 277 ledger item. Web-rendered official text was inspected, not byte-hash verified. This is partial documentary acquisition only.

**Current gate:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness not yet performed; route/cycle/stage/paper/subject/topic denominator NOT FROZEN. B2G-7.1–7.7 remain dependent; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE. No Actions, runtime, DB/canonical write, secrets, deployment, billing, paid resource, merge or PR closure.

## Senior Session 276 — B2G-7.0 source-acquisition scope preparation (2026-12-06)

Created docs/b2g/B2G-7.0_SOURCE_ACQUISITION_APPROVAL_REQUEST_2026-12-06.md and Session 276 report. The request defines a one-time, manual, read-only public issuer-source acquisition scope for 29 B4C candidates across PSC, WBSSC, P&RD/DLSC, WBMSC, courts, WBHRB, Agriculture/WBPSC and employer-specific co-operative routes. It specifies source custody, document roles, evidence metadata, explicit exclusions and a later bounded 35-family official-index completeness review. This is a request only; no external URL was opened, no document downloaded and no source bytes hashed. General approval to continue development is not interpreted as source-acquisition approval.

**Status remains:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; B2G-7.1–7.7 blocked by 7.0 entry/evidence sequence; B2G-8/9 PLANNED / NOT STARTED; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. No canonical data, DB, Actions, runtime, secrets, deployment, billing, paid resource, merge or production change. Next: obtain explicit owner decision on the exact request; do not retrieve sources before approval. See Session 276.

## Senior Session 275 — B2G-7.0 route-population and denominator diagnostic (2026-12-06)

Published `docs/b2g/B2G-7.0_ROUTE_POPULATION_AND_DENOMINATOR_DIAGNOSTIC_2026-12-06.md` and Session 275 report. Re-parsed the 69-row B4C inventory: 30 bounded verified recruitment claims, 16 review-required recruitment candidates, 3 indicative notices, 3 recruitment-family/recruitment leads, 6 unresolved family leads, and separate eligibility, limited-departmental, promotion, framework, lineage and draft populations. These are candidate classifications, not a cycle denominator. The 35-family crosswalk is presence-only; 35/35 family source_url values remain null, F1 topics remain 0/35, and cycle arrays remain empty. B2G-7.0 ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN. No source acquisition, tests/runtime, Actions, canonical data, DB, secrets, deployment, billing, paid resource, merge or production change. Next: bounded repository-only adjudication and prepare a separately approved exact source-acquisition scope. See Session 275.

## Senior Session 274 — B2G-7/8/9 and M5 R0 roadmap publication (2026-12-06)

Published `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md` and Session 274 report. The plan decomposes B2G-7.0–7.7 (official syllabus evidence), B2G-8.0–8.6 (PWA/offline), B2G-9.0–9.6 (integrated Jobs QA) and M5 R0.1–R0.7 (controls/reproducibility). It preserves the existing M5 R0–R11 blueprint and all approval gates.

**Status remains:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; B2G-8/9 PLANNED / NOT STARTED; M5 R0 continuous / not fully complete; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. No external acquisition, runtime, Actions, DB, canonical mutation, secrets, deployment, billing, paid resource, merge or production change. Next: continue repository-only B2G-7.0 candidate/route adjudication and cycle-denominator reconciliation. See Session 274 report.

## Session 273 addendum — candidate source adjudication overlay

Published `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv` (9 grouped adjudication rows). It preserves B4C-006 while marking the April 2025 WBCS two-paper PDF superseded/cancelled and identifies Gazette 695 + PSC Notice 2 as governing; separates the Misc 13/2024 recruitment-ad URL from its scheme PDF; and classifies shared portal/document locators as multi-cycle bundles/frameworks rather than duplicate cycles. No canonical data changed. B2G-7.0 entry gate remains NOT MET.

## Senior Session 273 — existing syllabus evidence inventory (2026-12-06)

Created `docs/b2g/B2G-7.0_EXISTING_SYLLABUS_EVIDENCE_INVENTORY_2026-12-06.md`. Audited the 69 B4C rows, all 35 family mappings, F1 topic register, B5 21-row starter, historical Sessions 95/100–120/132/136/196, tracked repository tree and retained M3 notices. 21 families have at least one verified bounded recruitment candidate; 9 have review-required-only recruitment evidence; 3 have unresolved/unverified recruitment leads; 2 are represented only by eligibility-test candidates. These are inventory classifications, not completeness claims.

**Material defect:** B4C-006 WBCS 2025 cites the April 2025 two-paper scheme later cancelled by PSC Notice 1; Gazette Notification 695 and PSC Notice 2 govern WBCS 2025. Preserve the historical row and add an append-only supersession adjudication before denominator use. B4C-016 recruitment-ad locator differs from the separate Session 95 syllabus PDF locator.

Retained raw source bytes are sparse: WBCSC 27th SET 2025 notice + extracted text (eligibility test) and WBSSC Rules 2025 Gazette + extracted text (framework, not cycle syllabus). Misc Services 13/2024, Forest 2018 and Fire Operator 2018 have detailed historical inspection records but raw PDFs are not retained in this repo. Most other sources remain report-only or provenance-qualified third-party copies. F1 topic register remains 0/35; cycle arrays remain empty. B4/R4 PARTIAL; B5/R5 OPEN; B2G-7.0 ENTRY GATE NOT MET. No external acquisition, tests/runtime, Actions, DB, canonical mutation, secrets, deployment, billing or paid resource.

**Next:** publish B4C append-only adjudication overlay (especially WBCS 2025 supersession and separate recruitment/syllabus URLs), adjudicate route populations and review-required/unverified candidates, then build source-backed cycle/stage/paper/subject/topic denominator. No detailed B2G-7 plan until denominator is reviewable.

Repository: `eduapexia-hub/apexia`; branch `senior/b2g-1-data-foundation-2026-12-01`; PR #15 OPEN/DRAFT/UNMERGED. B2G-5 qualified offline-only seal unchanged; B2G-6 documentary strategy remains owner-approved with qualifications; B2F G-11 DEFERRED/OPEN/NOT SEALED; M5 NOT ACCEPTED; separate M6 CLOSED/NOT ELIGIBLE.


## Senior Session 272 — B4/R4 cycle-candidate consolidation (2026-12-06)

Created 69-row deduplicated candidate register B4C-001…B4C-069 from Sessions 100–120 (+ Session 95 citation), plus a synthesis report. Structural generation check: 69 rows, 69 unique IDs, 12 columns and allowed evidence/status enums. Dispositions: 34 bounded claims VERIFIED, 26 REVIEW_REQUIRED, 9 UNVERIFIED. These are not 69 verified cycles and not the cycle denominator: framework, draft, related-lineage and unresolved family leads remain separate. Third-party issuer-document mirrors are not promoted to first-party primary evidence. B4/R4 remains PARTIAL; B5/R5 OPEN; B2G-7.0 entry gate NOT MET. Next: crosswalk candidates against all 35 exam families, resolve duplicates/lineage and framework-vs-cycle populations, inventory already-held syllabus evidence, then construct source-backed stage/paper denominator. No external retrieval/source acquisition, runtime, Actions, DB, secrets, deployment, billing or canonical mutation.

## Senior Session 271 — B2G-7.0 readiness and owner direction (2026-12-06)

Owner approved proceeding with the proposals. D-B2G-020 records acceptance of the B2G-6 documentary strategy direction with qualifications and continuation into B2G-7 readiness only; no source acquisition or runtime is authorized. B2G-6 is not runtime-ready; independent senior review remains unavailable.

**B2G-7.0: IN PROGRESS / ENTRY GATE NOT MET.** Recovered original B5 CSV (21 rows; SHA-1 10fa57a99d4c848bc3882f5931a0036947b1cc12) and triaged every row as academic curriculum/programme/course-index/revision-delta discovery, not a verified recruitment-exam syllabus. Current public/data/jobs/exams.json contains 35 family records; family count is not the recruitment-cycle denominator. B4/R4 remains PARTIAL; B5/R5 OPEN. Cycle/stage/paper/topic denominator and verified lead mapping remain UNKNOWN. Read the B2G-7.0 readiness report and Session 271.

**Next:** reconcile B4 official cycle records; map employers/conducting authorities/posts and exact exam cycles; inventory cycle-specific syllabus evidence already held; freeze denominator; then author detailed B2G-7 plan. Separate explicit approval required before any external source acquisition.

**Repository:** eduapexia-hub/apexia · branch senior/b2g-1-data-foundation-2026-12-01 · PR #15 OPEN/DRAFT/UNMERGED. Session 271 began at ff2893100d993e33017b277129ff39c88e88ea4c; documentation/control changes only. B2F G-11 DEFERRED/OPEN/NOT SEALED; M5 NOT ACCEPTED; separate M6 CLOSED/NOT ELIGIBLE. Strict $0/no-runtime/production boundaries preserved.

## Senior Session 270 — B2G-6.8 internal strategy review and B2G-7 handoff (2026-12-06)
B2G-6.8 is **COMPLETE WITH QUALIFICATIONS — INTERNAL DOCUMENTARY CONSISTENCY REVIEW**. Deliverable: `docs/b2g/B2G-6.8_STRATEGY_ACCEPTANCE_AND_B2G7_HANDOFF_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-270-senior-B2G6-8-strategy-acceptance-and-B2G7-handoff.md`. B2G-6.1–6.7 deliverables and constraints reconciled. Overall B2G-6 is READY FOR OWNER DESIGN REVIEW WITH QUALIFICATIONS, NOT OWNER-ACCEPTED and NOT RUNTIME-READY. No independent senior review available; owner design acceptance pending. B2G-7 readiness 7.0 is BLOCKED pending M5 B5/R5 source/denominator reconciliation, exact 21-lead register disposition, syllabus denominator/schema, detailed plan and separate source-acquisition approval. No syllabus collection, runtime, network, Actions, account, DB or billing action. **Next: owner review of B2G-6 documentary strategy; then resolve B2G-7 entry blockers.** PR #15 OPEN/DRAFT/UNMERGED; all strict $0/no-runtime constraints remain.

## Senior Session 269 — B2G-6.7 operating model and decision package (2026-12-06)
B2G-6.7 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY DECISION PACKAGE ONLY; OWNER DESIGN ACCEPTANCE PENDING**. Deliverable: `docs/b2g/B2G-6.7_OPERATING_MODEL_AND_DECISION_PACKAGE_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-269-senior-B2G6-7-operating-model-and-decision-package.md`. Compared manual intake, static evidence packages, external capture, future on-demand and scheduled polling. Recommendation: manual owner-reviewed evidence intake with static versioned evidence packages; acquisition separately permissioned; no scheduled polling, Actions, Worker/Cron or automated publication. Lifecycle, roles, failure/rollback, retention/privacy, manual monitoring, $0 and approval gates documented. No option implemented or activated. Owner design acceptance pending; this is not runtime approval. **Next: B2G-6.8 exact-scope strategy acceptance and B2G-7 handoff.** PR #15 OPEN/DRAFT/UNMERGED; all no-runtime boundaries remain.

## Senior Session 268 — B2G-6.6 offline zero-cost feasibility model (2026-12-06)
B2G-6.6 is **COMPLETE WITH QUALIFICATIONS — OFFLINE FEASIBILITY MODEL ONLY; ACCOUNT HEADROOM UNKNOWN**. Deliverable: `docs/b2g/B2G-6.6_ZERO_COST_FEASIBILITY_AND_WORKLOAD_ENVELOPE_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-268-senior-B2G6-6-zero-cost-feasibility-and-workload-envelope.md`. Defines source-route/cadence/page/detail/retry/byte/retention/review variables and workload formulas; includes hypothetical sensitivity examples clearly not forecasts; distinguishes daily quotas from per-invocation CPU/subrequest/connection ceilings; reuses the dated B2G-5.7 public quota matrix; compares manual, static snapshot, external capture and future runtime options. Actual source denominator, payload, CPU, account usage and headroom remain UNKNOWN. No account access, provisioning, payment method, Actions, network, runtime, DB or billing action. **Strict $0 feasibility NOT ESTABLISHED. Next: B2G-6.7 decision package.** PR #15 OPEN/DRAFT/UNMERGED; all no-runtime constraints remain.

## Senior Session 267 — B2G-6.5 documentary threat model (2026-12-06)
B2G-6.5 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY THREAT MODEL ONLY**. Deliverable: `docs/b2g/B2G-6.5_THREAT_MODEL_AND_ABUSE_CASE_REVIEW_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-267-senior-B2G6-5-threat-model-and-abuse-case-review.md`. Threat register covers SSRF/DNS rebinding, redirect and URL parsing abuse, shared-tenant escape, source impersonation/compromise, hostile HTML/PDF and prompt injection, archive poisoning, duplicate laundering, timestamps/hash integrity, resource/rate exhaustion, credentials/privacy, canonical pollution, reviewer/audit failure, partial persistence, workflow execution and cost/quota exposure. Existing offline helpers and documentary controls are distinguished from missing runtime enforcement. No tests, source/network/archive access, Actions/runtime, DB/secrets/deployment/billing or paid resources. P0 transport, source identity and durable publication risks remain open. **Next: B2G-6.6 zero-cost feasibility and workload envelope.** PR #15 OPEN/DRAFT/UNMERGED; strict $0/no-runtime restrictions remain.

## Senior Session 266 — B2G-6.4 documentary evidence model (2026-12-06)
B2G-6.4 is **COMPLETE WITH QUALIFICATIONS — DOCUMENTARY EVIDENCE MODEL ONLY**. Deliverable: `docs/b2g/B2G-6.4_INDEPENDENT_CORROBORATION_AND_EVIDENCE_MODEL_2026-12-06.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-266-senior-B2G6-4-independent-corroboration-and-evidence-model.md`. Defines claim-level primary/secondary/archive source classes; publisher ownership vs upstream syndication independence; duplicate/dependent-source treatment; publication/effective/capture/archive/check/review timestamps; source-version/content-hash/record-hash semantics; stale, unavailable, superseded and withdrawn states; conflict matrix and append-only human adjudication. No real source or publisher adjudicated, no retrieval/archive request, no automated scoring/matching, no host admission/allowlist, no canonical mutation. Tests NOT RUN; offline cases proposed only. **Next: B2G-6.5 threat model and abuse-case review.** PR #15 remains OPEN/DRAFT/UNMERGED; branch `senior/b2g-1-data-foundation-2026-12-01`; strict $0/no Actions/network/runtime/DB/secrets/deployment/billing/paid-resource limits remain. B2G-5 remains owner-accepted qualified offline-only; B2F G-11 deferred/open/not sealed; M5 NOT ACCEPTED; separate M6 CLOSED / NOT ELIGIBLE.

## Senior Session 261 — full M5 completion roadmap established (2026-12-06)
Owner-requested blueprint stored at `docs/project-control/M5_COMPLETION_AND_M6_START_BLUEPRINT_2026-12-06.md`; Session 261 report indexed. This is a roadmap/control artifact only. Current checkpoint remains Session 260: B2G-5 owner-accepted SEALED WITH QUALIFICATIONS (offline-only); B2G-6 next NOT STARTED/read-only strategy; B2G-7 syllabus handoff, B2G-8 PWA/offline, B2G-9 final Jobs QA named future packages; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE until explicit M5 owner acceptance. Blueprint maps M5 R0–R11 with dependency/exit criteria and marks detailed downstream decomposition as planned, not authorized. No app/canonical/DB/runtime/deployment/billing/Actions/merge/production changes.

## Senior Session 260 — Owner-approved B2G-5 offline-only qualified seal (2026-12-06)

**Owner decision:** Option A approved; D-B2G-019 recorded in `DECISIONS.md`. B2G-5 is **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS** for offline-only reusable contracts, prototypes, tests and feasibility documentation. Scheduled Worker/Cron/network runtime is excluded from G5 and remains under the M5 v2 M6/M7 boundary.

**Repository:** `eduapexia-hub/apexia` · **Branch:** `senior/b2g-1-data-foundation-2026-12-01` · **PR #15:** OPEN / DRAFT / UNMERGED. Exact tested candidate `21ec9003344850449e4404916c446fd9609caae4`; Actions run 47633450799 / run 112 SUCCESS; 77/77 Python tests; configured acceptance workflow PASS; generated output `e392d16c78b32fd992b85df31c332db44a3fb42c`; artifact 15981016179.

The complete post-test diff was inspected: changes are limited to project-control/session documentation and the expected generated Life static outputs; no application source, canonical data or protected snapshot input changed. B2G-5.1 CLOSED with owner-approved offline-only boundary; 5.2/5.4 PASS offline; 5.8 OWNER-ACCEPTED. 5.3 transport, 5.5 live DB atomicity/recovery, 5.6 auth/durable audit/publication integration, 5.7 account headroom and independent review remain carry-forward qualifications.

**Next:** B2G-6 Watchdog Tier 2 — walled-host/corroboration strategy (distinct from M6). Handover plan: `docs/b2g/B2G-6_TIER2_WALLED_HOST_CORROBORATION_STRATEGY.md`. Start read-only inventory/design only. GitHub Actions remains prohibited for Tier 2 unless separately changed by owner; no network/runtime, Worker/Cron, live DB, secrets, deployment, billing or paid service. M5 remains NOT ACCEPTED; separate M6 CLOSED / NOT ELIGIBLE until explicit M5 owner acceptance. B2F G-11 remains DEFERRED.

**Report:** [Session 260](session-reports/SESSION-2026-12-06-260-owner-approval-b2g5-offline-qualified-seal-and-b2g6-handover.md).

## Senior Session 259 — B2G-5.6 correction review state preservation (2026-12-06)

**Repository:** `eduapexia-hub/apexia` · **Branch:** `senior/b2g-1-data-foundation-2026-12-01` · **PR #15:** OPEN / DRAFT / UNMERGED. Starting SHA: `996d9e79219c46699ab8ebe7b4ead9ae5f05048b`. Exact tested candidate: `21ec9003344850449e4404916c446fd9609caae4`; generated-output commit: `e392d16c78b32fd992b85df31c332db44a3fb42c`.

Added a regression asserting that a correction hash equal to the currently published revision is rejected and that every rejected correction leaves `pending_revision_hash` unset. No production code changed in this follow-up.

GitHub Actions run **47633450799 / run 112 SUCCESS** on the exact candidate: **77/77 B2G-5 Python tests**, all configured syntax/regression/integration checks PASS; 688 expected/generated/sitemap routes; seven notice fragments; 13,843 internal links with zero broken/missing; ten frozen snapshot artifact hashes unchanged. Artifact `15981016179`, SHA-256 `f10cd0662ba537e243bd3188051fd86ab6559f5a22547c3aed83bc96ca14bb0a`.

B2G-5 remains **IN PROGRESS / OFFLINE-ONLY / NOT SEALED**. 5.1 scope conflict, 5.3 production transport safety, 5.5 database atomicity/durable recovery, 5.7 account headroom and 5.8 broader integration/owner acceptance remain open. No live runtime, database, secrets, deployment, billing, paid service or merge. B2F G-11 remains deferred; M5 is not accepted; B2G-6/M6 not started. See Session 259 report.

## Senior Session 258 — B2G-5.6 canonical review revision hash hardening (2026-12-06)

**Repository:** `eduapexia-hub/apexia` · **Branch:** `senior/b2g-1-data-foundation-2026-12-01` · **PR #15:** OPEN / DRAFT / UNMERGED. Exact tested application candidate: `212b94f206c07c0e47534ce5e5444388c596819f`; generated-output commit: `b31858bf1ad1d1eb514a2d45fc6f238169889cd5`.

The review lifecycle now requires canonical lowercase 64-hex SHA-256 for both initial published revisions and proposed corrections. Adversarial fixtures cover short, overlong, uppercase, whitespace-padded and non-hex values; deterministic digests cover valid paths. Implementation `a2c16ce67d68f75828afdd208080887404c591fa`; exact candidate `212b94f206c07c0e47534ce5e5444388c596819f`.

GitHub Actions run **47632844948 / run 111 SUCCESS** on that exact SHA: **77/77 B2G-5 Python tests**, syntax and configured B2G-4.6 acceptance/regression checks PASS; 688 expected/generated/sitemap routes; seven notice fragments; 13,843 internal links with zero broken/missing; ten frozen snapshot artifact hashes unchanged. Generated Life output commit: `b31858bf1ad1d1eb514a2d45fc6f238169889cd5`. See the Session 258 report and updated session log, roadmap, acceptance gates, evidence index, work register and archive index. Artifact `15980696126`, SHA-256 `a0085866cdc036e105e98f7e2f401bcbbafc73e0a51f1bdf79e608d86b467e1a`.

Run 109 (47629021062) had passed 76 tests but failed only at its generated-output push because it checked out an older branch commit. Run 111 is the exact-head successful validation. See Session 258 report.

B2G-5 remains **IN PROGRESS / OFFLINE-ONLY / NOT SEALED**. 5.1 scope conflict (B2G-0 Worker/Cron vs M5 v2 M6/M7 boundary) remains unresolved; 5.3 is not production-safe; 5.5 whole-batch database atomicity/durable recovery are unproven; 5.7 account/workload headroom is not established; 5.8 broader integration and owner acceptance remain open. No network polling, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid service or merge. B2G-4 remains owner-accepted/sealed with qualifications; B2F G-11 deferred; M5 not accepted; B2G-6/M6 not started.

## Session 257 — capture response hash contract hardening (2026-12-06)

Candidate `b673766edd51b823ceeba2acb3dfd2a288bdfbab`; implementation `1f96b99cd31a9735c6672fb826245fd67f07b402`. Public capture_identity now requires response_hash to be canonical lowercase 64-hex SHA-256, consistent with existing source_capture record adapter. Tests use real deterministic digest fixtures and reject malformed strings. Actions run 47629021062 (run 109) pending at report time. Report: `docs/project-control/session-reports/SESSION-2026-12-06-257-senior-B2G5-capture-response-hash-hardening.md`.

B2G-5 remains IN PROGRESS/offline-only; B2G-4 owner-accepted/sealed with qualifications; B2F G-11 deferred; M5 not accepted; G6/M6 not started. No live source transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid service or merge.

## Session 256 — batch revision hash contract hardening (2026-12-06)

Candidate `37189e4491dd8bb0781daac8e6f96967a5576eb6`; implementation `946702647df1ab8aaeb652710f0c7ea857ab4400`. Batch manifest requires revision_hash to be canonical lowercase 64-hex SHA-256; deterministic hash fixtures and malformed hash rejection. Actions run 47628914840 (run 107), exact SHA: B2G-5 offline test step PASS; all validation through generated output PASS; overall workflow FAILED only final generated-output push due non-fast-forward. No force-push. Report: `docs/project-control/session-reports/SESSION-2026-12-06-256-senior-B2G5-batch-revision-hash-contract-hardening.md`.

B2G-5 remains IN PROGRESS/offline-only; B2G-4 owner-accepted/sealed with qualifications; B2F G-11 deferred; M5 not accepted; G6/M6 not started. No live source transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid service or merge.

## Session 256 — batch revision hash contract hardening (2026-12-06)

Candidate `37189e4491dd8bb0781daac8e6f96967a5576eb6`; implementation `946702647df1ab8aaeb652710f0c7ea857ab4400`. Batch manifest now requires each revision_hash to be canonical lowercase 64-hex SHA-256; fixtures use real deterministic hashes and tests reject short, uppercase, whitespace and nonhex values. Actions run 47628914840 (run 107) in progress at report time. Report: `docs/project-control/session-reports/SESSION-2026-12-06-256-senior-B2G5-batch-revision-hash-contract-hardening.md`.

B2G-5 remains IN PROGRESS/offline-only; B2G-4 owner-accepted/sealed with qualifications; B2F G-11 deferred; M5 not accepted; G6/M6 not started. No live source transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid service or merge.

## Session 255 — snapshot hash contract hardening (2026-12-06)

New code/test candidate `81ac4a370ce7e355575247a2f38d9d193d89164e`; implementation commit `07e009942e509c5b48e45d2e514134f32ad568f0`. Snapshot diff now requires `card_sha256` to be exactly 64 lowercase hexadecimal characters rather than any nonempty string; tests use real deterministic digest fixtures and reject malformed hashes. Actions run 47628509444 (run 105) pending at report time; exact result not yet confirmed. Report: `docs/project-control/session-reports/SESSION-2026-12-06-255-senior-B2G5-snapshot-hash-contract-hardening.md`.

B2G-5 remains IN PROGRESS/offline-only. B2G-4 owner-accepted/sealed with qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; G6/M6 not started. No live source transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid services or merge.

## Session 254 — correction rejection lifecycle preservation (2026-12-06)

Latest code/test candidate: `edc14e80727f090969ae9bce6205e43dcc2544ea`; implementation commit `e0d9f297a29bf1c653608dc2c81df6c4d941601b`. Added distinct CORRECTION_REJECTED so rejected corrections retain a clear state while prior published revision remains current; pending proposed revision is cleared, and a new correction can be reviewed. Actions run 47628345668 (run 103) exact SHA: Python test step PASS; all acceptance checks through generated output PASS; overall workflow FAILED only at final generated-output push (non-fast-forward/fetch-first race). Artifact 15979060620, SHA-256 e70d36290a0dc369f0d15bf19f355f60bab7bd9f4eccf8d2ab247fe6f4134c61. No force-push. Report: `docs/project-control/session-reports/SESSION-2026-12-06-254-senior-B2G5-correction-rejection-state-preservation.md`.

B2G-5 remains IN PROGRESS/offline-only. B2G-4 owner-accepted/sealed with qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; G6/M6 not started. No live source transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid services or merge.

## Session 254 — correction rejection lifecycle preservation (2026-12-06)

Latest code/test candidate: `edc14e80727f090969ae9bce6205e43dcc2544ea`; implementation commit `e0d9f297a29bf1c653608dc2c81df6c4d941601b`. Added dedicated CORRECTION_REJECTED state so rejected proposed revisions no longer obscure prior published state; old revision hash preserved, pending revision cleared, fresh correction review remains possible. Exact-head Actions run 47628345668 (run 103) IN_PROGRESS at record time; test result pending. Do not claim PASS until completed. Report 254: `docs/project-control/session-reports/SESSION-2026-12-06-254-senior-B2G5-correction-rejection-state-preservation.md`.

B2G-5 remains IN PROGRESS/offline-only. B2G-4 owner-accepted/sealed with qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; G6/M6 not started. No live source transport, Worker/Cron, DB/schema/write, secrets, deployment, billing, paid services, merge or force-push.



## Session 252 — batch-ledger API boundary hardening (2026-12-06)

Added stable batch-ID and strict fault-injection argument validation to the offline B2G-5.5 ledger; adversarial tests cover malformed/unhashable commit/state keys, recovery interruption key and non-boolean crash flag. Code commit `f2120129f54d1c2d846c849c4c7b27d42589472c`; test/current head `88deeb2111ca65832f079fe5b2693c0550307f91`. **New tests and full acceptance are NOT YET RUN / NOT VERIFIED**; Actions push-run lookup returned none at last check. Session report 252 indexed. No live persistence/runtime. B2G-5.5 remains offline-only; whole-batch DB atomicity and durable recovery remain open.


## Session 251 final exact-head acceptance — run 98

Actions run 47577660903 on exact candidate 92b051bbbcbf2899dad7fd1a9c46be78b06568a5 completed SUCCESS: 75/75 Python tests and all full B2G-4.6 acceptance steps PASS, including generated-output push. Generated output dc66e9a65fec5ab5bad2ef1ac21ad165ff06f48f; artifact 15956966989. This candidate includes the six-layer nested-encoding traversal regression and bounded residual-escape rejection. PR #15 remains OPEN/DRAFT/UNMERGED. No runtime, actual transport, live DB, secret, deployment or billing.


## Session 251 follow-up — deeper nested-encoding guard

Extended the path policy to reject residual percent-encoded octets after five bounded decode rounds, preventing a deeper nested encoding from surviving the decoder limit. Added a six-layer nested dot-segment regression for both requested URLs and configured prefixes. Candidate 4461fa0609b91992b60b987a867d46db3a01f851: Python 75/75 PASS and all validation steps passed in Actions run 47577387231; overall run FAILED only at the generated-output push because the branch advanced concurrently. Do not count run 97 as a full workflow pass. Run 95 remains the latest full SUCCESS; no force-push.


## Session 251 — multiply encoded traversal policy regression

The offline transport policy now repeatedly decodes source path prefixes and requested paths (bounded) before rejecting dot segments, backslashes and residual encoded slash/backslash markers. Adversarial tests include double-encoded traversal/separator/backslash cases. Actions run 47577027460 on exact candidate f585de57d72af9937770db1b1d6f71b1685db77c completed SUCCESS: 75/75 Python tests and full B2G-4.6 acceptance PASS; generated output 582e1981b127cf71e030394914a12ae8e0c25366; artifact 15956651171. Offline policy only; no real transport or production SSRF defense.


## Session 250 — exact revision-bound review/publication acceptance

The review lifecycle and offline vertical-slice tests now assert that approval events carry the exact approved revision hash, publication events carry the same hash, correction review/approval/publication bind to the proposed corrected revision, and rejected correction preserves the previous published revision. Actions run 47576704621 on exact candidate 71990f4227372f33162af0111cc81643931798d8 completed SUCCESS: 75/75 Python tests and full B2G-4.6 workflow PASS; generated-output commit 02bba010d17fa3087e9bf9f7e3925e8a67db76e1; artifact 15956239275. PR #15 remains OPEN/DRAFT/UNMERGED. This is offline/in-memory only; authentication, durable evidence/audit and publication integration remain open.
# Current Project State — verified Session 251 handover (2026-12-06)

**B2G-4:** OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; all five limitations retained.  
**B2G-5:** IN PROGRESS — offline contracts, policy checks, simulations and vertical-slice tests only. No scheduled runtime or live persistence.  
**PR #15:** OPEN / DRAFT / UNMERGED. Latest exact tested candidate `92b051bbbcbf2899dad7fd1a9c46be78b06568a5`; latest generated-output commit `dc66e9a65fec5ab5bad2ef1ac21ad165ff06f48f`. Verify live PR head before next edit.  
**B2F G-11:** DEFERRED / OPEN / NOT SEALED. **M5:** NOT ACCEPTED. **G6/M6:** NOT STARTED.

| Gate | Current disposition |
|---|---|
| 5.1 Scope/architecture | IN PROGRESS; owner direction unresolved; runtime BLOCKED |
| 5.2 Identity/provenance/completeness | Offline contract implemented; adapts existing M5 capture record; family-reader terminal states map fail-closed |
| 5.3 Secure transport | Offline URL/redirect policy hardened + threat model; no actual transport; NOT PRODUCTION SAFE |
| 5.4 Snapshot diff | Hardened offline prototype; incomplete fail-closed; missing candidate only |
| 5.5 Batch manifest/recovery | In-memory model; 32-worker same-process concurrency passes. Existing persister fake-REST failure simulation confirms per-row retry but partial Stage1/Stage2 writes; whole-batch atomicity NOT PROVEN |
| 5.6 Human review lifecycle | In-memory state machine; timezone-aware audit/evidence validation; exact revision binding for approval/publication/correction; no actor authentication/storage/publishing integration |
| 5.7 Zero-cost feasibility | Published-limits matrix recorded; account headroom NOT ESTABLISHED |
| 5.8 End-to-end integration | Reuses M5 source_capture, family_reader and Stage 1/Stage 2; ITEMS/EMPTY/PARTIAL/MALFORMED mapped distinctly; incomplete paths fail closed; crash recovery/replay and capture-linked review evidence tested; 75-test exact-SHA acceptance PASS; multiply encoded traversal cases hardened; broader integration/seal open |

**Latest combined acceptance:** GitHub Actions run `47577660903` (run 98) SUCCESS on exact candidate `92b051bbbcbf2899dad7fd1a9c46be78b06568a5`: 75/75 offline Python tests and all full B2G-4.6 acceptance steps PASS; generated-output push `dc66e9a65fec5ab5bad2ef1ac21ad165ff06f48f`; artifact `15956966989`. Run 97's non-fast-forward push failure was superseded by this successful stabilized rerun. The suite includes fake-REST persistence failure/retry, same-process concurrency, source_capture and family_reader suites. Latest successful generated-output push is `dc66e9a65fec5ab5bad2ef1ac21ad165ff06f48f`; artifact `15956966989`. Fourteen successful exact-SHA acceptance runs observed (47572825137, 47573230257, 47573556142, 47573804016, 47574165059, 47574501264, 47574816241, 47575104888, 47575522035, 47575898265, 47576342976, 47576704621, 47577027460, 47577660903). Run 97 (47577387231) passed all tests/validation but its generated-output push failed non-fast-forward; run 96 (47577361717) was cancelled. No force-push. Cross-run reproducibility beyond these observations remains unproven. Cross-run reproducibility beyond these observations remains unproven.

**Safety:** $0 budget; no paid services/billing/payment method/paid compute. No source network polling, DNS/socket/HTTP, Worker/Cron activation, live DB/schema/SQL/write, secrets, deployment, PR merge or production change. Continue offline-only. Owner scope direction, whole-batch transaction proof, real transport security, authenticated/durable review and account headroom are separate blockers.

---













## Session 244 validation addendum — Actions run 47567825180 (2026-12-06)

The exact-candidate B2G-4.6 acceptance workflow ran after the Python B2G-5 tests were added. New transport-policy and snapshot-diff unittest step: **SUCCESS**. Existing acceptance steps through B2G-4.2–4.6, Node regressions, Jobs→Life generation, domain/accessibility, feeds, 13,843 internal links, 688 route reconciliation, frozen canonical inputs and diff check all completed SUCCESS. Artifact 15953091620 uploaded.

Overall workflow failed only at its final generated-output commit/push: remote branch advanced concurrently and Git rejected the push non-fast-forward. Runner output changed 3 generated Life files; remote output was not updated by this run. Do not force-push. Reconcile current branch head and generated build date before deciding whether those three files are expected/stale. Session 244 report and acceptance gates updated.

## Senior Session 244 — B2G-5 exact-candidate test integration (2026-12-06)

Repository records confirm B2G-4.6 technical PASS and overall B2G-4 owner-accepted/sealed with qualifications (Sessions 238–239); no 4.6 reopen. Added Python unittest step for `app.jobs._tests.m5.test_transport_policy` and `test_snapshot_diff` to existing `.github/workflows/b2g42-acceptance.yml`. Commit `18ef99a4ecf3e3d895815214880e0ac9aaa04358`. Actions run lookup for push event returned empty; tests NOT CONFIRMED RUN / NOT PASS. Session report: `docs/project-control/session-reports/SESSION-2026-12-06-244-senior-B2G5-exact-candidate-test-integration.md`.

Next: recheck Actions and inspect Python step logs; if absent, owner-run exact unittest command or dispatch workflow; fix failures, then continue source identity and transactional batch/recovery. Scope conflict and free-tier feasibility still unresolved; live runtime blocked. B2G-4 sealed with qualifications; B2F G-11 deferred/open/not sealed.

## Senior Session 243 — B2G-5 pure snapshot-diff prototype (2026-12-06)

Added `app/jobs/_watch/snapshot_diff.py` and `app/jobs/_tests/m5/test_snapshot_diff.py` for deterministic complete-snapshot comparison. It emits baseline/unchanged/changed/first-seen/missing-from-complete candidates; incomplete current polls produce no item events; duplicate/invalid identity and complete-state inconsistencies fail closed. Tests NOT RUN. Session report indexed: `docs/project-control/session-reports/SESSION-2026-12-06-243-senior-B2G5-snapshot-diff-engine-prototype.md`.

Next: run combined offline tests in a verified disposable checkout, inspect exact branch diff and fix any issues; continue source identity mapping and batch recovery design. No runtime or persistence integration. B2G-0 Worker/Cron vs M5 v2/M6 scope conflict remains unresolved; free-tier workload/account headroom NOT ESTABLISHED. B2G-4 owner-accepted sealed with qualifications; B2F G-11 deferred/open/not sealed.

## Senior Session 242 — B2G-5 offline transport policy prototype (2026-12-06)

B2G-5 remains IN PROGRESS / DESIGN REVIEW; no runtime implementation or test PASS claimed. Added `app/jobs/_watch/transport_policy.py` and adversarial fixtures `app/jobs/_tests/m5/test_transport_policy.py` for offline HTTPS/source-host/path/redirect/DNS-address/MIME/body-size policy validation. Tests are NOT RUN. This is not a network transport; connection-time DNS pinning, peer validation, streamed/decompressed bounds, TLS/proxy, robots and rate enforcement remain absent. Session report indexed: `docs/project-control/session-reports/SESSION-2026-12-06-242-senior-B2G5-offline-transport-policy-prototype.md`.

Next: run exact-candidate Python unittest in disposable checkout, review and fix evidence; then implement pure deterministic snapshot diff + adversarial fixtures. B2G-0 Worker/Cron vs M5 v2/M6 scope conflict remains unresolved; free-tier workload/account headroom NOT ESTABLISHED. No source network, DB/schema/write, secret, Worker/Cron, deployment, Actions dispatch, billing or paid resource. B2G-4 remains owner-accepted sealed with qualifications; B2F G-11 deferred/open/not sealed.

## Senior Session 241 — B2G-5 security/diff/review design advanced (2026-12-06)

B2G-5 architecture review now specifies a mandatory shared HTTPS-only, source-allowlisted, SSRF/DNS-rebinding-resistant fetch boundary; stable source/item/revision/capture identity layers; explicit poll states; safe snapshot diff semantics; append-only observation/review/publication lifecycle; and a batch manifest/commit/replay contract. Exact source review found capture origin validation does not block private IPs or DNS rebinding; generic injected fetchers do not enforce a shared transport boundary; some response paths lack byte/MIME bounds; and the persistence adapter accepts any HTTPS Supabase destination for its service-role key. The source review was static; no tests or network calls were run.

B2G-5 remains IN PROGRESS / DESIGN REVIEW; runtime blocked. B2G-0 Worker/Cron vs M5 v2 M6/M7 scope conflict unresolved; free-tier workload/account headroom NOT ESTABLISHED. No code, tests, DB, resources, secrets, Actions, deployment or billing changes. Architecture: `docs/b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-241-senior-B2G5-fetch-security-diff-and-review-contract.md`.

## Senior Session 240 — B2G-5 Watchdog Tier 1 architecture/security/zero-cost review (2026-12-06)

**B2G-5: IN PROGRESS — ARCHITECTURE REVIEW ONLY; RUNTIME IMPLEMENTATION BLOCKED.** Reviewed all 14 `app/jobs/_watch/` modules, key M5 tests, M5 v2 baseline, Stage 1/2 persistence proposal, validation-only migration and B2G-0 blueprint. Existing reader stack is substantial; reuse it. The current server-only persistence adapter makes sequential REST requests and cannot guarantee atomicity across a complete batch. Its validation migration is not production-state proof. Some capture probes have bounded safeguards, but transport/SSRF/redirect/response limits are not a uniform shared contract.

**Scope conflict:** B2G-0 describes Tier 1 Worker/Cron, while `docs/m5/M5_BASELINE.md` says scheduling/Worker/Cron are outside M5 v2 and belong to M6/M7; the Stage 1/2 proposal also excludes scheduling, lifecycle, dedupe, correction/supersession and auto-publishing. Do not implement scheduled runtime until hierarchy is reconciled.

Official free-tier documentation checked 2026-12-06: Cloudflare Workers Free 100k requests/day, 10ms CPU/invocation, 50 subrequests/request, 5 Cron triggers/account; Supabase Free 500MB DB, 5GB uncached + 5GB cached egress, 1GB storage, 2 active projects and low-activity pause after a week. Workload/account headroom unverified; verdict NOT ESTABLISHED. No resources, DB, secrets, tests, Actions, deploy or billing changes.

B2G-4 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS. B2F G-11 remains deferred. Architecture: `docs/b2g/B2G-5_WATCHDOG_TIER1_ARCHITECTURE_REVIEW.md`; report: `docs/project-control/session-reports/SESSION-2026-12-06-240-senior-B2G5-watchdog-tier1-source-and-cost-review.md`.

## Senior Session 239 — B2G-4 owner acceptance; B2G-5 Tier 1 architecture kickoff (2026-12-06)

**B2G-4 OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS.** The owner explicitly accepted overall B2G-4 and all five qualifications: physical Android/browser testing not performed; manual keyboard/screen-reader testing not performed; 200% zoom/reflow not performed; live HTTP/Cloudflare preview validation not performed; snapshot atomicity remains NOT_PROVEN_NON_ATOMIC. This acceptance supersedes Session 238's pending-owner-acceptance status; it does not resolve or waive the limitations.

**B2G-5 IN PROGRESS — ARCHITECTURE / SECURITY / ZERO-COST FEASIBILITY REVIEW ONLY.** Adopted blueprint defines Tier 1 as proposed Worker cron + source diffing + Supabase append-only notice store + publication gate. Existing `app/jobs/_watch/` and M5 persistence must be mapped first. No live resources, schema, writes, secrets, cron, deployment, Actions dispatch or paid service. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

Repository `eduapexia-hub/apexia`; branch `senior/b2g-1-data-foundation-2026-12-01`; PR #15 OPEN/DRAFT/UNMERGED; live head at bootstrap `bd7310510663e51278aa9db4fdc4e5eb013ecf61`. Session 238 evidence is inherited: Actions run 47562112030 SUCCESS, 7,727 integration assertions, 688 route parity, 13,843 zero-broken links, ten frozen hashes unchanged. Not rerun in Session 239. Full report: `docs/project-control/session-reports/SESSION-2026-12-06-239-senior-B2G4-owner-acceptance-and-B2G5-watchdog-tier1-bootstrap.md`.

## Senior Session 238 — B2G-4.6 cross-route integration technical pass (2026-12-06)

**B2G-4.6: TECHNICAL PASS WITH QUALIFICATIONS — OWNER ACCEPTANCE PENDING.** Actions run 47562112030 (run #35) SUCCESS on source candidate `4fd62816115788a4e20cbd353144bf002e9b3916`; generated-output/current branch HEAD `71008b781c8cf5ff33c050db32268fd39a07b303`. PR #15 OPEN/DRAFT/UNMERGED. New integration suite: 7,727 assertions across 658 detail routes, 662 search results and 732 sitemap paths. Route reconciliation: 688 expected = 688 generated = 688 sitemap routes; seven notice fragments. Internal links: 13,843 checked, zero broken/missing. Full B2G-2/4.2–4.5 regressions, Jobs→Life generation, ten frozen snapshot hashes before/after, protected inputs and diff-check all PASS. Artifact 15950122459 (1,489,755 bytes; SHA-256 `48fb5c86743c7f60aba6a071d5ce77f20c9b4629ea4c85de229333bc9250b85a`). Full report: `docs/project-control/session-reports/SESSION-2026-12-06-238-senior-B2G4-6-cross-route-integration-technical-pass-and-owner-acceptance.md`.

The initial 4.6 test attempt exposed and corrected a test-only misinterpretation of legacy comma-delimited exam family authority strings; no data or relationship contract changed. Final run #35 passed. Generated-output commit changed only three Life Engine generated files; canonical inputs unchanged.

**Overall B2G-4 is NOT YET SEALED.** Explicit owner acceptance is required. Manual Android/browser/keyboard/screen-reader/200% zoom/live HTTP/unknown-route/Cloudflare checks remain unrun; snapshot atomicity `NOT_PROVEN_NON_ATOMIC`. No independent external reviewer is claimed. B2G-5 waits for owner acceptance. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## Senior Session 237 — B2G-4.5 technical pass; B2G-4.6 next (2026-12-06)

**B2G-4.5 TECHNICAL PASS WITH QUALIFICATIONS.** Actions run 47560950846 (run #32) SUCCESS on source candidate `5db72a31ae19b700d1a991e4f90c381f154a909f`; generated output head `b68e6161f9a5644575e17182abc6cb6795d1f6ca`. PR #15 OPEN/DRAFT/UNMERGED. B2G-4.5 suite: 4,640 assertions across all 658 authority/exam/post/vacancy detail routes; seven shared states and unknown-state/escaping checks; Jobs home link on site not-found surface; no unsupported save/offline affordances. Full regression: 124 Node tests + 33 M2B + 10 B2G-4.2 fixtures; B2G-4.3 2,419 assertions; B2G-4.4 6,531 assertions; token contract 65 tokens/10 status pairs/min contrast 8.45:1; Jobs 688 pages; Life 38 pages/30 rules/8 windows; 13,843 links zero broken/missing; 688 expected/generated/sitemap routes; seven notice fragments; ten frozen snapshot artifacts exact before/after; protected canonical inputs unchanged; diff-check PASS. Artifact 15948604932 (1,489,758 bytes). Report: docs/project-control/session-reports/SESSION-2026-12-06-237-senior-B2G4-5-shared-detail-states-technical-pass-and-B2G4-6-handover.md.

B2G-4.5 qualifications: no physical Android/browser inspection, manual keyboard/screen-reader review, 200% zoom/reflow, live HTTP/unknown-route or Cloudflare preview/deployment check. Snapshot atomicity remains NOT_PROVEN_NON_ATOMIC. B2G-4.6 is next and must include cross-route integration, exact-SHA validation, route/sitemap/link/frozen-input checks and explicit owner acceptance before overall B2G-4 closure and B2G-5. B2G-4.2 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; B2G-4.3 and 4.4 remain TECHNICAL PASS. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## Senior Session 236 — B2G-4.4 technical pass; B2G-4.5 in progress (2026-12-06)

B2G-4.4 TECHNICAL PASS. Actions run 47559031311 SUCCESS on source candidate aaef783f772295e2b1c301867fae5015756ab8f8; generated output head at acceptance f82d3c9d31e7b40f01bf2435ed69bb0a3dea144f. PR #15 OPEN/DRAFT/UNMERGED. B2G-4.4 suite: 6,531 assertions across 35 exam-family and 348 post routes; B2G-4.3 regression 2,419 assertions; 124 Node tests + 33 M2B + 10 B2G-4.2 fixtures; token contract 65 tokens/10 status pairs/min contrast 8.45:1; Jobs 688 pages; Life 38 pages/30 rules/8 windows; 13,843 links zero broken/missing; 688 expected/generated/sitemap routes; seven notice fragments; ten frozen snapshot artifacts exact before/after; protected canonical inputs unchanged; diff-check PASS. Artifact 15948774199, SHA-256 206e2a5b526f3279e44fa4548ea854dcc589b2e30a05fda998459a327fbd4afb. Full report: docs/project-control/session-reports/SESSION-2026-12-06-236-senior-B2G4-4-exam-post-detail-technical-pass-and-B2G4-5-handover.md.

B2G-4.5 is active. B2G-4.6 remains mandatory; explicit owner acceptance is required before overall B2G-4 closure and B2G-5. Carry forward manual browser/device/accessibility/live HTTP qualifications and NOT_PROVEN_NON_ATOMIC snapshot qualification.

## Senior Session 235 — B2G-4.3 technical pass; B2G-4.4 in progress (2026-12-06)

**B2G-4.3: TECHNICAL PASS.** GitHub Actions run 47556941873 SUCCESS on source candidate `6159ff6f85ddf1abf49a73e833bb6976b6877eb5`; generated-output commit/current application head at acceptance `938cfb432a37c0977dac341443a36e18d65904ad`. PR #15 OPEN/DRAFT/UNMERGED.

Evidence: 2,419 authority-profile assertions across 268 routes; 124 Node tests + 33 M2B assertions + 10 B2G-4.2 regression fixtures; design-token contract 65/10/min contrast 8.45:1; Jobs generator 688 pages; Life generator 38 pages/30 rules/8 windows; 13,843 internal links zero broken/missing; 688 expected/generated/sitemap routes; seven notice fragments; ten frozen snapshot artifacts exact before/after; protected canonical inputs unchanged; diff-check PASS. Artifact 15948107816. Full record: `docs/project-control/session-reports/SESSION-2026-12-06-235-senior-B2G4-3-authority-profiles-technical-pass-and-B2G4-4-handover.md`.

The profile tests cover all 72 published contact sources, all 14 research-added identities, legacy exam-association authority pages, 380 authority-post edges, 70 register memberships and seven vacancy records. Six legacy-domain records and the merger-pending record carry explicit warnings. No canonical input changed.

**Next:** B2G-4.4 Exam and post detail experience is now IN PROGRESS; B2G-4.5 and 4.6 remain sequential requirements. Overall B2G-4 is NOT CLOSED; owner acceptance is required at 4.6 before B2G-5. B2G-4.2 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

Retained qualifications: no physical Android/browser inspection, manual keyboard/screen-reader review, 200% zoom/reflow, live HTTP/unknown-route or Cloudflare preview/deployment check; snapshot atomicity remains NOT_PROVEN_NON_ATOMIC. No merge, main change, production deploy, DB/schema/SQL/data/secrets, billing/paid service or visibility change.


## Senior Session 234 — B2G-4.2 owner-accepted qualified closure (2026-12-06)

**B2G-4.2: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS.** Owner explicitly accepted the technical completion on 2026-12-06 and requested closure only; B2G-4.3 is deferred to a new session/agent. Final Actions run 47552213792 SUCCESS; source candidate 428fb4da5daa911955c3baafae6b2853f24a5936; generated-output commit f47f5267702384ff6f11c21b4faf26d9928b8271. Evidence: 124 Node tests + 33 M2B assertions + 10 B2G-4.2 fixtures; token contract 65/10/min contrast 8.45:1; 13,843 links zero broken/missing fragments; 688 route/sitemap parity; seven notice fragments; frozen snapshot before/after; protected canonical inputs unchanged; diff-check PASS. Jobs then Life generation order preserved. Full acceptance evidence: Session 233 report.

Qualifications remain: physical Android/browser/keyboard/screen-reader/200% zoom/reflow and live HTTP/unknown-route checks were not run; snapshot atomicity remains NOT_PROVEN_NON_ATOMIC. PR #15 OPEN/DRAFT/UNMERGED; repo private. No merge, production deployment, main change, DB/data/secrets/billing or paid resource.

**Next:** no B2G-4.3 work in Session 234. New agent should bootstrap from ApexjobmasterGPT.md, current project-control docs, B2G-3_TO_B2G-4_MULTI_SESSION_DELIVERY_PLAN.md and Session 234 report; verify live PR head, then begin B2G-4.3 only. Do not close overall B2G-4 or start B2G-5 until 4.3–4.6 and owner acceptance.

## Senior Session 233 — B2G-4.2 GitHub-hosted technical acceptance (2026-12-05)

**B2G-4.2: TECHNICAL PASS — OWNER ACCEPTANCE PENDING.** PR #15 OPEN / DRAFT / UNMERGED. Source candidate tested: 428fb4da5daa911955c3baafae6b2853f24a5936. Generated-output publication advanced the PR head to f47f5267702384ff6f11c21b4faf26d9928b8271.

GitHub Actions run 47552213792 completed SUCCESS. Node 22.23.5 / npm 10.9.9 / Python 3.12.16. Syntax, token contract, B2G-4.2 fixtures, B2G-2 core/layout/domain/accessibility, M2B, Life Engine, M4 vacancy/feed, routes, links and frozen-input checks passed. Evidence: 124 Node tests + 33 M2B assertions + 10 B2G-4.2 fixtures; 13,843 internal links with zero broken/missing fragments; 688 expected/generated/sitemap routes; seven notice fragments; snapshot checks before/after; protected canonical inputs unchanged; git diff --check PASS. Full report: docs/project-control/session-reports/SESSION-2026-12-05-233-senior-B2G4-2-GitHub-Actions-acceptance-and-generated-output.md.

Owner authorized GitHub Actions as the routine environment; Termux is no longer required for routine validation. Workflow .github/workflows/b2g42-acceptance.yml uses no secrets/database and commits generated public/jobs output to this PR branch only after all checks pass. Repository remains private; no paid resource or visibility change.

Qualifications: physical Android/browser/keyboard/screen-reader/200% zoom and live HTTP/unknown-route checks remain unrun; snapshot atomicity remains a separate NOT_PROVEN_NON_ATOMIC qualification. No production deployment, main change, DB/data/secrets/billing/merge occurred.

Next: explicit owner acceptance is required before sealing B2G-4.2. Continue B2G-4.3 through 4.6 per roadmap; do not claim overall B2G-4 closure yet.

## Session 231 — acceptance gate attempt and exact-head blocker (2026-12-04)

Owner approved proceeding to the B2G-4.2 acceptance gate. Current live PR #15 head is `869568a62d7ba2eb41ba7a028d1a74e676336552`, OPEN/DRAFT/UNMERGED. Exact-head Actions query returned 0 runs and combined status 0 statuses; no dispatch. A disposable shallow clone attempt failed before checkout because container could not resolve github.com. GitHub connector permits individual source inspection but not full local test/generator execution. Therefore the decisive full runtime gate remains NOT RUN, not passed. Session 231 report records exact acceptance contract, failure evidence, safety boundaries and owner-run next step. B2G-4.2 IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED. No app/data/output/production/archive mutation, merge, push, deploy, billing or Actions.

## Session 230 acceptance review addendum — B2G-4.2 still open (2026-12-04)

Exact committed source review confirms the B2G-4.2 helper is HTTPS-only, rejects embedded credentials and non-HTTPS protocols, normalizes parsed URLs and suppresses duplicate hrefs; recorded notice `public_state` remains a raw committed-record fact and is not treated as live/deadline-derived status. Generator uses shared HTML escaping for link href/label and adds safe new-tab rel attributes. The vacancy detail page separately discloses committed snapshot/non-live checks and build-date-derived window state. M4 output suite covers seven detail routes, canonical/noindex, no JS, source section, notice-card links, dates, panel/cancellation status and break-it cases.

No full exact-head checkout, generator, M4/Life/regression suite, route/sitemap/link checks, frozen-data hash comparison or clean-diff proof was executed. The isolated ten-fixture PASS remains limited evidence. Session 230 report: `docs/project-control/session-reports/SESSION-2026-12-04-230-senior-B2G4-2-focused-source-review-and-acceptance-gate.md`. Required next gate remains exact SHA clean disposable checkout, syntax/focused/regression suites, Jobs then Life generator, output/route/link parity, frozen hashes unchanged, complete diff and clean status. B2G-4.2 IN PROGRESS / NOT ACCEPTED / NOT SEALED; no merge/deploy/production/canonical mutation/Actions/paid service/recovery archive action.

## Session 222 validation addendum — focused helper/test PASS (2026-12-04)

Exact committed helper and fixture test files were copied from GitHub into a temporary isolated validation directory (not a full repo checkout). Node v22.16.0: helper `node --check` PASS; fixture `node --check` PASS; focused fixture suite **10 assertions PASS**. This proves only the helper/test files as copied, not full generator integration. Build source syntax, full Jobs/Life generators, route/sitemap/link and frozen artifact validation remain NOT RUN. See Session 222 report addendum. B2G-4.2 remains IN PROGRESS / NOT SEALED.

## Senior Session 222 — B2G-4.2 first implementation (2026-12-04)

B2G-4.2 IN PROGRESS. Live source inspection confirmed generated vacancy details already exist at `/jobs/vacancy/<slug>/`; the current page showed vacancy source_url only and omitted paired notice href and separately labelled notice public_state. Added safe source/state projection helper `app/jobs/_gen/vacancy-notice-detail.mjs`, wired into `app/jobs/_gen/build.mjs`, and added ten fixture assertions in `app/jobs/_tests/assert-b2g42-vacancy-notice-details.mjs`. Details now expose valid HTTPS source URLs from vacancy and paired notice records without duplicate links, and distinguish recorded notice state from build-date-derived window status with a committed-snapshot/non-live disclosure. Runtime fixture, syntax, generator, route, combined Jobs+Life and browser checks are NOT RUN; no technical PASS/seal claimed. Report: `docs/project-control/session-reports/SESSION-2026-12-04-222-senior-B2G4-2-vacancy-notice-detail-first-implementation.md`. Latest source/control changes are on PR #15 branch; PR open/draft/unmerged, main/production unchanged. Next: exact-candidate runtime validation in safe checkout, then route/data/regression review and update status. Preserve all B2G-1 frozen inputs and dirty archive.

## Senior Session 221 — B2G-4.1 qualified closure; B2G-4.2 authorized (2026-12-04)

Owner accepted B2G-4.1 Route Inventory and Contract Review for qualified closure and directed continuation into B2G-4.2 and onwards. Session 221 record: `docs/project-control/session-reports/SESSION-2026-12-04-221-senior-B2G4-1-qualified-closure-and-B2G4-2-continuation.md`. Reported inventory: 268 authority, 35 exam, 348 post, 7 vacancy detail routes (658 total), plus 7 notice-fragment aliases. Preserved contracts: notice identity `notice_key` (slug collision remains); memo-based vacancy/notice join is fragile but seven current matches unique; no inferred vacancy_post or verified cycle-authority edges; post pages are listings; current detail pages `noindex,nofollow,noarchive`. Reported tests: 59/59 focused, Jobs 688, Life 38, links 14,637 zero broken, Life targets 478 zero missing, route reconciliation 688 expected/generated/sitemap, notice fragments 7/7, canonical data/NUMBERS unchanged, diff-check pass. Browser/device/accessibility/live HTTP/Cloudflare/snapshot atomicity remain unrun/unproven. B2G-4.2 now IN PROGRESS / AUTHORIZED, not sealed; follow plan section B2G-4.2. Remote record chronology gap: earlier Session 214 control docs still show B2G-3.2 pending/B2G-4 not started; reconcile without rewriting history or claiming archive candidate integrated. PR #15 remains OPEN/DRAFT/UNMERGED; main/production unchanged. Zero-budget and safety limits remain.



## Senior Session 214 — B2G-3.2 contract defined; validation pending (2026-12-03)

Owner approved B2G-3.2. Canonical contract: `docs/b2g/B2G-3.2_SHELF_DATA_CONTRACTS_AND_VIEW_MODEL_BOUNDARY.md`; session report: `docs/project-control/session-reports/SESSION-2026-12-03-214-senior-B2G3-2-shelf-data-contracts.md`. Defines source-to-display maps, stable IDs/hrefs, null/provenance behavior, vacancy↔notice unique join, deadline-derived states, authority origin labels, exact cycle-conductor proof, exam/post separation, search schema/deduplication and fixture matrix. **Status: contract definition complete; adapter/fixture implementation and test execution not yet done; B2G-3.2 NOT SEALED; B2G-3.3 remains blocked.** Next: inspect owner's Termux branch/worktree/divergence without reset/force-sync, then implement minimal pure adapters/fixtures and run focused tests. No app/canonical/generated data changed.

## Senior Session 213 — B2G-3.1 audit complete with qualifications (2026-12-03)

B2G-3.1 source/repository audit is COMPLETE WITH QUALIFICATIONS. The full evidence-linked report is `docs/b2g/B2G-3.1_EXISTING_JOBS_HUB_SEARCH_AUDIT_SESSION213_2026-12-03.md`. It documents the existing generated-static Jobs architecture, route families, three-shelf gap, search index/runtime/aliases, no-JS browse fallback, data/relationship semantics, M4 test assets and bounded B2G-3.2 allowlist. Critical finding: current generator derives verified cycle-specific conductor authorities from exact first-party cycle edges (currently 0), but committed generated HTML still displays legacy count 28. This must be reconciled in a safe disposable generation; never revive the old 28 metric or hand-edit generated HTML. Runtime/build/browser/device tests were NOT RUN. Next: B2G-3.2 shelf/search data contracts and deterministic fixtures; no B2G-3.3 UI implementation until 3.2 is recorded.

## Senior Session 212 — B2G-3/B2G-4 multi-session plan established (2026-12-03)

Owner directed creation of a durable sub-milestone plan through B2G-4 so multiple senior sessions can execute continuously. Canonical plan: `docs/b2g/B2G-3_TO_B2G-4_MULTI_SESSION_DELIVERY_PLAN.md`.

**B2G-3 sequence:** 3.1 existing hub/search audit and UX contract; 3.2 shelf data/view-model contracts; 3.3 three-shelf Jobs hub; 3.4 unified grouped search and progressive enhancement; 3.5 integration/accessibility/responsive/performance; 3.6 exact-candidate validation, documentation and owner-qualified seal.

**B2G-4 sequence:** 4.1 detail-route inventory/contract; 4.2 vacancy/notice details; 4.3 authority profiles; 4.4 exam/post details with family-vs-cycle separation; 4.5 shared policy/empty/conflict/not-found/saved-state behavior (no false persistence/offline claims); 4.6 cross-route exact-SHA validation, documentation and owner-qualified seal.

B2G-3.1 is the sole immediate next task. Audit and document existing routes, templates, generated assets, readers, index/aliases, navigation, no-JS behavior and tests before implementation. The plan is a delivery contract, not blanket authorization for implementation outside each gate or for paid services, Actions, DB/schema/data changes, production, Cloudflare, deployment, push/merge or branch-ref changes. Frozen B2G-1 artifacts and `docs/NUMBERS.json` remain protected. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 remain NOT ACCEPTED. B2G-3/4 seals require explicit owner acceptance.
## Current checkpoint — Senior Session 211 (2026-12-03)

**B2G-1: SEALED WITH QUALIFICATIONS** under D-B2G-006 / Session 201. Independent-review waiver is B2G-1-only; no independent GitHub review is claimed.

**B2G-2: SEALED WITH QUALIFICATIONS — OWNER APPROVED.**
- 2.1–2.6: complete with previously recorded validation qualifications.
- 2.7: owner accepted/sealed with qualifications; combined Jobs + Life generation completed in required order.
- 2.8: exact local candidate `ca55c2920b526ee00169d4dfcadb90a8950bc311`; snapshot manifest 10/10; 212 Node tests pass (23 Jobs + 189 Life); exact SHA and clean worktree confirmed by owner.
- 2.9: explicit owner acceptance received; B2G-2 overall sealed with qualifications.

**Critical branch distinction:** application commit `ca55c292...` is local-only and unpushed. Remote branch was `92eda0e043daac9a286b38313cccb19229172495` before the docs-only Session 211 publication. Documentation commits do not contain the application commit. Local and remote histories are separate/divergent; inspect and reconcile carefully; never force-push or push application commit without separate approval.

**Qualifications:** snapshot integrity is proven but atomic generation remains NOT_PROVEN_NON_ATOMIC. Five Playwright/Chromium tests (a11y tree, keyboard, responsive overflow, offline, axe/performance) were NOT RUN. Physical Android, screen-reader and 200% zoom remain outstanding. WCAG 2.2 AA and performance p95 are not established.

**Next:** B2G-3 Jobs hub and search is the next planned workstream. Bootstrap with Library ApexjobmasterGPT.md, Session 211 report, blueprint and roadmap; audit existing routes/search before implementation. Do not reopen B2G-2 absent a defined trigger.

PR #15 remains OPEN / DRAFT / UNMERGED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED. Zero-cost and no production/DB/secrets/Actions/Cloudflare/deploy/merge boundaries remain. Full report: `docs/project-control/session-reports/SESSION-2026-12-03-211-senior-B2G2-7-exact-candidate-validation-qualified-seal-and-full-handover.md`.

---

## Current checkpoint — Senior Session 210 (2026-12-02)

**B2G-1: SEALED WITH QUALIFICATIONS** under D-B2G-006 / Session 201; independent-review waiver is B2G-1-only and no independent GitHub review is claimed.

**B2G-2: IN PROGRESS.** 2.1 complete; 2.2–2.6 complete with validation qualifications; 2.7 controlled Jobs + Life integration remains IN PROGRESS / NOT ACCEPTED. Session 210 recovered Session 209, inspected the live PR documentation head and confirmed the Life generator's required sequence after the Jobs generator. No local generator or tests were run in Session 210; the owner's Termux sandbox state is carried forward from Session 209 and has not been independently reverified here.

**Precise next step:** in the existing $HOME/apexia-b2g2-7-sandbox, verify it is detached at e821b999efd825ac90ac65908fd5cf27367e3012, then run node app/jobs/life/_gen/build-life.mjs. Preserve the sandbox; do not reset/clean/delete it or run generators in the main checkout. If the preflight fails, stop. After successful Life generation, run npm run check:b2g1-snapshot, verify all ten manifest artifacts, inspect the full combined Jobs + Life routes/assets/feeds/sitemap, investigate or qualify the 28 whitespace warnings at source, and complete two bounded review passes.

B2G-2.8 exact-SHA validation and B2G-2.9 docs/owner acceptance remain future gates. PR #15 OPEN / DRAFT / UNMERGED; B2F G-11 DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED. Zero-cost and no production/DB/secrets/deploy/merge boundaries unchanged.

Latest report: docs/project-control/session-reports/SESSION-2026-12-02-210-senior-B2G2-7-relay-recovery-and-continuation.md.
Observed PR head: 9deb96770c73536c5f1a4e1b50d55ff3cdb09d1b; sandbox base: e821b999efd825ac90ac65908fd5cf27367e3012.
---
## Current checkpoint — Senior Session 209 (2026-12-02)

**B2G-1: SEALED WITH QUALIFICATIONS** under D-B2G-006 / Session 201; independent-review waiver is B2G-1-only and no independent GitHub review is claimed.

**B2G-2: IN PROGRESS.** 2.1 complete; 2.2–2.6 complete with validation qualifications; 2.7 controlled integration is IN PROGRESS / NOT ACCEPTED. Session 209 reviewed the owner-run Jobs generator output and inspected the separate Life Engine build. The apparent 80-file Life deletion is an expected intermediate effect: app/jobs/_gen/build.mjs clears public/jobs/**, and app/jobs/life/_gen/build-life.mjs is explicitly documented to run immediately afterwards. The first generator run completed (688 Jobs pages; no dangling relation slugs); canonical public/data/jobs/** and docs/NUMBERS.json were unchanged. The disposable sandbox is preserved dirty; the main checkout remains untouched as reported.

**Precise next step:** in the existing $HOME/apexia-b2g2-7-sandbox, run node app/jobs/life/_gen/build-life.mjs. Then run npm run check:b2g1-snapshot, verify the ten pinned files, inspect full combined Jobs + Life route/assets diff, resolve or qualify the 28 generated authority-page whitespace warnings at source, and perform two bounded review passes. Do not rerun Jobs generator in main checkout or hand-edit generated HTML.

B2G-2.8 exact-SHA validation and B2G-2.9 docs/owner acceptance remain future gates. PR #15 OPEN / DRAFT / UNMERGED; B2F G-11 DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED. Zero-cost and no production/DB/secrets/deploy/merge boundaries unchanged.

Latest report: docs/project-control/session-reports/SESSION-2026-12-02-209-senior-B2G2-7-controlled-generator-investigation-and-handover.md.
Sandbox base SHA: e821b999efd825ac90ac65908fd5cf27367e3012.
---
## Current checkpoint — Senior Session 208 (2026-12-02)

**B2G-1: SEALED WITH QUALIFICATIONS** under D-B2G-006 / Session 201. The independent-review waiver is B2G-1-only; no independent GitHub review occurred.

**B2G-2: IN PROGRESS.** B2G-2.1 COMPLETE; 2.2–2.6 COMPLETE WITH VALIDATION QUALIFICATIONS. Current next sub-milestone: **B2G-2.7 controlled integration into existing Jobs surfaces**. Session 208 corrected category navigation chip links to the shared 44px touch target, added nine accessibility/responsive Node tests and an opt-in runner, and passed 10 source-level checks with zero failures. Node/browser/Android/screen-reader/zoom runtime remains pending for B2G-2.8.

**B2G-2.7 safety warning:** generated `public/jobs/**` output remains stale relative to current generator/data and the corrected 2.4 shell. The generator removes/recreates this tree. Run only in a verified clean/disposable checkout, compare every route/output, and prove canonical JSON/CSV/NUMBERS remain byte-identical. No hand-edits to generated HTML.

PR #15 remains OPEN / DRAFT / UNMERGED. Branch: `senior/b2g-1-data-foundation-2026-12-01`. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. B2F and M5 remain NOT ACCEPTED.

Latest report: `docs/project-control/session-reports/SESSION-2026-12-02-208-senior-B2G2-6-accessibility-responsive-hardening.md`.

---

## Current checkpoint — Senior Session 207 (2026-12-02)

**B2G-1: SEALED WITH QUALIFICATIONS** under owner decision D-B2G-006 / Session 201. The independent-review waiver is limited to B2G-1; no independent GitHub review occurred. Preserve all six data qualifications and future snapshot-refresh hard gates.

**B2G-2: IN PROGRESS.** B2G-2.1 COMPLETE; B2G-2.2, 2.3, 2.4 and 2.5 COMPLETE WITH VALIDATION QUALIFICATIONS. Current next sub-milestone: **B2G-2.6 accessibility and responsive hardening**. Session 207 recovered the existing 2.5 domain contract and eight-test suite, and independently cross-checked 17 source/data assertions (17 PASS / 0 FAIL). The Node test runner remains pending for exact-SHA validation in 2.8.

**B2G-2.7 integration warning:** generated `public/jobs/**` output remains stale relative to current generator/frozen data and the corrected 2.4 shell. Do not hand-edit or regenerate it early. Run the generator only in a verified clean/disposable checkout during 2.7, compare all routes/output, and prove canonical JSON/CSV/NUMBERS remain byte-identical.

PR #15 remains OPEN / DRAFT / UNMERGED. The branch ref is `senior/b2g-1-data-foundation-2026-12-01`; the GitHub read connector did not expose its resolved tip SHA in Session 207, so no tip SHA is inferred. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. B2F and M5 remain NOT ACCEPTED.

Full Session 207 report: `docs/project-control/session-reports/SESSION-2026-12-02-207-senior-B2G2-5-domain-components-recovery-and-verification.md`.

---

## Historical Session 200 — pre-seal frozen snapshot acceptance (superseded by Session 201)

**Owner decision D-B2G-005 APPROVED.** B2G-1 scope is now the frozen, integrity-pinned static Jobs snapshot and its validated static consumers. Full clean-checkout generation, coherent same-transaction relations + NUMBERS capture, deterministic staging/atomic publication/rollback and database-level recovery are transferred to B2G-2 as hard prerequisites before any future refresh/replacement.

**Technical acceptance checks PASS with qualifications:** all ten manifest-pinned public artifacts match exact Git blob hashes at current branch HEAD (10/10); Session 195 owner-run exact-head validation passed 22 checks / 6 warnings / 0 failures, five static CSV projections byte-identical, freshness and vacancy projection parity; F03 and F07 are CLOSED; Session 169 Cloudflare exact-head build passed and the later 2accc2c preview reported deployment success; Session 170 file-integrity corruption/restoration passed; Session 197 restricted 15-table capture and cleanup passed. The Cloudflare-tested application tree remains unchanged after the successful preview; all later Session 199–200 commits are project-control documentation only.

**Accepted frozen-baseline limitations:** register denominator/currentness qualification; 35 exam-family source URLs null; 59 legacy authority links compatibility-only and cycle arrays empty pending exact-primary evidence; bounded PSC unknowns retained; 336/348 post source URLs null while 12 researched enrichments are preserved; vacancy_post zero is only the frozen snapshot fact; departments and 238 post_department edges remain withheld; external third-party consumers cannot be enumerated, but the ten public artifact bytes/schema/path identities are unchanged. No unsupported data has been promoted.

**Only remaining B2G-1 gate: independent review.** PR #15 currently has zero submitted reviews and zero review threads. The sole senior developer cannot count self-review as independent. B2G-1 remains IN PROGRESS / NOT SEALED until an independent reviewer submits an approval or findings disposition. PR #15 remains OPEN / DRAFT / UNMERGED. B2G-2 remains BLOCKED until B2G-1 is sealed, then begins with the transferred prerequisites. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. See Session 200 report and D-B2G-005.

---

## Senior Session 199 — F03/F07 closed; B2G-1 scope decision pending (2026-12-02)

**F03 CLOSED. F07 CLOSED.** The Session 150 owner-approved family/cycle and cycle-authority contract is implemented and validated. Session 151 owner-run exact-candidate evidence includes focused F03/F07 regression, five CSV byte-parity checks, freshness, full validator and five generated-HTML assertions. Session 169 Cloudflare build used the same F03/F07 application implementation; Session 195 validator passed at 8b086f6; current PR #15 Cloudflare bot reports deployment success for exact head 2accc2c. Compare from 8b086f6 to current 2accc2c is documentation-only. The 35 family URLs stay null; 59 legacy edges remain compatibility-only; empty new cycle arrays are intentional until exact-primary evidence exists. Session 196 bounded PSC triage is complete; residual unknowns stay null. Do not reopen F03/F07 absent new primary evidence or a concrete regression.

**Current remaining decision:** B2G-1 cannot honestly be marked sealed under its original acceptance plan while full clean-checkout source generation/field lineage, cross-artifact atomicity and database-level restore remain unproven. Session 197 closes the one-time restricted 15-table capture/access subgate, not a reproducible generator or proof that committed relations + NUMBERS share that capture transaction. Session 170 closes file-manifest corruption detection/restoration only. Current exact-head Cloudflare preview is PASS; PR #15 has no submitted independent review. External consumer/trust inventory and residual provenance remain to be dispositioned.

Senior recommendation is to freeze the current integrity-pinned static snapshot for B2G-1 and move full generator + same-transaction publication + database restore rehearsal to B2G-2 as a hard prerequisite before any future data refresh. This is a scope change; owner decision is required. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED. See Session 199 report.

---

## Session 196 — six PSC-linked exam triage reconciled (2026-12-02)

The bounded six-record PSC exam triage (`sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, `forest-service`) has been reconciled against existing Sessions 93–147 artifacts. The finite research/disposition pass is COMPLETE; supported cycle facts are recorded and unknowns remain null/unverified. This is not canonical correction or F03 overall closure: MVI Technical scheme/result, ICDS syllabus, Forest Service subjects/post labels, cycle-aware family representation, family-scope source_url policy, F07 roles and consumer migration remain open. Avoid repeated broad searches; reopen only for new primary evidence or a concrete contradiction. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. See Session 196 report.

---

## Session 195 — exact-head validation checkpoint (2026-12-02)

Exact owner-run Termux validation at `8b086f63574873249a3ed8b23dfd503e7dc371ee` passed: three Node syntax checks; all five static CSV projections byte-identical; freshness semantics PASS; data-foundation validator 22 checks PASS / 6 warnings / 0 failures. Final branch status confirms `senior/b2g-1-data-foundation-2026-12-01` tracks origin and `git status --short` is empty. This closes the exact-head offline validation evidence task only. The six warning classes remain open: register denominator/currentness qualification; six PSC-linked exam semantic reviews; 59 legacy exam_authority edges compatibility-only; 35/35 exams without first-party source_url; 336/348 posts without public first-party source_url; and zero vacancy_post edges (snapshot observation only). Additional capture security, provenance, reproducibility, atomicity/rollback, consumer, independent-review and Cloudflare gates are not proven closed. **B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED.** PR #15 OPEN / DRAFT / UNMERGED. See Session 195 report: `docs/project-control/session-reports/SESSION-2026-12-02-195-senior-B2G-1-exact-head-validation-and-closure-decision.md`.

---

## Session 185 follow-up — historical exporter recovered (2026-12-02)

A recursive search of the tracked Git tree located `docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py` (blob SHA-1 `40bdb46b93f9c536c012fc140768993ff9d66ed2`). This supersedes the initial statement that the relation exporter script itself was absent. The script is tracked, but imports `q.q` from the external, untracked absolute path `/home/user/apexia_kit/tools`; the helper is not in the repository. No attempt was made to execute it or access its credentials/database.

The historical script contains explicit SQL for departments (then withheld), post_department (then withheld), authority_post, exam_post, exam_authority, register_member, vacancy, notices, notice_vacancy, authority_contact and research_added_evidence. It confirms notice kind comes from `jobs.job_notices.kind`, not `kind_family`. It also confirms authority_contact and research_added_evidence are selected from `jobs.authority`.

**Notice identity is now historically mapped:** unique notice slug becomes notice_key; a colliding slug gets `slug + '-' + first 8 SHA-1 hex characters of normalized memo or title`. Vacancy-to-notice matching uses normalized non-empty memo against vacancy.notice_ref; title matching is used only if the notice memo is empty. Ambiguity aborts; derived pairs must exactly equal the database notice_vacancy pair set. Output is sorted by notice_key then vacancy_slug.

**Exporter defects/omissions:** the script does query jobs.vacancy_post(vacancy_slug, post_slug); it omits exam_cycles/exam_cycle_authority; it computes exported_on with `datetime.date.today()`; q.py connection/transaction/read-only semantics cannot be inspected; and it writes directly to the destination. Therefore the script is historical SQL evidence, not a safe executable capture path or proof of atomicity. The historical exporter query and its emitted snapshot both report zero vacancy_post rows; this is evidence for the 2026-11-22 snapshot only, not current live state.

Tracked `docs/m4/evidence/reconciliation/regen_public_posts.py` (blob SHA-1 `29ef20e0bf3f6ecb7b90019b5e262f0db1eaa037`) explicitly selects all 348 post rows using `slug,name,group_code,department_slug,source_url` from `jobs.post`. This confirms the 215 populated department_slug values are direct post-table fields, not rows derived from withheld post_department. Its credential path is external and the script was not run. M5 `build_register.py` builds family assignments, not public registers.json.

The contract and project-control records are amended to reflect this recovery. Relation SELECT lineage is historically verified for the queries present in the script, but runtime/live-currentness/transaction proof, vacancy_post, cycle sources, authority/exam/register primary JSON export lineage and the department withholding decision remain open. No generator, test, DB/SQL/capture, canonical mutation, Cloudflare, Actions, deployment, billing, merge or PR-close action occurred.

## Session 185 — full generation projection investigation (2026-12-02)

Added `docs/b2g/B2G-1_FULL_GENERATION_PROJECTION_CONTRACT_SESSION185_2026-12-02.md`. Read-only review mapped the six checked-in public Jobs JSON inputs, all 14 relation arrays, tracked consumers and all 19 Jobs tables in the pinned schema-only migration. The 14-table NUMBERS scope remains distinct and unchanged. Artifact shapes and consumer use are verified; most DB-to-output mappings remain inferred because the historic relation exporter/query helper is absent from tracked source. No generator or canonical data change was made.

New material gaps: no source tables for `exam_cycles` / `exam_cycle_authority`; 215/348 `posts.json` rows have non-null `department_slug` despite the withheld departments/post_department ruling; `notice_vacancy` public `notice_key` requires a unique deterministic lookup; `vacancy_post` remains a required relation source despite zero current rows. See Session 185 report.

Next: recover/prove source query lineage, resolve department_slug and cycle supplemental-source policy, complete notice-key and ordering semantics, then independent contract review. Fixture-only generator work must wait until the source contract is sufficiently evidenced. No DB/SQL/capture, canonical mutation, Cloudflare, CI/Actions, deployment, billing, merge or PR-close action. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

## Session 184 — Session 183 runtime validation PASS; next projection-design step (2026-12-02)

Owner supplied exact-head Termux evidence for `93c76136fe04c1dd52b6bd22f24baa11fc612d45`: four Node syntax checks completed without errors; `npm run test:b2g1-source-bundle` **29/29 PASS**; final worktree clean and aligned with origin. This closes Session 183's minimum NUMBERS source-projection validator runtime gap for synthetic local fixtures only. The Session 183 report's earlier pending status is superseded by the Session 184 validation addendum/report. No live database, schema, capture, transaction, authenticity, full artifact generation, atomicity or B2G-1 acceptance is proven.

Next: offline source-only mapping of the full deterministic generation projection for public Jobs artifacts/relations, based on tracked consumers and artifact contracts. Preserve private/public separation and withheld departments/post_department. No DB/SQL/capture until separate explicit owner approval. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. See Session 184 report.

## Session 183 — NUMBERS minimum source projection implemented; runtime pending (2026-12-02)

Mapped all 90 DB-labelled NUMBERS entries (89 SQL statements across 14 Jobs tables; one literal constant) to a minimum per-table metric projection. Validator now requires the additional metric fields on authority, exam, exam_post, post, vacancy and watch_config; the other eight tables require their declared PK columns for the currently inventoried count/key-existence metrics. Synthetic fixtures now include the fields; an adversarial test removes authority.confidence and recomputes hashes/snapshot ID, expecting rejection. A parity assertion covers all 14 table names and allowlisted fields. Mapping: `docs/b2g/B2G-1_NUMBERS_MINIMUM_SOURCE_PROJECTION_2026-12-02.md`. **Runtime validation PENDING**; expected suite is 29 tests, not yet run. This is not a complete relations/public artifact projection and proves no live DB facts. Capture proposal remains NOT OWNER-APPROVED / NOT EXECUTABLE. See Session 183 report.

## Session 182 — canonical schema fingerprint runtime validation (2026-12-02)

Owner supplied Termux output for exact HEAD `e266b68c9154192012b815f9637a7c15dd5f5bba` on `senior/b2g-1-data-foundation-2026-12-01`: fast-forward succeeded; all four Node syntax checks passed; `npm run test:b2g1-source-bundle` returned **28/28 PASS**, including independent canonical descriptor pinning and rejection of forged equal fingerprint values with recomputed snapshot ID; final worktree clean and aligned with origin. This closes Session 181's fixture-only runtime validation gap. Evidence is synthetic local mechanics only, not live schema, capture, transaction, authenticity, reproducibility, atomicity or B2G-1 acceptance. PR #15 rechecked OPEN / DRAFT / UNMERGED at the same head. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. See Session 182 report.

## Session 181 update

B2G-1 source-bundle fixture hardening now includes a committed canonical structural descriptor for the 14 NUMBERS source tables. Validator requires manifest reference/live fingerprints to equal the descriptor-derived SHA-256 and checks descriptor identity/version. Static inventory parity: 14/14 tables and columns. New adversarial tests are committed; runtime validation is PENDING. The descriptor is not a live or complete database-schema proof. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Session 180 — fixture-only hardening runtime validation (2026-12-02)

Owner supplied exact-head Termux evidence at `d7b74b12da077cb020a48dc5fdf0c5ed558e94b0`: both Node syntax checks PASS; `npm run test:b2g1-source-bundle` **26/26 PASS**, including rejection of `captured` status even after recomputing snapshot ID; final worktree clean and aligned with origin. This closes Session 179 runtime validation for synthetic local mechanics only. No live DB/capture, production schema, atomicity, source authenticity, full reproducibility, Cloudflare, CI or B2G-1 acceptance is proven. See Session 180 report.

## Session 179 — fixture-only status hardening (2026-12-02)

Starting HEAD `383b65dc43225954ecbf3782aa02ca7763eaed7c`; code/test HEAD `9f06cdcf5770176ec20681b397e1ac7a59854e7f`; branch `senior/b2g-1-data-foundation-2026-12-01`; PR #15 OPEN / DRAFT / UNMERGED.

Hardened `scripts/assert-b2g1-source-bundle.mjs` to accept only `fixture-only` status; a future captured bundle requires a separately designed/approved verifier. Strengthened the existing status test to recompute snapshot ID after attempting `captured` promotion. Commits: `795c73e8dad82a11566351fb3749635ced1daf5e`, `9f06cdcf5770176ec20681b397e1ac7a59854e7f`.

**Runtime validation PENDING** for exact code/test HEAD `9f06cdcf5770176ec20681b397e1ac7a59854e7f`; the Session 177 26/26 PASS at b5176c0 is historical and does not cover this later change. Owner Termux syntax checks and full suite required. Schema fingerprint remains HIGH/OPEN. See Session 179 report.

## Session 178 — schema fingerprint and 14-table contract review (2026-12-02)

Starting HEAD: `b5176c0e4c3f6f504204ab2fb03b8efed8fe8cc8`; branch `senior/b2g-1-data-foundation-2026-12-01`; PR #15 OPEN / DRAFT / UNMERGED.

Read-only review of the validator, fixture factory, 26-case tests, source snapshot proposal and pinned schema-only migration. Programmatic comparison confirms all 14 declared table column inventories and all 14 declared primary keys match the migration's corresponding definitions. The migration contains 19 Jobs tables; the 14-table set is specifically the NUMBERS query-source scope, not all Jobs tables.

**HIGH finding:** validator compares manifest-supplied `reference_schema_fingerprint` and `live_schema_fingerprint` strings for equality but does not compute either from a canonical schema representation or pin an independent expected fingerprint. A self-consistent arbitrary pair can pass if the snapshot ID is recomputed. The schema-only migration's pinned Git blob SHA is not itself a live-schema fingerprint.

**HIGH finding:** snapshot ID is an unkeyed hash, not authenticity/approval. Status promotion to `captured` can be made self-consistent by recomputing the ID; existing test only detects a changed status with stale digest. Do not treat manifest status as capture proof.

Other gaps: no schema type/nullability/default/constraint/index/FK conformance; primary-key values are not checked against PostgreSQL types; metadata transaction claims are declarations only. The validator remains fixture/local-only and no live capture path exists. No code changes made because canonical schema representation and trust boundary must be defined before a safe fix.

Session 177 owner-supplied fresh-session Termux evidence is recorded separately: exact HEAD `b5176c0e4c3f6f504204ab2fb03b8efed8fe8cc8`, both Node syntax checks PASS, `npm run test:b2g1-source-bundle` 26/26 PASS, clean worktree. This closes synthetic mechanics runtime only.

Next: define versioned canonical schema representation and independently pinned fingerprint; add self-consistent forged-fingerprint/status-promotion tests; then re-run all fixture tests. No DB capture without specific owner-approved scope and safe zero-cost procedure. See Sessions 177–178 reports.

## Session 175 — source-bundle contract review and allowlist hardening (2026-12-02)

Starting HEAD `217d14111f8402585078e7143da10589e8920c5b`; branch `senior/b2g-1-data-foundation-2026-12-01`; PR #15 remains open/draft/unmerged.

Recovered and read the Library copy of `ApexJobMasterGPT.md`, the live project-control records, archive index, Sessions 171–174 evidence, the full Session 173 source-bundle contract proposal and current Session 174 validator/fixture/test code.

Independent senior code review found the validator did not enforce the contract's per-table source-column allowlist: arbitrary columns could be declared if the PK was present. Hardened the validator with explicit allowed-column sets for all 14 tables derived from the Session 173 proposal. Synthetic fixtures now use only declared PK columns. The deterministic snapshot ID now includes bundle `status`, preventing an unpinned fixture-only→captured status change. Added negative tests for an unapproved column and status tampering. New suite contains 26 cases.

Commits in this session:
- `c6bc9f27ef8f2bcd128f916829fdcc1d91448e72` — approved source-column allowlist.
- `c9129e7326184bdc5d7d7345f7b86941f7859e50` — schema-allowed synthetic fixture columns.
- `5d3f32716d564cea074b2d3e46889e53aad9484c` — allowlist/status regression cases.
- `2d6c7b346fc6e09057da7c73411d18a8322b8862` — canonicalization helper for the new negative fixture.

**Runtime validation status: PENDING.** This environment cannot resolve `raw.githubusercontent.com` (curl DNS failure), and no GitHub Actions workflow runs are associated with the new commit. The previous Session 174 24/24 PASS applies to the earlier validator version only; it must not be presented as a pass for this 26-case refinement. Syntax checks and the revised suite have not yet been executed. Exact owner-side command is `npm run test:b2g1-source-bundle` after fetching the latest branch.

Owner gave broad authority to proceed with engineering decisions and safe repository changes. This is recorded as approval for offline implementation/review/documentation, not as the specific capture approval required by the Session 173 contract. No Supabase/PostgreSQL connection, SQL, credentials, production data, schema, canonical data, Cloudflare, billing or Actions run occurred.

Final PR head at report preparation: `2d6c7b346fc6e09057da7c73411d18a8322b8862`; PR #15 OPEN / DRAFT / UNMERGED. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Do not capture or seal until runtime evidence, independent review and all substantive data/acceptance gates are addressed.

## Sessions 171–173 — generation/source contract investigation reconciliation (2026-12-02)

Session 171 established that the tracked relations exporter depends on an untracked absolute-path helper, writes directly to an external destination and performs separate table reads with unverified transaction semantics. The NUMBERS generator is absent; the ledger has 138 numeric entries (90 DB-labelled, 14 historical, 33 file-derived) and cannot be regenerated from a clean checkout. Relations (2026-11-22) and NUMBERS (2026-11-21) are not bound to one proven snapshot.

Session 172 mapped all 90 DB-labelled NUMBERS queries: 89 reference 14 distinct `jobs.*` tables; `authorities.duplicate_removed` is a literal constant query. `jobs.watch_config` has no committed snapshot (20 watch metrics), and authority/post/exam projections omit fields; departments and post_department remain withheld. Full mapping: `docs/b2g/B2G-1_NUMBERS_DB_QUERY_INVENTORY_2026-12-02.csv`.

Session 173 proposed a private offline JSONL bundle, schema pin/fingerprint, single read-only repeatable-read transaction, per-table hashes/counts/PKs, deterministic transformations, staged publication and rollback. It is a design proposal only, not owner-approved and not executable.

## Session 174 — fixture-only private source-bundle validator prototype (2026-12-02)

Starting HEAD `f39b1e82cfb79b21980f6eb8237e4c5c394053c9`. Added an isolated offline JSONL bundle validator, synthetic fixture factory, 24-case positive/negative test suite and `npm run test:b2g1-source-bundle`. Local Node v22.16.0 execution: 24/24 PASS. The 14-table inventory and primary keys were checked against the pinned schema-only migration. Transaction/read-only fields are metadata declarations only; no database connection or capture was made. This closes the fixture mechanics subtask only. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Atomicity, generation reproducibility, source provenance, withheld fields, relationship semantics, external consumers, rollback, independent review and owner acceptance remain open. Session 171–173 reports are now indexed. See Session 174 report.

## Session 169 — exact-head snapshot guard Cloudflare validation PASS (2026-12-02)

Owner supplied Cloudflare log cloned exact branch HEAD `2e694e281915941b1afcb5e1fda5f452c238538c`. Both pre-build and post-build checks passed: ten committed artifacts matched exact Git blob hashes; each success retained the explicit `NOT_PROVEN_NON_ATOMIC` limitation. Next.js 15.5.29 compile/lint/types, 1,300 static pages/export, R18, gallery, editable reasoning export 88/88, asset validation and publication all passed. Cloudflare uploaded 2,593 files (863 already present) and reported deployment success. npm audit reported 8 advisories (1 moderate, 7 high); no forced fix/dependency change.

This closes the Session 168 snapshot-integrity runtime gate and confirms the branch preview build/deployment at this SHA. It does **not** prove atomic source-database consistency, clean-checkout generation reproducibility, or rollback/recovery. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Data provenance, F03/F07, departments/vacancy relationships, external consumers, recovery rehearsal, independent review and owner acceptance remain open. See Session 169 report.

## Session 168 — snapshot integrity guard implemented; runtime pending (2026-12-02)

Implementation checkpoint `29adb73df30886555cc1fba5c58b7d43612f851f` adds a ten-artifact Git-blob SHA-1 manifest for the committed public Jobs snapshot, a deterministic validator with a known-object self-test, exact inventory/path/hash checks, and npm build integration both before and after build. The manifest explicitly records `NOT_PROVEN_NON_ATOMIC` and `NOT_REPRODUCIBLE_FROM_CLEAN_REPOSITORY`; it is an integrity baseline, not proof of shared DB snapshot or a generator. Cloudflare runtime validation for this new checkpoint is PENDING; no local Node test was run. Rollback/recovery, clean generation, data semantics, external consumers, independent review and owner acceptance remain open. See Session 168 report.

## Session 167 — current data-warning reconciliation (2026-12-02)

At Session 167 audit start, PR #15 was OPEN / DRAFT / UNMERGED at `83b12ee77b2e6be957282a993c81984a500bfe47`; the subsequent control-record sync checkpoint is `7769acef6b88f9af3465bb1e580bf19dc65c509a`. A read-only exact-head audit re-parsed the canonical authorities/exams/posts/relations/NUMBERS snapshots and inspected the validator, external post-source ledger, WB-DA evidence and prior F03 dispositions. Current populations: 268 authorities, 35 exams, 348 posts; 0/35 exam family source URLs; 12/348 post source URLs; post lineage 321 traced / 27 untraced; 59 compatibility-only exam-authority edges; 0 cycle records / 0 verified cycle-role edges; 7 vacancies / 0 vacancy_post edges; departments 50 and post_department 238 DB-counted but withheld from public arrays. External source ledger for 27 untraced posts: 12 VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY, six with no external-source row. WB-DA 13/13 research-added evidence pointers are now present; only source denominator/currentness qualification remains. A separate 14-row research-evidence map has one null URL for ceowestbengal-wb-gov-in. Relation export date 2026-11-22 and NUMBERS generation 2026-11-21 remain unbound by a shared atomic manifest. No runtime tests or canonical changes in Session 167. Session 166 Cloudflare/export preview remains PASS for tested app SHA 80208e3; five later commits are project-control-only. See Session 167 report.

**B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Cloudflare/export runtime gate PASS; data provenance, F03/F07 semantic remediation, department/vacancy relationships, snapshot/reproducibility, consumer inventory, rollback/recovery, independent review and owner acceptance remain open. B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

## Session 166 — current B2G-1 checkpoint (2026-12-02)

PR #15 remains OPEN / DRAFT / UNMERGED at exact tested head `80208e30ccf74d3ba0f9bd66ac5bf0eacf9da19a`. Owner-supplied Cloudflare log cloned that exact SHA and completed successfully: Next.js 15.5.29 compile/lint/types, 1,300 static pages/export, R18 and gallery gates all passed; final editable reasoning export reports **88/88 URLs PASS** (85 deep lessons field-by-field against editable source; three legacy/baseline routes exact parity with documented deltas). Cloudflare validated and published the branch output: 2,593 uploaded, 863 already present; “Success: Your site was deployed!”. This closes the Cloudflare/export runtime gate only. npm reported 8 advisories (1 moderate, 7 high); no forced fix or dependency changes. See Session 166 report.

**B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.** B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. All unrelated B2G-1 data/provenance, F03/F07, departments/vacancy, snapshot/reproducibility, consumer compatibility, rollback/recovery, independent-review and owner-acceptance gates remain open. Branch preview deployment is not a production-main deployment. No production, Supabase/database, canonical data, secrets, billing, dependency, Actions, deployment configuration, merge or PR-close changes.

## Session 165 — current B2G-1 checkpoint (2026-12-02)

PR #15 remains OPEN / DRAFT / UNMERGED. Owner-supplied Cloudflare log cloned exact head ff760ed9dd9a301e4fbe95b9d6900dff75086df4. All pre-reasoning stages passed, including Next.js compile/type/lint, 1,300 static pages/export, R18 and gallery; the reasoning assertion passed the corrected two-copy hook guard but failed strict full-main parity on the same shadow/clock/facing route. Archived normalized main was 11,022 chars vs generated 10,948; first difference at 1,706 in “The Idea”. Inspection of the archive and current reasoningUniverse tuple verified four exact source-backed deltas and archived counts: Hook 2, Idea 1, Golden Rule/One-Line Revision 2, Solved Example 1. The 74-char net discrepancy is fully accounted for by these deltas. Assertion updated in 9c61a48d40d9d13df93e592d50e4ef40b94372d7 with exact per-field occurrence guards for this URL only; strict full-main equality remains mandatory. Cloudflare validation for the new head is pending; no local build pass or deployment is claimed. See Session 165 report.

B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. All other B2G-1 gates remain open. No production, Supabase/database, secrets, billing, dependency, Actions, deployment configuration, merge or PR-close changes.

## Session 164 — current B2G-1 checkpoint (2026-12-02)

PR #15 remains OPEN / DRAFT / UNMERGED. Investigation started from verified source commit `c340ce4c8f861a4afb23d0b4b085a5ad6460fcee`; assertion correction committed at `9952922b8788ae2e79f761d45d95fcda778c7e8c`. The c340 Cloudflare failure on shadow/clock/facing was traced to the legacy tuple in `lib/reasoningUniverse.ts`. It is rendered by LessonReader because `deepLessonFor` is an exact-key lookup; the similarly named `rx-direction-lab/shadow-sun-advanced-sets-r3` deep record is a separate route. Source commit `a40c442aff80212d8ad201287d76ebd37ac5ca9d` explicitly changed the legacy tuple's wording. Initial assertion commit `9952922` incorrectly expected one archived copy. Cloudflare's exact-SHA `61327d374a8928b25c658d7596fe192b8a92ca6a` run failed at that guard. Source and archive inspection proved the hook is intentionally rendered twice (`inShort` plus first Hook section); archived `<main>` length is 10,962 with exactly two old-sentence occurrences (four in full HTML due RSC duplication). Follow-up assertion commit `89434de834bed6dece5429a0302a4bcda3e75ac2` requires exactly two and normalizes both, retaining strict full-main equality. New Cloudflare validation for the follow-up head is pending; no pass or local full-build result is claimed. Obtain the completed log for the exact new PR head next.

B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. All data/provenance, F03/F07, departments/vacancy, snapshot/reproducibility, consumer, rollback/recovery, independent-review and owner-acceptance gates remain open. See Session 164 report.

## Session 163 — current B2G-1 checkpoint (2026-12-02)

PR #15 remains OPEN / DRAFT / UNMERGED. Deep reasoning export assertion implementation is at code commit `61576a6a12c7adea3f2e0b118bee8b6a3bc03194`; subsequent commits in this checkpoint are documentation-only. Cloudflare's supplied log for prior head `969fb89afa0193731f941377b166d1a664bc45a7` passed all earlier build gates and failed only because the exact-main parity assertion treated 85 intentionally deepened source lessons as if they must retain old archived markup. The current assertion now source-verifies every visible field for those 85 lessons and retains strict parity for the other three routes. This correction is committed but **runtime-pending**; no Cloudflare/local full-build pass is claimed. Request the next Cloudflare log for the latest PR head after this documentation update.

B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. All pre-existing Jobs provenance, F03/F07, department/vacancy, snapshot/reproducibility, external-consumer, rollback/recovery, independent-review and owner-acceptance gates remain open. See Session 163 report.

## Session 155 — editable reasoning lesson migration / Cloudflare build repair (2026-12-01)

PR #15 is OPEN / DRAFT / UNMERGED at exact head `d1300889b61513fddc64a885f9b42c506036e40f`. The Cloudflare failure at prior head `43a26bc` was a fail-closed frozen-lesson source-lock mismatch for `components/PushSetup.tsx`, not a credits/billing error. All 88 preserved reasoning URLs were confirmed to have editable source routes. The old 243-file HTML/RSC/static-asset overlay is no longer part of the build; source-generated pages are authoritative. A post-build assertion compares the main content of all 88 pages with the read-only archive, checks the current root-layout bundle and the source-owned 480px header fix. The legacy apply script now fails safely if invoked.

The new code's Node syntax check and synthetic 88-route assertion fixture passed. The actual repository build and Cloudflare preview remain PENDING; The latest Cloudflare bot comment reports BUILD FAILED for exact application implementation commit `d1300889b61513fddc64a885f9b42c506036e40f`. Current PR head `ea231ceda232481a79214c192534003d2a26116e` is seven project-control-only paths later; compare confirms no application/test paths changed after d130, so the failed build applies to the current application tree. The exact failure cause is not yet available from the dashboard log. No GitHub combined statuses, Actions workflow runs or independent reviews were returned. No GitHub combined statuses, Actions workflow runs or independent reviews were returned. No production/Supabase, canonical data, billing, secret, deployment, merge or PR-close action. See Session 155 report.

B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. All pre-existing data, snapshot, consumer, rollback and independent acceptance gates remain open.

## Session 154 live-head refresh — 85a86bc (2026-12-01)

GitHub PR #15 is OPEN / DRAFT / UNMERGED at `85a86bc88df3fe5849dad61e43080f615cb6fa0b`. Compare from tested candidate `58a2eaf439ae357683350ba45bae23c3ee7c91ec` is 24 commits across eight paths, all project-control documentation; no application/test/canonical-data paths changed. Cloudflare bot for this exact head reports **Build in progress** at last check (previous head `550ced9` had failed); do not infer success until a completed exact-SHA result is observed. Combined status and workflow-run collections are empty; PR review collection is empty. Rollback/recovery and snapshot/consumer/independent-review/owner-acceptance gates remain open.

Correction to Session 154 interpretation: commit 58a2eaf439ae357683350ba45bae23c3ee7c91ec changes only a validator comment; it does not change validator logic or emitted warning text. The exact-candidate output already correctly reports the UDMA source qualification. The earlier Session 154 wording that called this a validator-output/logic correction was inaccurate and is superseded. The 13/13 evidence_url pointers are present; the warning remains due solely to source qualification.

## Session 154 — exact-candidate rerun and current preview disposition (2026-12-01)

- Owner supplied complete Termux output from detached worktree at exact candidate `58a2eaf439ae357683350ba45bae23c3ee7c91ec`; exact SHA assertion passed.
- **PASS:** Node syntax checks for seven named generator/test files; exam-source/cycle-authority contract; data-foundation validator **20 checks PASS / 6 warnings / 0 failures**; freshness; five static CSV projections byte-identical; isolated 688-page build; generated About disclosure assertion.
- WB-DA warning now correctly states that 13/13 canonical evidence_url pointers are present; remaining warning is source qualification (21-name table vs nearby narrative wording that may imply 22 including KMDA; capture dated 2025-10-10; no proof of statewide denominator/current operational status).
- Exact GitHub compare: candidate `58a2eaf439ae357683350ba45bae23c3ee7c91ec` to current PR head `550ced9fffa5b2ddcc8b2e0dd14b110fe05c6fe9` is 8 commits / 8 paths, all project-control documentation only. No application, test, or canonical-data paths changed; tested app/test tree therefore matches current PR head, although commands ran at the pinned candidate SHA.
- Cloudflare bot comment for exact current PR head `550ced9fffa5b2ddcc8b2e0dd14b110fe05c6fe9` reports **Build failed** (not in progress/success). Combined status list empty; workflow-run list empty; PR reviews empty. Failure logs not inspected/available here. Preview gate remains OPEN/BLOCKED.
- PR #15 remains OPEN / DRAFT / UNMERGED. Rollback/recovery, snapshot atomicity/provenance, third-party consumer inventory, six substantive validator warnings, withheld department edges, vacancy-post relationships, independent review and owner acceptance remain open.

## Session 154 follow-on — validator warning correction candidate (2026-12-01)

The WB-DA validator warning was inspected against the current canonical relations and validator condition. All 13 research-added canonical evidence_url pointers are populated. The warning remains because the UDMA source qualification is nonempty: its table lists 21 names while nearby narrative wording may imply 22 including KMDA; its footer is dated 2025-10-10; it does not establish current operational status or statewide completeness. A minimal validator-message correction is committed at candidate 58a2eaf439ae357683350ba45bae23c3ee7c91ec and is limited to app/jobs/_tests/assert-b2g1-data-foundation.mjs. No canonical data changed. Exact-SHA validation is now pending for this modified validator; Session 153 PASS at 05658d01 remains prior-candidate evidence only. B2G-1 remains NOT ACCEPTED / NOT SEALED.

## Session 154 — live-head and acceptance reconciliation (2026-12-01)

- Verified PR #15 head: `d26b15e039afb9973e6ff79936e18660129183da`; PR remains OPEN / DRAFT / UNMERGED, base `senior/b2g-0-blueprint-reconciliation-2026-12-01`.
- GitHub compare from tested application/data candidate `05658d01e058571797aa2343cf4b06d5f3fb9fab` to current head reports 24 commits and changes in exactly nine paths, all documentation/project-control paths. No application, test, canonical JSON/CSV, or runtime input changed in that interval. Session 153 owner-run runtime evidence therefore remains applicable to the current application/data tree; it was not rerun at the current commit SHA.
- Owner-run candidate evidence: exam/cycle contract PASS; data-foundation validator 20 checks PASS / 6 substantive warnings / 0 failures; freshness PASS; five static CSV projections byte-identical; isolated build PASS (688 pages, NUMBERS counts match, no dangling slugs); generated About disclosure assertion PASS. Not Actions CI and not independent review.
- Current-head status: no combined status checks, no PR-triggered workflow runs, no submitted PR reviews. The only returned Cloudflare bot comment reports a failed build for older commit `0cf505e`; it does not establish success or failure for current head `d26b15e039afb9973e6ff79936e18660129183da`. Current-head preview remains UNVERIFIED / OPEN.
- Remaining blockers: six substantive validator warnings; 238 withheld `post_department` relationships; zero `vacancy_post` edges and unresolved candidate joins/attachments; snapshot atomicity/provenance; rollback/recovery rehearsal; unknown third-party consumers; current-head preview; independent review; explicit owner acceptance.
- No canonical data mutation, production/Supabase write, Actions run, deployment, billing action, secret change, merge, or PR closure. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.
- Detailed record: `docs/project-control/session-reports/SESSION-2026-12-01-154-senior-B2G-1-live-head-acceptance-reconciliation.md`.

## Session 153 validation update — 2026-12-01

Owner supplied Termux output confirms exact-candidate validation at `05658d01e058571797aa2343cf4b06d5f3fb9fab`: exam/cycle contract PASS; data-foundation validator PASS (20 checks, 6 warnings, 0 failures); freshness PASS; all five static CSV projections byte-identical; isolated Jobs build PASS (688 pages, NUMBERS counts match, no dangling relation slugs); generated About disclosure assertion PASS. This is owner-run local evidence, not GitHub Actions CI or independent review. The six evidence/data warnings remain open and unwaived. Current PR #15 head observed after project-control sync: `c2d576465b22d62287fec77e54337a80f81a6a66`; PR remains OPEN/DRAFT/UNMERGED. The application/test candidate is earlier than current HEAD; intervening commits are documentation/project-control-only. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.
## Senior Session 153 — bounded B2G-1 acceptance audit (2026-12-01)

The Session 153 report records Batch A generation/rollback and snapshot-integrity findings, Batch B internal consumer/trust inventory, and a targeted About-page disclosure correction. Starting HEAD was `aafedcc165da248fb836cde6557ae3c67c669a92`; previous tested application/data candidate remains `1ce43c36d8c7b52f312878b82c28c1714cb535ab`. New application/test candidate is `05658d01e058571797aa2343cf4b06d5f3fb9fab`; Session 153 changes are not runtime-validated.

The current source snapshot has 35 exams / 0 HTTPS family sources; 348 posts / 12 HTTPS source links / 336 null; 59 legacy exam-authority associations / 0 verified cycle roles; 7 vacancies / 0 vacancy-post edges; and 238 withheld post-department relationships. `relations.json` and `NUMBERS.json` have different recorded generation dates and no demonstrated shared atomic manifest.

The Jobs builder recreates `public/jobs/`; the repository ignore file does not ignore that whole tree. It must run only in an isolated disposable checkout. Feed and static CSV generators write multiple files sequentially; no rollback rehearsal or atomic snapshot proof exists. Third-party consumers remain unknown.

A dynamic evidence disclosure helper, About-page consumer correction, focused unit test, generated-page assertion, generator-comment corrections and Data Contract v1 count correction are committed. Exact-SHA syntax, focused tests, validator, read-only CSV parity, isolated build and generated About assertion remain pending. No gate is waived.

B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. PR #15 remains OPEN / DRAFT / UNMERGED. See `docs/project-control/session-reports/SESSION-2026-12-01-153-senior-B2G-1-rollback-snapshot-consumer-disclosure.md`.

## Senior Session 152 — F15 exporter safety review (2026-12-01)

F15's read-only static CSV parity gate is PASS for candidate `1ce43c36d8c7b52f312878b82c28c1714cb535ab`: owner-run `static-csv.mjs --check` confirmed all five projections byte-identical. Source review confirms `--write` requires the additional `--confirm-static-csv-overwrite` flag, check/write are mutually exclusive, confirmation-only and unknown flags are rejected, and only the five named CSVs are written in write mode. The pure `csvText` import does not execute feed generation. Write mode was not run; no regeneration permission is implied. See Session 152 report.

Rollback/recovery remains OPEN / NOT TESTED; PR #15 remains unmerged, and keeping it unmerged is the current safety control. Snapshot atomicity, external consumer/trust inventory, current-head Cloudflare preview, independent review and owner acceptance remain open. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Senior Session 151 — F03/F07 exact-HEAD validation (2026-12-01)

Owner-run Termux validation is now confirmed PASS against exact application/data candidate `1ce43c36d8c7b52f312878b82c28c1714cb535ab`. Four Node syntax checks, focused F03/F07 contract regression, read-only five-file static CSV parity, freshness regression, full data-foundation validator (**20 checks passed, 6 warnings, 0 failures**), 688-page static build, and all five generated HTML assertions passed. This supersedes Session 150's pending-validation wording; Session 150 remains historically accurate at its creation time. Exact results and remaining warnings are in `docs/project-control/session-reports/SESSION-2026-12-01-151-senior-B2G-1-F03-F07-exact-head-validation.md`.

F03/F07 implementation and local exact-candidate validation are PASS. The six data-foundation warnings are not waived. Remaining gates: 336 post source gaps; 0 vacancy_post edges; 238 withheld post_department edges; snapshot atomicity; external consumer/trust inventory; rollback/recovery; successful current Cloudflare preview; independent review and owner acceptance. PR #15 remains OPEN / DRAFT / UNMERGED at head `532963fba8a7952658130e26e37f77b7bb81aece`. No combined status checks, PR-triggered workflow runs or independent reviews were returned. Latest Cloudflare bot result is a failure for older `55ff70b`, not proof for current head. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

## Senior Session 150 — F03/F07 implementation candidate (2026-12-01)

Owner approved the bounded F03 family-source and F07 additive cycle-role plan. Application/data candidate SHA: `1ce43c36d8c7b52f312878b82c28c1714cb535ab` (later commits in the same branch are documentation/control only). PR #15 remains OPEN / DRAFT / UNMERGED. Added `exam_cycles[]` and `exam_cycle_authority[]` as empty arrays; added controlled role/evidence/status contract helpers; updated the static HTML consumers to show family-level exam source only when `exams.source_url` is HTTPS and to show legacy authority links as role-unverified. Only exact-primary, HTTPS, scope-noted cycle authority edges can become public verified roles. All 59 legacy edges, all 35 `authority_slugs` values and all 35 null family source URLs remain unchanged.

Added focused regression and expanded full validator. Owner-run exact-candidate validation and generated HTML assertions are PENDING; run the exact detached-SHA command in Session 150 report. This is not a runtime pass and not a seal. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Remaining provenance, vacancy/post, department, snapshot, trust, rollback, Cloudflare and independent review gates remain open.

## Senior Session 149 — bounded closure review (2026-12-01)

Exact live PR head is `e43ade77a64ff7690ba4001f7e6f6ef3e8f2c9c6` (PR #15 OPEN / DRAFT / UNMERGED). Owner-run Termux validation at this exact SHA: three Node syntax checks PASS; `static-csv.mjs --check` confirms all five CSV projections byte-identical; focused freshness regression PASS; full data-foundation validator 18 checks PASS / 6 warnings / 0 failures. WB-DA 13-row evidence_url patch and prior 12-row post source_url patch are present and validated. No Actions workflow runs were returned; Cloudflare bot comment reports Pages build failed for `e43ade7`. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

F03 and F07 remain HIGH / OPEN: 35/35 exam source_url values null and HTML consumer ignores the field; 59/59 exam_authority edges remain role=conducting, with 37 rows unbound to exact cycle/notice and role-aware consumers/validator/legacy crosswalk not implemented. Other open items: 336 post source_url nulls, 0 vacancy_post edges and unreadable attachments/conflicts, 238 withheld post_department edges, non-atomic relations/NUMBERS snapshots, external consumer/trust inventory, rollback/recovery, failed Cloudflare preview and independent review. Do not repeat bounded Session 136 PSC research or re-open approved 12 post / 13 WB-DA patches absent a concrete contradiction. See Session 149 report for the two-round closure plan.

## Senior Session 148 — WB-DA evidence_url patch applied (2026-12-01)

Owner approved the exact 13-row Session 146 WB-DA patch. Applied only 13 existing `research_added_evidence[].evidence_url` null values to the official UDMA identity/listing URL in canonical commit `8c1c9da0a856ff94e99f586588088660d4101bd0`; pre-commit semantic diff was exactly 13 scalar changes. CEO row and eight original-source members untouched. Scope does not establish current operation, powers, employer/recruitment role, contacts or vacancies. Proposal CSV/guide and Session 148 report updated; latest branch head `90fcb8920e9beb68d0012621321bcce2771459a9`. Exact-head Termux validator and read-only static CSV parity re-run remain pending. PR #15 OPEN / DRAFT / UNMERGED. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Senior Session 147 — F03 exam source_url consumer audit (2026-12-01)

Source audit: 35/35 `exams.json` source_url values remain null. Static CSV includes the field, but `build.mjs` does not consume it and hardcodes “no official link” on every exam page. Current authority-homepage route candidates are explicitly not exam evidence. Many exam records are composite/multi-cycle; family-level scalar URL must not be a single-cycle notice. Proposed family-scope-only semantics, cycle-scoped evidence and conditional HTML link; not implemented. Report: `docs/project-control/session-reports/SESSION-2026-12-01-147-senior-B2G-1-F03-exam-source-consumer-audit.md`. No canonical/code changes or runtime tests. F03/F07 HIGH/OPEN; B2G-1 NOT ACCEPTED/NOT SEALED.

## Senior Session 146 — WB-DA evidence_url patch proposal (2026-12-01)

Prepared exact 13-row proposal to set only the existing WB-DA research-added `relations.research_added_evidence[].evidence_url` fields from null to the official UDMA page `https://udma.wb.gov.in/bengali/history`. All 13 canonical slugs/names match the official enumerated Development Authorities table; source capture ID `B2G1-EV-WBDA-001`, page last updated 2025-10-10, captured 2026-12-01. Raw HTML is not archived and source wording leaves statewide denominator qualified. Exact-SHA proposal validation: 13 rows/9 columns; all 13 current values null; no canonical relation file changed. Proposal status AWAITING OWNER APPROVAL / NOT APPLIED. See `docs/project-control/session-reports/SESSION-2026-12-01-146-senior-B2G-1-WBDA-evidence-url-patch-proposal.md`. No production or DB change.

## Senior Session 145 — F07 legacy-domain evidence binding (2026-12-01)

Added first-party PSC Announcement 122/2024 evidence to 12 PSC legacy-domain edges; classified them as alias provenance, not separate conductors. Added first-party WBSSC current/old host evidence to six rows: old host is a notice publisher for 2nd SLST(AT) 2025 and an official host in other rows, but not a second Commission; current Commission identity confirmed, exact cycle/role still open. Final ledger SHA `0eaa2f6cbb35fd6f1d4047c3d7172b8ef9672e86`: 59 rows/15 columns/59 unique keys; 22 bounded identity/cycle/alias dispositions and 22 source URLs; 37 remain unbound to exact cycle/notice. No canonical/code changes or runtime tests. F07 HIGH/OPEN; B2G-1 NOT ACCEPTED/NOT SEALED. Report: `docs/project-control/session-reports/SESSION-2026-12-01-145-senior-B2G-1-F07-legacy-domain-evidence-binding.md`.

## Senior Session 144 — F07 59-edge cycle/evidence ledger (2026-12-01)

Created machine-readable 59-row/15-column ledger and reconciliation note. Verified one-to-one against all 59 canonical `exam_authority` edges: 59 unique keys, zero mismatches, 30 evidence-artifact pointers all resolve. Four exact first-party source URLs bind bounded evidence for edges 13, 14, 30 and 41; edge 31 is KPS legacy alias-only. 54 rows remain explicitly unbound to an exact cycle/notice. The five bounded rows are not all accepted relationships: two are contradictions, one successor/finalisation, one alias-only, one partial employer/recruiter scope. Documentation only; no canonical/code changes or runtime tests. Ledger: `docs/b2g/B2G-1_F07_59_EDGE_CYCLE_EVIDENCE_LEDGER_SESSION144_2026-12-01.csv`. Final substantive ledger SHA: `d448ebf34385d02ed307539881460130d0eacc7c`. F07 HIGH/OPEN; B2G-1 NOT ACCEPTED/NOT SEALED. Full report: `docs/project-control/session-reports/SESSION-2026-12-01-144-senior-B2G-1-F07-59-edge-cycle-evidence-ledger.md`.

## Senior Session 143 — F07 consumer compatibility audit (2026-12-01)

At starting HEAD `13fc5903c37ceb70c04b1d57df3cf54b5568c6df`, read-only source review confirms 59/59 `exam_authority` edges are `conducting` across 35 exam families and 17 distinct linked authority identities. Crucially, `app/jobs/_gen/build.mjs` ignores `edge.role`: all linked bodies are rendered under “Run by”, counted in the conducting directory, and listed as “Examinations run”. The validator checks legacy triple/endpoints and parity with `exams.authority_slugs`, but no role enum, cycle/notice, evidence URL or scope. Therefore role-string changes alone cannot fix the UI; edge changes must coordinate the legacy exam authority list. Added consumer audit and updated role proposal; documentation only, no canonical/code changes. Substantive audit commit: `48aa21a0d0e54e9de18c630d79854c6b6500cf95`. F07 HIGH/OPEN; B2G-1 NOT ACCEPTED/NOT SEALED. Full report: `docs/project-control/session-reports/SESSION-2026-12-01-143-senior-B2G-1-F07-consumer-compatibility-audit.md`.

## Senior Session 142 — approved post source patch and exact-SHA validation (2026-12-01)

Owner approved and applied exactly the 12-row post source_url patch and Session 141 field semantics. Data commit `54399477938b8fad95a826f5813cdffc1f35efaf` changes only posts.json and regenerated posts.csv; only the 12 approved source_url fields changed. Owner-run exact-SHA Termux validation (Node v24.22.3): three syntax checks PASS; all five static CSV projections byte-identical; enhanced validator 18 checks passed, 6 warnings, 0 failures. Twelve of 348 posts now have approved source_url values; 336 remain null. The focused freshness regression was not rerun at this SHA; Session 140's separate PASS remains evidence for unchanged code/test. PR #15 OPEN / DRAFT / UNMERGED. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED. No merge/deploy/production/DB/Actions/billing/secret changes. Full report: `docs/project-control/session-reports/SESSION-2026-12-01-142-senior-B2G-1-approved-post-source-patch-validation.md`.

### Session 141 project-control integrity check

WORK_REGISTER.csv formatting was repaired for four malformed legacy rows; no data/status values changed. RFC4180-aware parse now returns 28 data rows, 11 fields per row, zero malformed rows. Session 141 report records the correction.

## Senior Session 141 — B2G-1 post source proposal revalidation (2026-12-01)

Revalidated all 12 exact rows in the existing post source_url proposal against first-party issuer sources. DCRT, WBSSC, three WBCSC ads, WBSETCL and WBHIDCO were directly inspected; WBBPE's official indexed PDF text confirms the Primary Assistant Teacher notice but direct PDF retrieval timed out. Upper Primary is supported by statutory Rules 2025, not a current recruitment notice. No canonical rows changed. Exact 12-field patch and v1 field semantics still require explicit owner approval. All 348 canonical post source_url values remain null. Report: docs/project-control/session-reports/SESSION-2026-12-01-141-senior-B2G-1-post-source-proposal-revalidation.md. Session 140 freshness runtime PASS and Session 135 validator/parity applicability remain as recorded.

## Senior Session 140 — owner-run freshness runtime validation (2026-12-01)

Exact target SHA `f4d16562055e4e34af0650a0fe85818d1fb4a2de` was validated by the owner in an isolated Termux archive checkout (`~/apexia-b2g1-verify-f4d1656`), preserving the original stale checkout. Node v24.22.3; all four pinned blob hashes matched; `node --check` passed on build.mjs, composites.mjs, freshness.mjs and assert-b2g1-freshness.mjs; focused test returned `B2G-1 freshness semantics: PASS`. This closes the focused freshness runtime evidence gap only. Session 135's 18-check/six-warning validator and five CSV projection parity results remain applicable to the unchanged nine-file scope established in Session 139. PR #15 remains OPEN / DRAFT / UNMERGED. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN; M5 NOT ACCEPTED. Remaining F03/F07, source provenance, vacancy/post, snapshot pairing, external consumer, trust, rollback, Cloudflare preview and independent acceptance gates remain open. No canonical, production, DB, Actions, deployment, billing, secret or merge changes. Report: `docs/project-control/session-reports/SESSION-2026-12-01-140-senior-B2G-1-owner-run-freshness-runtime-validation.md`.

## Senior Session 139 — freshness implementation takeover and verification (2026-12-01)

Session 139 code candidate `6121e8048b92229868a88b67c791778d628ce943`; subsequent Session 139 commits are project-control/documentation-only. Recheck the live branch ref before any further write. PR #15 remains OPEN / DRAFT / UNMERGED. The freshness implementation and focused regression test are present on the current head (four exact blob SHAs and scope in Session 139 report). Source-level review passed. Session 135's 18-check validator (six warnings, zero failures) and five static CSV projection parity results remain applicable because the exporter, validator and seven canonical JSON/NUMBERS inputs are exact-blob unchanged from tested SHA `24f15e7...`; this does not prove the new freshness test. Actual Node syntax and focused freshness regression execution remain NOT RUN and must be completed in existing Termux against the live branch head. Session 138's report remains historically accurate for its audit point; Session 139 records the later implementation state. No canonical data, production, DB, Actions, deployment or merge changes. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN; M5 NOT ACCEPTED. Report: `docs/project-control/session-reports/SESSION-2026-12-01-139-senior-B2G-1-freshness-implementation-verification.md`.

## Senior Session 138 — freshness and consumer compatibility audit (2026-12-01)

Starting HEAD `654ded27e90fd1aa2755a233e12bf19b0816b989`. Repository-internal consumer paths documented: build-time JSON snapshots → static pages/search index; search client consumes generated search JSON; feeds generator consumes relations/authorities; CSV downloads are narrow projections. Found freshness discrepancy: relations snapshot exported 2026-11-22 and NUMBERS generated 2026-11-21; build reads committed files, not live DB, but freshness helper comment and stale banner do not distinguish snapshot date from site build date. Proposed a narrow UI-copy/helper correction and tests; no app/code/canonical changes applied. Contract v1 remains proposal-only; external consumer inventory remains open. F15 read-only check and dual-flag write guard confirmed by source; normal build is not read-only. F16 Session 98 semantics remain closed. B2G-1 NOT ACCEPTED / NOT SEALED. Report: `docs/project-control/session-reports/SESSION-2026-12-01-138-senior-B2G-1-freshness-consumer-compatibility.md`.

## Senior Session 137 — bounded B2G-1 cross-gate review (2026-12-01)

Verified current branch HEAD `2020ffe7d5af0d3c2cc77056191cf21f4a575448`. Compared with owner-run validation SHA `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`: 55 changed paths, all documentation-only; zero application/code/data files changed. Session 135 runtime evidence (3 syntax checks, regression fixtures, 18 validator checks PASS / 6 warnings / 0 failures, five static CSV projections byte-identical) remains applicable to the unchanged code/data tree; do not repeat Termux checks unless code/data changes. Session 136 six-exam dispositions retained; MVI Technical 18/2024 remains null-preserving. Post-source ledger remains 12 VERIFIED / 8 REVIEW_REQUIRED / 1 CANDIDATE_ONLY / 6 no-source; exact 12-row source_url proposal remains unapproved. F07 remains 59/59 `conducting`; vacancy_post remains 0 with 12 candidate edges and seven candidate new post identities. No canonical changes. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN; M5 NOT ACCEPTED. Report: `docs/project-control/session-reports/SESSION-2026-12-01-137-senior-B2G-1-bounded-cross-gate-review.md`.

## Senior Session 120 — court stenographer cycle audit (2026-12-01)

First-party notices show three incompatible stenographer cycles currently conflated by `hc-steno`: High Court Appellate Side PA/Stenographer Grade-C 2024 (two shorthand phases: 120wpm 5m + handwritten transcription45m; second 120wpm + computer transcription30wpm; no general English/GK written paper or interview in notice); City Civil Court English Stenographer Group-B 2024 (English MCQ100 qualifying + dictation/transcription400 + typing100 + Personality Test + Computer Operation); Jhargram Judgeship Grade-II/III 2024/25 (dictation/transcription200 + computer typing100 + Personality Test30, grade-specific shorthand/typing speeds). Jhargram follow-up confirms exam 02-11-2025 and later typing/interview/result phases in 2026. Current canonical generic Written Exam/Skill Test and English/GK/Shorthand/Typing subjects are not universal. F07: City Civil Court authority missing from exam row; Jhargram court authority absent; High Court Formflix role not proven for paper-based 2024 application. No canonical changes/runtime tests. Report: SESSION-2026-12-01-120-senior-B2G-1-court-stenographer-cycle-audit.md.

## Senior Session 119 — SLST cycle and authority audit (2026-12-01)

First-party WBSSC FAQ confirms 2nd SLST (AT) 2025 is only IX-X/XI-XII: OMR 60 MCQ, 60 marks, 90m, no negative; academic 10 + prior teaching experience 10 + oral interview 10 + lecture demonstration 10 = 100. Interview shortlist approx 1.6:1. Subject syllabus is to be published separately; generic PT GK/English/Arithmetic and Mains labels are unsupported. Gazette Rules 2025 distinguish Upper Primary (academic10 + TET40 + written25 + oral15 + lecture demo5 + experience5) from IX-X/XI-XII (60+10+10+10+10). Official portal separately lists 1st SLST SPL EDU 2025 and 1st SLST NTS 2025; neither is the 2nd SLST AT cycle. F07: Central Commission conducts; old site is notices/legacy host only; Regional Commissions perform verification/counselling/recommendation under the 2025 Rules. No canonical changes/runtime tests. Report: SESSION-2026-12-01-119-senior-B2G-1-SLST-cycle-and-authority-audit.md.

## Senior Session 118 — WBMSC authority and advertisement-cycle audit (2026-12-01)

First-party WBMSC portal Ad 09/2025 (NKDA) covers 11 post categories; written MCQ + Personality Test, final merit written+PT, but marks/duration/subjects not stated and syllabus expressly deferred. First-party Ad 12/2025 (Changrabandha Development Authority) covers AE Civil, SAE Civil and Draftsman: written OMR 200 (100 MCQ, 2 marks, −1 wrong, 90m) + Personality Test 40; syllabus differs by post (AICTE degree Civil, AICTE diploma Civil, or Madhyamik GK/English/Current Affairs/Maths plus Draftsmanship). Draft Ad 14/2025 KMC AE Mechanical is explicitly a draft and cannot be treated as final evidence. Existing `wbmsc-services` catch-all subjects/stages are unsupported as universal; retain WBMSC as conducting authority/family index and model cycle/post/employer-specific records. F07 candidate roles: NKDA/Changrabandha employer, WBMSC conducts, ApplyThruNet portal, UDMA requisition context. No canonical changes/runtime tests. Report: SESSION-2026-12-01-118-senior-B2G-1-WBMSC-authority-advertisement-cycle-audit.md.

## Senior Session 117 — municipal 2025 source and authority reconciliation (2026-12-01)

First-party UDMA Order 127(Law), 03-03-2025, confirms ULB recruitment is to be through WBMSC and distinguishes requisition routes: municipalities/NAAs via Director of Local Bodies; Municipal Corporations/Development Authorities via UDMA. For KMC cycle mapping, distinguish KMC employer (`kmcgov-in`), WBMSC conducting authority (`mscwb-org`), ApplyThruNet application portal (`mscwbonline-applythrunet-co-in`), and UDMA requisition/administrative route context. Conservancy Mazdoor Advt. 04/2025 official notice and addendum endpoint links were recovered from the secondary page but official download fetch failed (cache miss; WBMSC root HTTP 406). One-page issuer-authored mirror confirms KMC, 675 posts, eligibility/duties, but no stages/marks/syllabus. Scheme and application deadline remain unresolved; secondary reports conflict. 2020/2022/2025 Mazdoor cycles remain distinct; Paribesh Bandhu 05/2025 is separate and currently cross-included in municipal-mazdoor posts_covered. F07 proposal only; no canonical changes/runtime tests. Report: SESSION-2026-12-01-117-senior-B2G-1-municipal-2025-source-and-authority-reconciliation.md.

## Senior Session 116 — WBHRB cycle audit (2026-12-01)

WBHRB Staff Nurse Grade-II GNM Advt. 7/2025 initially assigned Academic 75 + experience 10 + interview 15, with discretion to hold CBT later; follow-up notices confirm CBT held 31-12-2025 and 01-01-2026, raw marks /100 pro-rated/normalized to 85 and interview shortlisting. Bengali/Nepali dictation is a gate at interview. Pharmacist Grade III Advt. 10/2023 has base Academic 75 + A-category experience 10 + interview 15; preliminary test only conditional for shortlisting if many applications, with marks distribution subject to change if held. Existing hrb-services merges Staff Nurse, Medical Officer, Pharmacist, Homoeopathic MO and Physiotherapist into one generic scheme and “+ GK” subjects; cycle-specific distinctions required. Medical Officer/Homoeopathic MO/Physiotherapist remain unreviewed. Third-party notice copies; official archive retrieval outstanding. No canonical changes/runtime tests.

## Senior Session 115 — power utility cycle and authority audit (2026-12-01)

First-party schemes recovered: WBSETCL REC/2026/04 JE Electrical Gr-II (100 posts) and Office Executive (20): technical CBT 85 + PI 15; OE CBT 85 + PI 15, each with separate subjects. WBSEDCL MPP/2025/04 JE Electrical Gr-II: CBT 85 + PI 15 with different component distribution. WBSEDCL MPP/2017/04 Office Executive: written 100 + CPT 20 + Viva 30. Current `power-je`/`power-oe` combine both utilities and genericise schemes. F07 issue: current exam authority slugs list WBERC + WBSEDCL, omit WBSETCL; WBERC authority row labels regulator as employer. Candidate role correction only; no canonical changes/runtime tests.

## Senior Session 114 — WBSSC non-teaching recruitment rules audit (2026-12-01)

3rd RLST (NT) 2016 Advt. 01/NT/2016: Clerk written 60 + academic 10 + personality 5 + typing/computer 25 = 100; Group D written 45 + personality 5 = 50. Both written tests 1h MCQ, no negative. 2016 syllabus was said to be on WBSSC site but was not recovered. 2025 Non-Teaching Staff Rules supersede prior rules: Clerk OMR 60 + academic 10 + similar experience 5 + oral interview 10 + typing/computer 15 = 100; Group D OMR 40 + experience 5 + interview 5 = 50. Subject syllabus/duration determined by Commission. Existing wssc-group-cd generic row omits score components and cycle differences; post taxonomy needs review. Third-party copies of issuer/Gazette texts; no canonical changes/runtime tests.

## Senior Session 113 — High Court / district judiciary LDA audit (2026-12-01)

First-party Calcutta High Court Notification 6785-RG (2024) confirms 291 Appellate/Original Side LDA posts: Phase-I OMR 100/90m (Arithmetic, GK+Computer, General Intelligence, English; −1 wrong; screening-only); Phase-II written 300/3h (Arithmetic, English essay/précis, GK); Phase-III viva 100; final merit Phase-II + viva. Official follow-ups confirm Phase-I and 2,947 candidates qualified for Phase-II. City Civil Court 2025 district judiciary notification separately establishes LDA Phase-I 100 MCQ/90m (−0.5), Phase-II descriptive English 50 + Bengali/Hindi 50, then personality 30 + computer proficiency 20; Summon Bailiff has distinct written 100 + personality 30. City Civil Court 2024 notice confirms separate Stenographer and Group-D examination dates but not schemes. Existing hc-ldc/hc-clerical/hc-groupd broad rows conflate High Court and district judiciary cycles; cycle-specific proposal only. No canonical changes/runtime tests.

## Senior Session 112 — municipal SAE 2023 branch audit (2026-12-01)

WBMSC KMC SAE Advt. 01/2023 Civil (67), 02/2023 Electrical (10) and 05/2023 Mechanical (10) prescribe a common OMR written 200 (100 MCQs, 2h, −1 wrong) + Personality Test 40, combined merit 240. Syllabi are AICTE-approved diploma-level content for each respective branch; no GK is prescribed. Existing `municipal-sae` generic “Written Exam, Interview” and inclusion of GK are not cycle-accurate. Third-party-hosted issuer-authored signed notice copy; first-party source URL unresolved. Documentation-only, no canonical changes/runtime tests. F03 remains HIGH / OPEN.

## Senior Session 111 — WBMSC Junior Assistant cycle audit (2026-12-01)

WBMSC Advt. 1/2022 for 21 KMC Junior Assistant posts explicitly states method and syllabus will be notified later; the current generic Written Exam + Typing Test / GK-English-Arithmetic cannot be assigned to this cycle. Separate Advt. 15/2024 is reported by secondary source as 200 KMC posts with offline MCQ written tests on 03/02, 17/02 and 24/02/2024; typing stage and full syllabus remain unverified. Current `municipal-ja` scope “Clerk under Municipalities” may conflate KMC Junior Assistant with municipal/district LDC. Third-party copies only; first-party WBMSC original not recovered. No canonical changes/runtime tests. F03 HIGH / OPEN.

## Senior Session 110 — WBMSC municipal cycle separation (2026-12-01)

Municipal F03 audit identified cycle/post conflation: FSO Advt. 21/2018 (Food Safety Officer/Food Inspector under KMC) expressly deferred method/syllabus and references Advt. 12/2018 applicants; FSO Advt. 3/2022 is a distinct detailed 300-mark OMR + 60-mark Personality Test cycle. Conservancy Mazdoor Advt. 11/2020 (written + personality + qualifying field test), Advt. 4/2022 (Read & Write + time-based Field Test, 104 KMC posts), and Advt. 04/2025 (675 KMC posts, scheme unresolved) are not one common scheme. Paribesh Bandhu Advt. 05/2025 is separate KMC post/recruitment (64 posts); its inclusion in `municipal-mazdoor.posts_covered` is unsupported. All newly inspected copies are third-party-hosted issuer-authored notices; WBMSC first-party URLs remain unresolved (site HTTP 406). No canonical changes/runtime tests. F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.

## Senior Session 109 — B2G-1 municipal FSO cycle audit (2026-12-01)

WBMSC Advertisement 3/2022 for Food Safety Officer under KMC was inspected as a complete signed issuer-authored PDF copy hosted on a third-party mirror. It establishes objective written 300 (150 MCQs, 2½h, −1 wrong) → Personality Test 60, General Studies plus detailed Food Science/Food Safety topics. Existing `municipal-fso` row has material title/post/stage/syllabus mismatch (“Food Safety Inspector”); cycle-aware proposal recorded, not applied. Original WBMSC-host PDF URL remains unverified; no canonical source_url assigned. A one-page copy of Conservancy Mazdoor Advt. 04/2025 confirms a separate KMC cycle but does not expose selection pages; 2025 scheme remains unverified and is not conflated with 2020. No canonical changes or runtime tests. F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 deferred.

## Senior Session 93 addendum — ICDS Supervisor source recovery (2026-12-01)

PSC first-party records confirm ICDS Supervisor (Female Only) Examination (for AWWs/CWs), 2019 / Advt. 08/2019 and Written Examination -> Viva-Voce. The generic Preliminary/Mains stages are unsupported; subject/syllabus remains open. Proposed correction documented in docs/b2g/B2G-1_F03_ICDS_SUPERVISOR_2019_SOURCE_RECHECK_SESSION93_2026-12-01.md. No canonical changes or runtime tests; F03 remains HIGH / OPEN.

## Senior Session 93 addendum — F03 Forest Service source recovery (2026-12-01)

PSC detailed Advertisement 14/2018 recovered and inspected. The 2018 Forest Service examination is explicitly a combined WBFS + WBSFS recruitment cycle, with Preliminary objective MCQ, Main conventional written and Personality Test; 10 WBFS and 172 WBSFS vacancies. Proposed title/scope/stage correction is documented; existing Forest Ranger / Deputy Conservator labels are unsupported by this notice. Paper-wise subjects remain unverified. F03 remains HIGH / OPEN. No canonical changes or runtime tests. See docs/b2g/B2G-1_F03_FOREST_SERVICE_2018_SOURCE_RECHECK_SESSION93_2026-12-01.md.

## Senior Session 93 — B2G-1 KPS authority succession evidence (2026-12-01)

KPS 2016 succession evidence now resolved: official 2017 Repealing Act section 3 transfers WBSSC processes to PSC; WBAT O.A. 536/2018 confirms original Advertisement 04/WBSSC/2016, 150-mark written structure and PSC taking charge; PSC's 06-10-2018 official result explicitly states conducted by erstwhile WBSSC and finalized by WBPSC. Candidate cycle-aware role diff is documented; current canonical edges remain unchanged. The historical WB Staff Selection Commission is distinct from the Central School Service Commission domains already in authorities.json. F03 KPS content evidence is partial: exact Part I subject breakdown and document-verification wording rely on a secondary archived copy. No runtime tests. Session 93 report and KPS evidence document archived. B2G-1 NOT ACCEPTED/NOT SEALED; B2G-2 blocked; B2F G-11 deferred.

## Senior Session 92 — B2G-1 F07 primary-source recheck (2026-12-01)

PSC official migration notice confirms one Commission identity at psc.wb.gov.in with wbpsc.gov.in as a retired legacy host. P&RD Order 5198-PN/O/III/2E-12/2012 (28-08-2023) confirms district-level selection committees for GP/PS/ZP recruitment. WBSETCL REC/2026/04 directly evidences WBSETCL recruitment and selection for JE (Electrical) Grade-II and Office Executive; WBERC section 86 functions are regulatory. KPS WBSSC→PSC succession remains unresolved because direct judgment/result/advertisement inspection is incomplete. Evidence-only addendum and Session 92 report indexed. No canonical changes; no runtime tests. PR #15 OPEN/DRAFT/UNMERGED. B2G-1 NOT ACCEPTED/NOT SEALED; B2G-2 blocked; B2F G-11 deferred.

## Senior Session 91 — B2G-1 F07 role vocabulary and edge triage (2026-12-01)

Created `docs/b2g/B2G-1_AUTHORITY_ROLE_VOCABULARY_AND_EDGE_DIFF_PROPOSAL_2026-12-01.md`. Re-parsed the live branch relationships and mapped all 59 `exam_authority` edges across 35 exams; 59/59 remain `conducting`. Proposal defines a controlled role vocabulary, cycle/notice-scoped relationship requirements and dispositions for every current exam edge set. PSC legacy host duplication, KPS WBSSC→PSC succession, GP/PS DLSC framework, power regulator/employer split, High Court Formflix portal and co-operative employer scope are explicitly qualified. Documentation-only; no canonical changes and no runtime tests. PR #15 OPEN / DRAFT / UNMERGED; B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 deferred. Session 91 report: `session-reports/SESSION-2026-12-01-91-senior-B2G-1-F07-role-vocabulary-and-edge-triage.md`.

## Senior Session 90 — B2G-1 F03/F07/F16 follow-up (2026-12-01)

F16: official Purulia page still lists Memo 990 dates 05-11-2026–19-11-2026 and a separate Corrigendum Order. Exact primary Memo 1018 PDF still not retrieved; secondary report says BAMS→BHMS only. Corrigendum not inspected; no canonical public_state/date change.

F03: fresh PSC official source checks reconfirm exact JE 09/2022 cycle title, Miscellaneous Services 13/2024 19 post categories/three-stage scheme, and combined Forest + Sub-Ordinate Forest Service 2018 title. MVI Technical detailed scheme and Forest original detailed advertisement remain missing. Full 35-exam source audit remains open.

F07: 59/59 exam_authority edges still role=conducting. Role vocabulary and cycle-scoped edge diff require approval; no edge mutation.

PR #15 OPEN / DRAFT / UNMERGED, base unchanged. Session 90 report: session-reports/SESSION-2026-12-01-90-senior-B2G-1-F03-F07-and-F16-followup.md. Docs-only; no runtime tests. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 deferred.

## Senior Session 89 — B2G-1 official notice and MVI follow-up (2026-12-01)

F16: recovered original Memo CMOH/Samiti/990 PDF from the official West Bengal Health & Family Welfare Department host. It confirms application window 05-11-2026–19-11-2026 and registration deadline 18-11-2026; original notice has BHMS eligibility vs BAMS selection-score wording discrepancy. Purulia official index continues to list the same dates and separate corrigendum attachment. Corrigendum PDF itself remains uninspected; Memo 1018/BAMS→BHMS is secondary-only lead. F16 PARTIALLY RESOLVED / OPEN; no state patch.

F03: official PSC confirms MVI Technical Advt. 18/2024 distinct from Non-Technical Advt. 17/2024. Further official-source search did not recover detailed Technical advertisement/scheme; absence from search results is not proof none exists. No exam changes.

PR #15 independently rechecked OPEN / DRAFT / UNMERGED, base unchanged, head SHA 40dbde6291763e18505a3e863f60ef957e36ce96 at session start. Session 89 report: session-reports/SESSION-2026-12-01-89-senior-B2G-1-official-notice-and-MVI-followup.md. Docs-only updates; no runtime tests. B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 deferred.

## Senior Session 88 — B2G-1 F16 and F03 follow-up (2026-12-01)

F16: official Purulia recruitment listing confirms Memo CMOH/Samiti/990 date 02-11-2026, window 05-11-2026–19-11-2026 and a separate corrigendum attachment. Memo 1039 is separately listed for 19-11-2026–03-12-2026; it is not an extension of Memo 990. Internal exported_on=2026-11-22 while Memo 990 public_state remains closing-soon, stale at snapshot. Build-generated UI derives current status from date and does not consume stored public_state; notices.csv does expose the stored value. F16 PARTIALLY RESOLVED / OPEN; exact closed-state patch proposal documented, NOT APPLIED pending primary corrigendum capture and owner approval.

F03: official PSC indicative Advertisement 18/2024 and 2025 recruitment calendar confirm MVI Technical Advt 18/2024 and MVI Non-Technical Advt 17/2024 are separate cycles. Detailed MVI Technical scheme/ad remains outstanding; no exam rows changed. F03 HIGH / OPEN.

Session 88 report: session-reports/SESSION-2026-12-01-88-senior-B2G-1-F16-and-F03-followup.md. F16 disposition: docs/b2g/B2G-1_F16_NOTICE_STATE_DISPOSITION_2026-12-01.md. MVI source addendum recorded in exam semantic review. No canonical data/code/database/Supabase/production changes. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 deferred.

## Senior Session 87 — B2G-1 read-only acceptance review (2026-12-01)

Session 86 owner-provided handover reports all five Termux runtime checks PASS at code SHA `695eda0cca629964ad060b9a8d5fad247f004c83`: both syntax checks, static CSV byte parity (5/5), regression fixtures and full validator (18 checks, 7 warnings, 0 failures). Branch HEAD reported as `815018a6fe04628c5b5314187e733dc8d396473a`; intervening compare to code SHA shows documentation-only changes. Session 86 report is reconstructed from the supplied handover, not a raw transcript.

Session 87 read-only review:
- F16: official Purulia Memo CMOH/Samiti/990 confirms end date 2026-11-19; stored `closing-soon` was stale at export date 2026-11-22. Memo 1039 is a separate notice ending 2026-12-03. Snapshot/current-state semantics remain unresolved; no mutation.
- F03: six PSC-linked records have independently corroborated title/cycle/scope issues; no canonical exam changes.
- F07: all 59 exam_authority edges use `conducting`; evidence supports role distinctions and cycle scoping; no edge changes.
- WB-DA: official UDMA register matches 13/13 research-added Development Authority identities; all 13 canonical evidence_url pointers remain null; exact source-link patch not applied.
- 35/35 exam and 348/348 post public source_url fields remain null; 321 posts internally traced and 27 untraced. Vacancy/post, department, contract, consumer compatibility, trust/evidence and rollback gates remain open.

No canonical JSON/CSV, generated outputs, DB, Supabase production, secrets, deployment, billing or merge changes. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 blocked. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. See Session 87 report and updated blockers.

Session 87 repository-record update: reconstructed Session 86 and Session 87 reports plus SESSION_LOG, CURRENT_STATE, BLOCKERS, EVIDENCE_INDEX, archive README and WORK_REGISTER were committed as documentation-only changes. The last confirmed documentation commit before this current-state refresh was `96af1489358af53506af05c8de0591f210062ba2`; comparison from code SHA `695eda0` shows only documentation/project-control paths changed. Application code and canonical data remain unchanged.

## Senior Session 85 — co-operative recruitment statutory scope (2026-12-01)

Read-only review of official WBCS Act/Rules and 09-07-2026 Calcutta High Court CCE judgment. Section 94(5) general Commission selection scope must be qualified by Chapter XIIIA/CCE status; the Court held that Chapter XIIIA overrides Section 94 for the respondent CCE's recruitment. Six co-operative post rows remain UNTRACED; five group_code C values remain unverified; no canonical mutation. Authority review and post triage updated. Session 84 exporter code SHA remains `695eda0cca629964ad060b9a8d5fad247f004c83`; Termux runtime checks still pending. B2G-1 IN PROGRESS / NOT ACCEPTED; B2G-2 blocked.

## Senior Session 84 — legacy register CSV serializer correction (2026-12-01)

Resolved the source-level `registers.csv` formatting mismatch: original M1b CSV and M4 legacy serializer evidence use Python JSON spacing; guarded exporter now reproduces comma/colon spacing and validator checks exact serialized cells with a regression assertion. Code SHA: `695eda0cca629964ad060b9a8d5fad247f004c83`; PR #15 remains OPEN / DRAFT / UNMERGED. Runtime syntax, five-file CSV check, fixtures and enhanced validator are NOT RUN / pending owner Termux execution. No canonical JSON/CSV or generated outputs changed. B2G-1 IN PROGRESS / NOT ACCEPTED; B2G-2 blocked.

## Senior Session 83 — original special-education source and pinned validation (2026-12-01)

Recovered original WBSSC Memo 1702/7002/CSSC/ESTT/2025 (09-09-2025) for Special Education Teachers in Upper Primary/Secondary/Higher Secondary (Classes V-X or V-XII); WBBPE has a separate primary-school special-education stream. Generic post slug remains REVIEW_REQUIRED pending split/identity decision. External ledger: 12 VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY, six/27 no-source (co-op roles); 321/348 internal traces and 0/348 public source_url unchanged. Session83 Termux overlay pinned to `9e98809a854d0c9755f5518e7c3b01c9fa2c14ee`; owner run pending. Post source_url, exam content and authority-role proposals prepared, none applied. B2G-1 IN PROGRESS / NOT ACCEPTED; B2G-2 blocked.

## Senior Session 82 — B2G-1 special-education source adjudication (2026-12-01)

Official sources establish separate WBBPE primary-school and WBCSSC 1st SLST 2025 special-education recruitment streams. The original WBCSSC 09-09-2025 notice remains to be retrieved for exact level mapping. The generic special-education post remains UNVERIFIED; triage updated, no canonical data changed. B2G-1 remains IN PROGRESS / NOT ACCEPTED; B2G-2 blocked. Enhanced validator and static exporter owner-run checks remain pending. Report: `session-reports/SESSION-2026-12-01-82-senior-B2G-1-special-education-source-adjudication.md`.

## Senior Session 81 — B2G-1 external-source and content audit (2026-12-01)

Targeted PSC exam content review: six records flagged F03 HIGH / OPEN. Authority review: `coop-bank` MSCWB edge unsupported; WEBCSC statutory role evidenced for covered posts; KPS original WBSSC→PSC succession missing. External post-source ledger: 21/27 internal-untraced rows have records (12 exact VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY); six no-source co-operative rows triaged. All 348 public post source_url fields remain null. Vacancy audit: 12 candidate edges/seven new post identities not applied; F16 notice freshness open. Enhanced validator and static CSV exporter require owner-run Termux check. See Session81 report. B2G-1 IN PROGRESS / NOT ACCEPTED; B2G-2 blocked.

## Senior Session 80 addendum — external post-source coverage update (2026-12-01)

The external-source ledger contains 21/27 historical internal-untraced post rows: 12 exact VERIFIED, eight REVIEW_REQUIRED for identity/scope normalization, one CANDIDATE_ONLY WBPDCL lead, and six with no external source record. Internal corpus classification remains 321/348 traced and 27/348 untraced; all 348 public `posts.json.source_url` fields remain null pending scope/owner review. Validator checks the 21-row external ledger.

## Senior Session 80 addendum — external post-source coverage (2026-12-01)

The 27 post rows remain UNTRACED in the historical internal corpus, but 10/27 now have separate official external source records: three Child Helpline roles, four school-teaching roles and three college-service roles. Seventeen still lack external evidence. The 348 public `posts.json` rows still have null `source_url`; no canonical post data was edited. Validator checks the external source ledger. See `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`.

## Senior Session 80 addendum — PSC exam content review (2026-12-01)

Targeted first-party review of 12 PSC-linked exam records found six requiring cycle/content correction: `sae-psc` (official Junior Engineers 2022 title/subjects), `mvi` (2019 Non-Technical vs 2024 Technical cycles), `icds-supervisor` (Female Only AWW/CW scope), `kps` (WBSSC original / PSC finalization and written scheme), `misc-services` (2024 official detailed ad lists 19 posts, current list incomplete), and `forest-service` (official 2018 title includes Sub-Ordinate Forest Service). F03 HIGH / OPEN. Enhanced validator warns for these six rows. See `B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`.

## Senior Session 80 addendum — vacancy/post evidence and status freshness (2026-12-01)

Official-source review of all seven notices produced 12 candidate vacancy_post edges across five vacancies and seven candidate new post identities; none applied. vac-003 attachment and original vac-005 Memo 5863 attachment remain unreadable. Two existing post department assignments conflict with specific official notice contexts: staff-nurse→UDMA vs Health recruitment; additional-inspector-bcw-td→ARD vs BCW & TD. Hidden post_department has 238 DB rows / 0 public rows. F16 MEDIUM / OPEN: vac-007 public_state was already stale at exported_on 2026-11-22; vac-006 became expired by audit date 2026-12-01. Enhanced validator now checks stale state at export date. See `B2G-1_VACANCY_POST_RECONCILIATION_2026-12-01.md`.

## Senior Session 80 — B2G-1 lineage and authority semantic audit (2026-12-01)

B2G-1 remains IN_PROGRESS / NOT ACCEPTED. Session 79's owner-run corrected validator remains a valid PASS for its version (14 checks, 4 warnings, 0 failures, exit 0). Session 80 added historical-lineage and official-source checks; enhanced validator runtime and the new guarded static CSV exporter still require owner-run Termux checks.

Evidence progress:
- Exams: 35/35 map to 35 historical internal corpus records and 56 source-row references; 35/35 have an authority-level source URL candidate, but 0/35 have an exam-specific public source_url.
- Posts: 348/348 reconcile to historical population; 321 internally traced, 27 explicitly untraced; 0/348 have public source_url.
- WB-DA: original named=8 subset reconciled; all 21 current member names match official UDMA enumerated list. Page narrative count wording is qualified; 13 canonical relation evidence_url fields remain null.
- Departments: 50 department-table rows, 46 authority-category rows, 53 IGOD observations and 40 corpus blocks are distinct populations; prior 47 handover count remains untraced. No row-level DB export; departments remain withheld.
- Exam-authority semantics: all 59 edges use role conducting. Official evidence flags high-risk misassignments for coop-bank, gp-ps, power-je/power-oe and High Court portal edges. F07 HIGH / OPEN; no canonical edges changed.
- F15: guarded five-static-CSV exporter added; default --check read-only; owner runtime check pending.

See Session 80 report and B2G-1 lineage/semantic audit documents. PR #15 remains DRAFT / OPEN / UNMERGED. B2G-2 remains blocked until B2G-1 acceptance. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 remain unaccepted. No production/DB/CSV/JSON changes, paid resources, Actions, billing, deployment or merge.

## Senior Session 80 — B2G-1 lineage and authority semantic audit (2026-12-01)

B2G-1 remains IN_PROGRESS / NOT ACCEPTED. Session 79's owner-run corrected validator remains a valid PASS for its version (14 checks, 4 warnings, 0 failures, exit 0). Session 80 added historical-lineage and official-source checks; enhanced validator runtime and the new guarded static CSV exporter still require owner-run Termux checks.

Evidence progress:
- Exams: 35/35 map to 35 historical internal corpus records and 56 source-row references; 35/35 have an authority-level source URL candidate, but 0/35 have an exam-specific public source_url.
- Posts: 348/348 reconcile to historical population; 321 internally traced, 27 explicitly untraced; 0/348 have public source_url.
- WB-DA: original named=8 subset reconciled; all 21 current member names match official UDMA enumerated list. Page narrative count wording is qualified; 13 canonical relation evidence_url fields remain null.
- Departments: 50 department-table rows, 46 authority-category rows, 53 IGOD observations and 40 corpus blocks are distinct populations; prior 47 handover count remains untraced. No row-level DB export; departments remain withheld.
- Exam-authority semantics: all 59 edges use role conducting. Official evidence flags high-risk misassignments for coop-bank, gp-ps, power-je/power-oe and High Court portal edges. F07 HIGH / OPEN; no canonical edges changed.
- F15: guarded five-static-CSV exporter added; default --check read-only; owner runtime check pending.

See Session 80 report and B2G-1 lineage/semantic audit documents. PR #15 remains DRAFT / OPEN / UNMERGED. B2G-2 remains blocked until B2G-1 acceptance. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 remain unaccepted. No production/DB/CSV/JSON changes, paid resources, Actions, billing, deployment or merge.
 
## Senior Session 79 — B2G-1 corrected validator runtime pass (2026-12-01)

Owner-run Termux execution on supplied repository snapshot `2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`: fixtures PASS (exit 0); full corrected six-download offline validator PASS — 14 checks, 4 warnings, 0 failures (exit 0). Counts: authorities 268, exams 35, posts 348, registers 4, notices 7, vacancies 7. All six CSV checks and six relation scans completed; departments remain withheld. Warnings remain: 35/35 exams and 348/348 posts lack source_url; WB-DA denominator semantics unresolved; vacancy_post has zero edges. The separate 27 untraced post identities, department discrepancy (50/46/47), F15 static-exporter gap and other acceptance items remain open. This is structural/export parity validation only, not official provenance/completeness or B2G-1 acceptance. No data/DB/production/build/Actions/billing/deploy/merge change. B2G-1 IN_PROGRESS / NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; B2F/M5 not accepted. Report: `session-reports/SESSION-2026-12-01-79-senior-B2G-1-corrected-validator-runtime-pass.md`.

## Senior Session 78 — B2G-1 six-download audit and validator expansion (2026-12-01)

Read-only audit extended from the three core entity CSVs to all six public downloads listed by the Jobs build. At data SHA `d8cad70001b9a48d4de221022497d0d78c292a06`: authorities 268/268, exams 35/35, posts 348/348, notices 7/7 (row-order check; public stable ID absent), registers 4/4 (members array parsed as JSON), and vacancies 7/7 (byte-for-byte match to pure `feeds.mjs` builder). Zero residual differences across all six. Validator now covers all six, including no-write vacancy builder comparison; corrected Termux execution is pending. F15: original `m1c_exports.py` is absent; five static CSVs lack maintained in-repo regeneration path. No canonical or generated file writes, build, DB, production, Actions, billing, deployment or merge. B2G-1 remains IN_PROGRESS / NOT ACCEPTED. Report: `session-reports/SESSION-2026-12-01-78-senior-B2G-1-six-download-audit-and-validator-expansion.md`.

## Senior Session 77 — B2G-1 export-contract audit and validator correction (2026-12-01)

Read-only audit of the exact data snapshot, historical M1b export commit, M4 post-regeneration script and application consumers. Confirmed authorities/posts CSVs are declared projections, not full JSON mirrors; all 41 raw exam differences are exactly the legacy `cell()` newline-to-` | ` serialization and existed at initial M1b export. Independent exact-SHA projection/cell comparison: authorities 268/268, exams 35/35, posts 348/348; zero residual value differences. Updated validator to enforce ordered projection headers and legacy cell serialization; expanded fixtures. Corrected validator runtime has NOT yet been executed. Added F15 for missing original in-repo `m1c_exports.py` generator. No canonical data/CSV, build, DB, production, Actions, billing, deployment or merge changes. B2G-1 remains IN_PROGRESS / NOT ACCEPTED. Report: `session-reports/SESSION-2026-12-01-77-senior-B2G-1-export-contract-audit-and-validator-correction.md`.

| Date | Session | Focus | Outcome | Report |
|---|---:|---|---|---|
| 2026-12-01 | 77 | Senior — B2G-1 export-contract audit and validator correction | CSV projection and legacy cell() contracts traced; zero residual export differences at exact SHA; validator/fixtures corrected; runtime rerun pending; no canonical edits. | [Session 77 report](session-reports/SESSION-2026-12-01-77-senior-B2G-1-export-contract-audit-and-validator-correction.md) |

## B2G-1 Session 76 — exact-snapshot validator execution (2026-12-01)

The owner ran the committed validator locally in native Termux with Node.js v24.22.3 against archive pinned to `d8cad70001b9a48d4de221022497d0d78c292a06`. ZIP integrity passed; fixture-only test PASS. Full validator: **BLOCKED — 8 checks passed, 4 warnings, 16 failures**. JSON/CSV header mismatches: authorities JSON has `name_bn` and `contact_source` absent from CSV; posts JSON has `department_slug` absent from CSV. Exams have 41 strict differences (25 stages, 12 subjects, 4 posts_covered). Warnings: 35/35 exams and 348/348 posts lack source_url; WB-DA total=21/named=8/members=21 semantics unresolved; vacancy_post has zero edges. Departments remain withheld. Full exact output, scope and exit-code caveat: `session-reports/SESSION-2026-12-01-76-senior-B2G-1-exact-snapshot-validation.md`. No canonical data, generated output, DB, production, billing, Actions, deployment or merge change. B2G-1 remains IN PROGRESS / NOT ACCEPTED.

## B2G-1 Session 75 addendum — proposed v1 contract (2026-12-01)

Added design-only `docs/b2g/B2G-1_DATA_CONTRACT_V1.md` and linked it from the acceptance plan. It inventories current entity/relationship fields, CSV serialization, compatibility/versioning rules, provenance and approval boundaries. It is NOT owner-approved or enforced; no schema or canonical data change. Validator execution remains NOT VERIFIED; B2G-1 remains IN PROGRESS / NOT ACCEPTED.

## B2G-1 Session 75 — offline validator implementation (2026-12-01)

Added standalone read-only validator `app/jobs/_tests/assert-b2g1-data-foundation.mjs`, synthetic regression fixtures, and runbook `docs/b2g/B2G-1_OFFLINE_VALIDATION.md`. It checks IDs, relation endpoints/duplicates, date validity, exact notice-vacancy matching, register membership and JSON/CSV parity. Execution is **NOT RUN / NOT VERIFIED**; GitHub file connector does not provide a Node runtime, and no Codespace/Actions was used. Known exam CSV parity remains a blocker. No canonical data, generated output, DB, production, billing or deployment changes. B2G-1 IN PROGRESS / NOT ACCEPTED.

## B2G-1 Session 74 — row-level audit (2026-12-01)

B2G-1 remains IN PROGRESS / NOT ACCEPTED. Full-array checks confirmed unique authority/exam/post/register/vacancy/notice IDs and no dangling endpoints or duplicate tuples in five tested relation families. All 7 notice-vacancy joins resolve by the documented stable-key/memo rule; two Purulia notices share a truncated display slug but have distinct notice_key values. CSV parity: posts PASS, authorities have five whitespace-only differences, exams FAIL with 41 substantive field differences (stages 25, subjects 12, posts_covered 4). All 35 exams and 348 public posts lack source_url; 27 post rows remain marked untraced in historical reconciliation. WB-DA has total=21, named=8, members=21 with undocumented semantics. Departments remain withheld (50 DB / 46 NUMBERS / 47 prior handover); vacancy_post remains empty. See docs/b2g/B2G-1_ROW_LEVEL_AUDIT_2026-12-01.md. No canonical data, DB, schema, Actions, billing, production, merge or deployment changes.
## Senior Session 73 — B2G-1 data foundation inventory underway (2026-12-01)

B2G-0 is documented SEALED for reconciliation-only scope on its isolated branch/PR. B2G-1 has begun on `senior/b2g-1-data-foundation-2026-12-01`, based on B2G-0 HEAD `dde24f8b209dec363d58554e3f36ebb09cbfcfde`. Initial data inventory and logical contract are documented in `docs/b2g/B2G-1_DATA_FOUNDATION_RECONCILIATION.md`; 10 findings are listed in `docs/b2g/B2G-1_DATA_FOUNDATION_FINDINGS.csv`; acceptance criteria are in `docs/b2g/B2G-1_ACCEPTANCE_PLAN.md`. Read-only scan found 268 authorities, 35 exams, 348 posts, 4 registers, 7 notices and 7 vacancies; no duplicate primary slugs/keys and no dangling endpoints in five checked relation families. It also confirmed missing source_url for all 35 exams and all 348 posts; 50 authorities lack host and 42 lack source_url; 0 vacancy_post links. B2G-1 remains IN PROGRESS; no canonical data/code/DB changes. B2F G-11 remains deferred/open; B2F/M5 remain unaccepted.

## Senior Session 72 — B2G-0 sealed; independent Jobs track opened (2026-12-01)

Owner adopted the uploaded 13-page *05 — Grand Blueprint: The APEXIA Jobs Universe* as the Jobs product/UX north star and authorized B2G to proceed independently while B2F G-11 stays deferred. B2G-0 documentation/reconciliation is SEALED on isolated branch `senior/b2g-0-blueprint-reconciliation-2026-12-01`, based on verified source SHA `6caed65ead9599740e3024f808a75fb2370aae56`. See `docs/b2g/B2G-0_BLUEPRINT_ADOPTION_AND_REPOSITORY_RECONCILIATION.md` and `docs/b2g/B2G-0_ACCEPTANCE.md`. B2G-1 is eligible to start separately. Existing B0–B11/R0–R11 and M5 G-01…G-13 IDs are preserved. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F and M5 remain NOT ACCEPTED. No application/data/database/security/runtime/billing/Actions/production/deployment changes were made; $0 stop remains binding.



## Senior Session 71 — native Termux PG17 route disposition (2026-12-01)

Research against PostgreSQL 17 docs confirms Flex 2.5.35+, Bison 2.3+ and Perl 5.14+ are required build tools; owner inventory lacks all three. ICU can be disabled, but that removes ICU collation support; zlib should be retained to preserve compressed pg_dump/pg_restore archive support. Official Termux PostgreSQL recipe requires Android-specific handling (host-built patched zic, unnamed POSIX semaphores and other platform configuration) and explicitly aborts on-device builds as unsafe; official Termux build guide expects host build/NDK setup and notes not all packages build on-device. Native Termux direct PG17 build is therefore rejected as the current supported/reproducible route. Do not install Flex/Bison/Perl, clone Termux build system, download PG source or attempt manual compilation on the phone. Next candidate is existing Cloud Shell for synthetic-only PG17 client verification, subject to no-project/no-billing confirmation and mobile usability. No production data/credentials there without separate privacy review and explicit approval. See Session 71 report. G-11 PARTIAL/OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.


## Senior Session 71 — native Termux dependency inventory (2026-12-01)

Owner supplied read-only native Termux preflight: aarch64; clang/gcc/make/pkg-config/tar/bzip2/gzip present; flex/bison/perl missing; pkg-config reports Readline 8.2, zlib 1.3.1, ICU not detected, OpenSSL 3.6.5, libxml2 2.15.4. `df` reports 98 GB available on the underlying device filesystem, not a Termux app quota or PG17 build-size guarantee. No package versions for compilers, install/update, source download, compilation or database connection occurred. Missing build tools plus the official Termux PostgreSQL recipe's on-device-build guard make native PG17 compilation uncertain and low-confidence. Next: research PostgreSQL 17 release-tarball vs Git build requirements and Android/Bionic constraints; no installation/build until a minimal reversible plan is proven. See Session 71 report. G-11 PARTIAL/OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
## Senior Session 71 research addendum — native Termux build caution (2026-12-01)

Official Termux PostgreSQL packaging recipe contains Android-specific patches/configuration and explicitly aborts on-device builds; Termux build docs expect host-build/NDK tooling. PostgreSQL upstream build requirements include make, C11 compiler, Flex, Bison, Perl and archive tools. The Termux package build system must not be run on the phone. A manual PG17 compile remains unproven. Next: read-only dependency inventory only; no package install/update, source download, compile or DB connection. See Session 71 report for source links and rationale.

## Senior Session 71 — Native Termux route resumed (2026-12-01)

The owner exited the existing Ubuntu PRoot shell with `exit` and returned to the original Termux F-Droid shell (`0.119.0-beta.3`, `aarch64`). Read-only checks confirm no PostgreSQL package or `pg_dump`/`pg_restore`/`psql` binaries are installed; the configured native Termux mirror offers PostgreSQL 18.7 and `libpq` 18.7, not PG17 in the inspected results. Do NOT install PG18: Supabase databases are PG17.11/17.12 and a newer-major dump is not a safe assumed restore path into an older major server. The native shell is a distinct route from Ubuntu/PRoot; this does NOT reverse D-B2F-G11-003 or authorize PRoot experiments. Investigate a native Android ARM64/Bionic PostgreSQL 17 client build from official sources first; no package update/install, source download, compile, database access or data transfer yet. Preserve all prior Colab/Cloud Shell/Codespaces/Actions/Supabase/Neon/Box constraints in Session 71 report. G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Report: `session-reports/SESSION-2026-12-01-71-senior-B2F-G11-native-Termux-route-resumption.md`.

## Senior Session 70 — Colab result and Cloud Shell alternative (2026-11-30)

Owner executed the sanitized Colab diagnostic and returned BLOCKED: supported architecture PASS; 107.6 GiB free disk PASS; gpg present PASS; PostgreSQL 17 client tools FAIL because pg_dump, pg_restore and psql are absent. The green cell indicator and JSON confirm execution. Do not install packages or attempt workarounds in Colab. Senior research selected Google Cloud Shell as the preferred $0 interactive Linux candidate: official Google docs state free access for Google Cloud account holders, Debian-based shell, sudo/root, 5 GB private persistent HOME, 50-hour default weekly quota and apt package customization. Official PostgreSQL Debian package sources provide postgresql-client-17 for supported Debian 12/13. Cloud Shell is NOT yet activated or tested; first owner action is only to open https://shell.cloud.google.com/ without creating projects/resources or enabling billing. If a billing/payment prompt appears, stop. Next senior step is read-only OS/package discovery and simulation-only APT review; no install, DB connection or data transfer yet. Production data remains prohibited in third-party runtimes without separate privacy review and explicit owner approval. No production/validation access, export, secrets, package install, Cloud Shell resource, billing, Actions, Box transfer, restore, merge or deployment. Full report: `session-reports/SESSION-2026-11-30-70-senior-B2F-G11-Colab-result-and-Cloud-Shell-alternative.md`. G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Senior Session 69 — sanitized G-11 client preflight (2026-11-30)

Updated the private Colab PG17 notebook to a single-cell, read-only, sanitized capability check (architecture; pg_dump/pg_restore/psql major versions; local encryption utility presence; free disk). Static Python syntax validation passed. The notebook is NOT RUN; Colab runtime capability remains UNKNOWN. It performs no network access, DB connection, package install, file write, credential access, service startup or project-data handling. Official Colab policy reviewed: interactive compute only; no file hosting, unrelated services, proxy/tunnel, Docker/containerization to bypass policy; no paid runtime. No production-data processing in Colab without separate privacy review and explicit owner approval. Reconciled missing Session 67/68 entries in the session archive index. Starting SHA `8133a77a4e22d42ae49e6fecb25b193fd754230a`; Session 69 implementation commit verified as `018914dbe145526e06814fdc60dd9be1d8dc8128` and confirmed as PR #12 head before this final control-record reconciliation; PR #12 OPEN / DRAFT / UNMERGED; PR #13 OPEN / DRAFT / UNMERGED. G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. No production/validation access, export, Box binary transfer, restore, Actions, billing, secret, merge or deployment. Full report: `session-reports/SESSION-2026-11-30-69-senior-B2F-G11-Colab-sanitized-client-preflight.md`.

## Senior Session 66 — Neon Free restore-route assessment (2026-11-30)

Verified PR #12 remains OPEN / DRAFT / UNMERGED at `40cb108cdbd1c04ecb2a7ac727a92a525f147ead`; PR #13 remains OPEN / DRAFT / UNMERGED at `909ba00915523fe4f136942a7415e8941855232a`, separate and not integrated. Official Neon documentation identifies a potential $0 PostgreSQL 17.12 restore-test candidate: Free plan 1 GB/project, 100 CU-hours/project/month, 2 CU maximum and quota suspension rather than automatic overage. It is not connected or tested. Neon is a synthetic-only candidate until separate owner authorization for any production-data transfer. It cannot validate Supabase-managed Auth/Storage/Realtime/Edge Function recovery. No account/project, data transfer, DB operation, Actions, billing, Box upload, restore, merge or deployment occurred. Full report: `session-reports/SESSION-2026-11-30-66-senior-B2F-G11-Neon-Free-restore-route-assessment.md`. G-11 OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.



## Senior Session 65 — owner involvement correction (2026-11-30)

Withdrawn: the prior request that the owner run the Colab notebook and send "notebook output". Session 64 says the notebook is committed but NOT RUN and no owner action was requested; the subsequent ask contradicted that report. Notebook output means printed runtime diagnostics (OS, architecture, Python, memory/disk and PostgreSQL binary/package-candidate presence), not backup data or restore evidence. Owner is not expected to interpret raw technical output. Future seniors must inspect repo records first, exhaust agent-owned options, and only ask for one clearly explained minimum owner action when genuinely unavoidable. Never ask for secrets or unredacted logs. Do not treat missing notebook output as owner delay. Full correction: `docs/project-control/session-reports/SESSION-2026-11-30-65-senior-owner-involvement-and-notebook-output-correction.md`.
## Senior Session 64 — private Colab preflight artifact (2026-11-30)

Created `tools/backup-restore-preflight/colab_pg17_runtime_preflight.ipynb`. This is a committed, NOT RUN, read-only runtime capability check: OS/architecture/RAM/disk, PostgreSQL binary presence and cached APT package candidate only. It does not install/refresh packages, start services, connect to projects, access secrets, mount Drive, download/export/decrypt data, or invoke Actions.

Official Colab FAQ confirms free compute is non-guaranteed/dynamic, private account VM, idle deletion, max 12h depending on availability, sharing exposes notebook code/output/comments, and Drive mount grants code access to Drive. Managed runtimes prohibit unrelated web services, remote proxies and containerization to circumvent policy. No PostgreSQL server use is assumed approved; any future test must be separately reviewed as synthetic-data-only, interactive, loopback-only with no external service/tunnel, and stopped if policy is unclear. Colab AI must not be used with project data. Kaggle's official notebook docs describe Docker-based notebook containers and saved/versioned outputs; not selected for sensitive restore until privacy/output handling is resolved.

No account/runtime creation or execution, package installation, Supabase access, production export, encryption, Box transfer, Actions run, restore, rollback, billing/secret change, merge or deployment. Full report: `docs/project-control/session-reports/SESSION-2026-11-30-64-senior-B2F-G11-Colab-preflight-artifact.md`. G-11 remains PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
## Senior Session 63 — G-11 zero-cost restore-route feasibility (2026-11-30)

A non-executing feasibility review was completed. Owner's screenshot shows Actions $0.00/$0.00 and Usage blocked: do not run Actions. Supabase Free allows two active projects and both verified slots are occupied by production and the live validation project; do not pause/reset/repurpose validation. PRoot PostgreSQL route remains discontinued under D-B2F-G11-003. Box is a retention candidate only (10 GiB account capacity verified previously; official Free Personal per-file ceiling 250 MB; no upload). Google Colab Free and Kaggle Notebooks are unvalidated research candidates only, not approved runtimes. Colab free compute is dynamic, non-guaranteed, idle-terminated and limited to at most 12 hours depending on availability; policy prohibits file hosting and containerization to circumvent controls. No project data or credentials were sent to either service.

Smallest blockers: no validated safe isolated PG17 restore runtime; no trusted production export runtime/path; ciphertext size and Box binary upload not rehearsed; secret/PII redaction review incomplete; actual owner-controlled encryption/key custody not rehearsed. No Actions, notebook, Supabase, production, Box, billing, secret, workflow, export, restore, merge or deployment action occurred. Full report: `docs/project-control/session-reports/SESSION-2026-11-30-63-senior-B2F-G11-zero-cost-restore-route-feasibility.md`. G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
## Latest update — 2026-11-30 (Senior Session 62: Termux history reconciled; PRoot route frozen)

## Senior Session 62 — Termux/Ubuntu continuity correction (2026-11-30)

The owner has already completed the Android/Termux + Ubuntu 24.04.5 ARM64 PRoot setup and more than one day of related work (owner-reported duration). Do not ask the owner to reinstall Termux, PRoot-Distro, Ubuntu, PGDG source/key, or baseline utilities; do not repeat initial setup or prior diagnostics.

Sessions 49–52 document the full prior PG17 investigation. Session 50 achieved an exact-version-pinned **simulation only** of 0 upgrades / 24 new / 0 removals for PG17.12 server+client and standalone sysusers/tmpfiles. Sessions 51–52 inspected package/helper scripts: `create_main_cluster=off` prevents default cluster creation, but the package still requests `invoke-rc.d postgresql start 17`; the policy query was confounded by missing init script/runlevel and did not prove safe suppression. Session 52's explicit senior decision was **do not install PostgreSQL 17 in this PRoot environment; stop further package-script experiments and use a different zero-cost isolated PG17 route**. Session 54 reiterates not to repeat PRoot package experiments or Codespaces setup.

Session 61's proposed generic client-only simulation command is withdrawn. The Library file `Pasted text.txt` records that `apt-get -s install --no-install-recommends postgresql-client-17` proposed 4 upgrades, 71 new packages, 0 removals, including `postgresql-17` server, full systemd, cron, DBus, network/service components and upgrades to libc6/libc-bin/libsystemd0/libudev1. This is simulation-only and unsafe; do not execute. The earlier pinned 0-upgrade simulation does not supersede the Session 52 no-install decision and was not a client-only plan.

Standing instruction: do not ask for further Termux commands or revisit the PRoot server route unless materially new evidence resolves the specific service-start/rollback issue. Any distinct portable client concept must be researched without installing packages or connecting to production, and must be separately justified and approved before any owner action. Prefer the already documented split hosted restore design only if $0 compute, quota, encryption, independent retention and isolated restore gates are proven. No paid resource, payment method, workflow run, production access or data export is authorized by this continuity note.

Full history and exact handover: `docs/project-control/session-reports/SESSION-2026-11-30-62-senior-B2F-G11-Termux-history-reconciliation-and-route-freeze.md`. Read Sessions 49, 50, 51, 52, 54, 61 and 62 before proposing any Android/Termux work.

- No terminal action requested from owner. No package install, DB connection/export, project-data encryption, Box upload, Actions run, restore, rollback, billing/secret/payment change, merge or deployment.
- G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Production and validation remain untouched.
## Latest update — 2026-11-30 (Senior Session 61: G-11 client-only export and crypto rehearsal)

- Recovered the master operating prompt v2.0, archive README, Sessions 59–60, approved export manifest, backup/restore design and catalog inventory. PR #12 was OPEN / DRAFT / UNMERGED at starting SHA `f02a921cfc47c2d1a59a163a3b0e6cd18b11f115`; PR #13 remains OPEN / DRAFT / UNMERGED. No merge/deployment.
- Official PostgreSQL docs confirm client utilities run independently of the database server; PGDG lists ARM64 PostgreSQL 17.12 client package (~2.03 MB). This enables a client-only PRoot candidate distinct from the previously rejected server-install route. Exact APT client-only simulation and package-script inspection are still pending; **nothing installed**.
- Supabase recommends direct connections for pg_dump; Free direct connections are IPv6-only unless an IPv4 add-on is enabled. Shared pooler session mode supports IPv4. Phone/PRoot network reachability and pooler suitability remain unverified; no paid IPv4 add-on.
- Non-secret GnuPG 2.4.7 rehearsal in model container: AES256 symmetric encrypt/decrypt round-trip PASS; byte comparison PASS; tampered ciphertext rejected; SHA-256 calculated. No project data/key used; Android GPG availability/key custody unverified.
- Box direct upload docs: 50 MB direct limit, chunked API for larger files; Free Personal max file size documented as 250 MB. ChatGPT Box attachment action remains 50 MB. Manual Box Android upload of locally encrypted ciphertext is a candidate, subject to account-specific limit check; no upload.
- No production DB connection/data read, dump/export, role/grant/credential change, project-data encryption, Box upload, Actions run, restore, rollback, validation DB operation, billing/secret/payment change, merge or deployment.
- Session 60 report indexing gap corrected in archive README; Session 61 report created. G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
- Exact next owner step: simulation only in existing Ubuntu PRoot: `apt-get -s install --no-install-recommends postgresql-client-17`. Do not install. Review output for no PostgreSQL server/systemd/service package, no core-library upgrades/removals, and exact dependency versions.
- Full report: `docs/project-control/session-reports/SESSION-2026-11-30-61-senior-B2F-G11-client-only-export-and-crypto-rehearsal.md`.

## Latest update — 2026-11-30 (Senior Session 59: owner-approved G-11 scope)

- Owner explicitly approved the B2F G-11 export manifest on 2026-11-30. Manifest status is now OWNER APPROVED SCOPE — EXECUTION GATES OPEN; see B2F_G11_EXPORT_MANIFEST_PROPOSAL.md. Approval covers the listed public/jobs data, full encrypted 27-table Auth snapshot, Storage configuration, extensions/cron/Realtime, reviewed roles/RLS/functions/triggers and Box retention, but does not waive the separate $0 hard-stop, least-privilege credential, encryption/key custody, transfer, isolated PG17 restore and rollback gates.
- Production remains ACTIVE_HEALTHY PostgreSQL 17.11.0.018; validation project remains ACTIVE_HEALTHY PostgreSQL 17.12.0.002. No validation DB operation or production write.
- Read-only Auth metadata: 27 base tables / 275 columns. Full table names and sensitive field classes recorded in the manifest/inventory; no Auth values, hashes, tokens, MFA secrets or provider secrets read.
- Read-only Storage metadata: one public bucket resources, 20 MiB object limit, PDF/PNG/JPEG/WebP allowlist; exact count one bucket / zero storage.objects. Four bucket-scoped policies documented. No object bytes or names read.
- Box active, 10 GiB / 0 used; backup vault contains seven subfolders and no files; no backup uploaded.
- GitHub Actions $0 stop/budget and current usage/headroom cannot be independently verified through the connector. No Actions run/rerun/workflow change. Supabase organization apexia verified Free (organization ID wuybwxrpvosubgrekkdt); list_projects shows only production and apexia-b2f-validation. Org-wide Storage usage/headroom is not returned by the connector and remains unverified. No new project/bucket.
- Three latest observed candidate M5 workflow runs failed. Run #46303021099: Python/M4/validation anon and authenticated jobs passed; candidate build failed at preserved-lesson source guard due changed components/PushSetup.tsx. This is a separate candidate integration blocker; no code fix in Session 59.
- PR #12 OPEN / DRAFT / UNMERGED; PR #13 OPEN / DRAFT / UNMERGED. No merge or deployment.
- G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
- Next: verify $0 hard stop and remaining compute/artifact allowance; prepare version-pinned PG17 client-only export route, credential/key custody and Box binary transfer; then isolated PG17 restore. No export until all prerequisites pass.

## Latest update — 2026-11-30 (Senior Session 58: B2F G-11 catalog manifest and Box retention)

- Recovered repository progress through Session 57; the user-supplied handover ended at Session 53. Read the master Library operating prompt and candidate-branch control records/reports.
- Production project metadata rechecked: apexia Project, PostgreSQL 17.11, ACTIVE_HEALTHY. Supabase organization apexia is Free. Validation project was not queried or changed.
- Supplementary catalog-only queries ran inside explicit READ ONLY transactions. Inventory: 12 non-system schemas; 114 relation objects; 46 public/jobs application base tables; eight jobs views; seven installed extensions; 136 routines / 13 SECURITY DEFINER; 17 enabled user triggers; 19 custom types; 71 FKs; database 37,828,275 bytes (~36 MB), public/jobs base-table storage ~22 MB.
- Critical restore dependencies: four public-table FKs reference auth.users; custom auth.users trigger on_auth_user_created calls public.handle_new_user. Column metadata for 535 public/jobs columns was inspected without reading values; sensitive candidates include profiles, attempts, email queues/logs, push subscriptions, audit/editorial content, site_settings JSONB and jobs operational JSONB. Exact per-object export allowlist and value-level secret/redaction review remain unresolved. Inventory: docs/project-control/B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md.
- Box account verified active with 10 GiB capacity / 0 used. APEXIA-B2F-Backups and seven subfolders verified; zero collaborations and no current shared link returned. ChatGPT-to-Box binary attachment upload limit is 50 MB. No backup artifact uploaded.
- Production Storage metadata summary reported one bucket and zero storage.objects rows; no object bytes or bucket names read. Organization-wide Supabase Storage headroom remains unverified.
- GitHub Actions current allowance and effective zero-dollar stop setting remain unverified. No workflow added/modified/run. No dump, export, encryption, checksum, upload, restore or rollback. No production writes, validation DB operation, secrets/billing changes, deployment or application-code change.
- Stage A PARTIAL (read-only catalog execution verified; export allowlist/dependency classification incomplete). Stages B–F NOT STARTED / BLOCKED. G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
- PR #12 last recorded in Session 57 as OPEN / DRAFT / UNMERGED; not independently rechecked in this session. No merge.
- Next: complete and present exact object-level include/exclude manifest for owner approval; then verify zero-cost export path, read-only credential, encryption/key custody, Box transfer/chunking and isolated PG17 restore before any export.

## Repository bookkeeping note — 2026-11-30

A branch-targeting mistake briefly created five project-control documentation copies on default `main`; the five newly created paths were deleted and then verified absent from the current `main` tree (404). The intended updates are present on the candidate branch only. No application source, workflow, migration, database, secret or deployment files were touched. The transient add/delete commits remain visible in `main` history and are disclosed in the Session 53 report.

## Latest addendum — 2026-11-30 (Session 53: recovered billing and Supabase staging assessment)

- Recovered the owner's existing 2026-11-30 GitHub billing screenshot from Library; no re-upload required. Visible: GitHub Free $0/month; Actions $7.70 compute used of $12.00 included; $0 billable Actions usage; 0/0.5 GB Actions storage; $8.14 overall included usage; no payment due; usage resets in one day. Detailed budget stop-usage setting is not visible in the screenshot.
- Read-only Supabase inspection confirms organization `apexia` is Free; `apexia-b2f-validation` is ACTIVE_HEALTHY on PostgreSQL 17.12.0.002; DB size 15,546,035 bytes (~15 MB); Storage 0 buckets / 0 objects / 0 bytes. Production DB was not queried.
- Supabase Free docs: 500 MB database/project, 1 GB Storage/org, 50 MB max object, 5 GB egress; no automatic daily backups. Supabase Storage can be considered for encrypted temporary staging, not as sole off-site backup because both projects share the same Supabase organization/account. Owner has no Dropbox account; Dropbox is not required for the staging candidate.
- Validation project is a live B2F test environment; do not overwrite/reset/restore into its current database without an explicit isolation plan and approval. Preferred restore target remains an ephemeral, bounded PostgreSQL 17 runner; Supabase Storage staging only if org quota and archive size are confirmed.
- No bucket/object created, no project settings/data/secrets changed, no Actions workflow run/modified, no production DB query/export, no billing action, no backup/restore. Full details in Session 53 report addendum.
- G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Latest update — 2026-11-30 (Senior Session 53: G-11 hosted PostgreSQL 17 route assessment)

- User clarified the Android diagnostics were run inside Ubuntu PRoot after a prior agent had exited/re-entered the container. Confirmed environment: Ubuntu 24.04.5 LTS, aarch64, 8 processors, approximately 2.8 GiB available RAM and 98 GiB free storage at inspection. This clarification does not overturn Session 52's decision not to install PG17 in PRoot.
- Read-only review confirmed repository `eduapexia-hub/apexia` is private; PR #12 remains OPEN / DRAFT / UNMERGED at head `eda44fcf505109c558bda5b9a49c19c40de4fe42`.
- Assessed a dedicated ephemeral GitHub-hosted Ubuntu 24.04 + PostgreSQL 17 service-container workflow as a technically plausible restore-test route. No workflow was added or run.
- Current GitHub Free documentation lists $12/month included compute usage and 500 MB artifact storage for private repositories; usage beyond included allowance can be billed. Actual remaining allowance and effective budget stop-usage setting were not available from the repository connector and remain unverified.
- Existing candidate workflow artifacts are logs with 14-day retention, not durable backup storage. Dropbox Basic offers 2 GB according to official docs, but user quota/connection is unverified; any retained dump must be client-side encrypted before upload.
- No Actions run, billing change, secret change, Supabase access, database dump, encryption, restore, rollback, Dropbox upload, PRoot install, app source change or deployment. Production untouched.
- G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED; PR #12 OPEN / DRAFT / UNMERGED.
- Full handover: `session-reports/SESSION-2026-11-30-53-senior-B2F-G11-hosted-restore-route-assessment.md`.

## Latest update — 2026-11-30 (Senior Session 52: G-11 PRoot service-policy safety boundary)

- Located and inspected `maintscripts-functions` from the downloaded `postgresql-client-common 297.pgdg24.04+1` archive. `create_main_cluster=off` suppresses default cluster creation only; `configure_version()` still requests `invoke-rc.d postgresql start 17`.
- Confirmed the no-systemd stop path calls `invoke-rc.d postgresql stop 17`; PostgreSQL 17 `prerm` invokes that path. The purge path can drop clusters/delete data and is not an acceptable rollback.
- A non-executing `invoke-rc.d --query --disclose-deny postgresql start 17` returned 101, but also reported that `/etc/init.d/postgresql` is absent and the runlevel cannot be determined. This does not prove that the policy script alone would block a real package-triggered service action.
- Re-inspected `/usr/sbin/policy-rc.d`: executable, root-owned, contents `#!/bin/sh\nexit 101`; unchanged. No real service action, init-script fabrication, install, package configuration or cluster creation was attempted.
- Safety decision: do not install PostgreSQL 17 in this Android PRoot environment on current evidence. Stop further package-script experiments here; assess a different zero-cost isolated PostgreSQL 17 restore route.
- No Supabase production/validation access, dump, encryption, checksum, restore, rollback, GitHub Actions run, secret, billing, paid resource, app source, workflow or deployment change. Production untouched.
- G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. PR #12 remains OPEN / DRAFT / UNMERGED.
- Full handover: `session-reports/SESSION-2026-11-30-52-senior-B2F-G11-PRoot-service-policy-safety-boundary.md`.

## Latest update — 2026-11-30 (Senior Session 51: PostgreSQL 17 package-script and install-safety review)

- Continued Android-only Termux/Ubuntu 24.04 PRoot G-11 feasibility work from candidate branch HEAD `64d078211a593c17e61c71289543e1eddb9aac07` (PR #12 head verified OPEN / DRAFT / UNMERGED; base `senior/m5-b2f-supabase-audit-2026-11-29`). All changes in this session are documentation-only.
- Downloaded, but did not install, exact PGDG packages `postgresql-17 17.12-1.pgdg24.04+1`, `postgresql-common 297.pgdg24.04+1` and `postgresql-client-common 297.pgdg24.04+1`. Extracted package control scripts under `/tmp` for inspection; no package configuration was run.
- Inspected PostgreSQL 17 `postinst`: it delegates to `configure_version`; `preinst` performs catalog-version check on upgrade. Inspected helper: `create_main_cluster()` skips automatic cluster creation when `pg_conftool /etc/postgresql-common/createcluster.conf show -bs create_main_cluster` returns `off`; otherwise it may call `pg_createcluster`. `configure_version` subsequently invokes `invoke-rc.d postgresql start 17` regardless of the cluster-creation skip.
- Verified current `/usr/sbin/policy-rc.d` is executable and contains `#!/bin/sh\nexit 101`; `/run/systemd/system` is absent. Existing `/etc/postgresql-common/createcluster.conf` and `createcluster.d` are absent. The common package postinst generates the config; the exact safe preconfiguration/ucf interaction and complete helper dependency script path still require review before installation.
- Inspected `postgresql-17` `prerm`: always calls `stop_version 17`; on remove it calls `remove_version`. Inspected `postrm`: purge path can drop clusters and delete data/config/logs. Do not use purge as rollback; ordinary removal also attempts service stop. No package was installed, so no rollback has been performed.
- Fresh APT simulation for exact PostgreSQL 17.12 and standalone sysusers/tmpfiles: **0 upgraded, 24 newly installed, 0 removed, 0 not upgraded**. Core library versions remain pinned at installed versions; full systemd is not proposed. Three queried dependencies (standalone sysusers/tmpfiles and libpq5) are not installed. `postgresql-client-17` and `postgresql-17` both depend on `libpq5`; APT candidate is `19.0-2.pgdg24.04+1`. This is a required dependency, but version constraints and ABI compatibility have not yet been independently assessed.
- Exact next action: run `apt-cache show postgresql-client-17 postgresql-17 libpq5 | grep -E '^(Package|Version|Depends|Breaks|Conflicts):'` and review the version constraints; then inspect standalone sysusers/tmpfiles package maintainer scripts and `postgresql-common` postinst/ucf behaviour to prove a no-cluster preconfiguration and service-start block. Repeat the simulation after any plan change. Do not install until all checks pass and owner gives a separate explicit approval.
- No PostgreSQL installation, cluster, service, database connection, production dump, encryption/checksum, decrypt check, restore, rollback drill or off-device copy exists. No Supabase production/validation access or writes, secrets, GitHub Actions runs, billing actions, paid resources, app source, deployments or workflows changed. `policy-rc.d` was not modified.
- G-11 remains PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Production remains untouched.

## Latest update — 2026-11-30 (Senior Session 50: PostgreSQL 17 package-script safety)

- Exact-version-constrained Ubuntu PRoot simulation for PostgreSQL 17.12 now proposes **0 upgrades, 24 new packages, 0 removals**; it keeps installed versions of libc6/libc-bin/libsystemd0/libudev1 and avoids full systemd. This remains simulation-only, not approval to install.
- Downloaded and inspected `postgresql-common` 297.pgdg24.04+1 control scripts. Its postinst generates `/etc/postgresql-common/createcluster.conf`, calls sysusers/tmpfiles, and has guarded SysV/systemd service-start paths. Existing `/usr/sbin/policy-rc.d` contains `exit 101` and was preserved.
- Automatic cluster creation by the version-specific `postgresql-17` package is still unverified. No PostgreSQL packages installed, no cluster/service created or started.
- Exact next action: download-only `apt-get download postgresql-17`, then inspect its package scripts and the createcluster template before any installation decision. Details in Session 50 report.
- No production/validation Supabase access, dump, database change, secret/workflow change, billing action or paid resource. G-11 remains PARTIAL/OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

[Full handover: `session-reports/SESSION-2026-11-30-50-senior-B2F-android-PostgreSQL17-install-safety.md`]

## Latest update — 2026-11-30 (Senior Session 49: Android Termux G-11 feasibility)

- Owner has Android-only access and requires a genuinely zero-cost G-11 route. Termux ARM64 is installed; Ubuntu 24.04.5 LTS runs successfully under PRoot. Approximately 98 GB free storage was observed at initial inspection.
- Termux native repository offers PostgreSQL 18.7 only; explicit checks found no `postgresql-17`, `postgresql17` or `postgresql-client-17` package. Do not substitute PostgreSQL 18 for the required PostgreSQL 17 restore target.
- Ubuntu PGDG repository is configured with its signing key/fingerprint checked; ARM64 index offers PostgreSQL 17.12. PostgreSQL itself is NOT installed.
- Both PostgreSQL install simulations proposed four core library upgrades (`libc6`, `libc-bin`, `libsystemd0`, `libudev1`) and full `systemd`; first plan: 71 new packages/4 upgrades; constrained no-upgrade/no-recommends plan: 32 new packages/4 upgrades. Both were stopped before installation.
- `postgresql-common` dependency inspection revealed standalone sysusers/tmpfiles alternatives. The owner has not yet run the next simulation using those packages. Exact next command and safety criteria are in Session 49 report.
- No production/validation Supabase access, dump, database change, PostgreSQL install/start, GitHub Actions run, secret change, billing action or paid resource. G-11 remains PARTIAL/OPEN/BLOCKED; no backup/restore evidence has been produced.
- PR #12 remains OPEN / DRAFT / UNMERGED. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

[Full handover: `session-reports/SESSION-2026-11-30-49-senior-B2F-android-Termux-G11-investigation.md`]

## Latest update — 2026-11-30 (Senior Session 48: acceptance recovery and G-11 feasibility)

## Session 48 update — 2026-11-30

- Confirmed the Supabase organization remains Free; production PostgreSQL 17.11 and validation PostgreSQL 17.12 are ACTIVE_HEALTHY. Free plan has no automatic downloadable daily backup. G-11 is still blocked because the available environment has no trusted CLI/Docker/PostgreSQL 17 export-and-restore workstation or off-device backup destination. No production restore or write was attempted.
- Recovered the missing R-018 migration source file from the already-applied validation catalog into `supabase/migrations/20261129161814_r018_push_rate_limits_validation_20261129.sql`; updated migration recovery README to eleven entries. This is catalog-derived provenance only; no migration replay.
- Verified validation R-018 table/RPC grants, RLS, constraints, fixed search_path and service_role-only EXECUTE. Rate-limit table and push subscriptions/log tables all have zero rows. Stage 1/Stage 2 immutability triggers are present.
- Validation security advisor: 16 RLS-enabled/no-policy INFO findings and one authenticated `is_owner_admin()` SECURITY DEFINER warning. Performance advisor: 24 unindexed foreign-key findings. No remediation applied.
- Fresh unified logs found four POST records for validation push-lifeline (3 HTTP 200, 1 HTTP 400) from Node, 2026-11-29 19:19:42–19:28:54 UTC. Request bodies/case identities are unavailable, so the full hosted HTTP test matrix remains unverified; Deno suite not run.
- Gate disposition: G-09 PASS for prior validation persistence/JWT/PostgREST/cleanup evidence; G-10 PASS on exact tested SHA `7829316...`; G-11 OPEN/BLOCKED; G-12 PARTIAL pending final independent gate review; G-13 NOT ACCEPTED. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
- Production, secrets, billing, cron and production deployments untouched. PR #12 remains OPEN / DRAFT / UNMERGED.



- Successfully deployed validation-only Edge Function `push-lifeline` to `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`), version 1, ACTIVE, `verify_jwt=false`, bundle SHA-256 `24cbdcf0d5b505a82117cfd8953e97b4388738c0bd958280c844f6df9825ff1c`. No function existed before deployment; no overwrite.
- Deployed source commit `7c9356a2b7883170375dbe1ee2947d72ddda5bba`. Current branch head `ba10f153b5644d24ba76db10c61a9cd3265c57ea`; includes client heartbeat request contract update and error handling.
- Handler supports subscribe/heartbeat/unsubscribe only; send modes return 503, no VAPID/feed key or outgoing push calls. Uses 8 KiB cap, strict origin/method, provider HTTPS allowlist, key ownership proof, endpoint-derived R-018 rate limiting, ignores client IP headers.
- Node 22.16 helper smoke test: 16 assertions PASS. Supabase bundle/deployment ACTIVE and source retrieval PASS. Deno unit suite NOT RUN; hosted HTTP tests NOT RUN because no HTTP invocation action is available. No request logs since deployment.
- Post-deploy validation counts: `push_subscriptions=0`, `push_rate_limits=0`, `push_log=0`; no test rows or pushes. Production untouched. Client `PUSH_FN` remains production URL; no app traffic routed to validation.
- G-11 OPEN; G-13 NOT ACCEPTED; hosted function tests OPEN; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
- Session report: `session-reports/SESSION-2026-11-30-47-senior-B2F-validation-deployment-verification.md`.



## Latest update — 2026-11-30 (Senior Session 54: Android Codespaces constraint and split G-11 plan)

- Owner authorised the split Supabase-staging + GitHub-hosted PostgreSQL 17 restore approach and reported GitHub Support confirmed a recurring Android/mobile Codespaces blank setup-screen issue. Treat Codespaces as unavailable from the owner's Android device; do not ask for retries. This is owner-reported support guidance.
- Candidate branch start commit independently fetched: `8914aebfe2315a64b411d9d1118bc3379769411b`. Session 54 report committed at `347fb40b875c3a0b8d875c3036162b5e9b7d0fe0` (control-record synchronization follows).
- Existing `.github/workflows/m5-reader-tests.yml` inspected; it is not a backup workflow. No workflow was modified or run.
- Design direction: encrypted temporary staging in existing validation project's Supabase Storage, with restore only into a disposable GitHub-hosted PostgreSQL 17 service; never overwrite the live validation database. Same-organization Supabase Storage is not independent off-site retention.
- Actual organization-wide Supabase Storage usage, encrypted dump size, GitHub Actions current remaining allowance and zero-dollar stop-usage setting remain unverified. Available connectors do not expose Supabase Storage object management or GitHub budget-stop configuration. No bucket, upload, export, database query, workflow, billing or secret change occurred.
- Production remains untouched. Final reviewed export manifest and explicit production-export approval are still required.
- G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. PR #12 must remain OPEN / DRAFT / UNMERGED.
- Full handover: `session-reports/SESSION-2026-11-30-54-senior-B2F-G11-mobile-constraint-and-split-staging-plan.md`.


## Latest update — 2026-11-30 (Senior Session 55: owner free-tier clarification and runner boundary)

- Owner reiterates GitHub and Supabase are personal/free-tier accounts with no payment method/banking details attached; owner accepts that a free quota may stop/throttle service. This is owner-provided, not an independent billing-profile inspection. Existing GitHub billing screenshot was recovered from Library in Session 53; no re-upload needed. It showed $7.70/$12 included Actions compute, $0 billable Actions, 0/0.5 GB Actions storage and no payment due at that time; budget stop control and post-reset current headroom remain unverified.
- Re-reviewed candidate `.github/workflows/m5-reader-tests.yml`: its push path filters include itself and selected M5/migration paths; a change could launch the full regression/build suite. Do not modify it to probe PG17. A candidate-branch workflow_dispatch-only file is not immediately dispatchable until it exists on default branch; PR #12 must remain open/draft/unmerged. No workflow modified or run.
- Proceed with design/control-record work only until org-wide Supabase Storage usage, archive size, encryption/key custody, exact production export manifest/approval, independent encrypted retention destination, and narrowly gated disposable PG17 workflow are resolved.
- No export, upload, workflow run, secret/billing change, encryption, restore or rollback. G-11 OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Full report: `session-reports/SESSION-2026-11-30-55-senior-B2F-G11-free-tier-and-runner-boundary.md`.

## Latest update — 2026-11-30 (Senior Session 56: G-11 backup/restore runbook design)

- Added `docs/project-control/B2F_BACKUP_RESTORE_DESIGN.md` as a documentation-only staged runbook and export-scope manifest template. It explicitly treats the schema allowlist as unresolved and distinguishes application DB backup from Supabase-managed Auth, Storage object bytes, Edge Functions, secrets, project settings and external integrations.
- Stage A production catalog inventory remains unapproved and unrun. No production query/export/write, validation DB operation, Storage bucket/object operation, workflow run/change, secret/billing change or deployment occurred.
- Candidate PG17 hosted runner remains design-only pending current Actions cost/quota controls, independent encrypted retention, encryption/key custody, exact export manifest and trigger isolation.
- G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. PR #12 must remain OPEN / DRAFT / UNMERGED.
- Session report: `session-reports/SESSION-2026-11-30-56-senior-B2F-G11-backup-restore-runbook-design.md`.


## Latest addendum — 2026-11-30 (Senior Session 56: Stage A query proposal)

- Prepared `docs/project-control/B2F_G11_STAGE_A_READ_ONLY_QUERY_PROPOSAL.md` containing nine explicit metadata-only SELECT statements (server/session identity, schemas, relations/RLS flags, extensions, routine SECURITY DEFINER metadata, policies, role attributes without credential fields, default ACLs and publications).
- The proposal is committed for owner review only. No query has been run against production. Approval is limited to Q1–Q9 exactly as written; it does not approve a dump/export, row reads, writes, Storage/Auth extraction, upload, workflow or restore.
\n\n## Latest update — 2026-11-30 (Senior Session 57: G-11 Stage A catalog inventory)\n\n- Owner approved work across G-11 Stages A–F. Supabase project metadata identifies production candidate `apexia Project` (`grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY, PostgreSQL 17.11) separately from validation project `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`). Validation was not queried or changed.\n- Executed the exact nine Q1–Q9 catalog SELECTs against the production project; all returned. Redacted aggregate inventory: 12 non-system schemas; 27 public tables; jobs schema 19 tables/8 views/7 sequences; auth 27 tables; storage 10 tables; 136 routines (13 SECURITY DEFINER); 51 RLS policies; 31 roles (5 BYPASSRLS, 1 SUPERUSER); 29 default ACL records; seven extensions; Realtime publication present with no membership rows. No application row data, Auth identities, Storage bytes, credential fields or secrets queried.\n- **Stage A PARTIAL / QUALIFIED:** Q1 showed the connector session executed as `postgres`, not a separately restricted read-only role. SQL was SELECT-only; no writes occurred. Repeat/validate using a strict read-only boundary and finish object-level export classification before Stage B.\n- Stages B–F NOT STARTED/BLOCKED: no export path, approved object manifest, verified independent free retention, current org Storage/Actions headroom or effective zero-dollar stop control. No dump, encryption, upload, workflow, restore, rollback or paid resource.\n- G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. PR #12 remains OPEN / DRAFT / UNMERGED.\n- Full report: `session-reports/SESSION-2026-11-30-57-senior-B2F-G11-stage-A-catalog-inventory.md`.\n\n\n### Stage A read-only transaction revalidation — 2026-11-30\n\nAfter the initial query batch, Q1–Q9 were each rerun with the exact SELECT statement enclosed in `BEGIN TRANSACTION READ ONLY; ... COMMIT;`. A separate probe confirmed `transaction_read_only=on` while the connector role remained `postgres`. All nine wrapped queries returned successfully: Q1 1 row; Q2 12 schemas; Q3 114 relation objects; Q4 7 extensions; Q5 136 routines; Q6 51 policies; Q7 31 roles; Q8 29 default-privilege records; Q9 1 publication record. This enforces a read-only transaction boundary despite the elevated role and supersedes the earlier concern that no read-only execution boundary had been verified.\n\n**Correction:** the inventory contains **12**, not 11, non-system schemas. Q3 returned 114 catalog relation objects. The initial Stage A summary/report wording is corrected by this addendum. The object-level include/exclude manifest is still not complete; Stage A remains PARTIAL / OPEN until classification and dependencies are documented. No application rows, Auth identities, Storage object bytes, credentials or secrets were queried; no writes occurred.\n

## Session 58 Auth recovery qualification — 2026-11-30

The default Supabase CLI db dump excludes managed auth/storage/extension schemas; Supabase's current Auth migration KB separately documents migration of the full auth schema, including users/password hashes, through a full backup or SQL export/import. Auth data must be treated as a separate sensitive export, restored before public rows to preserve four FKs, with the custom auth.users trigger recreated. Project signing-key differences invalidate existing tokens and require reauthentication. No Auth rows or secrets were read. Exact Auth export scope and restore method remain unapproved.


## Session 58 export-manifest disposition — 2026-11-30

Prepared docs/project-control/B2F_G11_EXPORT_MANIFEST_PROPOSAL.md (commit 9e905a00c374dd459b51548c1b5f076432089ed4) for owner review. It proposes the exact public/jobs application data scope, separate Auth migration, managed Storage/Realtime/extension/cron/Vault handling, and role/RLS/function/trigger recovery. It is NOT APPROVED FOR EXPORT. No row values, Auth data, secrets or Storage objects have been read; no dump, encryption, checksum, upload, workflow, restore or rollback has occurred. Next required owner decision is approval or revision of the exact manifest; zero-cost runner and credential gates remain separate.


### Session 59 repository boundary

- Candidate branch: senior/m5-b2f-acceptance-2026-11-29.
- Session 59 starting SHA: 903cc2a188835bb023dbf7ed3d51d203f325448d.
- Session 59 ending SHA: ed4f96c4f0a7594059db1779eb5a500d9865198e (confirmed as PR #12 head SHA after documentation commits).
- PR #12 OPEN / DRAFT / UNMERGED; PR #13 OPEN / DRAFT / UNMERGED. No merge or deployment.


### Session 59 follow-on — cron and Edge Function metadata

Read-only cron.job metadata query excluded the command column and returned five active schedules: apexia-feed (*/30 * * * *), apexia-mail-instant (15,45 * * * *), apexia-mail-digest (30 2 * * *), apexia-push-news (5,35 * * * *) and apexia-push-reengage (30 3 * * *), all database postgres / role postgres. No command bodies were read.

Supabase Edge Function metadata: feed-fetcher v8 ACTIVE, mail-lifeline v4 ACTIVE and push-lifeline v3 ACTIVE; all verify_jwt=false. Deployment source hashes are in B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md and the approved export manifest. No function source or secret values were read; no cron/function configuration changed.


## Latest addendum — 2026-11-30 (Senior Session 60: GitHub $0 Actions budget screenshot reconciliation)

- Owner supplied two screenshots. The New Actions budget form showed Actions / Account / $0, stop-usage checked, but GitHub blocked creation/edit with “Payment method is missing”. The existing Budgets and alerts list already shows five budgets (Git LFS, Actions, Codespaces, Packages, All AI Credit SKUs), each $0.00 / $0.00 spent and “Usage blocked”. In particular, an Actions $0 budget is already present; creating another is unnecessary.
- Owner explicitly declines adding any payment method. Do not request or add card, bank, UPI or other payment details; do not retry budget creation/edit.
- Screenshot evidence confirms GitHub's displayed $0 Actions budget / Usage blocked state, but does not independently prove remaining included Actions quota. Official GitHub docs say personal user-level budgets enforce a hard stop and Actions without a valid payment method is blocked after included quota is exhausted. This does not justify running CI without verifying free quota.
- Corrective process note: the prior instruction to create another $0 budget should not have been given before checking the existing list. Avoid further unnecessary billing setup or owner steps.
- No Actions run/rerun/workflow dispatch/change, billing/payment change, secret change, Supabase operation, export, upload, restore, merge or deployment. Production untouched.
- G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Continue with non-billable repository/control review and a no-cost export/restore route; do not run Actions until free allowance and need are established.
- Full report: `docs/project-control/session-reports/SESSION-2026-11-30-60-senior-B2F-GitHub-zero-dollar-budget-screenshot-reconciliation.md`.


## Senior Session 67 — Neon synthetic PostgreSQL 17 snapshot/restore rehearsal (2026-11-30)

Neon integration connected. Read-only account inspection found one Free organization and no existing projects. Created isolated synthetic-only project `apexia-b2f-g11-synthetic-pg17` (`floral-base-53086575`) in `aws-ap-southeast-1`, PG17. Runtime verified PostgreSQL 17.12. Project quotas: 1,800 active seconds, 900 compute seconds, 25 MiB transfer, 25 MiB written, 100 MiB logical size; compute capped at 0.25 CU. Account rejected custom 60s suspend timeout (HTTP 412), so account default retained. Synthetic schema/table/view/index/constraints/two JSONB rows created; manual snapshot `snap-rapid-morning-bij9uux8`; restored to separate branch `br-patient-firefly-bix54bo0` with finalize=false. Independent queries verified two exact rows, view, indexes and constraints. Both computes then suspended (idle). No production/validation DB, production data, secrets, payment, upgrade, Actions, Box, app code, merge or deployment touched. This proves Neon native snapshot restore only, NOT pg_dump/pg_restore or Supabase managed-service recovery. G-11 PARTIAL/OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Full report: `docs/project-control/session-reports/SESSION-2026-11-30-67-senior-B2F-G11-Neon-synthetic-snapshot-restore-rehearsal.md`.


## Senior Session 68 — Box retention and export route assessment (2026-11-30)

Connected Box identity is active; profile reports 10 GiB total storage and 2,431 bytes used. Vault is private, has seven folders and no collaborations. Six subfolders empty; 06-Recovery-Documentation contains README and a Box-side addendum; no backup artifacts. Official Box Free Individual limit: 250 MB/file and one version; ChatGPT attachment uploader is separately capped at 50 MB. Use unique timestamped names; Box Free is not immutable/WORM retention. Preferred binary upload route is Box Android/web UI, ciphertext only, after owner confirms Account Settings max file size. Supabase Free has no automatic daily backups; CLI db dump runs pg_dump in a container and excludes auth/storage/extension schemas by default. No current approved native archive export runtime. Colab remains an unrun candidate; production data processing there needs specific privacy review and explicit approval. No production/validation DB, export, secrets, archive, encryption, checksum, binary upload, restore, Actions, billing or deployment. Full report: `docs/project-control/session-reports/SESSION-2026-11-30-68-senior-B2F-G11-Box-retention-and-export-route-assessment.md`. G-11 PARTIAL/OPEN/BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.


Session 68 follow-on: official Colab FAQ/TOS indicate a private, actively used native-client notebook (without Docker/server/tunnel/proxy/background worker) is not expressly prohibited, but free runtime limits are dynamic and VMs are ephemeral. Keep notebooks private, do not save/share outputs, do not mount Drive for project data, and do not use Colab AI with project material. Production-data processing on Google requires a separate privacy review and explicit approval. Box manifest template created in 06-Recovery-Documentation (file id `2624875269099`); placeholders only.


## Senior Session 72 — G-11 deferral and safe preservation (2026-12-01)

Owner-directed disposition: G-11 is DEFERRED / OPEN / NOT SEALED due to the lack of a verified, mobile-usable, zero-cost PostgreSQL 17 export/restore route. The acceptance gate is not waived. Existing preservation is documentation/source evidence only: production catalog metadata inventory, repository migrations and Edge Function source, RLS/grant/policy/routine/trigger/cron metadata, export manifest proposal, restore design, Box recovery documentation and Neon synthetic-only snapshot rehearsal. No production row data, Auth values, Storage bytes, credentials, secrets or binary archive are independently backed up. Box remains documentation-only and is not immutable retention. No export, encryption, checksum, DB write, upload of database data, restore, rollback, Actions run, billing/resource change, merge or deployment occurred. B2F NOT SEALED; M5 NOT ACCEPTED. Session 72 report: `session-reports/SESSION-2026-12-01-72-senior-G11-deferral-safe-preservation-and-next-stage-handover.md`.

## Senior Session 94 — F16 corrigendum and PSC syllabus source recovery (2026-12-01)

The official Purulia Memo 990 page's separate Corrigendum Order link was followed and its exact first-party PDF URL recovered, but the host timed out twice before returning bytes. Memo 1018/BAMS→BHMS remains secondary-only; F16 stays PARTIALLY RESOLVED / OPEN and no dates/state were changed. PSC's official syllabus index lists Miscellaneous Services 13/2024 scheme/syllabus uploaded 25-04-2026; exact PDF URL recovered but PDF retrieval timed out. MVI Technical 18/2024 is not listed in the visible PSC syllabus index; this is not proof no detailed source exists elsewhere. 35/35 exams and 348/348 posts still have null public source_url; 59/59 exam_authority roles remain conducting; 0 vacancy_post edges and 238 withheld post_department edges remain. Session 94 report and evidence note added. No canonical/runtime changes. B2G-1 NOT ACCEPTED/NOT SEALED; B2G-2 blocked; B2F G-11 deferred.


## Senior Session 95 — PSC Miscellaneous 13/2024 scheme inspected (2026-12-01)

The official PSC syllabus index and full two-page PDF for Miscellaneous Services Recruitment Examination 2024, Advt. 13/2024, were opened and inspected. Verified scheme: Preliminary 200 (100 MCQs; GS 150 + Arithmetic 50); Final written 450 (English 150, one selected language 150, GS/Arithmetic 150 split 100/50); Personality Test 100. Preliminary is screening-only and excluded from final merit. Official syllabus details and page-level assessment are in docs/b2g/B2G-1_F03_MISC_SERVICES_13_2024_SYLLABUS_INSPECTION_SESSION95_2026-12-01.md. This closes the exact PDF retrieval gap for this cycle only; the 35-exam F03 review remains open. Do not mutate the undated misc-services umbrella row or merge cycles.

F16: official Purulia Memo 990 corrigendum attachment URL reconfirmed; direct official link-follow timed out again. Secondary Memo 1018/BAMS→BHMS claims remain unverified. No dates, eligibility, selection wording or public_state changed. F16 PARTIALLY RESOLVED / OPEN.

No canonical data/code/runtime changes. B2G-1 IN PROGRESS / NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred/open/not sealed. PR #15 confirmed OPEN; no merge/base changes.


## Senior Session 96 — Purulia F16 corrigendum inspected (2026-12-01)

Owner supplied the official five-page combined PDF. Page 1: Memo CMOH/Samiti/1018 dated 06.11.2026; pages 2–5: original Memo 990 dated 02.11.2026. Corrigendum changes the Mode of Selection word “BAMS” to “BHMS” for Ayush Doctor Sl. Nos. 2 (Mobile Medical Unit — Tribal Dominated Population) and 5 (Lymphatic Filariasis). Both original eligibility clauses already specify BHMS. All other terms remain unchanged; original application window 05.11.2026–19.11.2026 and registration deadline 18.11.2026 are not extended. Memo 1039 remains a separate notice. F16 corrigendum retrieval/interpretation subtask RESOLVED; overall F16 remains PARTIALLY RESOLVED / OPEN because stored Memo 990 public_state is stale at export date 2026-11-22 and its contract/owner approval for correction remains outstanding. Evidence note: `docs/b2g/B2G-1_F16_PURULIA_CORRIGENDUM_INSPECTION_SESSION96_2026-12-01.md`. No canonical or runtime changes. B2G-1 IN_PROGRESS / NOT ACCEPTED; B2G-2 blocked; B2F G-11 deferred.


## Senior Session 97 addendum — Purulia notice-state semantics (2026-12-01)

Owner screenshots from the official Purulia recruitment category page confirm three distinct records: CMOH/Samiti/990 (05–19 Nov), CMOH/Samiti/1039 (19 Nov–03 Dec), and Memo 3158/BCW&TDP/2026 (19 Nov–07 Dec). The later two do not extend Memo 990. At `exported_on=2026-11-22`, Memo 990 had already ended on 19 Nov; its stored `closing-soon` is stale and the narrow proposed value is `closed`. The other two records correctly remain `open` at that snapshot. Validator and consumer inspection supports a snapshot-at-export meaning for `public_state`; generated UI status is separately derived from build date. Full hashes and evidence: `docs/b2g/B2G-1_F16_PURULIA_PUBLIC_STATE_SCREENSHOT_REVIEW_SESSION97_2026-12-01.md`. Canonical correction and contract change are NOT applied; explicit owner approval required. F16 PARTIALLY RESOLVED / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED; PR #15 OPEN / UNMERGED.


## Senior Session 98 addendum — F16 Purulia public_state correction applied (2026-12-01)

Owner approved snapshot-at-export semantics and the exact Memo CMOH/Samiti/990 patch. Changed only that notice's `public_state` from `closing-soon` to `closed` in internal `relations.json`, matching public `notices.json`, and regenerated `notices.csv`. Preserved export date 2026-11-22, start/end/deadline, identity and linkage. Memo 1039 (ends 2026-12-03) and Memo 3158/BCW&TDP/2026 (ends 2026-12-07) remain separate `open` records. Exact projection parity independently reconstructed and passed for all five static CSVs: 268 authorities, 35 exams, 348 posts, 7 notices, 4 registers. Node validator and full app build not run in this session; exact-SHA Termux run remains required. F16 Purulia public_state subtask RESOLVED. Overall B2G-1 IN_PROGRESS / NOT ACCEPTED / NOT SEALED; PR #15 OPEN / UNMERGED; B2G-2 blocked; B2F G-11 deferred/open/not sealed. No production/DB/Supabase/Actions/billing/deployment/merge/base-branch changes.


## Senior Session 99 addendum — Termux OAuth and continuity (2026-12-01)

Owner explicitly confirms Termux is already linked to GitHub through OAuth. Record as owner-confirmed; no PAT/token request or OAuth reconfiguration. OAuth does not automatically sync the extracted checkout and does not preserve shell cwd after a process restart. Owner's `git rev-parse HEAD` was run from `/` and failed because it was not inside a Git repository; owner has not yet run the read-only checkout search. The local checkout path/SHA/status therefore remain UNKNOWN. Owner-supplied Termux tests: static CSV `--check` PASS (five byte-identical projections); offline validator PASS (18 checks, 7 warnings, 0 failures; counts 268 authorities, 35 exams, 348 posts, 4 registers, 7 notices, 7 vacancies). These results are not pinned to a local SHA. GitHub at Session 99 start HEAD `265a22df5c23cb73c3ef90f043875cf45d29b6fc` has Memo 990 `closed` internally/publicly/CSV; local validator still reported stale `closing-soon`, likely older local snapshot but must be verified. Do not infer mismatch from byte-vs-character counts; compare exact bytes/hash/content.

**Permanent command discipline:** Before any Termux repo command, locate/confirm checkout root, explicitly `cd`, record `pwd`, repo root, HEAD, branch and dirty status. Use `cd "$ROOT" && ...` for every repo command. On restart, re-establish cwd; do not rerun successful tests on unchanged SHA. Pin every test to exact SHA and preserve local changes. OAuth is already configured per owner; checkout synchronization remains explicit. Session 99 report and next-senior handover are indexed in session archive. No canonical changes or Termux commands by agent. B2G-1 remains NOT ACCEPTED / NOT SEALED; PR #15 OPEN / UNMERGED; B2G-2 blocked; B2F G-11 deferred.


## Senior Session 100 — PSC exam-cycle evidence recheck (2026-12-01)

Targeted first-party review established cycle-specific distinctions for Clerkship 2023, Food SI 2022/Advt. 04/2023, Judicial Service 2023 vs 2024 (IPC/CrPC/Evidence Act vs BNS/BNSS/BSA), WBCS 2024 vs 2025 (one-paper vs two-paper prelim), and Audit & Accounts open recruitment vs limited departmental route. Fire Operator 15/2018 stage sequence is corroborated; its subjects remain unverified. MVI Technical 18/2024 is distinct from Non-Technical 17/2024; detailed Technical scheme was not recovered in the bounded official-source search. All findings are cycle-scoped and documented in `docs/project-control/session-reports/SESSION-2026-12-01-100-senior-B2G-1-PSC-exam-cycle-evidence-recheck.md` and the F03 semantic review. No canonical data/code or runtime test changed. F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 remains separate and OPEN / BLOCKED.


## Senior Session 101 — police recruitment cycle reconciliation (2026-12-01)

Official WBPRB/WB Police records establish that `prb-constable` currently combines WBP Constables 2024 (one written exam → PMT/PET → interview) and Kolkata Police Constables/Lady Constables 2024 (qualifying preliminary → PMT/PET → final written → interview). `prb-si` combines WBP SI UB/AB 2024 and KP SI/Inspectress/Sergeant 2023, distinct recruitment cycles/post scopes. Evidence and official sources are archived in `docs/project-control/session-reports/SESSION-2026-12-01-101-senior-B2G-1-police-exam-cycle-reconciliation.md`. No canonical data/code or runtime test changed. F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 remains separate and OPEN / BLOCKED.


## Senior Session 102 — SLST and SET cycle audit (2026-12-01)

Official WBSSC evidence establishes that 2nd SLST (AT) 2025 uses OMR written test 60 + academic score 10 + prior teaching experience 10 + oral interview 10 + lecture demonstration 10 for IX-X/XI-XII; the 2025 Rules define a separate Upper Primary route with TET weighting. Current generic SLST PT/subject-paper labels and generic subject list are not verified for this cycle. Official WBCSC 27th SET (Advt. 27/SET, 2025) confirms SET is eligibility for Assistant Professor (not direct recruitment), with objective Paper I 100 marks and Paper II 200 marks. No canonical changes or runtime tests. Full evidence: `docs/project-control/session-reports/SESSION-2026-12-01-102-senior-B2G-1-SLST-and-SET-cycle-audit.md`. F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED; B2G-2 blocked.


## Senior Session 103 — ICDS and MVI cycle audit (2026-12-01)

First-party PSC evidence distinguishes ICDS direct recruitment Advt. 8/2019 (qualifying prelim 100, mains 400, viva 50) from AWW/CW promotion selection under Notification 1128-SW/O/3E-16/15 (descriptive written 400, viva 50, no preliminary stage in the scheme). MVI Non-Technical 32/2019 scheme must not be transferred to Technical 18/2024; current syllabus-index inspection did not surface the Technical scheme. No canonical changes/runtime tests. See `docs/project-control/session-reports/SESSION-2026-12-01-103-senior-B2G-1-ICDS-and-MVI-cycle-audit.md`. F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.


## Senior Session 104 — Forest Service syllabus and Junior Engineer review (2026-12-01)

The complete four-page PSC-hosted WB Forest Service + WB Subordinate Forest Service 2018 scheme/syllabus is now inspected. Preliminary: 200-mark objective GS & Arithmetic screening paper; Main: three 100-mark compulsory papers plus two optional subjects for WBFS / one for WBSFS (two 100-mark papers each); Personality Test 200 WBFS / 100 WBSFS. This closes the Forest Service cycle's subject/syllabus evidence subgap. PSC's Junior Engineers 09/2022 advertisement and scheme reconfirm the exact cycle title, Civil/Mechanical/Electrical branches, engineering-only 200-mark written paper and 100-mark interview; generic GK/English are unsupported. No canonical data or source_url changed. Full report: `docs/project-control/session-reports/SESSION-2026-12-01-104-senior-B2G-1-Forest-syllabus-and-SAE-cycle-review.md`. F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.


## Senior Session 105 — Primary TET eligibility semantics (2026-12-01)

WBBPE's official TET-2022 guide establishes Primary TET as a Classes I-V eligibility test: 150 MCQs/150 marks/150 minutes, five equal 30-mark sections, no negative marking; passing is not a right to recruitment/employment. The current primary-tet row incorrectly appends interview/viva and aptitude stages. The upper-primary-tet row conflates TET with SLST recruitment and assigns IX-X/XI-XII posts; WBSSC's 1st SLST 2016 merit records TET weightage as one of the recruitment score components. Separate test eligibility from appointment process. No canonical changes/runtime tests. Report: `docs/project-control/session-reports/SESSION-2026-12-01-105-senior-B2G-1-Primary-TET-eligibility-semantics.md`. F03 HIGH / OPEN.


## Senior Session 106 — Excise Constable and Warder cycle audit (2026-12-01)

Official WBPRB sources verify Excise Constable 2019: qualifying Preliminary 100 (Bengali/Nepali 50 + GA/Reasoning 50), qualifying PMT/PET, Final Written 90 (GA/GK 30, English 30, Math 20, Reasoning 10), Interview 10; final merit uses final written + interview. Warder/Female Warder 2023: written 90 (GA/GK 25, English 25, Math 20, Reasoning 10, Computer Literacy 10), qualifying PMT/PET, Interview 10; merit uses written + interview. No canonical changes/runtime tests. Report: `docs/project-control/session-reports/SESSION-2026-12-01-106-senior-B2G-1-Excise-and-Warder-cycle-audit.md`. F03 HIGH / OPEN.


## Senior Session 107 — Panchayat, co-operative and municipal cycle audit (2026-12-01)

P&RD's 27-02-2024 notification routes three-tier Panchayat direct recruitment to district-level selection committees under extant post-specific rules; 28-08-2023 order defines DLSC composition. A Secretary (GP) 2024–25 bulletin has one specific MCQ 85 + interview 15 scheme; not universal. WBCS Rules 2011 establish multiple co-operative recruitment routes (Commission-covered vs society-run, credit-structure entities' own policies, group-specific selection), so generic `coop-bank` one-exam/syllabus is not defensible. WBMSC Advt. 11/2020 copy states written + personality + qualifying field test and defers syllabus; original 2025 scheme not recovered. See `docs/project-control/session-reports/SESSION-2026-12-01-107-senior-B2G-1-Panchayat-Cooperative-and-Municipal-cycle-audit.md`. No canonical changes or runtime test. F03/F07 remain HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.


## Senior Session 108 — Fire Operator 2018 scheme (2026-12-01)

PSC-hosted scheme closes Fire Operator Advt. 15/2018 written syllabus gap: 80 MCQs/80 marks/1h; English 20, General Studies 40, Arithmetic 20; Madhyamik standard. Original advertisement copy plus official PSC recommendation result support written → PMT → endurance → Personality Test and merit 80 written + 10 desirable qualifications + 10 personality. Four of six endurance events required. See `docs/project-control/session-reports/SESSION-2026-12-01-108-senior-B2G-1-Fire-Operator-scheme-verification.md`. Evidence proposal only; no canonical changes/runtime test. F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.


## Senior Session 122 — takeover and F07 59-edge audit (2026-12-01)

Recovered the full operating prompt and Session 120 archive trail. Live PR #15 confirmed starting branch HEAD e6c488162f2772574a7af41894667ef44e60886d. Parsed the exact committed relations/exams/authorities snapshot: 59 exam_authority edges across 35 exams and 268 authority identities; all 59 roles remain conducting. Added docs/b2g/B2G-1_F07_59_EDGE_REVIEW_SESSION122_2026-12-01.md with 59 numbered edge dispositions. The audit is preliminary: authority-homepage URLs remain discovery-only, and cycle/notice-level first-party evidence, role contract, aliases and composite families remain open. Session report: docs/project-control/session-reports/SESSION-2026-12-01-122-senior-B2G-1-takeover-and-F07-59-edge-audit.md. No canonical changes or runtime tests. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; F03/F07 HIGH / OPEN; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

## Session 122 — F07 domain evidence refinement (2026-12-01)

Additional first-party checks resolve PSC legacy-host migration (PSC Announcement 122/2024) and WBBPE's named website replacement (Notice 1082/WBBPE/2025). The exact canonical WBBPE alternate host wbbeprimary.org is not one of the discontinued domains and remains unverified. Current WBSSC portal explicitly sends 2nd SLST(AT) 2025 notice seekers to old.westbengalssc.com; the old host carries active 2026 notices and is same Commission's cycle-specific official notice host, not a second conducting authority. WBHRB domain conflict remains open: current Board site claims wbhealthprotal.org as only official, hrb.wb.gov.in direct fetch timed out, wbhrb.in failed; third-party Memo 1902 copy is not accepted as first-party proof. F07 matrix updated; no canonical change or tests.

## Session 123 — F07 co-operative scope checkpoint (2026-12-01)

F07 edge #5 (`coop-bank` → `mscwb-org`) received a first-party statutory-scope review. Official Rules 104A–106 and Appendix clauses 1/6/7 show multiple routes: Commission-reportable vacancies, society-run vacancies, CCE autonomous recruitment and Group-D Board selection. MSCWB is unsupported for the co-operative scope; WEBCSC is not a universal replacement. Exact employer, CCE status, post group, notice and reportability must be established per cycle. Six co-operative posts still lack external source records. Evidence: `docs/b2g/B2G-1_F07_COOPERATIVE_AUTHORITY_SCOPE_SESSION123_2026-12-01.md`. No canonical changes/tests. F07/F03 HIGH / OPEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED.

## Session 124 — F07 Panchayat authority checkpoint (2026-12-01)

First-party P&RD Order 5198 (28-08-2023) and 27-02-2024 notification establish district DLSCs as recruitment committees for covered three-tier Panchayat posts; the latter directs DLSCs to undertake the identified 6,652-vacancy direct-recruitment programme. Current DLSA South 24 Parganas and WBSLSA edges are contradicted for this Panchayat scope. P&RD is framework issuer; DLSC is district-specific committee; Panchayat institution is employer. WBPRMS role requires exact notice proof. Exact district/post/cycle splits remain open. Evidence: `docs/b2g/B2G-1_F07_PANCHAYAT_DLSC_AUTHORITY_SCOPE_SESSION124_2026-12-01.md`. No canonical changes/tests. F07/F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.

## Session 125 — F07 KPS succession checkpoint (2026-12-01)

First-party WBAT judgment O.A. 536/2018 and PSC's KPS 2016 result confirm the former West Bengal Staff Selection Commission conducted the original cycle and PSC West Bengal finalized it after the former body's repeal. This is not the current West Bengal Central School Service Commission (`westbengalssc-com`). Existing graph omits the former authority; PSC legacy domain is host provenance, not a second conductor. Exact authority identity and cycle-aware roles remain design-only. Evidence: `docs/b2g/B2G-1_F07_KPS_WBSSC_PSC_SUCCESSION_SESSION125_2026-12-01.md`. No canonical changes/tests. F07/F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.

## Session 126 — F07 court authority checkpoint (2026-12-01)

First-party notices distinguish High Court Appellate/Original Side recruitment from district judiciary cycles handled by named District Recruitment Committees/District Judges and City Civil Court Registrar-issued cycles. Formflix is verified as application/admit-card portal for High Court LDA 2024 only, not a generic district-court conductor/portal. Four current exam families are overbroad and require establishment/district/cycle decomposition. Evidence: `docs/b2g/B2G-1_F07_COURT_DISTRICT_JUDICIARY_AUTHORITY_SCOPE_SESSION126_2026-12-01.md`. No canonical changes/tests. F07/F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.

## Session 127 — F07 power utility checkpoint (2026-12-01)

WBSEDCL MPP/2025/04 and WBSETCL REC/2026/04 first-party notices confirm separate direct recruitment by each company. WBSETCL JE Electrical and Office Executive cycles are absent from current `power-je`/`power-oe` authority relationships. WBERC's statutory role is electricity regulation, not utility recruitment; its conducting edges are contradicted and its master `roles` metadata also says employer. Split by employer/company and cycle before canonical changes. Evidence: `docs/b2g/B2G-1_F07_POWER_UTILITY_AUTHORITY_SCOPE_SESSION127_2026-12-01.md`. No canonical changes/tests. F07/F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.

## Session 128 — F07 WBHRB checkpoint (2026-12-01)

WBHRB current first-party site is `wbhealthprotal.org`, self-labelled “Only Official Website”; Board mandate is selecting/recommending for H&FW direct recruitment. This authority identity exists but is missing from `hrb-services` relationships. `hrb.wb.gov.in` and `wbhrb.in` remain unverified domain candidates pending first-party history/redirect evidence; no fraud claim. Board archive lists distinct health-post advertisement cycles (GDMO, MO Specialist, HMO, Physiotherapist, Pharmacist, Staff Nurse); HMO/Physio originals unavailable (404), and one generic scheme is invalid. Evidence: `docs/b2g/B2G-1_F07_WBHRB_DOMAIN_AND_CYCLE_SCOPE_SESSION128_2026-12-01.md`. No canonical changes/tests. F07/F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.

## Session 129 — F07 WBBPE domain checkpoint (2026-12-01)

Official WBBPE migration notice replaces `wbbpe.org` and `wbbprimaryeducation.org` with `wbbpe.wb.gov.in`; differently spelled `wbbeprimary.org` is not named and lacks first-party link/redirect evidence. Keep unverified, no fraud conclusion. Official WBBPE 19-01-2026 notice identifies `wbbpeonline.com/dashboard` as call-letter portal for separate Primary Teacher Recruitment 2025, not TET 2022. Evidence: `docs/b2g/B2G-1_F07_WBBPE_DOMAIN_AND_PORTAL_SCOPE_SESSION129_2026-12-01.md`. No canonical changes/tests. F07/F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.


## Session 130 — F07 WBMSC employer/cycle boundary checkpoint (2026-12-01)

UDMA Order 127(Law), 03-03-2025, confirms WBMSC's statutory recruitment remit for covered ULB/Development Authority establishments and separate requisition paths via DLB or UDMA. Ads 09/2025 (NKDA), 12/2025 (Changrabandha DA) and 02/2026 (13 DAs) demonstrate that WBMSC is the Commission-level recruiter while the named ULB/DA is employer; schemes remain advertisement/post-specific. The order says examinations are held “where necessary,” not that every cycle has a written test. wbmsc.gov.in identifies WBMSCL, a different medical-services company; do not alias it to WBMSC (mscwb.org). Ad 09 copy is mirror-hosted; Ads 12/02 copies are portal-hosted; first-party mscwb.org source recovery remains open. Evidence: `docs/b2g/B2G-1_F07_WBMSC_EMPLOYER_CYCLE_BOUNDARY_SESSION130_2026-12-01.md`. No canonical changes/tests. F07/F03 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.


## Session 131 — F03 MVI Technical 18/2024 checkpoint (2026-12-01)

WBPSC first-party Indicative Advertisement 18/2024 confirms direct recruitment to MVI (Technical) under the Transport Department but defers detailed terms. Official 2025 calendar separately lists MVI Technical 18/2024 (tentative test 16-11-2025) and MVI Non-Technical 17/2024 (tentative 09-11-2025); calendar expressly states all dates are tentative. Actual test occurrence, detailed advertisement, eligibility, vacancy count, scheme, technical syllabus and result remain unverified. Do not reuse MVI Non-Technical 32/2019 scheme for Technical 18/2024. Evidence: `docs/b2g/B2G-1_F03_MVI_TECHNICAL_18_2024_SOURCE_STATUS_SESSION131_2026-12-01.md`. No canonical changes/tests. F03/F07 HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.


## Session 132 — WBCS scheme sequence corrected (2026-12-01)

PSC Notice 1 dated 14-08-2025 expressly cancels the previously uploaded two-paper WBCS 2025 scheme under Notifications 361-PAR/1060-PAR due to P&AR Notification 695 dated 17-06-2025. Gazette 695 provides a one-paper GS prelim (200 MCQs/200 marks/2.5h), six compulsory main papers and group-specific optional/PT rules; PSC Notice 2 confirms WBCS 2024 remains under 2014 scheme and Notification 695 applies from 2025. The earlier semantic review's two-paper conclusion is superseded and corrected. WBCS 2024/2025 remain separate cycles. Evidence: `docs/b2g/B2G-1_F03_WBCS_SCHEME_CANCELLATION_EFFECTIVE_DATE_SESSION132_2026-12-01.md`. No canonical changes/runtime tests.


## Senior Session 134 — B2G-1 takeover and validation recovery (2026-12-01)

Live branch head at session start: `75790f4cd816aaa147bdb4c3ebcff076e489e424`; PR #15 OPEN / DRAFT / UNMERGED. Live compare reports 877 commits ahead, 0 behind and 118 changed files, not the 28/14 figures in the supplied handover. Patch inspection confirms the approved Session 98 Memo 990 `public_state=closed` change in relations.json, notices.json and notices.csv, plus exporter/validator code and documentation. No workflow runs were returned for the exact start SHA. Session archive indexed through 132; no Session 133 report located. Miscellaneous Services 13/2024 scheme was already fully inspected in Session 95—do not repeat. MVI Technical 18/2024 remains unresolved: first-party indicative ad confirms post/cycle; 2025 calendar date 16-11-2025 is tentative only; detailed ad, scheme and actual occurrence not verified. Current mvi row still conflates Technical/Non-Technical; no canonical change. Corrected seven-file Termux overlay is recorded in docs/b2g/B2G-1_SESSION134_TERMUX_VALIDATION_OVERLAY.md; it refreshes the three stale Session 98 data files and pins all files to 75790f4. No Termux tests run. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; F03 and F07 HIGH / OPEN; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED. No production, billing, Actions, deployment or merge actions.

## Senior Session 135 — owner-run exact-head validation (2026-12-01)

Owner-run Termux validation fast-forwarded clean checkout to `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`; expected/actual SHA matched. Three Node syntax checks, regression fixtures and read-only five-file CSV byte parity passed. Full offline validator: 18 checks passed, 6 warnings, 0 failures; snapshot counts authorities=268, exams=35, posts=348, registers=4, notices=7, vacancies=7. Warnings remain: 13/13 research-added register rows lack canonical evidence_url; six PSC exam records need cycle semantics; 59/59 exam_authority edges remain role=conducting; 35/35 exams and 348/348 posts lack public first-party source_url; vacancy_post remains 0. Departments remain withheld. See `docs/project-control/session-reports/SESSION-2026-12-01-135-senior-B2G-1-owner-run-final-head-validation.md`. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; F03/F07 HIGH / OPEN; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED.


## Senior Session 136 — six PSC-linked exam records bounded disposition (2026-12-01)

Bounded review completed for sae-psc, mvi, icds-supervisor, kps, misc-services and forest-service. Five have defensible cycle/identity dispositions: sae-psc is actually Junior Engineers Advt. 09/2022; ICDS 08/2019 is female-only with prelim 100, conventional written 400, viva 50; KPS 2016 originated under WBSSC Advt. 04/WBSSC/2016 (PSC took over after repeal); Misc Services 13/2024 is a distinct 19-post cycle with 200+450+100 marks; Forest 2018 covers WBFS/WBSFS with different optional/PT tracks. MVI Technical 18/2024 is separate from Non-Technical 17/2024; scheme/actual occurrence remain unknown and are not inferred. One optional bounded owner check is documented for MVI Technical only. No canonical data changes. Evidence: docs/b2g/B2G-1_F03_SIX_PSC_EXAM_RECORDS_BOUNDED_DISPOSITION_SESSION136_2026-12-01.md. Do not repeat broad research on these six; retain unsupported fields null and proceed unless new first-party evidence arrives. F03/F07 remain HIGH / OPEN; B2G-1 NOT ACCEPTED / NOT SEALED.

## Latest branch and preview observation

PR #15 is OPEN / DRAFT / UNMERGED at observed head `b12479118c78f0aa001546d0c01774031d9f51a7`. Cloudflare bot says Build in progress for this exact head; no successful preview is yet established. The exact-candidate owner-run validation remains scoped to `05658d01...`; subsequent commits are project-control/documentation-only. B2G-1 remains NOT ACCEPTED / NOT SEALED.


## Senior Session 156 — Cloudflare editable reasoning export diagnosis (2026-12-01)

PR #15 remains OPEN / DRAFT / UNMERGED. Cloudflare build for exact head `e8051f712fae78fb3f33bfb20b5d51d67f8cf6b4` compiled Next.js 15.5.29, generated/exported 1,300 pages, passed R18 and gallery gates, then failed the final editable-reasoning parity assertion for `/learn/reasoning.html`. The assertion's first `<main>` was 360 characters and matched the repository's global `app/loading.tsx` spinner; archived main was 81,760 characters. This does not yet prove the actual page main is absent from the complete generated HTML because the assertion selects only the first main. Diagnostic-only commit `b6159d7964e489567a5eab0fe3a38f960e14febb` expands failure output to report full document length, all main elements/lengths and whether archived main occurs verbatim anywhere in the full document. Await Cloudflare result for b6159d7; do not claim preview success or alter application content/parity criteria until the complete-document diagnostic is available. Report: `docs/project-control/session-reports/SESSION-2026-12-01-156-senior-B2G-1-cloudflare-reasoning-export-diagnostic.md`. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.


## Senior Session 170 — isolated snapshot-manifest recovery rehearsal (2026-12-02)

Owner supplied Termux output from a disposable authenticated clone at exact tested SHA `2e694e281915941b1afcb5e1fda5f452c238538c`. Clean checkout manifest check passed for all 10 artifacts; deliberate append to `public/data/jobs/authorities.json` was rejected with the expected Git blob SHA-1 mismatch (expected `49b08381ec2af26409c3714860d9a094c4295b2d`, observed `150dbce5b5959b384b5d632b62a5bfd2695c18d0`); `git checkout --` restored the tracked file; manifest check passed again; final `git status --porcelain` was empty. The disposable checkout was removed by the shell trap. No commit or remote branch change. This closes the isolated integrity/tamper-detection/restoration rehearsal only; it is not a database restore test and does not prove atomic snapshot generation or clean-checkout exporter reproducibility. See Session 170 report. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.


## Senior Session 171 — clean-checkout generation reproducibility audit (2026-12-02)

Read-only source/tree audit confirms the remaining snapshot-generation gate cannot be closed from the current tracked repository. The relations exporter imports missing `q.q` from absolute untracked `/home/user/apexia_kit/tools`, defaults output outside the repository, runs separate SQL reads with unavailable transaction semantics, uses wall-clock `date.today()`, and writes the final JSON directly rather than staging the complete artifact set. `apexia_kit/tools/gen_numbers.py` is also absent. `docs/NUMBERS.json` records database=unknown and contains 138 entries / 11 identities: 90 DB-sourced SQL metrics, 14 explicitly historical metrics and 33 file-sourced/derived metrics, with several referenced historical/absolute source files absent from the current tree. Current `assert-numbers.mjs` checks arithmetic and selected file counts but does not regenerate the ledger or execute the SQL. Recovered historical tools do not include the missing generator/query helper and are not the current B2G-1 source snapshot. No code/data/runtime/DB changes made. See Session 171 report. Reproducibility and atomicity remain OPEN / NOT PROVEN; B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Senior Session 172 — NUMBERS query-to-table coverage mapped (2026-12-02)

Completed source-only mapping of all 90 `source: db` entries in `docs/NUMBERS.json` into `docs/b2g/B2G-1_NUMBERS_DB_QUERY_INVENTORY_2026-12-02.csv` (90 metric rows). Eighty-nine queries reference 14 distinct `jobs.*` tables; one metric (`authorities.duplicate_removed`) is a literal `select 1::int as v` despite its DB label. Coverage comparison confirms no committed `watch_config` snapshot (20 metrics), partial projections for authority/post/exam fields, withheld department/post_department rows (only scalar counts in relation metadata), and omitted `exam_post.evidence_file`. Existing relation arrays cover several but not all source rows/columns. This closes the query-to-table inventory subtask, not generation reproducibility or atomicity. Next: draft a private/offline source snapshot input contract and publication boundary; no DB query or credentials until explicitly authorised. See Session 172 report. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Senior Session 173 — private offline source snapshot contract drafted (2026-12-02)

Drafted `docs/b2g/B2G-1_OFFLINE_SOURCE_SNAPSHOT_CONTRACT_PROPOSAL_2026-12-02.md` using the tracked 2026-11-28 schema-only reconstruction (blob `b5cf29aae63cc21d15372d62198e318718a2d7b0`) as a structural reference. It specifies the 14-table source inventory, private local JSONL bundle, read-only single-connection repeatable-read capture metadata, deterministic offline transforms, public/private separation, continued withholding of departments/post_department, staged validation, one-commit publication and reviewed-revert rollback. The schema reference is not proof of current live schema. Proposal is NOT OWNER-APPROVED / NOT EXECUTABLE; no SQL, DB/Supabase, credentials, private bundle, canonical data, code, build or deployment used. Next: owner review of capture boundary; until explicit approval, no DB connection/capture. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Senior Session 176 — Termux test failure diagnosed; repair awaiting rerun (2026-12-02)

Termux's detached checkout was successfully reconnected to `senior/b2g-1-data-foundation-2026-12-01` and fast-forwarded to exact PR head `6d0bd51c37e88373de9cbb05879c9d491d502750`; Node v24.22.3 and both source-bundle syntax checks passed. The 26-case suite reached 15 PASS cases then failed because the non-canonical JSONL test reversed a one-key object (still canonical) and left the snapshot ID stale. Corrected the synthetic test to use a multi-column row and recompute byte count, SHA-256 and snapshot ID before asserting the intended canonical-JSON failure. Fix commit `53333914da46bf4b3015ac98433400b9d033b0b7`; report Session 176. **Post-fix runtime remains PENDING.** Next: fetch latest branch and rerun syntax checks plus `npm run test:b2g1-source-bundle`. No OAuth failure, repo replacement, memory issue, DB access, production changes or cost incurred. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; G-11 deferred/open; M5 NOT ACCEPTED.

## Session 186 — offline relation projection reconciliation (2026-12-02)

**Evidence reviewed:** tracked exporter docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py (blob 40bdb46b93f9c536c012fc140768993ff9d66ed2), pinned schema-only migration (blob b5cf29aae63cc21d15372d62198e318718a2d7b0), and committed public/data/jobs/relations.json (export metadata date 2026-11-22). No script execution, DB connection, credentials, network capture or canonical data mutation.

### Corrected exporter finding
The historical exporter DOES initialize vacancy_post with q("select vacancy_slug, post_slug from jobs.vacancy_post order by 1,2"). The earlier Session 185 statements that it omitted this query / would raise a KeyError are incorrect and superseded. The pinned schema confirms exactly these two non-null columns. The committed snapshot has vacancy_post=[], db_counts.vacancy_post=0 and public_counts.vacancy_post=0; this is a coherent historical 2026-11-22 observation, not proof of current live state. build.mjs requires the array to remain present and empty for its current zero-edge page wording.

The exporter still omits exam_cycles and exam_cycle_authority; no such tables exist in the pinned 19-table schema. It still relies on external /home/user/apexia_kit/tools/q.py, whose connection/read-only/transaction behavior is not reviewable here; uses datetime.date.today() rather than a snapshot-bound timestamp; and writes directly to its output path. It is historical query evidence, not an executable safe capture workflow or atomic generator.

### Offline notice reconciliation
A pure offline check against committed JSON found 7 notices and 7 vacancies; one duplicated notice slug (the two Purulia CMOH records) is correctly distinguished by unique 8-hex SHA-1 suffixes in notice_key; all 7 derived vacancy-to-notice matches are unique; derived (notice_slug, vacancy_slug) pairs exactly equal the 7 committed notice_vacancy source-pair projections; no duplicate notice keys or ambiguous matches; notice_vacancy is ordered by (notice_key, vacancy_slug).

This validates the current committed snapshot against the historical deterministic rule; it does not re-run SQL or prove live currentness. The normalization rule is whitespace-collapse, trim, lowercase; match non-empty notice memo to vacancy notice_ref, falling back to title only for notices with empty memo; fail closed on ambiguity or set mismatch.

### Offline ordering observations
Current committed arrays are sorted by the historical query keys for authority_post, exam_post, exam_authority, vacancy, vacancy_post, authority_contact and research_added_evidence. notices is ordered by slug; the duplicate-slug pair is present, but the SQL only orders by slug, so its relative order is not guaranteed by SQL. register_member is ordered by (register_key, ordinal); current 70 rows have no ordinal ties, but the query does not specify a tertiary key. A safe replacement should add stable tie-breakers (notice_key for notices after deriving keys; authority_slug for register members) and include tie fixtures.

### Remaining source/owner gates
- posts.department_slug is directly selected from jobs.post; 215 current post records carry non-null values while departments and post_department remain withheld. Do not choose a public treatment without explicit owner ruling.
- The 19-table schema has no cycle tables; cycle arrays remain explicit empty arrays unless a separately governed, evidence-backed supplemental file is approved.
- Primary JSON lineage for authorities, exams and registers remains incomplete; the public post SELECT is separately recovered but depends on external secrets and was not executed.
- Contact JSON path/contact_source, exam JSONB-to-text/array serialization, snapshot-bound metadata, and deterministic all-array sort/tie policy remain to be completed.

**Disposition:** relation SQL coverage is now confirmed for vacancy_post as well as the previously documented SELECTs. The 2026-11-22 notice and vacancy_post snapshots pass offline consistency checks. The full generation contract is still not accepted; no generator or runtime test was implemented in this audit. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Owner ruling — post.department_slug (2026-12-02)

**APPROVED:** Preserve the existing `posts.department_slug` field as direct post metadata in the public post projection. Keep the `departments` and `post_department` datasets/arrays withheld exactly as previously ruled. This is an explicit scope distinction: a nullable scalar field carried by each post row is permitted; publishing department records, labels/details, or the withheld 238-edge relationship dataset is not. Do not derive, enrich, validate against, or materialize department entities from this field. Preserve nulls where the source field is null; preserve non-null values exactly as supplied by the post source, subject to ordinary schema/type validation. Do not claim the value establishes a verified FK/relationship while the department catalogue and relation set remain withheld. Add regression assertions that the public post projection retains the field and that no department/post_department arrays or records are emitted. This approval does not authorize any live DB access or canonical data mutation; the current committed posts.json already contains the field. Owner approval recorded from explicit instruction in the 2026-12-02 conversation.

## Session 188 — approved department metadata boundary regression (2026-12-02)

Implemented a focused addition to `app/jobs/_tests/assert-b2g1-data-foundation.mjs` (commit `e31a10bf320da8f86e99db8246c729ee00d6cce9`, blob `a324dd1acdf79f9d6518941b55b4fefb39fa251b`). The helper `postDepartmentPolicyErrors` now requires every public post row to carry an explicit `department_slug` property whose value is either null or a non-empty string; it also requires both `departments` and `post_department` to remain explicit empty arrays, both withholding flags to remain present, and both public counts to remain zero. Synthetic fixtures cover allowed populated/null scalar values, rejection of a missing field, and rejection of a published post_department edge. The full validator applies these assertions to the committed snapshot.

The public JSON/CSV data were not changed. Existing posts CSV remains a deliberately narrower declared projection and does not gain department_slug; this decision preserves the JSON post metadata contract, not an expansion of the CSV download schema. No department entity or relation is materialized. The code was reviewed from the committed source and brace-balanced; **Node syntax, fixture execution and full validator have NOT RUN on this exact head**. Owner Termux validation is still required before claiming PASS. No database, credentials, capture, deployment, billing, Actions or merge was used.

Disposition: owner policy resolved; regression implementation committed; exact-head runtime validation pending. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Session 189 — primary JSON lineage recovery (2026-12-02)

Recovered the historical authority generator `gen_authorities.py` (blob `6319ee01cbdcc5083c66a5f644957b1299aaa662`), historical 35-exam corpus output (56 source-row references), and M1 register source artifacts. These are useful corpus lineage evidence but do not prove the current DB-to-public projections: the old authority generator emits a materially different 214-row schema, the exam source is a research-corpus build rather than the current DB JSONB/text serializer, and the register source documents corpus membership rather than current `jobs.register` / `jobs.register_member` export/grouping. M5 `build_register.py` writes family assignments, not public `registers.json`.

Accordingly, primary current DB lineage for `authorities.json`, `exams.json`, and `registers.json` remains OPEN. Do not implement a generator by guessing contact paths, roles serialization, exam JSONB/text serialization or register member ordering. The posts and relation historical SQL evidence remains as previously recorded, with unsafe external helper/credential dependencies and no capture authorization. See Session 189 report and contract addendum.

No tests were run and no generator, canonical data, DB, credentials, capture, production, Cloudflare, Actions, deployment, billing or merge action occurred. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.


## Session 190 — current projection cross-check (2026-12-02)

A tracked-tree and relevant historical-commit search (M1b initial data, M1 refresh, later authority/register snapshot) found public JSON/CSV artifacts but no tracked primary JSON exporter for authorities, exams or registers, nor the original m1c_exports.py. This is bounded to tracked repository history, not external copies. Snapshot comparisons: all 4 register member arrays exactly match grouped register_member edges ordered ordinal then authority_slug (70 edges); all 35 exam authority_slugs strings match exam_authority authority sets (59 edges). These are SNAPSHOT-CONSISTENT, not source lineage. Authorities contact_state covers 268 slugs; exact contact JSON mapping/contact_source derivation remains unknown. Exam JSONB-to-string rules, role filtering and null/empty serialization remain unknown. Do not implement guessed exporters. See Session 190 report/contract addendum. No tests or DB/capture/canonical writes.


## Session 191 — field-level projection matrix (2026-12-02)

Added a field-by-field matrix to the B2G-1 full generation contract. Authority scalar candidates are schema-compatible only; contact JSONB extraction and contact_source derivation are unknown. Exam authority sets are snapshot-consistent 35/35 with exam_authority, while JSONB stages/subjects/posts_covered stringification is unknown. Posts retain historic query evidence for all five fields, including department_slug. All four register member arrays match 70 register_member edges when ordered ordinal then authority_slug, but this is snapshot consistency, not verified exporter lineage. No generator or tests run; no DB/capture/canonical write. See Session 191 report.

## Session 192 — pinned Jobs schema coverage (2026-12-02)

Mapped all 19 tables in the pinned jobs schema-only reconstruction to public artifacts or explicit exclusions. Public projections cover authority, authority_post, department (withheld), exam, exam_authority, exam_post, job_notices, notice_vacancy, post, post_department (withheld), register, register_member, vacancy, vacancy_post. job_sources, jobs_audit, jobs_live_version, vacancy_supersedes and watch_config are internal/not public. authority_contact/research_added_evidence are derived from authority; cycle arrays remain empty because no tables or supplemental source are evidenced. This closes table inventory only; primary authority/exam/register JSON mappings and safe capture remain open. See Session 192 report.

## Session 193 — pinned schema public views and generator consumers (2026-12-02)

Recovered additional lineage evidence from the pinned schema-only migration: authority_public, exam_public, post_public, register_public, notice_public and vacancy_public views. Authority/exam/post source column lists are now VIEW-DEFINED in the pinned schema; register_public defines members as array_agg ordered ordinal with null filtering and empty-array fallback. It has no stable secondary tie-breaker. The view definitions are not proof of live schema identity or historical capture. Consumer inspection confirms authority roles are comma-delimited strings, contact renderer requires phone/email/address/contact_source, legacy exam_authority stays compatibility-only, cycle claims require explicit cycle arrays, vacancy_post must remain empty for current wording, and departments remain withheld. Contact JSONB expansion, roles join exactness, exam JSONB serializer and authority filter parity remain unknown. See Session 193 report/contract.

## Session 194 — capture security boundary (2026-12-02)

Reviewed tracked validation-only security remediation and B2F recovery archive. Validation hardening revokes anon/authenticated jobs-table access, uses security_invoker views and reduced v2 views; the v2 authority view omits contact JSONB, so it cannot alone reproduce public contact fields. The recovery archive records historical production legacy Jobs views as SECURITY DEFINER and broadly SELECT-granted, including views with internal fields. These are historical evidence, not current live assertions, but mean no legacy public view is pre-approved for capture. No anon/authenticated capture; no service_role default exporter. Future capture requires explicit owner approval, live ACL/RLS review, least-privilege read-only identity, snapshot consistency, serializer/provenance, atomic staging/rollback and independent review. No live access/capture/tests. See Session 194 report.

## Session 197 — restricted live source capture completed; B2G-1 remains open (2026-12-02)

The one-time source access blocker is now CLOSED for the approved 15-table read-only capture. A temporary NOLOGIN/NOBYPASSRLS role, table-scoped SELECT policies and fixed allowlist function were used; all temporary database objects/grants/policies were removed after capture. One single-statement snapshot (590,243 bytes; MD5 `b1fed77ed2b9df3f15194dbd99047998`; 2026-12-02 10:54:43.317824+00) succeeded. Live row counts and exact-head canonical parity are recorded in Session 197. Twelve canonical post source_url enrichments remain intentionally preserved despite NULLs in the source DB. This closes access/capture only; F03/F07, provenance, withheld department relations, vacancy/post, clean-checkout generation/atomicity, Cloudflare and independent acceptance remain open. B2G-1 NOT SEALED; B2G-2 BLOCKED; PR #15 OPEN/DRAFT/UNMERGED.


## Senior Session 198 — takeover and relay continuity reconciliation (2026-12-02)

Current verified PR #15 head is `221efe12c25b5b0f5aae0ab2ae7fd734bc04186f` on `senior/b2g-1-data-foundation-2026-12-01`; PR remains OPEN / DRAFT / UNMERGED. Session 195 exact-head offline validation at `8b086f63574873249a3ed8b23dfd503e7dc371ee` remains applicable to application/data code: GitHub compare confirms the 13 commits through Session 197 capture-start `632c42e903b45a920ff14ad67b9d4bcd49037d29` were documentation/control-only; current head adds documentation only. Session 196 bounded six-PSC triage is complete, but F03 overall and F07 remain open. Session 197 one-time restricted 15-table source capture/access subgate is complete; no reusable generator/atomic publication or overall B2G-1 acceptance is established. Correction: WB-DA research-added evidence pointers are 13/13 populated in current relations.json; the only null among 14 research-added evidence rows is `ceowestbengal-wb-gov-in`. WB-DA source qualification remains open (identity/listing only, not statewide denominator/current operation). Archive README and evidence index have been repaired through Session 198. Next priority: F03 family-versus-cycle provenance/source_url consumer contract, then F07 role/cycle exact diff and consumer migration; continue remaining post provenance, vacancy/post evidence, generation reproducibility, atomicity/rollback, external consumers, exact-head Cloudflare and independent review. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 BLOCKED; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.


## Session 201 — B2G-1 qualified seal; B2G-2 released (2026-12-02)

Owner decision D-B2G-006 waives the independent-review sign-off for B2G-1 only. B2G-1 is **SEALED WITH QUALIFICATIONS** on the owner-approved frozen-static-snapshot scope. This is not a claim of independent review: PR #15 had zero submitted reviews at the Session 201 check. Prior bounded sessions provide substantial implementation, runtime, consumer, integrity and security evidence; the remaining independent-review assurance gap is disclosed. Session 200's 10/10 manifest hashes, Session 195's 22 PASS / 6 WARN / 0 FAIL and five CSV byte-parity checks, F03/F07 closure, Session 169 Cloudflare evidence, Session 170 file restoration and Session 197 restricted capture/cleanup remain the evidence basis. No test is claimed rerun on this documentation-only closeout.

B2G-2 is **UNBLOCKED / READY TO START**. Begin its design-system scope under its own acceptance plan. Before any future frozen-snapshot refresh/replacement, require a complete clean-checkout Jobs JSON/CSV + NUMBERS generator, coherent source-approved same-transaction relations + NUMBERS capture, deterministic staging/atomic publication/rollback, and a database-level restore rehearsal. Session 170 file restore is not a DB restore. No refresh until those prerequisites pass.

Qualifications remain: independent review waived; six Session 195 warnings disclosed; historical snapshot atomicity/reproducibility not proven; external consumer absence not claimed; 336/348 post URLs null, 35/35 exam family URLs null, 59 legacy authority edges compatibility-only, cycle arrays empty, departments/238 post_department edges withheld, vacancy_post snapshot zero, two unreadable attachments, WB-DA evidence is identity/listing only, and PSC unknowns remain null/unverified. No known failing technical check is waived. PR #15 remains OPEN / DRAFT / UNMERGED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 remain NOT ACCEPTED. Zero-cost and no-production-change constraints remain binding.



## Senior Session 202 — owner-approved B2G-2 plan published (2026-12-02)

**B2G-2 plan is OWNER-APPROVED / READY TO EXECUTE.** Canonical plan: `docs/b2g/B2G-2_DESIGN_SYSTEM_ACCEPTANCE_PLAN.md`; decision: D-B2G-013. It defines nine small gates (2.1 UI audit; 2.2 tokens; 2.3 core components; 2.4 layout/navigation; 2.5 Jobs components; 2.6 accessibility/responsive; 2.7 integration; 2.8 exact-SHA validation; 2.9 documentation/owner seal), cross-cutting rules, acceptance evidence, bounded review policy, later B2G sequence and overall B2/M5 exit boundary.

**Current next step:** B2G-2.1 only — inspect existing Jobs UI/routes/components/styles/dependencies/tests and record a reuse-first inventory/gap map. No broad implementation before the audit. Owner approval is for the plan and B2G-2 scope; it is not blanket approval for paid resources, production/database writes, canonical data changes, secrets, migrations, deployments, Actions or PR merge.

**State preserved:** B2G-1 SEALED WITH QUALIFICATIONS; B2G-2 UNBLOCKED / READY; B2F G-11 DEFERRED / OPEN / NOT SEALED; B2F/M5 NOT ACCEPTED; PR #15 OPEN / DRAFT / UNMERGED. Frozen B2G-1 public artifact bytes/schema/paths remain unchanged. The four future-refresh prerequisites remain hard gates before any snapshot refresh/replacement. B2G-3–B2G-9 remain separate future workstreams.

## Senior Session 203 — B2G-2.1 audit complete (2026-12-02)

B2G-2.1 source/repository audit is COMPLETE. Starting HEAD `1627a30a94e3e5072d78b35653ba086cfb28fa2d`; PR #15 OPEN / DRAFT / UNMERGED. Canonical Jobs is generated static HTML under `public/jobs/**`, produced by `app/jobs/_gen/build.mjs`; no Next App Router `app/jobs/page.tsx` exists. Inventory: 268 authority, 35 exam, 348 post and 7 vacancy detail routes; 688 generated pages in the committed build report; 661-page historical no-JS baseline.

A mature reuse-first foundation exists: `app/jobs/_shared/tokens.css`, `primitives.css`, `app/jobs/pages/jobs.css`, generator composites and vanilla progressive enhancement. Root `app/globals.css` is a separate Tailwind theme; `public/jobs-skeleton.html` is a separate legacy artifact. The standard `npm run build` does not explicitly invoke the Jobs generator. Full audit and gap map: `docs/b2g/B2G-2.1_EXISTING_JOBS_UI_REPOSITORY_AUDIT_SESSION203_2026-12-02.md`.

No application/data changes or tests/builds were run. Local worktree status unavailable. Next: B2G-2.2 token contract using existing Jobs tokens. B2G-1 remains SEALED WITH QUALIFICATIONS; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED.

## Senior Session 204 — B2G-2.2 design foundations complete (2026-12-02)

B2G-2.2 is **COMPLETE WITH VALIDATION QUALIFICATION**. Exact source validation candidate: `ad06935e98f6f7e13815924a5da1db75d28b9448`; final session report: `docs/project-control/session-reports/SESSION-2026-12-02-204-senior-B2G2-2-design-tokens-and-validation.md`. Existing Jobs token foundation was normalized without changing the four locked brand anchors. Added input-surface and font-weight tokens; mapped primitive/page CSS to variables; updated colour provenance; added `scripts/assert-b2g2-design-tokens.mjs` and opt-in `npm run check:b2g2-tokens`.

Focused source validation PASS: 65 required tokens; 10/10 status pairs; minimum status contrast 8.45:1; ink/cream 14.71:1; ink/gold 9.38:1; zero raw component CSS colour literals and numeric font-weight literals; reduced-motion, print, focus and 560/768px breakpoints present. The Node script was not executed locally; equivalent source checks were run in the tool runtime. Generated `public/jobs/assets/jobs.css` intentionally remains unchanged until B2G-2.7 integration. No public data artifact changed. Next: B2G-2.3 core reusable components.

## Senior Session 205 — B2G-2.3 core reusable components complete (2026-12-02)

B2G-2.3 is **COMPLETE WITH VALIDATION QUALIFICATION**. Contract: `docs/b2g/B2G-2.3_CORE_COMPONENTS_CONTRACT.md`; report: `docs/project-control/session-reports/SESSION-2026-12-02-205-senior-B2G2-3-core-reusable-components.md`. Reused the existing 29-export pure HTML factory module and CSS primitives. Unknown/not-published status labels now use a neutral dashed-ring style rather than Closed. Corrected stale switcher/contact documentation and aligned the old `staleState` test to the actual `snapshotState` API.

Added 12 dependency-free Node component tests and `npm run test:b2g2-components`; the existing break-it suite now has 33 cases. Source-level checks: 29 exports; all new test calls resolve; 33/33 mutation anchors match; no stale export test; neutral status mapping/style present. Node tests were not executed in this remote-only session. Generated public CSS remains unchanged until 2.7. Next: B2G-2.4 shared layout/navigation.

## Senior Session 206 — B2G-2.4 shared layout/navigation complete (2026-12-02)

B2G-2.4 is **COMPLETE WITH VALIDATION QUALIFICATION**. Contract: `docs/b2g/B2G-2.4_SHARED_LAYOUT_NAVIGATION_CONTRACT.md`; report: `docs/project-control/session-reports/SESSION-2026-12-02-206-senior-B2G2-4-shared-layout-navigation.md`. The shared static Jobs layout now places the site footer outside `<main>` (restoring the contentinfo landmark), marks the Jobs home brand and footer destinations as current, and gives mobile navigation a full-width wrapping row below 560px. Existing routes and six top-nav destinations remain unchanged.

Added six Node layout tests and `npm run test:b2g2-layout`. Source/sample checks passed: footer sibling order, nav destinations/current states, representative route samples, 44px targets, wrapping and no-sticky rules. Node and browser/device checks were not run. Generated public HTML/CSS remains unchanged until B2G-2.7. Next: B2G-2.5 Jobs-domain component layer.

## Senior Session 207 — B2G-2.5 domain components complete (2026-12-02)

B2G-2.5 is **COMPLETE WITH VALIDATION QUALIFICATION**. Contract: `docs/b2g/B2G-2.5_DOMAIN_COMPONENTS_CONTRACT.md`; report: `docs/project-control/session-reports/SESSION-2026-12-02-207-senior-B2G2-5-domain-components.md`. Reused existing authority/exam/post/notice/contact/search components. Corrected the exam-row label from ambiguous “N bodies” to “Verified conducting bodies: N”; 0 verified cycle-scoped edges and 59 legacy compatibility edges remain distinct.

Added eight fixture-based Node tests and `npm run test:b2g2-domain`. Source/data checks passed: 7/7 notice/vacancy joins unique; source URLs match; status counts at fixed 2026-12-02 test clock are 2 panels, 2 closing soon, 1 cancellation, 2 closed; all four X7 contact states present. Node tests not executed.

**Important B2G-2.7 integration blocker:** committed generated output is stale. Sites page still reports 28 conducting examinations/240 publishing jobs although current relation data has 0 verified cycle-authority edges; notices page still shows build date 2026-11-23 and labels 2026-11-26 as Closing soon although current build date 2026-12-02 derives Closed. Generated output also lacks 2.2–2.4 source changes. Do not hand-edit generated files or promote legacy evidence; full clean regeneration/diff review is mandatory at 2.7. Next: B2G-2.6 accessibility/responsive hardening.


### Session 223 live continuation — B2G-4.2 (2026-12-04)
B2G-4.1 remains qualified-closed. B2G-4.2 implementation remains IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED. Read-only live branch relations.json inspection (blob 15126f62c5949d16818bf230d8bd8d9212abd0c1) confirms seven vacancy↔notice pairings resolve uniquely under the existing memo-reference rule; all seven pairs have recorded HTTPS source documents; vacancy and notice URLs match within each pair and dedupe to one link per current record. Two separate notice records share a truncated slug; preserve identity by memo and source URL, do not create a new route or silently slug-migrate. Source PDFs not independently opened. Exact full-repo runtime/build/generator/route checks, Jobs and Life suites, browser/device/accessibility and preview remain NOT RUN. Session report 222 contains details. Latest Session223 docs commit: 761a14d95a2115ab3fa328aacaf62596b68af987.

Session 223 report/index/head-reconciliation documentation commits followed the earlier live data note. Current exact branch HEAD after report correction: `282d5f6c10395cd9f15c89dbba8cf9a29adaf8b2`. PR #15 remains OPEN / DRAFT / UNMERGED. Session 223 full report is `docs/project-control/session-reports/SESSION-2026-12-04-223-senior-B2G4-2-live-data-and-implementation-review.md`.


## Senior Session 224 — B2G-4.2 isolated runtime recheck (2026-12-04)

Exact helper and fixture-test source fetched from candidate `79be8ac22d2d3a67b57bdd90f2cd071aab16c09d` was copied to a temporary isolated runtime directory. Node v22.16.0: helper syntax PASS; test syntax PASS; 10 fixture assertions PASS. Vacancy detail generator block source review confirms HTTPS helper output is escaped by the existing link renderer, source-record notice state is separately labelled/escaped, build-date status is separate, and the committed-snapshot/non-live disclosure is present. This does not establish full repository/generator execution or rendered output. Existing Jobs tests, Jobs→Life generation, route/sitemap/link checks, frozen data/NUMBERS parity, browser/device/accessibility and Cloudflare checks remain NOT RUN/NOT VERIFIED. Session 224 report: `docs/project-control/session-reports/SESSION-2026-12-04-224-senior-B2G4-2-isolated-runtime-and-template-review.md`. B2G-4.2 remains IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED; PR #15 OPEN/DRAFT/UNMERGED; no main/production/data/paid/Actions/deployment/merge/archive mutation.

## Session 225 — B2G-4.2 acceptance-path review (2026-12-04)

Live PR #15 metadata confirms exact head `c49623ac62904566b8f89c4ab64c516147b5cd5a`, OPEN/DRAFT/UNMERGED; aggregate PR is 1,738 commits / 256 files (historical accumulation, not 4.2-only). Latest-head PR workflow query returned no runs; no Actions dispatched. Package script audit shows standard `npm run build` runs snapshot, NUMBERS/performance, learning/syllabus/bank generation, skeleton, Next build and export checks, but does not invoke standalone Jobs generator or Life Engine generator. Thus B2G-4.2 still needs dedicated Jobs generator followed immediately by Life Engine generator in a disposable exact candidate, plus full output/routes/data-parity checks. Session 225 report: `docs/project-control/session-reports/SESSION-2026-12-04-225-senior-B2G4-2-acceptance-path-and-live-head.md`. Helper/test isolated PASS remains only 10 assertions; full candidate runtime/output remains NOT RUN. No merge, deployment, Actions, data or recovery archive mutation.

## Senior Session 226 — B2G-4.2 grouped acceptance-path review (2026-12-04)

Reviewed exact live PR candidate `c49623ac62904566b8f89c4ab64c516147b5cd5a`: standard `npm run build` does not explicitly run Jobs or Life Engine generators, so it is insufficient for static Jobs acceptance. Jobs generator recursively deletes/recreates `public/jobs`; only run in a verified disposable/clean checkout and immediately follow with Life Engine generation. Live branch exists; candidate has no reported pull_request workflow runs or combined status checks. No CI dispatch occurred. GitHub connector does not provide an exact filesystem checkout for full Node/build/generator execution; earlier container git network access failed. Session 226 report: `docs/project-control/session-reports/SESSION-2026-12-04-226-senior-B2G4-2-grouped-acceptance-path-review.md`. B2G-4.2 remains IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED; next gate is safe exact-head checkout, focused+existing regressions, Jobs→Life generators, route/output/frozen-data parity and clean diff.


## Senior Session 227 — B2G-4.2 generator/regression discovery

At live PR #15 exact head `0892e2edc14ff0e03f178c19a706fef675dd90ed`, full Git tree (4,305 entries) was fetched. Located Life Engine generator `app/jobs/life/_gen/build-life.mjs` blob `16ace1edb2aa0c69b8271c7f40e9853d4e08480c`; it must run after destructive Jobs generator and restores `public/jobs/life/**` plus life assets. Identified exact test blobs: B2G42 helper fixture, M4 generated vacancy detail tests, route reconciliation, internal link checker and Life Engine unit suite. Execution plan: clean exact-head disposable runtime; frozen data/NUMBERS hashes; syntax+focused/existing regressions; Jobs generator immediately followed by Life generator; link/route/sitemap/detail checks; data parity and clean diff. GitHub connector lacks filesystem runtime and container git DNS previously failed. No generator/test run this session. B2G-4.2 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. See Session 227 report.


## Senior Session 228 — B2G-4.2 exact-head script audit and runtime blocker (2026-12-04)

Exact live PR #15 head 25af0145f838c28f423bd7672011087214d0d027 remains OPEN/DRAFT/UNMERGED. Current-head Actions query: 0 workflow runs, 0 combined statuses; no dispatch. Exact package.json audit confirms standard npm build does not run standalone Jobs or Life Engine generators nor B2G-2.2–2.6 suites. Jobs generator recursively clears public/jobs; Life Engine generator must immediately follow. M4 vacancy detail, route reconciliation, internal-link and Life unit tests pinned to exact blobs in Session 228. Fresh container git ls-remote failed due DNS resolution of github.com; connector can inspect source but not execute full checkout. No full candidate tests/generators run. B2G-4.2 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Required next: clean exact-SHA runtime, frozen JSON/CSV/NUMBERS hashes, syntax/focused/existing suites, Jobs→Life generation, route/page/sitemap/link/data parity, complete diff and clean worktree. Report: SESSION-2026-12-04-228-senior-B2G4-2-exact-head-script-and-runtime-blocker.md.


## Senior Session 229 — exact current-head reconciliation

Fresh PR #15 metadata now reports head 892ceee7b27cae7d88ec528ad2062227ab352113 (OPEN/DRAFT/UNMERGED); Session 228's 25af0145... was the prior checkpoint, not current. Package.json at current branch confirms standard npm build omits standalone Jobs/Life generators and B2G-2.2–2.6 suites. Jobs generator recursively deletes public/jobs; Life Engine must immediately follow. Fresh git ls-remote again failed due github.com DNS. No full exact-head runtime tests/generators run. B2G-4.2 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. Session 229 report details exact next acceptance gate.

## Senior Session 232 — B2G-4.2 harness repair checkpoint (2026-12-05)
PR #15 candidate advanced from `ca038a735c568f1c9b8def82eacb0336b9e9ca34` through two narrow source repairs to `2f21224f3e1131088af5ec56a6e38a389cca61c4`, then control records/session report were added. Design-token assertion literal escaped-newline syntax defect fixed; duplicate assertions removed. M2B hardcoded `/tmp/m2b-comp` replaced by Node OS-managed unique temp directory and cleanup. Updated source blobs verified by GitHub retrieval. No Node/runtime/test/generator run by this session. B2G-4.2 remains IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED; PR #15 OPEN/DRAFT/UNMERGED; B2F G-11 deferred/open/not sealed; M5 not accepted. Next: owner-run disposable exact-head checkout, frozen data/NUMBERS hashes, focused+regression suites, Jobs generator then Life generator, output/route/sitemap/link/data parity, full diff and clean status. Snapshot atomicity remains NOT PROVEN. Session 232 report and archive index added. No production/main/data/DB/secrets/Actions/deploy/merge action.


## Session 245 — B2G-5 sub-milestone decomposition (2026-12-06)
B2G-4 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS; do not reopen. B2G-5 is split into eight gates in `docs/b2g/B2G-5_SUBMILESTONE_DELIVERY_PLAN.md`:
## Session 245 — B2G-5 eight sub-milestones
Canonical detailed plan: `docs/b2g/B2G-5_SUBMILESTONE_DELIVERY_PLAN.md`.

1. **5.1 Scope/source inventory/architecture reconciliation** — IN PROGRESS; scheduled runtime BLOCKED pending B2G-0 Worker/Cron vs M5 v2/M6/M7 boundary.
2. **5.2 Stable identity, provenance and poll completeness** — PLANNED; offline contract work allowed.
3. **5.3 Secure bounded transport** — policy prototype only, NOT production safe; real DNS pinning/peer validation, redirect, timeout, streamed/decompressed caps, MIME/TLS/proxy/rate/robots tests required.
4. **5.4 Deterministic snapshot diff** — pure offline prototype + tests PASS; integration remains open; incomplete poll emits no item events; missing-from-complete is review candidate only.
5. **5.5 Batch manifest, persistence atomicity, idempotency and recovery** — PLANNED; existing sequential REST adapter lacks whole-batch atomicity proof.
6. **5.6 Human review, correction/supersession and publication lifecycle** — PLANNED; no auto-publish/delete.
7. **5.7 Security, operational and zero-cost feasibility** — BLOCKED / NOT ESTABLISHED; workload/account headroom required.
8. **5.8 End-to-end offline integration, exact-SHA acceptance and qualified seal** — NOT STARTED; all gates and owner acceptance required.

Dependencies and exit gates are in the plan. No live network fetch, DB/schema/write, secret, Worker/Cron, deployment or paid service authorized.
Session 244 Actions run 47567825180 Python 3.12 offline suites PASS; validation through Jobs/Life generation, route/link/frozen-input/diff checks succeeded. Overall workflow failed only final generated-output push non-fast-forward; artifact 15953091620. Three Life output files differed in runner; remote outputs untouched. Do not force push; reconcile head/build date. PR #15 OPEN/DRAFT/UNMERGED, verified head cdd92e5439d471f525b8b439a3c65d03d48a6fa6. Immediate next: B2G-5.1 scope memo + offline 5.2/5.4 refinement.


## Senior Session 246 — B2G-5.1 scope reconciliation and offline identity contract (2026-12-06)

Verified PR #15 OPEN/DRAFT/UNMERGED at bootstrap head `0e5fbad348f026791a2a4e8c3784d2fb4b9d8123`; branch remains `senior/b2g-1-data-foundation-2026-12-01`. M5 v2 explicitly puts scheduling/Worker/Cron in M6/M7; B2G-0 Tier 1 runtime is proposal-only and disallows runtime resource changes under its adoption. Scope memo: `docs/b2g/B2G-5.1_SCOPE_HIERARCHY_RECONCILIATION_2026-12-06.md`. Recommendation is offline contract/prototype/readiness work under G5 pending owner direction; no scope amendment or runtime authorization inferred. B2G-5.1 remains IN PROGRESS / runtime BLOCKED.

Added offline `app/jobs/_watch/identity_contract.py` and `app/jobs/_tests/m5/test_identity_contract.py`: deterministic source/item/capture identity, conservative URL normalization, explicit provisional fallback quality, revision hashing and poll-completeness validation. Updated `.github/workflows/b2g42-acceptance.yml` to include identity suite alongside transport policy and snapshot diff. Actions run `47570362874` (run 45) observed QUEUED for commit `f8609902b8a68af2c56fcd67ae545345ac712430`; identity suite PASS is NOT YET CONFIRMED. Report: Session 246.

Next: verify run completion and logs; fix/rework if needed; continue offline 5.2/5.4 contract integration and failure-injection recovery design. Do not force-push or reconcile Session 244 generated output without current-head/build-date evidence. No live network/Worker/Cron/DB/schema/write/secret/deploy/paid resource. B2G-4 remains owner-accepted sealed with five qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; G6/M6 not started.


### Session 246 Actions follow-up

Run `47570362874` failed in the identity test only: fixture incorrectly expected `FETCH_ERROR` with zero items to raise. The transport-policy and snapshot-diff suites passed; identity's other cases passed. Corrected fixture at commit `8ed6721d0722e1eeaab74f311872a6b7322c3f56` to treat zero-item error/blocked poll as valid incomplete state. New run/result not found at last lookup; identity suite PASS pending. Latest report addendum records exact evidence. Do not claim pass until rerun or independent exact-SHA evidence.


## Senior Session 247 — B2G-5 offline contract integration (2026-12-06)

PR #15 remains OPEN/DRAFT/UNMERGED. Tested code/workflow candidate `55f535642b3e2f1a36b3d07e8b1d96417a91d220`; final verified branch head after Actions-generated output commit: `7a84a2a12c317e074977495ec3c86be061c2669f`.

B2G-5.2 identity/provenance/completeness and B2G-5.4 snapshot diff are hardened offline contracts. Added B2G-5.5 deterministic batch manifest/idempotency/prepared-commit/recovery in-memory simulation and B2G-5.6 explicit human-review/correction/supersession/withdrawal lifecycle model. Five Python suites ran **37/37 PASS** in Actions run `47571371947`; the complete B2G-4.6 acceptance workflow also passed all steps. Generated-output push succeeded as commit `7a84a2a...`; artifact `15953593006`. The previous non-fast-forward output-push blocker is resolved for this candidate; cross-run reproducibility is still not independently proven.

Limitations: 5.5 is an in-memory simulation, not DB atomicity proof; 5.6 has no auth/durable audit/publication integration. 5.1 owner scope direction remains unresolved; 5.3 real transport security is not implemented; 5.7 account-specific zero-cost headroom NOT ESTABLISHED; 5.8 not started. No network fetch, Worker/Cron, live DB/schema/write, secret, deployment, paid resource or billing action. B2G-4 remains accepted sealed with qualifications; B2F G-11 deferred/open/not sealed; M5 not accepted; G6/M6 not started. See Session 247 report.


### Session 247 — B2G-5.7 published limits reviewed

Official Cloudflare, Supabase and GitHub free-tier documentation has been summarized in `docs/b2g/B2G-5.7_ZERO_COST_CAPACITY_AND_WORKLOAD_MATRIX_2026-12-06.md`. Published ceilings are documented, including Workers 100,000 requests/day, 10 ms CPU, 50 subrequests/request and five Cron triggers/account; Supabase Free two active projects, 500 MB DB/project, 1 GB storage, 500,000 Edge Function invocations and inactivity pausing; and GitHub Actions public/private allowance distinctions.

**B2G-5.7 remains BLOCKED / NOT ESTABLISHED.** These are published limits, not the user's account usage/headroom. Source polling frequency, pagination, retries, capture bytes, retention, actual project usage, shared quotas and applicable Supabase egress meter remain unverified. No account access, usage query, billing/setting change, provisioning, network poll or runtime action.


## Session 253 — exact-head validation update (2026-12-06)

Session 252 candidate `88deeb2111ca65832f079fe5b2693c0550307f91` expanded offline Python test step **PASS** in Actions run `47627297572`; all acceptance steps passed through generated output, route/link/frozen-input and diff validation. Overall run failed only at final generated-output push due non-fast-forward concurrent branch advance; no force-push. Three Life output files differ; artifact `15978127069` retained. Session 252 new adversarial batch API tests are now verified PASS on exact SHA. B2G-5.5 remains offline-only and DB atomicity/durable recovery unproven. Session report 253 indexed separately. B2G-5 remains IN PROGRESS; B2F G-11 deferred; M5 not accepted; G6/M6 not started.

## Senior Session 262 — B2G-6 decomposition recorded (2026-12-06)

B2G-6 now has a detailed submilestone plan `docs/b2g/B2G-6_SUBMILESTONE_DELIVERY_PLAN.md`: 6.1 bootstrap/scope; 6.2 read-only repository inventory; 6.3 walled-host admission; 6.4 corroboration/evidence model; 6.5 threat review; 6.6 zero-cost feasibility/workload; 6.7 alternatives/decision package; 6.8 strategy acceptance/handoff; 7.0 B2G-7 syllabus readiness/denominator checkpoint. Status: all NOT STARTED; plan/control artifact only. Next task 6.1. B2G-6 has no runtime/Actions/network/DB/secrets/deployment/billing authority. B2G-7 capture remains gated on 6.8/7.0 and its own plan. M5 NOT ACCEPTED; B2F G-11 deferred/open/not sealed; M6 CLOSED.

## Senior Session 263 — B2G-6.1 bootstrap and scope reconciliation (2026-12-06)

B2G-6.1 **COMPLETE — CONTROL/SCOPE RECONCILIATION ONLY**. Live repository/PR #15/branch/head and governing controls verified. Bootstrap HEAD: a678482ddafd2edcde0732f79337801f54e0340b0; PR remains OPEN/DRAFT/UNMERGED on senior/b2g-1-data-foundation-2026-12-01. B2G-5 remains owner-accepted SEALED WITH QUALIFICATIONS for offline-only scope under D-B2G-019/Session 260. Carry-forward qualifications: no production-safe transport, no live DB batch atomicity/durable recovery, no auth/durable audit/publication integration, account/workload headroom unknown, no scheduled runtime, no independent senior review, cross-run output determinism qualification.

B2G-6 remains read-only Tier 2 strategy, distinct from separate M6. Next: **B2G-6.2 read-only repository capability/evidence inventory**; classify source-inspected vs tested vs runtime-proven vs absent/unknown. Do not execute workflows/network or implement host policy before inventory. B2G-7 content capture remains gated. B2F G-11 DEFERRED/OPEN/NOT SEALED; M5 NOT ACCEPTED; separate M6 CLOSED/NOT ELIGIBLE. No runtime, Actions, network, DB, secrets, deployment, billing, paid resources, canonical data or merge action. Report: session-reports/SESSION-2026-12-06-263-senior-B2G6-1-bootstrap-scope-control-reconciliation.md.


## Senior Session 264 — B2G-6.2 repository inventory (2026-12-06)

B2G-6.2 **COMPLETE WITH QUALIFICATIONS — STATIC REPOSITORY INVENTORY ONLY**. Path-level inventory and capability matrix: docs/b2g/B2G-6.2_REPOSITORY_CAPABILITY_AND_EVIDENCE_INVENTORY_2026-12-06.md; report: docs/project-control/session-reports/SESSION-2026-12-06-264-senior-B2G6-2-repository-capability-inventory-and-qualified-closeout.md. Reusable Tier 1 readers, capture/provenance, offline diff/batch/review contracts and tests were mapped. Secure production transport, NIC reader coverage, independent corroboration/host policy, durable DB atomicity, authenticated review/publication and account-specific $0 headroom remain absent/unproven/unknown as detailed in the inventory. Six workflow definitions were inspected; none executed. No tests, network, DB, secrets, deployment, billing, production or canonical-data action. Next: B2G-6.3 walled-host admission/URL-scope policy. M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE.


## Senior Session 265 — B2G-6.3 host admission and URL-scope policy (2026-12-06)

**B2G-6.3: COMPLETE WITH QUALIFICATIONS — DOCUMENTARY POLICY ONLY.** Added `docs/b2g/B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md`. It defines future evidence requirements and fail-closed rules for authority ownership/delegation, exact host versus subdomain, shared hosting/vendor tenants, aliases, HTTPS/origin/port/IDNA, path/query/fragment scope, redirects, expiry, review and revocation. No live host was approved; no production allowlist or enforcement was created. No tests or network/runtime/Actions/DB/deployment/billing actions occurred. **Next: B2G-6.4 independent corroboration and evidence model**, documentation only. PR #15 remains OPEN / DRAFT / UNMERGED; branch `senior/b2g-1-data-foundation-2026-12-01`; final HEAD to be reverified after all session records. B2G-5 qualified offline-only seal unchanged; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; separate M6 CLOSED / NOT ELIGIBLE. Strict $0 and no-runtime boundary retained.


## Senior Session 265 — B2G-6.3 host admission and URL-scope policy (2026-12-06)

**B2G-6.3: COMPLETE WITH QUALIFICATIONS — DOCUMENTARY POLICY ONLY.** Added `docs/b2g/B2G-6.3_WALLED_HOST_ADMISSION_AND_URL_SCOPE_POLICY_2026-12-06.md`. It defines evidence-backed exact-host/subdomain/delegation/shared-tenant admission, origin/path scope, URL normalization/rejection, redirects, aliases, expiry, review and revocation. No live host was approved; no production allowlist or enforcement was created. No tests or network/runtime/Actions/DB/deployment/billing actions occurred. **Next: B2G-6.4 independent corroboration and evidence model**, documentation only. PR #15 remains OPEN / DRAFT / UNMERGED; branch `senior/b2g-1-data-foundation-2026-12-01`. B2G-5 qualified offline-only seal unchanged; B2F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; separate M6 CLOSED / NOT ELIGIBLE. Strict $0 and no-runtime boundary retained.

## Senior bootstrap verification — Session 271

- Read the complete 136-line Library operating agreement `ApexJobMasterGPT.md` (v2.0) and applied its bootstrap, evidence, approval and session-archive requirements.
- Verified immutable audit branch `audit/m5-independent-dossier` at HEAD `55924701ece555411c59841dba9770cd59bc0558`; audit PR #1 remains OPEN / UNMERGED, based on `jobs/m5-primary-recovery`. Read the dossier README, executive report, methodology, detailed findings, architecture, source coverage, pagination, classifier/data-quality, persistence, testing, risk/blocker, remediation roadmap, open questions, both CSV registers, evidence index and changelog. No audit-dossier file was changed.
- Read current `JUNIOR_TASKS.md`: J-SOURCE-003 is READY, but no junior agent/session identity is assigned in this environment. No junior work was started or falsely marked in progress.
- PR #15 remains OPEN / DRAFT / UNMERGED. This session had no local checkout, so local working-tree status is not claimed. No test/Actions/source-fetch/runtime/account/DB/secret/deployment/billing action occurred.
- This control-centre append is based on the verified development-branch checkpoint `b4bd369d8acc620752df63e8dcbcdfad6825bb73` before this append.

## Senior Session 281 — B2G-7.0 WBMSC secondary discovery (2026-12-07)

Inspected third-party-hosted issuer-authored copies for WBMSC B4C-040 (KMC Conservancy Mazdoor 04/2025), B4C-047 (NKDA 09/2025) and B4C-048 (Changrabandha Development Authority 12/2025). B4C-048 copy describes one advertisement with three post streams and written OMR 200 + Personality Test 40, with post-specific syllabus descriptions; B4C-047 copy describes written OMR 200 + Personality Test 40 and says syllabus will follow; B4C-040 copy says scheme/date will be notified later. All three copies are third-party-hosted and remain discovery-only; none is promoted to VERIFIED. Official WBMSC primary files remain unretrieved; no bytes/hash retained. Base inventory, 35-family crosswalk and canonical data unchanged.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; cycle/stage/paper/subject/topic denominator NOT FROZEN. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. PR #15 OPEN / DRAFT / UNMERGED; start HEAD ba0d1d3e61690cca8d8f167216030a82c10b4edf. No tests, Actions, runtime, DB/canonical writes, secrets, deployment, billing, paid services, merge or PR closure. Next: continue exact approved primary-source candidates, then bounded 35-family index review and independent denominator reconciliation. See Session 281 report.

## Senior Session 281 — B2G-7.0 WBMSC secondary discovery (2026-12-07)

Inspected third-party-hosted issuer-authored copies for WBMSC B4C-040 (KMC Conservancy Mazdoor 04/2025), B4C-047 (NKDA 09/2025) and B4C-048 (Changrabandha Development Authority 12/2025). B4C-048 copy describes one advertisement with three post streams and written OMR 200 + Personality Test 40, with post-specific syllabus descriptions; B4C-047 copy describes written OMR 200 + Personality Test 40 and says syllabus will follow; B4C-040 copy says scheme/date will be notified later. All three copies are third-party-hosted and remain discovery-only; none is promoted to VERIFIED. Official WBMSC primary files remain unretrieved; no bytes/hash retained. Base inventory, 35-family crosswalk and canonical data unchanged.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; cycle/stage/paper/subject/topic denominator NOT FROZEN. B2G-7.1 onward gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE. PR #15 OPEN / DRAFT / UNMERGED; start HEAD ba0d1d3e61690cca8d8f167216030a82c10b4edf. No tests, Actions, runtime, DB/canonical writes, secrets, deployment, billing, paid services, merge or PR closure. Next: continue exact approved primary-source candidates, then bounded 35-family index review and independent denominator reconciliation. See Session 281 report.


## Senior Session 282 — B2G-7.0 WBHRB GNM official cycle cross-reference (2026-12-07)

Official WBHRB homepage notice index identifies Staff Nurses Grade-II (GNM Male & Female), Advertisement R/Staff Nurses, Gr. II/GNM/7/2025 dated 07.08.2025. Official issuer-hosted Memo 278/HFW-53024/8/2025-SECY(HRB)(HFW)-Dept. of H&FW-Part (2), dated 16.02.2026, references that advertisement and confirms CBT held 31.12.2025 and 01.01.2026; it describes raw marks /100, pro-rated raw marks /85, normalized marks and category-wise interview shortlist threshold. This confirms one bounded GNM cycle and CBT, not the complete selection scheme or syllabus. B4C-062 remains REVIEW_REQUIRED pending original advertisement and full scheme. Appended S282-WBHRB-062-OFFICIAL-DOWNSTREAM-001 and one append-only adjudication; no base inventory/canonical data changed. Report: SESSION-2026-12-07-282-senior-B2G7-0-WBHRB-GNM-official-cycle-cross-reference.md.

**Gate unchanged:** B2G-7.0 IN PROGRESS / ENTRY GATE NOT MET; B4/R4 PARTIAL; B5/R5 OPEN; 35-family official-index completeness NOT PERFORMED; recruitment-cycle/stage/paper/subject/topic denominator NOT FROZEN. No tests, Actions, runtime, DB/canonical writes, secrets, deployment, billing, paid services, merge or PR closure.


## Senior Session 296 — B2G-7.1 owner seal; B2G-7.2 controlled start (2026-12-07)

Owner accepted the documented qualifications and independent-review exception, explicitly sealed B2G-7.1 and directed continuation to 7.2. **B2G-7.1 SEALED WITH QUALIFICATIONS — OWNER ACCEPTED.** This is not an independent review, family/cycle completeness certification, denominator freeze or M5 acceptance. Preserve the seven candidates without overlay adjudication, 9 partial / 5 blocked family outcomes, incomplete source-byte custody and unknown cycle/stage/paper/topic denominator. No reopen absent material contradiction/broken invariant.

B2G-7.2 **IN PROGRESS — CONTRACT / INVENTORY DESIGN ONLY**. New plan: `docs/b2g/B2G-7.2_OFFICIAL_SYLLABUS_SOURCE_INVENTORY_AND_EXTRACTION_CONTRACT_2026-12-07.md`. Next: read-only reconcile existing source/cycle/syllabus contracts and repository-held leads, build a source-to-cycle-to-syllabus gap matrix and exact bounded acquisition proposal. No external acquisition or bulk extraction until exact scope/method approval; no canonical schema/data, DB, runtime, Actions, secrets, deployment, billing, paid services or PR lifecycle change. B2G-7.3–7.7 not started. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 GATED. Session 296 report: `docs/project-control/session-reports/SESSION-2026-12-07-296-senior-B2G7-1-qualified-seal-and-7-2-controlled-start.md`.


## Senior Session 297 — B2G-7.2-A/B/C evidence/design progress (2026-12-07)

B2G-7.2-A COMPLETE WITH QUALIFICATIONS — READ-ONLY REPOSITORY INVENTORY; B2G-7.2-B DRAFT EXTRACTION CONTRACT/RUBRIC/20 SYNTHETIC FIXTURE MATRIX COMPLETE; B2G-7.2-C FINITE ACQUISITION PROPOSAL PUBLISHED. B2G-7.2 overall remains IN PROGRESS / NOT SEALED; 7.2-D external official-source retrieval awaits exact owner approval. Published 69-candidate source-cycle-syllabus gap matrix and inventory report. Inputs reconcile 88 register rows, 88 custody rows, 146 lineage links, 69 candidates, 51 ledger observations, 35 family-index outcomes and 21 B5 leads. Three candidate rows show source title/role scheme/syllabus signals only; no page-level extraction or complete syllabus verified. 21 B5 leads remain non-recruitment academic curricula/metadata absent verified mapping. No external acquisition or bulk extraction. Proposal lists 17 finite official target groups, manual/read-only and zero-cost with stop rules. See Session 297 and contract addendum. Next: exact owner approval of 17-group proposal or reduced list; only then source acquisition/custody and extraction. B2G-7.1 sealed with qualifications; seven no-overlay candidates and 9 partial/5 blocked family outcomes remain; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 GATED.


## Senior Session 298 — B2G-7.2-D approved 17-group source inspection (2026-12-07)

Owner approved the exact Session 297 17-group manual/read-only/$0 proposal. Executed one bounded issuer-index/portal check and exact known-source check per group; no scope expansion or repeat retry. Published 17-row result register and acquisition attempt report. Outcomes: official issuer route/index corroborated for some targets; exact detailed schemes/syllabi not located for WBPSC Audit & Accounts 10/2024, MVI 17/18/2024, KPS, HRB Pharmacist 10/2023 and unresolved HRB MO/Homoeopathic MO/Physiotherapist; WBSSC originating docs remain incomplete despite official route IDs/downstream references; City Civil Court exam notice 12397 text-inspected but main ad inaccessible in this pass; Bankura and Purba Medinipur official indexes list original notices but PDFs not retained; WBMSC issuer root blocked; P&RD bulletin absent from inspected first index page and Azure Blob control unverified; seven no-overlay candidates remain unadjudicated.

**7.2-D verdict:** bounded 17-group index/source inspection COMPLETE WITH QUALIFICATIONS; no new raw source bytes retained, no new size/page/MIME/SHA claims, and no page-level syllabus extraction register created. Secondary copies remain discovery-only. 7.2-D source-byte custody/extraction is PARTIAL/OPEN; B2G-7.2 overall IN PROGRESS / NOT SEALED. 7.2-E QA/residual review next. Cycle and syllabus denominators NOT FROZEN; independent review OUTSTANDING. B2G-7.1 SEALED WITH QUALIFICATIONS by owner acceptance; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 GATED; PR #15 OPEN/DRAFT/UNMERGED.

Deliverables: docs/b2g/B2G-7.2-D_APPROVED_17_GROUP_SOURCE_CHECK_REGISTER_2026-12-07.csv; docs/b2g/B2G-7.2-D_APPROVED_SOURCE_ACQUISITION_AND_EXTRACTION_ATTEMPT_2026-12-07.md; Session 298 report docs/project-control/session-reports/SESSION-2026-12-07-298-senior-B2G7-2-approved-17-group-source-inspection.md. Commits: 797b1af4da7da54fc352a3562784ffab8192f2f8 (register), 69a1cc579b13a967cf75eb3ccde5105f5f706815 (acquisition report), 83a1ecee674285cb1128b36748e3d188c6abedbc (session report). No code/runtime tests applicable; structural CSV/report QA is deferred to 7.2-E.


## Senior Session 299 — B2G-7.2-E register QA and source residual review (2026-12-07)

Fetched back and CSV-parsed the Session 298 17-group source register: 15-column header; 17 ACQ-01..17 rows exactly once/in order; all row widths valid; raw_bytes_retained=false for all; SHA-256 blank throughout; all extraction statuses NOT_EXTRACTED / NO NEW EXTRACTION; seven no-overlay candidates represented and unchanged. Cross-artifact review against Session 298 report, approved proposal, contract, 7.1 register/custody/residual review, 7.2-A matrix and control records found no scope/status/denominator discrepancy. Published 7.2-E QA report and Session 299 report.

**7.2-E: COMPLETE WITH QUALIFICATIONS — STRUCTURAL AND CROSS-ARTIFACT QA.** Not independent review, source authenticity/freshness certification or syllabus coverage. B2G-7.2 overall IN PROGRESS / NOT SEALED because no new original bytes were retained and page-level official scheme/syllabus extraction remains not done; source/cycle residuals and independent review remain open. No new external checks, retries or acquisition scope expansion. Next: owner-facing residual/scope decision packet from existing evidence only; any new external retrieval needs exact new approval. B2G-7.1 SEALED WITH QUALIFICATIONS; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 GATED; PR #15 OPEN/DRAFT/UNMERGED.

Deliverable: docs/b2g/B2G-7.2-E_SENIOR_QA_AND_SOURCE_PASS_RESIDUAL_REVIEW_2026-12-07.md; Session 299 report docs/project-control/session-reports/SESSION-2026-12-07-299-senior-B2G7-2-register-QA-and-source-residual-review.md. QA commit c678a7473a6276f08df36a34ab63d10f2181d5d3; session report commit 61e63d99b9c2bb18074831445aa12ef9bdc55364.


## Senior Session 300 — official HRB GNM syllabus source extraction (2026-12-07)

Within approved ACQ-09, followed the direct PDF link on the already inspected official HRB notice index. Official issuer-hosted PDF https://www.hrb.wb.gov.in/uploads/notices/notice_69089e8ecf76c.pdf opened; page 1 identifies Staff Nurses Grade-II GNM Ad R/Staff Nurses, Gr. II/GNM/7/2025 dated 07.08.2025 and Memo 941 dated 03.11.2025. Extracted 12 source-verbatim syllabus headings with ordered page-1 locators to docs/b2g/B2G-7.2-D_HRB_GNM_7-2025_OFFICIAL_CBT_SYLLABUS_EXTRACT_2026-12-07.csv. No original bytes retained; no size/MIME/SHA claimed; detailed subtopics/marks/complete selection scheme not inferred.

Corrected ACQ-09 in 17-group register and reran CSV QA: 17 rows/15 fields, unique ACQ-01..17, all widths valid, raw-byte false and SHA blank in every row, one source-verbatim extraction-complete group (ACQ-09) and 16 remaining not extracted or notice-only. Updated Session 298 acquisition report and Session 298/299 reports; appended post-QA correction to 7.2-E report. 7.2-D now has one official syllabus heading set extracted with qualifications; overall 7.2 remains IN PROGRESS / NOT SEALED. Cycle/syllabus denominators NOT FROZEN; independent review outstanding. Next owner-facing residual/scope decision packet; any further source retrieval requires new exact approval. M5 NOT ACCEPTED; M6 GATED; B2-F G-11 DEFERRED; PR #15 OPEN/DRAFT/UNMERGED.


## Senior Session 301 — next bounded official-source follow-up proposal (2026-12-07)

Prepared docs/b2g/B2G-7.2_NEXT_BOUNDED_OFFICIAL_SOURCE_FOLLOWUP_PROPOSAL_OWNER_APPROVAL_2026-12-07.md from existing residuals only; no external source check/retrieval. Proposal has 12 exact official source targets (WBPSC detailed 10/2024, 17/18/2024; WBSSC originating NTS and Special Educator 2025 notices/schemes; HRB Pharmacist 10/2023; WBMSC 04/2025 KMC Mazdoor, 09/2025 NKDA, 12/2025 Changrabandha; P&RD Secretary GP bulletin; WBPSC KPS; exact HRB unresolved MO/Homoeopathic MO/Physiotherapist candidates; already indexed exact Bankura, Purba Medinipur and City Civil Court originals). Each has exact known issuer locator, one-pass/manual/read-only/$0 boundary, custody/extraction requirements and stop rules. Proposal is PENDING OWNER APPROVAL; no new source acquisition authorized.

Current 7.2: A/B/C complete with qualifications; D bounded 17-group inspection plus one official HRB GNM 7/2025 syllabus heading extract (12 items, page 1) complete with qualifications; E structural/cross-artifact QA complete with qualifications. Original source bytes not retained; no hashes/size/MIME claimed. Other source/cycle/scheme gaps remain; 7.2 overall IN PROGRESS / NOT SEALED; denominator NOT FROZEN; independent review outstanding. Next owner decision: approve exact NP-01..12 follow-up proposal or decline; if declined, repository-only residual disposition. B2G-7.1 sealed with qualifications; B2-F G-11 deferred; M5 not accepted; M6 gated; PR #15 open/draft/unmerged.


## Senior Session 302 — approved NP-01..12 official-source pass (2026-12-07)

Owner approved the exact NP-01..12 proposal. One bounded manual/read-only/$0 check per target completed and is recorded in `docs/b2g/B2G-7.2-NP-01-12_APPROVED_SOURCE_PASS_REGISTER_2026-12-07.csv` and Session 302 report. Official WBPSC indicative/index, WBSSC portal/downstream memo, Bankura/Purba Medinipur court indexes and City Civil Court original were surfaced. Remaining exact detailed schemes/syllabi, HRB Pharmacist original, WBMSC primary originals, P&RD bulletin/Blob control, KPS, unresolved HRB candidate notices and MVI Non-Technical exact notice remain unlocated or not extracted. No source bytes retained; no hash/page/size claims. No canonical data/schema/app/DB/runtime/Actions/deployment/billing/merge or PR lifecycle change.

**B2G-7.2: IN PROGRESS / NOT SEALED.** 12-group pass COMPLETE WITH QUALIFICATIONS; source custody and syllabus extraction PARTIAL/OPEN; denominator NOT FROZEN; independent review OUTSTANDING. B2G-7.1 owner-sealed with qualifications; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 GATED; PR #15 OPEN / DRAFT / UNMERGED. Next: reconcile NP register with prior 17-group register, 69-candidate gap matrix and custody records; QA residuals and prepare evidence-based 7.2 disposition.
## B2G-7.3 relay continuation — Sessions 313–315 (2026-12-07)

Session 313 completed the Phase 1.5 adversarial hierarchy review (A01–A30) and recommended route-specific Cycles with optional evidence-backed RecruitmentEvent grouping. Session 314 records the owner's explicit approval of that working architecture and publishes the identity/provenance contract plus 30 synthetic machine-readable vectors (not executed). Session 315 publishes a bounded consumer compatibility and reversible-adapter matrix after enumerating 3,442 repository blob paths and inspecting principal Jobs, Life Engine, StudyRequirementMap, editorial and Phase 1.5 consumers.

Key exact-code finding: Phase 1.5 candidate validator uses Cycle refs `routeId` / `sourceId` and uniqueness `routeId|year|sourceId`; this is not sufficient canonical identity. Jobs family strings/relations, Life Engine rule/window cycles, Supabase StudyRequirementMap and editorial learning remain separate. Candidate registry remains NOT_READY and non-canonical.

**Archive branch correction:** Session 312's report path is valid on current PR #15 base head `bd954198ea2f1665bb6d98a23d0b6126f88f6a52` (10,926-byte actual report). The stale PR #16 fork at older base `3e4bcb9bb0afb862d055f1259ca6d0b3cb28f2ac` has WORK_REGISTER.csv content at that path. Session 313's archive note is therefore fork-specific; preserve the valid PR #15 report and do not overwrite it.

Consolidated continuation branch `senior/b2g73-integrated-design-2026-12-07` is based on the latest PR #15 head to retain its valid report/archive state. B2G-7.3 remains IN PROGRESS. Executable fixture harness, exhaustive consumer/output search, independent review and schema/implementation gates remain open. No tests/build/generator/network/DB/canonical mutation occurred. B2-F G-11 DEFERRED; M5 NOT ACCEPTED.

### Consolidated publication status — PR #18

A clean consolidated continuation branch `senior/b2g73-integrated-design-2026-12-07` was created from current PR #15 head `bd954198ea2f1665bb6d98a23d0b6126f88f6a52`, preserving the valid Session 312 report/archive state. Draft PR #18: https://github.com/eduapexia-hub/apexia/pull/18 — OPEN / DRAFT / UNMERGED; mergeable against PR #15's current head at last check. PR #16 and PR #17 remain OPEN / DRAFT / UNMERGED on older stacked branches; no merge/rebase/closure action taken.


## Senior Session 325 — fixture/oracle corrections (2026-12-08)

Corrected A18 positive byte-identity case to use two independently retained synthetic source versions with equal hashes and distinct locators, preserving a separate NOT_PROVEN negative pair. Clarified A27 custody-only version vs separate locator/span-bearing version and no evidence transfer. Corrected A29 to one SourceVersion identity set with lineage/locator/span refs aligned. Fixture schema v2 remains synthetic/draft/not executed; original A01–A30 source fixture blob SHA preserved.

Added `docs/b2g/B2G-7.3_MACHINE_READABLE_EXPECTED_OUTPUT_ORACLE_SESSION325_2026-12-08.json`: 30 case entries mapping expected disposition and invariant IDs, plus targeted A18/A27/A29 assertions. This is a specification oracle; complete deep semantic object/count/relationship assertions still need expansion, and no adapter/semantic execution occurred. GitHub fetch-back JSON structural QA: 10/10 checks PASS (30 sequential unique IDs; oracle coverage/order; A18 equal hashes and distinct locators; A27 no locator/span on retained custody version; A29 unique versions and resolving locator/span refs; special assertions present; source fixture hash preserved).

Report: `docs/project-control/session-reports/SESSION-2026-12-08-325-senior-B2G7-3-fixture-oracle-corrections.md`. B2G-7.3 remains IN PROGRESS / NOT SEALED; human independent review and separate owner implementation decision remain open. CA-05 pinned compatibility baseline and CA-06 network-isolation qualification remain open. No adapter, harness execution, build/generator, DB/Supabase, canonical/runtime/output, Actions, secret, deployment, billing, merge or PR lifecycle action. B2-F G-11 DEFERRED; B2G-8 gated; M5 NOT ACCEPTED.


## Senior Session 326 — expanded oracle and human review gate (2026-12-08)

Machine-readable test-only oracle expanded to 97 unique A01–A30 per-case assertion requirements and 12 global invariants, fetched back and structurally checked. Oracle blob SHA `f5d73570a4a70f1be190671f342fba98735ba62e`. This remains assertion specification, not computed expected output or semantic execution. Session 326 report documents exact human-review scope and owner instructions. Compatibility search remains bounded, legacy parity unrun, and OS-level network-disabled sandbox NOT VERIFIED (CA-06 NOT PROVEN). Human independent review and separate exact-scope owner implementation decision remain open. No adapter/harness/semantic execution or production mutation. B2G-7.3 IN PROGRESS / NOT SEALED; B2-F G-11 DEFERRED; B2G-8 gated; M5 NOT ACCEPTED.


## Senior Session 344 — B2G-8.0 qualified close / B2G-8.1 entry (2026-12-08)

**B2G-8.0: COMPLETE WITH QUALIFICATIONS — SOURCE-LEVEL INVENTORY.** Enumerated and source-classified all 37 Next route/page entry files at exact source SHA `ccdaf5d66e9cf169ae2f5db693a37fd061fd43a1`; traced service worker, manifest, PWA setup, push setup, bank loader, student local store, Supabase/live bridge and major learning/test components. Exact inventory and risks: `docs/b2g/B2G-8.0_EXISTING_PWA_IMPLEMENTATION_AND_CLAIMS_INVENTORY_2026-12-08.md`. Key risk: worker excludes only /api, /admin, /auth then caches other same-origin GETs; /login, /dashboard, /desk and /onboarding need explicit exclusion. This is cache-eligibility risk, not proof private responses were cached. Runtime/device/accessibility/cache inspection remains unverified.

**B2G-8.1: IN PROGRESS — CONTRACT DRAFT / NOT APPROVED / NOT SEALED.** Draft `docs/b2g/B2G-8.1_OFFLINE_PRODUCT_CONTRACT_AND_FRESHNESS_SEMANTICS_DRAFT_2026-12-08.md` defines truthful offline capability, data privacy exclusions, cache candidate classes and freshness semantics. Numeric TTLs remain open. 8.2 design follows; 8.3 implementation separately gated. No code/runtime/tests/build/Actions/DB/deployment/billing change.

B2G-7.3 remains owner-qualified sealed; B2-F G-11 deferred; M5 not accepted; M6 gated. Report: `session-reports/SESSION-2026-12-08-344-senior-B2G8-0-qualified-close-and-B2G8-1-contract-draft.md`.


**Publication:** Draft PR #19 opened: https://github.com/eduapexia-hub/apexia/pull/19 — OPEN / DRAFT / UNMERGED, targeting the Session 343 continuation branch. PR head at creation: `77a37196755fd0522a2d6f61c6eeeb492930f428`. No merge performed.

## Senior Session 345 — B2G-8.1 contract completion and qualified seal (2026-12-08)

**B2G-8.1: COMPLETE WITH QUALIFICATIONS — OWNER-AUTHORISED CONTRACT BASELINE.** Final contract: `docs/b2g/B2G-8.1_OFFLINE_PRODUCT_CONTRACT_AND_FRESHNESS_SEMANTICS_2026-12-08.md`. It resolves numeric freshness maxima, checkedAt/publishedAt/version semantics, stale limits, a route-by-route matrix for all 37 entry points, hard privacy exclusions, local-vs-account state boundaries, offline state rules, update/rollback requirements and English/Bengali/Hindi copy proposals.

Owner instruction in this session: “start off with 8.1 and seal it off completely.” This is recorded as acceptance of the conservative product-contract baseline. Independent human review was not performed; no independent sign-off is claimed. Native-language copy review remains a release qualification. B2G-8.1 authorises no implementation.

**Key policy:** no Cache Storage for auth/account/admin/personal/notifications or Supabase/database/live responses; exact public allowlist only. Legal pages 7-day freshness / 30-day stale ceiling; public lesson/topic 7-day / 30-day; seed test content 24-hour / 7-day; bank manifest 12-hour refresh / 72-hour maximum offline age; immutable bank shards only under current/previous validated manifests; hashed assets retained current + one previous build. Full limits and exceptions are in the contract.

B2G-8.2 may begin as design-only. B2G-8.3 implementation remains separately gated and requires explicit owner approval. No application/service-worker/manifest/UI/server/DB/auth/RLS/push code, build, tests, browser/offline/device/accessibility validation, Actions, deployment or billing action occurred.


### Session 348 path-level inventory addendum

Published `docs/b2g/B2G-8.3_PUBLIC_RESOURCE_INVENTORY_SESSION348_2026-12-08.csv`: all 762 public blobs are listed with path, Git size, blob SHA and provisional disposition. One blueprint excluded; 761 others not admitted. The CSV is an inventory only, not a cache allowlist or device budget. Follow-on documentation commit: `b2ac7214324c511ea488d7bcf5b0f5ff05e67c25`.

## Session 348 publication closeout

- Main Session 348 control/report commit: `b899cad7d11be8f275e655088c38280a165f4667`.
- Exact-head 762-row public resource CSV commit: `b2ac7214324c511ea488d7bcf5b0f5ff05e67c25`.
- Session 348 report/assessment/evidence/current-state addendum commit: `6d625f2a256be1ee2697342fee76946ebe15ebed`.
- All artifacts were fetched back from PR-head `6d625f2a256be1ee2697342fee76946ebe15ebed`; PR #20 remained OPEN / DRAFT / UNMERGED.
- Cloudflare Pages check for this exact head was IN_PROGRESS at the final check. No Actions workflow was dispatched and no production deployment/merge was performed.
- This report closeout is committed as a fast-forward child of `6d625f2a256be1ee2697342fee76946ebe15ebed`; the resulting PR head is the session's final branch SHA.

## Senior Session 349 — B2G-8.3 path-class disposition (2026-12-08)

**B2G-8.3 remains IN PROGRESS / NOT SEALED.** Exact-head Session 348 public-resource inventory parsed and reconciled: 762 files / 22,218,709 Git blob bytes; 733 generated Jobs HTML, 13 public Jobs data, 9 static asset candidates, 6 control/navigation files and 1 oversized blueprint. Disposition: 761 NOT_ADMITTED, 1 EXCLUDED. Extension arithmetic and byte sum reconcile. Git blob bytes are not transfer/device measurements.

Path-class review: generated pages are not blanket-cacheable; datasets need individual identity/schema/freshness/provenance validation; static assets need exact trusted build-manifest admission; control/navigation artifacts are not content-cache entries; blueprint remains excluded. **No resource is admitted; no allowlist created.** Trust-root authenticity/key custody, transfer/device budgets, validators, staged commit/rollback/quota recovery and browser/Android/a11y/performance validation remain open/not run. Network-only worker remains the safe interim.

Session 349 report: `docs/project-control/session-reports/SESSION-2026-12-08-349-senior-B2G8-3-path-class-disposition.md`. Assessment: `docs/b2g/B2G-8.3_SESSION349_PATH_CLASS_DISPOSITION_2026-12-08.md`. PR #20 OPEN/DRAFT/UNMERGED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. No app/runtime/DB/auth/secrets/production/deployment/billing change.


## Senior Session 350 — B2G-8.3 dataset cache eligibility review (2026-12-08)

Inspected all 13 exact-head public Jobs datasets and parsed JSON schema/field/null facts. Authorities 268, exams 35, notices 7, posts 348, registers 4, relations object, search index 658; CSV projections and vacancies 7 rows also inspected. Notices JSON/CSV and vacancies CSV are EXCLUDED FROM OFFLINE CACHE under 8.1 live/current notice/deadline/status semantics. Search index NOT_ADMITTED because it mixes multiple classes and needs generation binding. Remaining public datasets NOT_ADMITTED pending source/build provenance, snapshot binding, schema/identity/freshness, trusted manifest, response validation, transfer/device measurement and runtime gates. No data file admitted; no cache writes. Report `docs/project-control/session-reports/SESSION-2026-12-08-350-senior-B2G8-3-dataset-cache-eligibility-review.md`; assessment `docs/b2g/B2G-8.3_SESSION350_DATASET_CACHE_ELIGIBILITY_REVIEW_2026-12-08.md`. B2G-8.3 IN PROGRESS/NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.


## Senior Session 351 — B2G-8.3 asset and producer-chain mapping (2026-12-08)

Inspected nine exact static asset candidates (640,803 Git bytes), Jobs search.js and generated `/jobs/search.json` + `/jobs/search-terms.json`, Life Engine JS/module and `/jobs/life/data/catalogue.json`, and generator `app/jobs/_gen/build.mjs` SHA `f7640db43626c4dceeb2bd8e3501889b3d02832e`. All static and generated candidates remain NOT_ADMITTED: unversioned URLs, release-wide manifest/generation binding, exact hashes/length/schema/freshness, actual HTTP/device measurements and runtime proof absent. Life catalogue has schema apexia.life.catalogue/1 and built_at 2026-12-06T09:30:48.554Z; build/corpus/rules provenance not independently verified. Life Engine profile/attempt/milestone localStorage key `apexia.life.profile.v1` is personal state and NEVER CACHE. Build raw/gzip metrics are not device budgets. Assessment/report: `docs/b2g/B2G-8.3_SESSION351_ASSET_AND_PRODUCER_CHAIN_MAPPING_2026-12-08.md`, `docs/project-control/session-reports/SESSION-2026-12-08-351-senior-B2G8-3-asset-and-producer-chain-mapping.md`. No code/cache/DB/auth/secrets/production/deployment/billing changes. B2G-8.3 IN PROGRESS/NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.


## Senior Session 352 — B2G-8.3 blocker-clearing and closure assessment (2026-12-08)

Exact assessed PR #20 head: `f058cadd025d59619d83ecdd63293be39d0552d5`; report commit: `738a2faebbb1d1487ac87d26d3838805e33dd232`. Safest blocker-containment decision is to keep Cache Storage reads/writes disabled: this removes current cache-write trust, quota, partial-write and stale-response exposure from the active worker, but does not deliver offline-cache functionality. No path admitted, numeric budget claimed, signing key created, staging/commit/rollback implemented or browser/device proof obtained. Recommended disposition: **SAFETY INTERLOCK COMPLETE WITH QUALIFICATIONS; OFFLINE-CACHE PRODUCT DELIVERY NOT COMPLETE**. Full B2G-8.3 remains NOT SEALED pending explicit owner acceptance of this split disposition and real feature gates. PR #20 OPEN/DRAFT/UNMERGED. No tests/build/Actions/browser/Android/DB/auth/production/deployment/billing change. See Session 352 report.


## Senior Session 353 — Owner acceptance (2026-12-08)

Owner explicitly accepts Session 352's split disposition. **B2G-8.3 safety interlock/containment baseline CLOSED WITH QUALIFICATIONS**: retain network-only worker and Cache Storage reads/writes disabled. **Offline-cache product delivery remains NOT COMPLETE; B2G-8.3 overall feature milestone remains NOT SEALED / NOT ACCEPTED as offline-cache delivery.** No cache resources admitted, cache functionality enabled, PR merged, deployment or runtime validation performed. All feature gates in Session 352 remain open. Owner acceptance record: `docs/project-control/session-reports/SESSION-2026-12-08-353-owner-acceptance-B2G8-3-qualified-safety-disposition.md`. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.


## Senior Session 356 — B2G-8.5 device/accessibility validation precheck (2026-12-08)

B2G-8.5 source precheck and manual test packet published: `docs/b2g/B2G-8.5_DEVICE_INSTALLABILITY_ACCESSIBILITY_VALIDATION_SESSION356_2026-12-08.md`. Exact-source review covers PwaSetup, manifest, network-only service worker and root layout. Identified source gap: offline notice lacks explicit status live-region semantics; fixed/nowrap install pill needs keyboard/zoom/reflow/contrast checks; installability and maskable icon behavior not proven by manifest alone. Android/browser install, airplane mode, reconnect, storage, keyboard, screen reader, contrast, 200% zoom, reduced motion and push lifecycle manual tests NOT RUN. 8.5 NOT SEALED; 8.4 UX remains design-only/not implemented, so recovery UX validation is blocked. See Session 356 report.


## Senior Session 358 — B2G-8.4 remaining request-state audit (2026-12-08)

Exact reviewed PR #23 head: `61901c3f4fbc3c1142cd8a2e7df59560c4bf342f`; PR OPEN/DRAFT/UNMERGED, 28 commits / 16 changed files. Cloudflare comment reports build IN PROGRESS only; exact-head combined status and Actions workflow runs are empty. Nine source-contract tests are authored but NOT RUN. Source audit confirms route retry/error distinction and livepool propagation, while DbLearnLibrary, DbPyqList, LiveStrips, DbCurrentAffairs and some shared livepool helper paths still silently collapse request failure to empty/unrendered data. Test brittleness, daily-quiz date boundary, busy/focus/accessibility and aggregate ExamHub coverage remain open. Session 358 report and archive index published. No code/runtime validation or app/worker/cache/DB/auth/deploy changes. B2G-8.4 IN PROGRESS / NOT VALIDATED / NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. Next: strengthen assertions and implement bounded retry/error UX for remaining live sections, then exact-head test/runtime evidence.


## Senior Session 359 — B2G-8.4 exact-revision validation (2026-12-08)

Added `.github/workflows/b2g84-network-ux.yml` with read-only permissions, locked `npm ci`, focused tests, TypeScript and full production build. Exact tested code HEAD `3178e68ad9be74158419083d721540b61eec22b2`; GitHub Actions PR run `48114157476`: npm ci PASS, B2G-8.4 tests 9/9 PASS, `tsc --noEmit` PASS, production build still IN PROGRESS at last query. The first run at `78b4345` failed 8/9 due a brittle test asserting nonexistent syllabus setters; corrected the test to verify actual selection/filter state declarations and that the retry effect does not reset them. Session 359 report published. **B2G-8.4 remains IN PROGRESS / NOT SEALED**: DbPublic/LiveStrips/LearnJourney/LiveBoard request-state gaps, onboarding/push status, service-worker update lifecycle UX and nested form audit remain. No browser/device/accessibility/performance validation. PR #23 OPEN/DRAFT/UNMERGED. Worker network-only; no cache/persistence/DB/auth/deploy changes. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.


### Session 359 validation result addendum

GitHub Actions run `48114157476` completed **SUCCESS** on exact code SHA `3178e68ad9be74158419083d721540b61eec22b2`: npm ci PASS; focused B2G-8.4 tests 9/9 PASS; TypeScript no-emit PASS; full repository production build PASS. Current branch HEAD `c19d0a1` is six commits ahead of tested SHA; `compare_commits` confirms all six are documentation-only (no app/test/workflow source changes). Cloudflare PR preview for latest docs HEAD was still BUILD IN PROGRESS when checked. This does not resolve the remaining implementation gaps listed above; B2G-8.4 remains NOT SEALED.
\n\n### Senior Session 362 — AdminEditors audit checkpoint (2026-12-08)\n\nB2G-8.4 remains **IN PROGRESS / NOT SEALED**. Exact PR #23 source HEAD remains `f6ad095a19396a3f63ed73349eabd44ca0f087fc`; tested application SHA remains `649f168ae98c02821116170ffd955817afe3c5e2` (28/28 focused tests, TypeScript, production build and 1,300 static pages PASS in Session 361). Session 362 audited `components/AdminEditors.tsx` exact blob `2c50a9e1cafa775d336af82bf4236c2f2a394121`. New concrete findings: unguarded duplicate CRUD/delete/subject/chapter/import/generate/attach/detach operations; partial CSV import clears the input despite failed rows; bulk test generation may leave published tests without links; resource cleanup can silently leave orphan storage objects; list-load failures can appear empty. No code/tests/build/Actions/runtime/DB/deployment changes in Session 362. Full report is indexed in session archive. Next: implement retry-safe mutation guards and tests on an isolated branch from PR #23 head. PR #23 OPEN/DRAFT/UNMERGED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible; worker remains network-only/no Cache Storage reads or writes.\n

### Senior Session 363 — AdminEditors source remediation checkpoint (2026-12-08)

Session 362's AdminEditors source audit has been remediated at source level on `senior/b2g84-admineditors-audit-2026-12-08`. Final tested code SHA `1ba01b96dfef24ad6b95c46edae0d1b0f221e5e9`; Actions run `48135043358` SUCCESS: network UX 28/28, AdminEditors safety 12/12, TypeScript PASS, production build and repository assertions PASS, static pages 1,300/1,300. Changes cover synchronous duplicate guards, partial CSV retry, test-generation compensation, explicit resource cleanup/retry, all-seven-editor load failure/retry/empty-state handling and accessible feedback. Tests are source-contract checks only; no rendered component/API fault-injection, browser/device/accessibility/performance tests. Storage cleanup retry remains component-state based, not a durable queue. Native Bengali/Hindi review remains open. PR #24 OPEN/DRAFT/UNMERGED; B2G-8.4 IN PROGRESS / NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible; no production deployment or live data mutation.


## Senior Session 368 — B2G-8.4 exact-CI failure diagnosis and assertion correction (2026-12-09)

Recovered `ApexjobmasterGPT.md`, the session archive and current control records; continued on PR #24 branch `senior/b2g84-admineditors-audit-2026-12-08`. Exact candidate `40dfb69d6c9352c09bea7ee8a8fe8167fd23d766` Actions run `48148736606`: npm ci PASS; network UX 28/28 PASS; AdminEditors 15/16 FAIL. Failure was a stale test expectation: six direct `LoadRetry message={loadError}` controls were expected, but TestsEditor intentionally combines list + attached-question errors into one control. The existing combined-error assertion already covers that editor. TypeScript/build were skipped after the focused test failure.

Corrected only `tests/b2g84/admin-editors-safety.test.mjs` (direct retry count 6 → 5 with explanation; combined TestsEditor error assertion retained). Correction commit `01f08e10163d6c091c28f5fbb013c69b410d182b`; fetch-back blob `ef3ea9fc7ccd38401af6611825d379352529d28a`. Exact-head Actions run for the corrected commit was not returned by the commit-run queries at report time; focused suite, TypeScript, production build and repository assertions remain PENDING. No app source/dependency/workflow/lockfile/DB/production changes, local runtime claims, production deployment or merge.

B2G-8.4 remains **IN PROGRESS / NOT SEALED**. Remaining: corrected exact-head Actions; rendered delayed-response React/browser testing; safe non-production API fault injection; durable orphan-storage cleanup/recovery; native Bengali/Hindi review; offline/reconnect and service-worker lifecycle; B2G-8.5 Android/installability/accessibility/device checks; B2G-8.6 performance/regression; npm vulnerability triage (prior 8: 1 moderate, 7 high). PR #24 OPEN/DRAFT/UNMERGED. B2-F G-11 DEFERRED; B2G-8 and M5 NOT ACCEPTED; M6 ineligible. Session report: `docs/project-control/session-reports/SESSION-2026-12-09-368-senior-B2G8-4-exact-ci-failure-diagnosis-and-test-contract-correction.md`.



## Senior Session 369 — B2G-8.4 owner-approved qualified seal and B2G-8.5 release (2026-12-09)

Owner explicitly requested sealing B2G-8.4 to proceed to 8.5. Recorded D-B2G-028: **B2G-8.4 SEALED WITH QUALIFICATIONS — OWNER ACCEPTED**, not a claim that unrun runtime/manual gates passed. Exact final PR #24 head `0da1fcec95907fe0451d845418fc079e70007aa2`; Actions run `48151872322` SUCCESS: network UX 28/28, AdminEditors 16/16, TypeScript, production build, 1,300/1,300 pages, repository assertions and B2G-1 snapshot manifest 10/10. Source correction also clears stale attached-question links while a new test loads and disables toggles until the read completes.

**Carry-forward qualifications (NOT PASS):** rendered React/browser delayed-response tests and non-production API fault injection not run; storage cleanup retry is component-local/not durable; native Bengali/Hindi review open; offline/reconnect/service-worker update lifecycle not run; B2G-8.5 device/installability/accessibility/physical-device checks not run; B2G-8.6 performance/integrity/regression not run; npm audit triage open (prior 8: 1 moderate, 7 high); no independent second-person review. Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. Cloudflare branch preview remained IN PROGRESS at last check; no deployment success claimed.

PR #24 remains OPEN/DRAFT/UNMERGED. Existing PR #21–#24 stack inspected; next 8.5 work should start on a fresh isolated branch based on exact sealed SHA `0da1fcec95907fe0451d845418fc079e70007aa2`, not by modifying a parent branch under the existing stack. B2-F G-11 DEFERRED; B2G-8.4 sealed with qualifications; B2G-8.5 now released to proceed; B2G-8 overall remains IN PROGRESS / NOT SEALED; M5 NOT ACCEPTED; M6 ineligible. Decision D-B2G-028; Session report `docs/project-control/session-reports/SESSION-2026-12-09-369-senior-B2G8-4-qualified-seal-and-B2G8-5-release.md`.


## Senior Session 370 — B2G-8.5 source reconciliation and manual validation handoff (2026-12-09)

B2G-8.4 is SEALED WITH QUALIFICATIONS under owner decision D-B2G-028 at exact code SHA `0da1fcec95907fe0451d845418fc079e70007aa2`; Actions run `48151872322` SUCCESS. A fresh 8.5 branch `senior/b2g85-device-accessibility-validation-2026-12-09` was created from the current 8.4 source baseline and documentation-only relay updates; existing PR #21–#24 stack remains untouched.

Session 370 reconciled the Session 356 checklist against `components/PwaSetup.tsx`: offline notice now has `role=status`, polite live region and atomic semantics; offline copy is truthful and worker remains network-only; service-worker registration/update failure UX is present at source. Install pill still has nowrap/fixed-position risks requiring rendered checks. Android/browser installability, airplane-mode/reconnect, storage, keyboard/focus, TalkBack/screen reader, contrast, 200% zoom/reflow, reduced motion, push/deep-link and no-JS manual tests remain NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED. See Session 370 report and checklist addendum.

B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. No production/DB/auth/secrets/deployment/billing/merge action.


### Session 370 PR handoff addendum

PR #25 is now OPEN / DRAFT / UNMERGED: `https://github.com/eduapexia-hub/apexia/pull/25`. Head branch `senior/b2g85-device-accessibility-validation-2026-12-09`; base is PR #24 branch `senior/b2g84-admineditors-audit-2026-12-08`. PR #24 remains OPEN / DRAFT / UNMERGED. No merge, retarget or production deployment.

## Session 371 — B2G-8.5 install prompt remediation

Current 8.5 branch: `senior/b2g85-device-accessibility-validation-2026-12-09`; application changes are committed: PWA `65d6521bc0437bd34793fcd2c0564d626886912d`, source tests `6b76b27e890908e73f0e4146401cb4ef59a7d0c5`, package script `a6a50273ab1f057da79545e7b948e42cc20e9aa2`. Session report: `session-reports/SESSION-2026-12-09-371-senior-B2G8-5-install-prompt-responsive-accessibility-remediation.md`.

Install prompt now wraps within a constrained viewport, respects bottom safe-area, provides 44px controls and accessible dismiss/group names. Six source-contract assertions added. Actions lookups at exact package commit returned no push or pull_request run; tests/build not executed. All rendered/device/manual accessibility/installability checks remain NOT RUN. PR #25 stays OPEN/DRAFT/UNMERGED; B2G-8.5 IN PROGRESS / NOT SEALED. B2G-8.4 remains owner-accepted SEALED WITH QUALIFICATIONS; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.


## Senior Session 372 — B2G-8.5 exact-head CI enablement and contrast correction (2026-12-09)

Branch `senior/b2g85-device-accessibility-validation-2026-12-09`; PR #25 OPEN/DRAFT/UNMERGED; candidate SHA `7a57d672c09c653b485a71c394f6ea0590855c56`. Added `.github/workflows/b2g85-installability.yml` scoped to the 8.5 branch and PR #25's actual base branch, read-only permissions, Node 22/locked npm ci, B2G-8.5 source tests, inherited 8.4 network/AdminEditors suites, TypeScript and production build. Workflow commit `961c3935bce18cb97aba9708edb6e61b271eb6cb`.

Corrected install-button foreground to `#654000`; calculated contrast against darkest gradient stop `#FFB300` is approximately 5.12:1 (previous `#6D4C00`: 4.36:1). Added seventh source assertion. Source commit `1a521b7575ded3e5158860566d89a7f45d393917`; test/candidate commit `7a57d672c09c653b485a71c394f6ea0590855c56`.

Actions run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333) at exact candidate: npm ci, B2G-8.5 source tests, inherited B2G-8.4 network UX, inherited AdminEditors safety and TypeScript steps PASS; production build/repository assertions IN PROGRESS at checkpoint. Do not claim overall CI PASS until build completes.

Physical Android/browser installability, rendered responsive/200% zoom/safe-area, keyboard/focus, TalkBack/desktop screen reader, rendered contrast, network/storage/push/no-JS and service-worker lifecycle remain NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8.4 qualified seal unchanged; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. See Session 372 report.


### Session 372 final validation addendum

Run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333) SUCCESS at exact application candidate `7a57d672c09c653b485a71c394f6ea0590855c56`: B2G-8.5 7/7; B2G-8.4 network 28/28; AdminEditors 16/16; TypeScript; production build; 1,300/1,300 pages; R18/gallery/editable-reasoning (88/88)/snapshot-manifest (10/10) assertions PASS. Eleven subsequent commits to PR #25 head `1309fcff49bcd72f46238f25a7e59995488a464d` are documentation/control-record-only by GitHub compare; tested application candidate unchanged. Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. Manual/device/browser/accessibility/network/storage/push/no-JS matrix remains NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED.


### Session 372 final validation addendum

Run [48155821333](https://github.com/eduapexia-hub/apexia/actions/runs/48155821333) **SUCCESS** at exact tested SHA `7a57d672c09c653b485a71c394f6ea0590855c56`: B2G-8.5 7/7; inherited B2G-8.4 network 28/28; AdminEditors 16/16; TypeScript; production build; 1,300/1,300 static pages; R18, gallery, editable reasoning 88/88 and snapshot manifest 10/10 assertions PASS. Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. Current PR #25 head `1309fcff49bcd72f46238f25a7e59995488a464d` is 30 documentation/control-record commits ahead; GitHub compare confirms no application/test/workflow changes after the tested candidate. Manual/device/browser accessibility/installability/network/storage/push/no-JS gates remain NOT RUN; B2G-8.5 IN PROGRESS / NOT SEALED.


## Senior Session 373 — B2G-8.5 non-text contrast remediation (2026-12-09)

- Independently recalculated installability UI contrast from fetched source. Prior Install/Dismiss borders #B28700 were approximately 1.84:1 against #FFB300 and 2.07:1 against #FFC400, below 3:1 non-text contrast where control boundaries are needed.
- Updated both control borders to #654000; calculated ratios are approximately 5.12:1 against #FFB300 and 5.75:1 against #FFC400. Added an eighth source-contract assertion covering both borders.
- Current exact PR #25 head: e7b5b53f8c6a7900fc6d0724ec75482529a738e1. Commits: 810a68b (source), eb82528 (test addition), e7b5b53 (test formatting correction after fetch-back review).
- Actions run 48158453887 at exact head: dependency install, B2G-8.5 source suite (8 tests), inherited network UX and AdminEditors suites PASS; TypeScript/build still in progress at checkpoint. Prior run 48155821333 remains SUCCESS only for prior candidate 7a57d672.
- Current PR #25 OPEN/DRAFT/UNMERGED. B2G-8.5 remains IN PROGRESS / NOT SEALED. Rendered contrast, Android/browser installability, 200% zoom/reflow, keyboard/focus, TalkBack/desktop screen reader, network/storage/service-worker lifecycle, push/deep-link and no-JS manual checks remain NOT RUN. No merge/deployment/production/DB/auth/secrets/billing changes. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.
- Full report: session-reports/SESSION-2026-12-09-373-senior-B2G8-5-nontext-contrast-remediation.md.

### Session 373 final exact-head validation

Actions run [48158453887](https://github.com/eduapexia-hub/apexia/actions/runs/48158453887) completed SUCCESS at exact application candidate e7b5b53f8c6a7900fc6d0724ec75482529a738e1. Locked dependency installation, eight B2G-8.5 source tests, inherited B2G-8.4 network UX and AdminEditors suites, TypeScript, production build and repository assertions all passed. The cancelled intermediate run 48158387324 is not evidence. PR #25 current head 4432875a631a8f1c1e2153e8a55b44de25772029 is six commits ahead; GitHub compare confirms only project-control/session-report files changed after the tested candidate. Manual/device/rendered accessibility/installability/network/storage/push/no-JS gates remain NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; PR #25 OPEN/DRAFT/UNMERGED; no merge/deployment. See Session 373 report.


## Senior Session 374 — B2G-8.5 exact-head CI closure (2026-12-09)

**B2G-8.5 automated source/build gate: PASS** at exact application candidate `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`, Actions run [48158453887](https://github.com/eduapexia-hub/apexia/actions/runs/48158453887) SUCCESS. Locked dependency install, eight 8.5 source assertions, inherited B2G-8.4 network UX and AdminEditors suites, TypeScript, production build and repository assertions all passed. PR #25 current head `b4b39d701b7df2daaf3e37b0e8250cb78aeb6c5d` is 12 commits ahead; compare confirms only project-control/session-report/work-register files changed after tested candidate, so source/test/package/workflow remain exact-tested.

Cloudflare preview bot reports successful branch preview for latest b4b39d7; preview does not establish production deployment or rendered accessibility. All physical-device/browser installability, standalone launch, rendered responsive/200% zoom/safe-area, keyboard/focus, TalkBack/desktop screen reader, rendered contrast, network/API failure/reconnect/retry, storage lifecycle, service-worker multi-tab, push/deep-link and no-JS gates remain NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. See Session 374 report.


## Senior Session 375 — B2G-8.5 source/manual gate reconciliation (2026-12-09)

Source review reconciled Session 356's stale findings with current PWA source and eight B2G-8.5 tests: offline status live-region semantics, install prompt wrapping/safe-area/touch targets, foreground/control border color assertions, global visible focus outline and reduced-motion override assertions now exist. All are source-level evidence only. Exact CI run 48158453887 remains SUCCESS at tested app SHA e7b5b53f8c6a7900fc6d0724ec75482529a738e1; PR head changes since that SHA are project-control/report only.

Actual Android/browser installability and standalone lifecycle, rendered narrow/landscape/large text/200% zoom/safe-area, fixed notice stacking/focus visibility, TalkBack/desktop screen reader, computed contrast, network/API failure/reconnect/retry/input preservation, storage pressure/clear/reinstall, worker multi-tab lifecycle, push/deep-link and no-JS route tests remain NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8 NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. See Session 375.


## Senior Session 376 — B2G-8.5 lifecycle stacking review (2026-12-09)

PR #25 remains OPEN/DRAFT/UNMERGED at head `8d287971f694c69c2e5bd529d8ee0e2ab8f76aca`. Exact source/build candidate `e7b5b53f8c6a7900fc6d0724ec75482529a738e1`, Actions run 48158453887 SUCCESS; compare confirms only docs/control/report/work-register changes since tested candidate. A fresh source review flags potential overlap/obscuration from fixed top offsets for multiple variable-height PWA status banners (8/64/120px); requires real narrow/200% zoom browser execution, not source-only conclusion. All manual device/browser/rendered/assistive-tech/network/storage/worker/push/no-JS gates remain NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8 NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. See Session 376 report.


## Senior Session 377 — B2G-8.5 status-stack source remediation (2026-12-09)

Latest app source change removes fixed 8/64/120px PWA status-notice offsets and consolidates messages in a measured ResizeObserver vertical stack; messages wrap at viewport boundaries and install pill shifts below the measured stack. Ninth source regression added; PR workflow base trigger corrected. Exact Actions run 48231321251 at SHA dffc36bab1f71d913bfae869a93b2036da72b440 PENDING at checkpoint, not PASS. Prior successful run 48158453887 is old-source evidence only. All real device/browser/rendered accessibility/installability/network/storage/worker/push/no-JS tests remain NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8 NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible. See Session 377 report.


## Senior Session 378 — B2G-8.5 prompt bound and CI status (2026-12-09)

Follow-up source change bounds install prompt content height/max-height and adds internal overflow when it is shifted below measured status notices; source assertion added. PR #25 latest observed head `a76d588648c43c80849f8ea5f5d27226301ef4fe`, OPEN/DRAFT/UNMERGED. Run 48231321251 remains pending with no job results for earlier candidate; no exact latest-head Actions run surfaced. New source/test/build gate NOT VERIFIED. Manual device/browser/rendered/assistive-tech/network/storage/worker/push/no-JS acceptance NOT RUN. B2G-8.5 IN PROGRESS / NOT SEALED; B2G-8 NOT SEALED; B2-F G-11 deferred; M5 not accepted; M6 ineligible. See Session 378 report.

## Current verified checkpoint — Senior Session 392 (2026-12-09)

- **B2G-9.0: SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-031).** Session 391 inventory accepted: 732 sitemap URLs (688 Jobs exact generated-route match; 44 app exact allowlist match), 0 duplicates; search 662 rows / 659 distinct URLs / 0 missing targets; 38 app source entries; 38 Life Engine routes; 40 components; 22 state/persistence surfaces; 16 findings. All surfaces assigned Senior B2G-9.4 test owners.
- Qualifications remain NOT RUN / OPEN: per-path Next export artifact not retained; no 9.0 tests; no browser/HTTP/device/accessibility/privacy/security runtime checks; TestPlayer autosave truthfulness; onboarding IP lookup privacy; admin PIN authorization boundary; push retention/unsubscribe/account association; independent review unavailable.
- **B2G-9.1 RELEASED / IN PROGRESS** as the next sequential milestone. Scope: reconcile authority identity, conducting body, employer, post, exam family, recruitment cycle, stage, syllabus and notice relationships. Keep legacy compatibility edges distinct; do not infer vacancy-post joins or authority roles; document withheld/ambiguous relations and denominators.
- PR #27 remains OPEN/DRAFT/UNMERGED and is the B2G-9.0 evidence branch; no merge was performed.
- B2G-8.6 remains SEALED WITH QUALIFICATIONS (D-B2G-030); B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Session 392 did not execute app tests, Actions, deployment, DB operations, external runtime checks or billing actions. No independent reviewer was available.

## Current verified checkpoint — Senior Session 393 (2026-12-09)

- **B2G-9.0: SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-031)** on PR #27. Session 391 inventory and six evidence artifacts retained; qualifications remain active.
- **B2G-9.1: IN PROGRESS** on isolated branch `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, draft PR #28 stacked on PR #27. Session 393 read-only baseline: 268 authorities / 268 unique slugs; 35 exam families / 35 unique slugs; 348 posts / 348 unique slugs; authority_post 380; exam_post 145; exam_authority 59; exam_cycles 0; exam_cycle_authority 0; vacancy_post 0; notice_vacancy 7.
- B2G-9.1 is not yet accepted. Next: row-level reconciliation of 59 exam_authority edges against F07 ledger and primary-source cycle evidence; keep legacy relations distinct; no unsupported identity merges or inferred vacancy-post/authority-role edges.
- PR #27 remains OPEN/DRAFT/UNMERGED. PR #28 is OPEN/DRAFT/UNMERGED. No merge, deployment, Actions run, DB write, schema change or billing action.
- B2G-8.6 remains SEALED WITH QUALIFICATIONS; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## Current verified checkpoint — Senior Session 409 (2026-12-09)

- **B2G-9.0 remains SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-031). B2G-9.1 remains IN PROGRESS / NOT ACCEPTED** on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28 OPEN / DRAFT / UNMERGED.
- Session 409 re-opened first-party Calcutta High Court Appellate Side 2024 LDA and PA/Stenographer notices, and City Civil Court Employment Notification 01-2024 plus its follow-up. It confirms that High Court establishment recruitment is distinct from City Civil Court Judgeship recruitment; a High Court-hosted district notice does not make the High Court the recruiting authority. Formflix is supported only for the exact High Court LDA notice; City Civil Court names its own application portal.
- F07 ledger now has 59 rows / 76 columns. Session 409 appended four evidence fields and annotated #15–22; 51 rows not reverified in this session. Existing cycle-binding states and IDs were preserved; no canonical IDs/relations were created. Exact-cycle-unbound denominator remains unchanged.
- Next: continue remaining F07 edge review; then reconcile 380 authority-post and 145 exam-post relations, inspect notice-vacancy lineage, and prepare deterministic integrity assertions and consolidated exit evidence. Do not infer vacancy-post edges or authority roles.
- No app/DB/schema changes, tests/Actions/build/runtime, deployment, billing, merge or PR closure. B2-F G-11 remains DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


## Current verified checkpoint — Senior Session 410 (2026-12-09)

- **B2G-9.1 remains IN PROGRESS / NOT ACCEPTED** on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28 draft/unmerged. B2G-9.0 remains owner-accepted sealed with qualifications.
- Session 410 reverified F07 edge #27 using WBPRB's official 2023 Warder/Female Warder recruitment page and applicant information plus its 2020 notice for the separate 2019 Warder/Female Warder recruitment. The two are distinct cycles. WBPRB is the conducting/selection body; the named Correctional Administration/Correctional Services department is not WBPRB. Exact 2023 appointing authority remains unresolved under Schedule-I reference.
- F07 ledger: 59 rows / 80 columns. Session 410 appended four fields and annotated #27 only; 58 rows not reverified in this session. No canonical cycle IDs or relation mutations.
- Session 409 court pass annotated #15–22; Session 410 annotated #27. Continue remaining F07 evidence review, then 380 authority-post / 145 exam-post inventories, notice-vacancy lineage and deterministic integrity checks. B2-F G-11 remains DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- No app/DB/schema changes, tests/Actions/build/runtime, deployment, billing, merge or PR closure.


## Current verified checkpoint — Senior Session 411 (2026-12-09)

- **B2G-9.1 remains IN PROGRESS / NOT ACCEPTED** on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28 OPEN / DRAFT / UNMERGED. B2G-9.0 remains owner-accepted sealed with qualifications.
- Session 411 reverified PSC F07 edges #1 Audit & Accounts, #3 Clerkship, #28 Judicial Service and #55 WBCS. Official notices distinguish Audit & Accounts 2019/2020/2023/2024, Clerkship 2019/2023, Judicial Service 2022/2024, and WBCS 2023/2024. PSC is selection/conducting body, not employer; services/cadres and employing departments vary by examination/post.
- F07 ledger: 59 rows / 84 columns. Session 411 annotated four edges; 55 rows not reverified in this session. No canonical cycle or relationship IDs changed. Exact-cycle-unbound dispositions remain unchanged.
- Next: continue F07 edge review (municipal, police, HRB, primary TET, power-sector, SAE/MVI and other unresolved edges); then reconcile 380 authority-post and 145 exam-post relations, notice-vacancy lineage and deterministic integrity checks. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- No app/DB/schema changes, tests/Actions/build/runtime, deployment, billing, merge or PR closure.


## Current verified checkpoint — Senior Session 412 (2026-12-09)

- **B2G-9.1 remains IN PROGRESS / NOT ACCEPTED** on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28 OPEN / DRAFT / UNMERGED.
- Session 412 annotated F07 edge #38 (MVI → PSC). PSC notices distinguish MVI (Non-Technical) Advt 21/2018 and 32/2019, MVI (Non-Technical) 17/2024, and MVI (Technical) 18/2024. Later court-compliance recommendations for 21/2018 remain downstream lifecycle events, not new cycles. PSC conducts selection; Transport Department is the named department. No canonical cycle ID created.
- F07 ledger: 59 rows / 88 columns; Session 412 annotated #38 only. Sessions 409, 410, 411 annotated #15–22, #27, #1/#3/#28/#55 respectively. Existing cycle-unbound states remain unchanged.
- Continue F07 board/municipal/police/Primary TET/power-sector/SAE and other unresolved rows; then 380 authority-post and 145 exam-post relation inventories, notice-vacancy lineage and deterministic exit checks. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- No app/DB/schema changes, tests/Actions/build/runtime, deployment, billing, merge or PR closure.


## Current verified checkpoint — Senior Session 426 (2026-12-09)

- **B2G-9.1 remains IN PROGRESS / NOT SEALED.** PR #28 remains OPEN / DRAFT / UNMERGED on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`; base is the B2G-9.0 evidence branch. Session-start exact head: `49a4040ef8fa548edf14d7ef820f2c9b670d15da`.
- Exact-head GitHub Actions workflow `B2G-9.1 reconciliation integrity`, run **48262509904**, completed SUCCESS at that SHA. This proves read-only source snapshot and audit-artifact integrity only; it does not prove full semantic acceptance or PDF custody.
- Session 425 evidence rechecked: semantic ledger 525x28; LOW review/disposition 147/147; lexical-only review/disposition 95/95; F07 59x132; 41/59 uniquely annotated; 37 exact-cycle gaps mapped in 37x12 candidate ledger; role proposal 59x18 with 35 OWNER_DECISION_READY / 24 HOLD_SOURCE_OR_IDENTITY_GAP, all PROPOSED_NOT_APPLIED.
- Canonical relations remain unchanged: exam_cycles=0, exam_cycle_authority=0, vacancy_post=0. Seven notice-vacancy metadata rows pass; original PDF bodies/hashes remain unverified. Partial/unresolved semantic rows remain open.
- Session 426 report: `docs/project-control/session-reports/SESSION-2026-12-09-426-senior-B2G9-1-exact-head-integrity-and-closure-plan.md`.
- Next: build exact before/after canonical diff and consumer-impact map for 35 ready rows; preserve 24 held rows; seek explicit owner approval before any canonical mutation; recover original notice/PDF evidence; prepare independent-review packet. User's volunteered second review is not a blocker to non-destructive technical preparation.
- No canonical JSON/identity/role/alias/cycle mutation, DB/schema/auth/RLS/secrets change, merge, deployment, paid service or billing. B2-F G-11 remains DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2G-9.2 unreleased.


## Current verified checkpoint — Senior Session 427 (2026-12-09)

- **Owner approval D-B2G-032 recorded:** the project owner approved the bounded 35-row F07 OWNER_DECISION_READY set from the Session 425 packet. The 24 HOLD_SOURCE_OR_IDENTITY_GAP rows remain excluded.
- Session 427 created `docs/b2g/B2G-9.1_APPROVED_35_ROW_IMPLEMENTATION_DISPOSITION_SESSION427_2026-12-09.csv` (35 one-to-one row dispositions) and the Session 427 report.
- Consumer/contract review confirms the additive `exam_cycles[]` / `exam_cycle_authority[]` model is supported by `exam-contract.mjs`, `build.mjs`, and B2G-1 validators. Verified public roles require exact first-party HTTPS evidence, primary_exact grade, verified cycle, and scope note.
- **Compatibility invariant:** keep all 59 legacy `exam_authority` rows and all 35 `exams.authority_slugs` values unchanged/in exact parity. Legacy `conducting` remains unverified compatibility data. No v1 deletion or rewrite in this additive migration.
- Source mismatches/qualifications isolated: F07 #9 Food SI 2022 scope is paired with an ICDS 2019 locator; #32 Misc Services 2024 lacks its own locator; #43 WBSEDCL 2017 must remain distinct from WBSETCL 2026; #11 forest post/service scope partial; #51/#58 historical WBSSC 2016 original notices not recovered; #7 Fire Operator original advertisement custody remains qualified; #38 MVI is limited to Non-Technical 2018.
- No canonical JSON or app code changed in Session 427. Next: complete exact stable cycle-ID / role-edge diff and alias crosswalk; add adversarial regression fixtures; apply only evidence-supported additive records; run focused B2G-1 contract, full data-foundation, CSV parity, build and B2G-9.1 integrity at exact HEAD.
- PR #28 remains OPEN / DRAFT / UNMERGED. B2G-9.1 remains IN PROGRESS / NOT SEALED. Seven original vacancy PDF bodies/hashes and independent review remain open. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


## Current verified checkpoint — Senior Session 428 (2026-12-09)

- **Owner decision D-B2G-032 applied:** the bounded 35 F07 OWNER_DECISION_READY rows are approved; the 24 held rows remain excluded.
- Additive canonical migration in `public/data/jobs/relations.json`: **27 exam_cycles, 27 exam_cycle_authority edges, 2 authority_aliases**. Of the 27 cycle-role edges, **20 are verified** under the exact-primary HTTPS threshold and **7 remain review_required**. No unverified role is counted as public verified.
- Legacy compatibility preserved exactly against Session 425 baseline: all 59 `exam_authority` rows and all 35 `exams.authority_slugs` values unchanged and in parity. Legacy `conducting` remains unverified compatibility data. `vacancy_post=0`.
- Current disposition of the 37 historical exact-cycle gaps: **16/37 now have cycle records/role edges; 21/37 remain open**. Four additional role edges outside that historical gap denominator are included in the 27 total.
- PSC alias `wbpsc.gov.in` → `psc-wb-gov-in` verified; WBSSC old host → current Commission remains review_required. DLSA/WBSLSA and WBERC contradicted associations receive no positive cycle-role edge. Formflix is application_portal only for High Court LDA 2024.
- Session 428 exact validation run 48265571977 SUCCESS at `ee8a510b514bfc9084beb830d233cfcdc6538038`: focused cycle contract PASS; B2G-1 validator 24 checks PASS / 6 warnings / 0 failures; B2G-9.1 integrity PASS; Jobs build 688 pages / 732 sitemap URLs PASS. Warnings retained for six exam-family semantic reviews (`sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, `forest-service`).
- Follow-up current 37-edge gap disposition CSV and its validator assertion were committed after that successful run; exact-head CI for the latest commit is still required before claiming that new assertion PASS.
- Seven original vacancy PDF bodies/hashes remain unverified; independent owner review not yet performed; semantic triage remains partially unresolved despite 147/147 LOW and 95/95 lexical-only review coverage.
- Session 428 report: `docs/project-control/session-reports/SESSION-2026-12-09-428-senior-B2G9-1-additive-cycle-authority-migration-and-ci.md`.
- PR #28 remains OPEN / DRAFT / UNMERGED. B2G-9.1 remains IN PROGRESS / NOT SEALED. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2G-9.2 unreleased.


## Current verified checkpoint — Senior Session 428 exact-head closeout (2026-12-09)

- Latest PR #28 head at validation: `53f0c0e55ee65dd5e005cedff795602a63a2859e`; GitHub Actions run **48266148423 SUCCESS**.
- Exact-head gates: focused B2G-1 cycle-authority contract PASS; B2G-1 data foundation **24 checks PASS / 6 warnings / 0 failures**; B2G-9.1 source snapshot, legacy parity, approved manifest and current 37-edge gap disposition PASS; Jobs static build **688 pages / 732 sitemap URLs PASS**.
- Current F07 gap assertion passes: 16/37 historical exact-cycle gaps have cycle records/role edges; 21/37 remain open. No denominator relaxation.
- Canonical additive migration remains 27 cycles / 27 role edges / 2 aliases; 20 verified / 7 review_required. All 59 legacy exam_authority edges and 35 exams.authority_slugs values remain exact against baseline; vacancy_post=0.
- Earlier run 48265923699 failed on a validator declaration-order ReferenceError; fixed without changing expected data/counts. Exact-head run 48266148423 confirms the corrected validator passes.
- B2G-9.1 remains IN PROGRESS / NOT SEALED: 18 cycle gaps, three contradicted/no-positive-role dispositions, seven original vacancy PDF bodies/hashes, residual semantic review and independent owner review remain open.


## Current verified checkpoint — Senior Session 429 (2026-12-09)

- Session 429 recovered first-party sources for seven held F07 edges (#1, #15, #17, #19, #21, #41, #50) and prepared `docs/b2g/B2G-9.1_HELD_ROW_OWNER_DECISION_PACKET_SESSION429_2026-12-09.md` plus a 16-row source-recovery CSV. These held rows were NOT added to canonical JSON.
- Within the historical 37-edge cycle-gap denominator: 16 have cycle records/role edges; 3 are contradicted with no positive role (#5, #40, #42); 6 are source-ready held edges awaiting owner decision (#1, #15, #17, #19, #21, #50); 12 remain evidence-open. F07 #41 is an additional source-ready held edge outside the 37-row denominator.
- GitHub Actions push run 48267265734 and PR run **48267282430** SUCCESS on source/test revision `9af5298033739fd747d5eaca9ea9bc96f89e4732`: focused cycle contract PASS; B2G-1 data foundation 24 checks PASS / 6 warnings / 0 failures; B2G-9.1 integrity PASS; Jobs build 688 pages / 732 sitemap URLs PASS.
- The tested source revision is `9af5298033739fd747d5eaca9ea9bc96f89e4732`; subsequent branch commits in this handover sequence are documentation-only (compare shows no application/data/test files changed).
- The seven additional held edges require a separate explicit owner decision. Bankura and Murshidabad Judgeship authority entities are missing and must not be substituted with the High Court or district administration.
- B2G-9.1 remains IN PROGRESS / NOT SEALED: 12 evidence-open cycle gaps, 7 original vacancy PDF bodies/hashes, residual semantic review and independent owner review remain open. B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


## Current verified checkpoint — Senior Session 430 (2026-12-09)

- B2G-9.1 remains **IN PROGRESS / NOT SEALED** on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`; PR #28 remains OPEN / DRAFT / UNMERGED per latest recorded metadata. Current branch HEAD: `524d310dc349da1c8b9a035061283729aa43393c`.
- Latest successful PR workflow run **48267282430** tested source revision `9af5298033739fd747d5eaca9ea9bc96f89e4732` through merge ref `de8174a1dcbcc1efae665313a800e5324c1329ce`. Compare to current branch HEAD: 4 commits ahead / 0 behind; only CURRENT_STATE and Session 429 report documentation changed. Application/data/test/workflow source is unchanged.
- Exact gates: focused cycle contract PASS; B2G-1 validator 24 PASS / 6 warnings / 0 failures; B2G-9.1 reconciliation integrity PASS; Jobs build 688 pages / 732 sitemap URLs PASS.
- D-B2G-032 remains limited to 35 approved rows. Additive canonical data: 27 cycles / 27 role edges / 2 aliases; 20 verified / 7 review_required. Legacy 59 exam_authority rows and 35 exams.authority_slugs values remain exact; vacancy_post=0.
- F07 historical 37-gap disposition: 16 cycle-bound; 12 evidence-open; six source-ready held within denominator; three contradicted with no positive role. F07 #41 is one additional source-ready held candidate outside the 37 denominator. The seven source-recovered held candidates remain excluded; no scope expansion.
- Seven original notice PDF bodies/hashes remain unverified; retrieval attempts failed at web CDN access and runtime DNS. Six B2G-1 warnings remain, including six PSC exam-family semantic reviews, 35/35 exam source_url gaps, 336/348 post source_url gaps and compatibility-only legacy role edges.
- Owner second review packet updated; no owner review outcome recorded. B2G-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2G-9.2 unreleased. See Session 430 report.



## Current verified checkpoint — Senior Session 431 (2026-12-09)

- PR #28 remains OPEN / DRAFT / UNMERGED on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`. Current branch HEAD at handover: `f60b7c9965e20800c312d8461c915b3e204b949e`.
- Latest tested source revision `9af5298033739fd747d5eaca9ea9bc96f89e4732`; compare confirms later commits are documentation-only, with no application/data/test/workflow changes.
- Exact push run 48267265734 and PR run 48267282430 SUCCESS. Gates: focused cycle contract PASS; B2G-1 data foundation 24 checks PASS / 6 warnings / 0 failures; B2G-9.1 integrity PASS; Jobs build 688 pages / 732 sitemap URLs PASS.
- D-B2G-032 remains exactly 35 approved F07 rows. Canonical additive model: 27 cycles / 27 cycle-role edges / 2 aliases; 20 verified / 7 review_required. Legacy 59 exam_authority edges and 35 exams.authority_slugs values remain exact; vacancy_post=0.
- Historical 37-edge gap disposition: 16 cycle-bound; 3 contradicted/no-positive-role; 6 source-ready held awaiting owner decision (#1,#15,#17,#19,#21,#50); 12 evidence-open. #41 is one additional source-ready held edge outside the 37-row denominator. Seven held candidates remain unapplied; Bankura and Murshidabad Judgeship entities require explicit approval.
- Seven original vacancy PDF bodies/hashes remain unverified. Six exam-family semantic warnings and broader source provenance gaps remain. Owner independent second review has not yet been recorded.
- Session 431 report: `docs/project-control/session-reports/SESSION-2026-12-09-431-senior-B2G9-1-latest-branch-and-owner-decision-handover.md`.
- **B2G-9.1 remains IN PROGRESS / NOT SEALED.** B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2G-9.2 unreleased.


## Current verified checkpoint — Senior Session 439 (2026-12-10)

- **B2G-9.1: OWNER-ACCEPTED — SEALED WITH QUALIFICATIONS.** Owner explicitly approved the external independent senior review exception and qualified closure in Session 439. This is an owner waiver/exception, not an external independent review; Session 432 owner review input remains recorded.
- PR #28 remains OPEN / DRAFT / UNMERGED. Session 438 exact candidate `e19c0f777930ad6470105f1122e00e99262147f9` passed push run 48378119192 and PR run 48378135847: cycle-authority contract, B2G-1 24 checks / 6 documented warnings / 0 failures, B2G-9.1 integrity, Jobs build 688 pages / 732 sitemap URLs.
- Canonical additive data 27 cycles / 27 cycle-role edges / 2 aliases; 20 verified / 7 review_required. Legacy 59 exam_authority and 35 exams.authority_slugs values exact; vacancy_post=0.
- F07 37 denominator: 16 cycle-bound, 9 evidence-open, 9 source-ready held, 3 contradicted/no-positive-role. #41 remains held outside denominator. Seven PDF body/hash custody gaps and residual semantic/source qualifications remain. PSC #48 proposal and #37/#57 remain unapplied; no held rows or new scope approved.
- **Next: B2G-9.2 truthfulness audit**, sequentially. Do not loop/reopen 9.1 absent demonstrable regression or separately approved narrow correction.
- **B2G-8.3 remains IN PROGRESS / NOT SEALED** on PR #29: code candidate 68f777ae passed runs 48375001284/48375020039 (17/17 cache integration, 7/7 worker safety, inherited 8.4 28/28, AdminEditors 16/16, 8.5 source regression 10/10, TS/build/artifact gates). Remaining release-wide atomicity, quota eviction/retry, post-write read-back, physical device/browser, storage/compressed-size and production trust gates remain open. Keep UNSIGNED_NETWORK_ONLY.
- B2G-8.4/8.5/8.6 remain sealed and unchanged. B2-F G-11 DEFERRED. M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE. No production, secrets, DB, billing or merge action.
- Report: `docs/project-control/session-reports/SESSION-2026-12-10-439-senior-B2G9-1-owner-approved-qualified-seal-and-B2G83-continuation.md`.



## Current checkpoint — Senior Session 446 (2026-12-10)

**B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Owner approved removal of IP-derived city/region collection while retaining optional user-selected district. Session 446 removed the IPAPI request and `signup_city` / `signup_region` onboarding writes; added three guard assertions. Exact-branch source meta-check: **20/20 PASS**; package command registration confirmed. Repository Node guard, TypeScript/build, Actions, browser/device, deployed DB/RLS and production checks remain NOT RUN / UNVERIFIED.

- F9.3-001: SOURCE REMEDIATED; historical profile values, schema columns, other write paths and deployed behavior remain UNVERIFIED. No historical data/columns deleted.
- F9.3-002..004 remain open: client-side Admin PIN boundary; push unsubscribe UI/retention; privacy policy and data-rights workflow.
- F9.3-005 source copy correction retained; runtime validation remains open. F9.3-006/007 manual responsive/accessibility and deployed security/runtime gates NOT RUN.
- PR #30 remains OPEN/DRAFT/UNMERGED. No SQL/schema/auth/RLS/secrets/production/deployment/billing/merge/close action. B2-F G-11 deferred; M5 not accepted; M6 closed.
- Session report: `docs/project-control/session-reports/SESSION-2026-12-10-446-senior-B2G9-3-ip-derived-location-removal-and-source-guard.md`.


## Current checkpoint — Senior Session 447 (2026-12-10)

**B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Session 447 continued F9.3-002..004 with source-only corrections:
- F9.3-002: Admin PIN setup/unlock copy now identifies it as a browser-local convenience PIN, not a security boundary. Plaintext localStorage remains; OwnerGate/auth and server-side authorization were not changed or live-verified.
- F9.3-003: Global PushSetup now offers browser subscription management/removal. It calls existing endpoint+key-verified Edge Function unsubscribe first, then browser unsubscribe; offers re-registration. Current-browser UI source only; retention policy, pruning, account linkage, historical/stale rows and deployed behavior remain unverified.
- F9.3-004: Privacy policy no longer claims all local progress syncs to the account or that complete export/deletion is available through Dashboard/Settings. It accurately discloses the missing monitored data-rights channel and missing complete export/delete workflow. No channel or workflow was created.
- Exact fetched-source meta-check: **41/41 PASS** (39 repository guard assertions + two harness/command checks); guard console count is 37 and package command registration is present. This was not execution of the Node guard. TypeScript/build/Actions/browser/device/accessibility/live DB/RLS/function/production checks NOT RUN.
- No database/schema/auth/RLS/Edge Function/secrets/production/deployment/billing/merge/PR-close action. No retention period or historical deletion applied.
- F9.3-001 prospective source path remediated; historical values/columns and deployed/alternate paths unverified. F9.3-005 copy correction retained; runtime open. F9.3-006/007 manual and deployed acceptance NOT RUN.
- PR #30 remains OPEN/DRAFT/UNMERGED. B2-F G-11 deferred; M5 not accepted; M6 closed.
- Report: `session-reports/SESSION-2026-12-10-447-senior-B2G9-3-admin-pin-push-lifecycle-and-policy-corrections.md`.


## Current checkpoint — Senior Session 449 (2026-12-10)

**B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED.** Owner supplied `edu.apexia@gmail.com` as the proposed privacy/data-rights inbox and confirmed they will monitor it. Destination and primary-monitor responsibility are owner-confirmed, not independently verified. Mailbox access/delivery test, backup monitor, response targets/escalation, identity-verification procedure, restricted case register, complete data map and export/deletion fulfilment remain open. Keep the privacy-policy disclosure unchanged; do not publish the address as an operational channel yet.

Session 449 rechecked `push-lifeline` and Step 531 migration: endpoint+key-matched idempotent unsubscribe; no account ownership column in inspected migration; delivery modes disabled; push_log has no retention rule in inspected migration; rate-limit RPC implementation/backing-state lifecycle and full writer/deleter inventory remain unverified. GitHub indexed code search returned no indexed match for `consume_push_rate_limit`; this is not proof of absence. No deployed DB/function/mailbox query, tests, Actions, build, production or data changes.

Session 449 report: `docs/project-control/session-reports/SESSION-2026-12-10-449-senior-B2G9-3-owner-contact-confirmation-and-workflow-continuation.md`. Session 448 proposal updated with owner contact confirmation and operational gates. Push Option A remains recommended but not explicitly owner-selected. B2G-8.3 remains separately open; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


## Current checkpoint — Senior Session 450 (2026-12-10)

Session 450 traced `consume_push_rate_limit` to `supabase/migrations/20261129161814_r018_push_rate_limits_validation_20261129.sql`. That migration is explicitly **VALIDATION PROJECT ONLY**; its RPC deletes rate-limit buckets with `window_started_at` older than 24 hours when invoked. This is not push-subscription or push-log retention and is not proof of production deployment. The inspected push-lifeline function calls this RPC but does not write/prune push_log; Step 530 contains no push logic; a complete repository/deployed writer/deleter inventory remains open. No live DB queried.

Owner-supplied `edu.apexia@gmail.com` and owner-confirmed primary monitor remain recorded; mailbox test, backup monitor, response targets/escalation and secure fulfilment remain open. Privacy-policy disclosure unchanged; no public operational-channel claim. B2G-9.3 remains IN PROGRESS / NOT SEALED. See Session 450 report. PR #30 OPEN/DRAFT/UNMERGED; B2G-8.3 separate/open; G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED.


## Current checkpoint — Senior Session 451 (2026-12-10)

Owner confirms associates regularly monitor `edu.apexia@gmail.com` in the owner's absence. Record owner as primary monitor and associates as collective backup coverage; no individual backup named. Mailbox access/delivery test, response targets/escalation and secure request SOP remain open. Privacy policy unchanged until operational verification; no account export/delete capability claimed.

Session 451 expanded exact-branch push lifecycle/path inventory across push-lifeline, shared validation/test source, PushSetup, Step 531, R-018 validation-only migration, Contact/Privacy pages and recursive Git tree. No other tracked push/cleanup/cron path names identified in this bounded tree review, not proof of no external/deployed routines. Deno test source inspected but not run. Current-browser unsubscribe only; no stale registry, log, account-wide or auto-pruning implementation. No live DB/mailbox/provider/production query or changes. B2G-9.3 remains IN PROGRESS / NOT SEALED. See Session 451 report.


## Session 454 — extended lifecycle map (2026-12-10)

B2G-9.3 remains OPEN / NOT ACCEPTED / NOT SEALED. Session 454 expanded the source-level lifecycle map and acceptance ledger in `docs/b2g/B2G-9.3_EXTENDED_DATA_LIFECYCLE_MAP_AND_CLOSURE_LEDGER_SESSION454_2026-12-10.md`. Browser-local study data is spread across versioned/legacy localStorage keys and cannot be cleared remotely by account deletion; Supabase schema progress tables do not establish app writers/sync or deployed state; push registry lacks user linkage in inspected migration and no subscription/log retention policy is evidenced. Provider logs/backups, historical location data, deployed Auth/RLS and operational request fulfilment remain unverified. No retention duration or complete export/delete promise selected. Exact source only; runtime, Node/TS/build/tests/CI, device/a11y, deployed and mailbox checks NOT RUN. Report Session 454 indexed. PR #30 OPEN/DRAFT/UNMERGED. B2G-8.3 separately OPEN; B2-F G-11 deferred; M5 not accepted; M6 closed.


## Current checkpoint — Senior Session 456 (2026-12-10)

Session 456 expanded the B2G-9.3 source lifecycle map beyond the Session 454/455 study-store inventory. Newly identified browser-local records include voluntary ranking pilot and application answer/timestamp stores, last-visit timestamp, admin PIN/session unlock, site settings, PWA/push prompt dismissal and a short-lived public LiveBoard session cache. Admin Students provides a client-generated subset CSV of profile fields and still selects historical signup_city/signup_region columns; current onboarding no longer writes those columns, but historical rows remain uninspected. Email lifeline source writes recipient addresses into mail_log for test/instant/digest sends; retention/deletion was not found in the inspected function. Content-editor/feed-fetcher operational mutations are distinguished from student-account deletion. Exact-source review only; no live data/provider, tests, build, CI, browser/device/a11y or mailbox checks. See Session 456 report and addendum. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; PR #30 remains OPEN/DRAFT/UNMERGED; B2G-8.3 separately OPEN; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED.


## Current checkpoint — Senior Session 457 (2026-12-10)

Session 457 reconciled the Auth client and mail-log lifecycle source. Supabase client construction has no explicit auth storage/persistence/storage-key override; exact SDK defaults require pinned-version/browser verification. OwnerGate/lib/bridge provide magic-link sign-in, session/profile role read and ownerSignOut; sign-out is not Auth-user/account deletion. Generic dbDelete is row-level content/admin CRUD, not an account deletion workflow. Step 527 defines mail_log with recipient email/send metadata, RLS and no policies, intended service_role-only; mail-lifeline writes test/instant/digest rows without a visible prune/delete path. The schema-only reconstruction also emits broad anon/authenticated table grants for mail_log while RLS is enabled; this is a source ACL discrepancy requiring deployed read-only reconciliation, not proof of live access or deployment. No live Auth/DB/RLS/ACL/provider query or runtime test occurred. See Session 457 addendum/report. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Current checkpoint — Senior Session 458 (2026-12-10)

Applied a bounded source-level minimization to Admin Students: historical `signup_city` / `signup_region` fields are no longer selected, searched, displayed or exported; optional user-selected district remains. UI states historical values are not deleted. Added four guard assertions and updated output label to 61. Fetched-source meta-check 8/8 PASS; repository Node guard, TS/build/tests/Actions and browser/admin export runtime NOT RUN. No historical DB values/columns or provider data inspected/deleted. Admin Students remains a subset profile CSV, not full account export. See Session 458 report/addendum. B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.


## Current checkpoint — Senior Session 460 (2026-12-10)

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. On PR #30 branch `senior/b2g92-truthfulness-audit-2026-12-10`, mail-lifeline instant/digest sends now insert a pending log row, finalize to sent/failed after provider response, and conditionally reclaim failed rows for retry. Added pure lifecycle helpers, Deno tests and `test:b2g93-mail-lifecycle` npm command. Final application candidate before session-report documentation: `26b0d9d6cc267240a71e39693b1235f36688704a`; report/index commits follow. Exact-head Actions returned zero runs; Deno tests, Node guard, TS/build, full regression and deployed mail delivery NOT RUN. Cross-invocation daily-cap reservation, stale pending recovery, historical sent-row reconciliation, retention/provider logs and account-deletion propagation remain open. No production/database/ACL/RLS/deployment changes. See `session-reports/SESSION-2026-12-10-460-senior-B2G9-3-mail-lifeline-delivery-state-correction.md`. PR #30 OPEN/DRAFT/UNMERGED; B2G-8.3 separately OPEN; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

### Session 463 addendum — production migration registry

Further read-only reconciliation confirmed that the production database has no supabase_migrations schema and no supabase_migrations.schema_migrations table; Supabase list_migrations is empty. The repository has 13 SQL migration files. The B2F schema-only reconstruction expressly says it is not a historical migration chain, while the B2F security remediation explicitly says validation-only / not approved for production. This creates P1 F9.3-010: no authoritative migration ledger exists to prove which repository SQL files were applied. Establish a live schema/ACL/function baseline before preparing any production migration. No migration was applied.

### Session 463 addendum — mail_log table-level ACL nuance

Further read-only has_table_privilege checks confirm anon and authenticated have all seven privileges on public.mail_log, including TRUNCATE and REFERENCES. RLS with no policies default-denies normal row operations, but PostgreSQL documents that TRUNCATE and REFERENCES are not subject to RLS. No direct HTTP/PostgREST TRUNCATE path was demonstrated. Record P1 F9.3-011 and remove these unnecessary grants through a reviewed migration; no production ACL change was made.


## Latest continuation checkpoint — Senior Session 509 (16 December 2026)

- B2G-8.3 implementation work continues under D-B2G-033. PR #37 `senior/m5-b2g83-release-inventory-2026-12-16`, tested candidate `dd435620281bdb52e48d4a4f7740a3ddf4b81c1a`, based on PR #32 exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`; OPEN/DRAFT/UNMERGED.
- Added deterministic read-only public-resource inventory generator, eight tests, package command and workflow summary. Actions run 49658748160 completed SUCCESS 6/6; B2G-8.3 command 14/14 PASS.
- Workflow checkout/release SHA `0776457af7a36176b7ed9b2c7673d25265c561cc`: 795 public entries, raw 44,058,197 bytes, synthetic gzip estimate 6,724,728 bytes; classes: 4 control/navigation, 726 generated Jobs pages, 39 other public, 1 oversized blueprint, 16 public datasets, 9 static assets. 794 NOT_ADMITTED, 1 EXCLUDED, zero cache eligible. Digest `06d3e9498bb4f5bdc14c42a938be5c0013e28c0e80e2c95212fd632e638d18b3`.
- Measurements do not prove actual HTTP/CDN transfer, device storage, origin authenticity or cache safety. Worker stays fail-closed; no signing key/secret, cache write, production deployment or DB/data mutation. B2G-8.3 remains IN PROGRESS / NOT SEALED.
- PR #35/#36 are parallel M5 R10/WBMSC branches (Sessions507/508); PR #37 is B2G-8.3; PR #32 is parent. All PRs #32/#35/#36/#37 are OPEN/DRAFT/UNMERGED. M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
- Report: `docs/project-control/session-reports/SESSION-2026-12-16-509-senior-M5-B2G8-3-deterministic-resource-inventory.md`; technical record: `docs/b2g/B2G-8.3_RESOURCE_INVENTORY_GENERATOR_SESSION509_2026-12-16.md`.


## Latest continuation checkpoint — Senior Session 510 (16 December 2026)

PR #37 remains OPEN / DRAFT / UNMERGED on `senior/m5-b2g83-release-inventory-2026-12-16`, based on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. Application/test candidate `6e973aa5cae453e6f4b3a1bda2cd46c1c7a02d2f`; exact integrated Actions [49662184232](https://github.com/eduapexia-hub/apexia/actions/runs/49662184232) SUCCESS 6/6.

Session510 found and corrected the omitted nested Life Engine worker. Source generator now emits a bounded `apexia-life-*` cache-retirement shim; the browser client registers the root worker and asks any legacy narrow-scope registration to update. New tests verify exact owned-cache cleanup and fail-closed behavior on deletion failure; inventory and legacy offline contract updated. This is source/CI evidence only; no deployed worker/cache behavior is claimed.

Exact run results: M5 Python 294/294; M3 Life Engine 189/189; B2G-8.3 17/17; all integrated workflow jobs passed. Inventory workflow release SHA `778c5ba61f550df1cafea1adb964a7d4821f2b30`, digest `70512ec85b36f4140dea31432bdb4a2ed024092c38488cb3e1acbfbdc5a23e56`; 795 entries, 44,057,110 decoded bytes, 6,724,520 synthetic gzip estimate; classes CONTROL 5 / JOBS pages 726 / other public 38 / oversized blueprint 1 / datasets 16 / static assets 9; 794 NOT_ADMITTED, 1 EXCLUDED, zero admitted.

B2G-8.3 remains IN PROGRESS / NOT SEALED: trust-root/key custody, semantic resource allowlist/freshness/schema, actual HTTP transfer and device-storage measurements, staged atomic commit/recovery/quota/rollback, and browser/Android runtime remain open. D-B2G-033 authorizes development; production cache activation/deployment needs separate explicit approval. PRs #32/#35/#36/#37 remain draft and unmerged. M5 NOT ACCEPTED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE. Next action: develop the resource-level admission/freshness/provenance model while retaining zero cache admissions. See Session510 report and technical addendum.


## Session 511 continuation checkpoint — B2G-8.3 resource policy overlay (16 December 2026)

- Continued PR #37 from starting head 6135886fe2bdfcfdfcb6934c2ee89b146858955f; branch senior/m5-b2g83-release-inventory-2026-12-16; parent/base PR #32 head 0dcd939d3db6d1c286cfcd75b111690963c330db. PR #37 remains OPEN/DRAFT/UNMERGED; PRs #32/#35/#36 and their stack relationships remain unchanged.
- Added a deterministic, read-only per-resource policy overlay and ten focused tests. It distinguishes network-only official notices/vacancies/feed, composite search indexes, nine public corpus exports, Life catalogue, versioned brand/code assets, generated route HTML, controls, the oversized blueprint and unknown future paths.
- Official notices/vacancies and RSS remain NETWORK_ONLY with zero stale allowance. Search-index outputs remain review-only because they mix data classes. Public corpus/CSV exports remain REVIEW_REQUIRED with no assigned freshness; JSON/CSV generation parity and producer lineage remain unproven. Brand assets retain 8.1's 30-day/30-day contract but require versioned URLs/trusted manifest; code assets require immutable content-hashed URLs. Current URLs are not admitted.
- Policy module hard-rejects mutable/admitted inventories, validates digest and sourcePath/urlPath identity, and produces a review-only policy digest. It is not imported by the service worker. Local focused tests 10/10 PASS; integrated exact-head CI pending at initial publication.
- No worker/runtime/data/DB/Auth/RLS/secrets/signing-key/cache/deployment changes. Cache admission remains zero. Trust root, source/generation/schema validation, real HTTP/device budgets, staged recovery/rollback/quota and browser/Android runtime gates remain open.
- B2G-8.3 IN PROGRESS / NOT SEALED; M5 NOT ACCEPTED; B2-F G-11 DEFERRED / OPEN / NOT SEALED; M6 CLOSED / NOT ELIGIBLE. Report: docs/project-control/session-reports/SESSION-2026-12-16-511-senior-M5-B2G8-3-resource-policy-review.md. Technical record: docs/b2g/B2G-8.3_RESOURCE_POLICY_REVIEW_SESSION511_2026-12-16.md. Next: exact producer/source-input/generation-lineage matrix for corpus, composite search and Life catalogue.


## Session 511/512 final validation and source-lineage checkpoint — 16 December 2026

- PR #37 CI-tested head 11c97abd7abaeb383e575fbcc74f1a39e7f819fb; base 0dcd939d3db6d1c286cfcd75b111690963c330db; OPEN / DRAFT / UNMERGED. [Run #377](https://github.com/eduapexia-hub/apexia/actions/runs/49768098124): SUCCESS, 6/6 jobs.
- M5 Python readers/offline contracts 294/294; B2G-8.3 worker+policy 27/27; read-only JSON-to-CSV projections 5/5 byte-identical. B2G-1 snapshot manifest 10 exact blob hashes, but atomic generation is explicitly NOT proven.
- Inventory: 795 entries, 794 NOT_ADMITTED, 1 EXCLUDED, zero admitted. Policy: 58 REVIEW_REQUIRED, 4 NETWORK_ONLY, 726 NETWORK_ONLY_ROUTE_RESPONSE, 6 CONTROL_ONLY, 1 EXCLUDED; zero admitted and no service-worker consumption.
- Session512 producer matrix records exact source blobs and generator relationships. No shared immutable generation ID binds all source datasets/derived outputs.
- Owner blocker: historical F1/RL1 says 27 UNTRACED posts internal-only; M4 R9 restored them publicly under an AGENT DECISION and says cited AD-FX17-2 is absent from repository/history. Current relations metadata confirms 348 are public. No source data changed; explicit owner disposition needed before offline review of these records/composites.
- Legacy search-index file (658) differs from active search.json (662); current client consumes the latter. Legacy lifecycle unresolved, retained as review-required.
- Next: deterministic unsigned/read-only lineage manifest, never a trust root and never worker-consumed. Independently anchored trust, real HTTP/device budget, atomic recovery/rollback/quota, browser/Android lifecycle remain open. M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; B2-F G-11 DEFERRED; M6 CLOSED.


## Session 513 — B2G-8.3 lineage manifest exact-head checkpoint (16 December 2026)

- PR #37 tested code head 0b494c0dd2d1d344a3425456d86a2528a1aa8bdf; run #381 SUCCESS 6/6: https://github.com/eduapexia-hub/apexia/actions/runs/49769810787.
- M5 Python 294/294; B2G-8.3 worker+policy+lineage suite 31/31; CSV projection parity 5/5 byte-identical.
- Unsigned lineage manifest digest abd7be3f98455510bc8019c9622093cbe37277a1f8bffecc32714469af2ffe10; 30 artifacts / 6 source snapshots / 4 workstreams / 1 unmapped legacy search-index / 1 owner-disposition issue. It is review-only, not a trust root, not worker-consumed and authorizes zero cache use.
- Inventory/policy: 795 resources; 794 NOT_ADMITTED, 1 EXCLUDED; 0 admitted. Policy dispositions: 58 REVIEW_REQUIRED, 4 NETWORK_ONLY, 726 NETWORK_ONLY_ROUTE_RESPONSE, 6 CONTROL_ONLY, 1 EXCLUDED.
- Owner blocker: RL1/R9 disagreement over 27 UNTRACED posts; approval evidence cited by R9 is absent from repository/history. No data changed; owner decision is required before offline review of those rows or composites.
- Source DB snapshot/common atomic generation ID, independent trust root, HTTP/device measurements, staging/rollback/quota/concurrency and deployed browser/Android lifecycle remain open. M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; M6 CLOSED.

## Session 514 — B2G-8.3 metadata-only lineage exact-head checkpoint (16 December 2026)

- PR #37 branch head `395bbf4d6965fa4539b1cedbc2e781dec5cf9400`; PR merge/test tree `2e05530f7d1e2c2800a75c9a900f7052fd9b0724`; [Actions run #386](https://github.com/eduapexia-hub/apexia/actions/runs/49771326227) SUCCESS 6/6.
- B2G-8.3 suite 32/32; M5 Python 294/294; Life Engine 189/189; CSV parity 5/5. Public-resource inventory 795; 794 NOT_ADMITTED; 1 EXCLUDED; 0 admitted.
- Session514 supersedes Session513's content-reading manifest with exact-release Git tree/blob metadata only. Full artifact ID 16986485535; 43 Git objects, 6 source snapshots, 4 workstreams, 1 unmapped legacy search-index and 1 owner-disposition observation. Digest fc340f99947e6dce3a6c6ed594e64c9b9fb2268d5aa5c5478ae55ce5719b002e independently recomputed.
- No source/output blob contents were read or parsed. Manifest is unsigned, not a trust root, not worker-consumed and authorizes zero cache admission.
- Owner decision remains required before semantic review of 27 RL1/R9-disputed posts or composites. Legacy search-index lifecycle, source DB snapshot/common generation, independent trust, actual HTTP/device budget, atomic recovery/rollback/quota/concurrency and deployed browser/Android lifecycle remain open. Sitemap/page-tree lineage is explicitly outside this dataset manifest's scope.
- PR #37 remains OPEN/DRAFT/UNMERGED on its existing PR #32 base. PR #35 R10 and PR #36 WBMSC remain separate; no stack retargeting. M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; M6 CLOSED.

## Session 515 — B2G-8.3 sitemap and route-tree lineage exact-head checkpoint (16 December 2026)

- PR #37 tested code head `64058843299662b190f83616a4d1695cbccf287e`; exact merge/test tree `62d3c2aa1389b76106093faea13eb1740af59a2c`; [Actions run #391](https://github.com/eduapexia-hub/apexia/actions/runs/49773055588) SUCCESS 6/6.
- B2G-8.3 34/34; service worker 28/28; resource policy 10/10; deletion 16/16; P4 sitemap 31/31; M5 Python 294/294; Life Engine 189/189; CSV parity 5/5. Sitemap 688 Jobs URLs; zero expected missing; zero responses not 200.
- Metadata-only manifest schema v3 maps all three feeds outputs and binds allowlist, robots.txt, `public/jobs` tree SHA `1402e219e693a0358c952df2037d2673070c4495`, root sitemap output and absence of retired Jobs sitemap. 46 file blobs, 1 tree object, 1 absence assertion; 6 source snapshots, 4 workstreams, 1 legacy unmapped index, 1 owner gate.
- Artifact ID 16986257156; digest 0fae784a4dda0a67c2a7ec1472dbb385e324378e8e7eab82d38ca2822ebd43f0 independently recomputed. No blob/tree content read or parsed. Unsigned/review-only; no trust root; zero cache admission.
- Inventory 795; 794 NOT_ADMITTED; 1 EXCLUDED; 0 admitted. The 27 RL1/R9 posts still require explicit owner disposition before semantic review; legacy search-index lifecycle, source DB snapshot/common generation, independent trust, HTTP/device, atomic recovery/quota/rollback/concurrency and deployed browser/Android lifecycle remain open.
- PR #37 remains OPEN/DRAFT/UNMERGED on PR #32 base. PR #35 R10 and PR #36 WBMSC remain separate. Session502 owner-confirmed O1–O7 criteria are on PR #35; reconcile during final stack integration without asking for reapproval. Library manual mirror v2 remains stale; repository root v3.0 is canonical.
- M5 NOT ACCEPTED; B2G-8.3 NOT SEALED; B2-F G-11 DEFERRED; M6 CLOSED.
