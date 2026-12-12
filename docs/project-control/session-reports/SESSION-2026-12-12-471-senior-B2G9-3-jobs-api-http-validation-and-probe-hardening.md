# Senior Session 471 — B2G-9.3 Jobs API HTTP validation and probe hardening

**Date:** 12 December 2026  
**Work ID:** `B2G9-3-JOBS-API-471`  
**Workstream:** M5 / B2G-9.3 / F9.3-007, F9.3-010, F9.3-011  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**PR #32:** OPEN / DRAFT / UNMERGED  
**Starting head:** `9a95980a49138644a47687439c28b3f70eff67bb`  
**Ending source head:** `57337afe570dbbb036b3dd84ecc20cf457a06170`  
**Project-control publication:** grouped docs commit `cbe8e91b7e5949d2d66066a6ea267b2a40058497`, followed by metadata correction commit `20bf989fa0e62f7046e6d61b0514093152eed1f0`; fetch current branch head before next write  
**Base:** PR #31 head `b4f50c6ab5716a1365645298347e6cc46e63145b`.

## 1. Scope and continuity

Continued the existing bounded Jobs API security work from Sessions 468–470. No broad 9.0–9.2 re-audit or semantic/syllabus/source-population review was repeated. Scope was to confirm anonymous HTTPS/PostgREST reachability on already identified Jobs relations/views/RPC, correct the test harness so relation checks return no rows, and update only the relevant evidence/control records.

## 2. Source change and validation history

Only `scripts/security/b2g93-jobs-api-anon-http-probe.mjs` was changed in source during this session. Three successive source corrections were required after exact GitHub Actions runs exposed JavaScript escaping defects:

- `3721ab40a668a0b33b264becb44677864ee82456` — first HEAD/zero-row attempt; failed at matcher syntax.
- `e324d40d71c84dc53444dd2da929ce07698165fa` — relation checks changed to HEAD + limit=0; matcher syntax still failed.
- `7892e6fa9bba5c42051eb80cfc1439789609146b` — fixed matcher syntax; output interpolation syntax still failed.
- `57337afe570dbbb036b3dd84ecc20cf457a06170` — removed escaped template interpolation from output; fetched-back file passed exact candidate probe.

Final probe sends the publishable key as `apikey` only, no bearer token; uses HEAD + `limit=0` for every relation and column projection; invokes `jobs.search` with a unique no-match string and verifies an empty array; expects the restricted `jobs.watch_config` negative control to be denied; and prints status labels only.

## 3. Anonymous HTTP evidence

### Earlier success — Actions `48646292140`

This run tested PR #32 source head `9a95980a49138644a47687439c28b3f70eff67bb` (runner merge SHA `798584047368f61bd5b99619cd91ff00ca14ae28`). It observed HTTP 200 for `jobs.job_sources`, `jobs.job_notices`, `jobs.jobs_live_version`, operational-column projections, public views and `jobs.search`; `jobs.watch_config` negative control returned HTTP 401. It reported 215, 7 and 1 visible rows from the three base tables.

**Correction to the earlier Session 470 description:** the three base-table requests used `Range: 0-0`; therefore one projected sample row was returned to the hosted runner for each relation. Values were not printed or retained in logs, but the requests were not genuinely row-free. Do not call this earlier test a zero-row probe.

### Corrected success — Actions `48949985733`

Completed SUCCESS at exact PR #32 source SHA `57337afe570dbbb036b3dd84ecc20cf457a06170` (runner merge SHA `4562ee0d43f7afd129ad0ea75308c6e995f01ee6`). All ten checks passed:

| Check | Result |
|---|---:|
| `jobs.job_sources` table HEAD / `limit=0` | HTTP 200 |
| `jobs.job_sources` operational-column projection HEAD / `limit=0` | HTTP 200 |
| `jobs.job_notices` table HEAD / `limit=0` | HTTP 200 |
| `jobs.job_notices` payload/signature projection HEAD / `limit=0` | HTTP 200 |
| `jobs.jobs_live_version` table HEAD / `limit=0` | HTTP 200 |
| `jobs.authority_public` contact/notes projection HEAD / `limit=0` | HTTP 200 |
| `jobs.source_public` watch/parser projection HEAD / `limit=0` | HTTP 200 |
| `jobs.notice_public` memo projection HEAD / `limit=0` | HTTP 200 |
| `jobs.search` unique no-match RPC | HTTP 200; empty array verified |
| `jobs.watch_config` restricted negative control | HTTP 401 |

The corrected log states that no relation rows were returned. This establishes anonymous route/field reachability; it is not a security pass, evidence of a breach, exploit, exfiltration, or permission to mutate production.

## 4. Refreshed production security metadata

Read-only Supabase checks reconfirmed project `grpljrehqhauydoxvgwx` is ACTIVE_HEALTHY on PostgreSQL 17.11 and its production migration listing is empty. Security Advisor still reports eight SECURITY DEFINER Jobs views and seven anon/auth-executable SECURITY DEFINER functions in `public` / `jobs`.

Metadata continues to show direct anon/auth SELECT on `jobs.job_sources`, `jobs.job_notices` and `jobs.jobs_live_version`; source and notice tables contain operational columns. Eight owner-owned Jobs views remain selectable by anon/auth, and `jobs.search(q text)` remains SECURITY DEFINER and executable by anon/auth. Do not blanket-revoke policy/trigger-dependent `public.is_owner_admin()`, `public.apexia_current_profile_role()`, `public.handle_new_user()` or `public.prevent_profile_role_escalation()`.

These facts establish an over-broad anonymous read surface and RLS-bypassing owner-privileged projections; they do not demonstrate an anonymous write, breach or misuse of a specific private value.

## 5. Finding dispositions

| Finding | Session 471 disposition |
|---|---|
| F9.3-007 — API / hostile-path security | CONFIRMED ANONYMOUS HTTP REACHABILITY; acceptance OPEN. Hostile-write, abuse/rate-limit, authenticated negative-path and full security disposition remain incomplete. |
| F9.3-010 — migration baseline | OPEN; production DDL/ACL/schema changes blocked. Migration listing empty; candidate migrations not CLI/clean-PostgreSQL validated. |
| F9.3-011 — least privilege | OPEN. Three base relations, eight SECURITY DEFINER Jobs views and `jobs.search` are within confirmed anonymous read/execute surface; external consumer contract and approved remediation unresolved. |
| F9.3-003 — push lifecycle | OPEN; candidate source/tests exist, SQL unapplied/unvalidated, deployed push v3 unchanged; retention and account-wide cleanup decisions remain open. |
| F9.3-004 — data-rights fulfilment | OPEN; owner/associate inbox coverage remains owner-attested; operational delivery test, case handling, identity verification and tested fulfilment remain unverified. |
| F9.3-005 — alert truthfulness | Source wording correction remains in PR #32; individual provider delivery remains unverified and not guaranteed. |
| F9.3-006 — manual accessibility/device QA | OPEN; responsive, keyboard, screen-reader, contrast, 200% zoom, no-JS and Android/device checks are not evidenced here. |
| F9.3-008 — deployed mail lifecycle | OPEN; production mail v4 unchanged, provider delivery and deployed lifecycle reconciliation remain unverified. |
| F9.3-009 — quota/retry accounting | Candidate fix exists in PR #32; clean PostgreSQL and real concurrency tests plus approved rollout remain open. |

## 6. PR stack and safety boundary

- PR #32 remains OPEN / DRAFT / UNMERGED at `57337afe570dbbb036b3dd84ecc20cf457a06170`.
- PR #33 remains OPEN / DRAFT / UNMERGED at `738d500dd2c900205d1e7b150b57208a5aa8316d`; its base SHA `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d` is stale relative to PR #32. It was not rebased, retargeted or otherwise modified.
- No production SQL/DDL/DML, migration, grant/revoke, RLS/policy, function/trigger, Data API Exposed Schemas, deployment, Cron, provider send, user-data deletion, secret, billing, PR merge/close, branch rewrite or force-push occurred.
- The 28-Nov B2F SQL remains validation-only and is not production authority. Reconstruct the authoritative live schema/migration baseline, validate CLI-generated migrations on clean PostgreSQL 17, prepare rollback/recovery and obtain specific owner approval before production changes.

## 7. Acceptance truth and next action

**B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 is NOT STARTED. M5 is NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.**

**Next action:** complete external/partner consumer disposition for the Jobs API and reconstruct the authoritative production schema/migration baseline. Then prepare one exact object-by-object least-privilege proposal, tests and rollback plan for separate owner approval. Do not apply production changes or start 9.4 from this report.
