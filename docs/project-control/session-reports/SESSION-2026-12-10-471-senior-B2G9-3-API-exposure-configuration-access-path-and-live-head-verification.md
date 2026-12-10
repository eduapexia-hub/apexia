# Senior Session 471 — B2G-9.3 API exposure configuration access path and live-head verification

**Date:** 10 December 2026 (Asia/Kolkata)  
**Work ID:** `B2G9-3-API-EXPOSURE-471`  
**Role:** Sole senior developer / controller  
**Repository / branch:** `eduapexia-hub/apexia` / `senior/b2g93-mail-content-safety-2026-12-10`  
**PR #33:** OPEN / DRAFT / UNMERGED  
**Base SHA:** `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`  
**Starting HEAD:** `51d3508b3898a1fdd9934395e0ae782c1a69c558`  
**Ending HEAD:** fetch the live PR ref after this grouped documentation-only publication.

## 1. Purpose and frozen scope

Continued from Session 470's single next action: establish the authoritative production Data API `Exposed schemas` configuration for custom schema `jobs`, so the eight owner-executed Jobs views and `jobs.search` can be dispositioned under F9.3-007.

This session was limited to verifying live PR/CI state, checking the connected Supabase configuration-read surface, verifying the official read-only retrieval path, and recording the exact remaining evidence requirement. Session 469's production catalogue/API-log baseline and Session 470's object/function dispositions were reused. No 9.0–9.2 re-audit.

## 2. Live PR and validation evidence

Live GitHub metadata at session start:
- PR #33 OPEN / DRAFT / UNMERGED on `senior/b2g93-mail-content-safety-2026-12-10`, starting HEAD `51d3508b3898a1fdd9934395e0ae782c1a69c558`.
- Base remains PR #32 branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10` at `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`.
- PRs #30–#32 remain OPEN / DRAFT / UNMERGED; stack remains #30 → #31 → #32 → #33.
- Default branch is `main`; no branch/PR lifecycle action was taken.

Exact evidence:
- Mail-content source candidate `18d8f4342b259476c8e57f8828ea866f53680e74`: [Actions 48561695321](https://github.com/eduapexia-hub/apexia/actions/runs/48561695321) SUCCESS, including mail-lifecycle and web-regression, 32 mail Deno tests, four push validation tests, checks, TypeScript/build and B2G-8.3–8.6 regression.
- Starting documentation head `51d3508b3898a1fdd9934395e0ae782c1a69c558`: [Actions 48579276220](https://github.com/eduapexia-hub/apexia/actions/runs/48579276220) SUCCESS for the B2G-9.3 mail-lifecycle workflow at the exact SHA.
- GitHub compare from the tested source to the starting head: eight commits ahead, zero behind, 14 changed paths; all are manual/project-control/report documentation. No app source, tests, workflow, fixtures or build inputs changed after the tested source SHA. The web-regression result is therefore inherited at its exact tested source SHA, not represented as a new web-regression run at the docs head.
- Cloudflare Pages reported a successful PR preview at `51d3508`; this is not a production deployment.

No workflow was manually dispatched.

## 3. Supabase configuration retrieval

Production project: `apexia Project`, ref `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY, PostgreSQL 17.11. The current `list_migrations` action returned an empty list. Connected `get_project` metadata returns project identity/status/database metadata, but not the Data API's effective Exposed schemas setting. The available Supabase action surface has no action to read the PostgREST service configuration.

Official Supabase documentation separates two requirements for custom-schema Data API access:
1. Add the schema under Dashboard → Integrations → Data API → Settings → **Exposed schemas**.
2. Grant the required PostgreSQL schema and object privileges.

Production already has catalogue-level `jobs` schema USAGE and anon/auth SELECT on the eight views, plus client EXECUTE on `jobs.search`. Those grants do **not** prove `jobs` is included in the Data API exposed-schema list.

The supported read-only platform endpoint is `GET /v1/projects/{ref}/postgrest`; it returns the PostgREST configuration including `db_schema`. Current Supabase documentation lists OAuth scope `rest:read` and fine-grained permission `data_api_config_read`. This connected session has no corresponding connector action or Management API credential. No credential was requested, retrieved, stored or exposed.

Official references:
- [Using Custom Schemas](https://supabase.com/docs/guides/api/using-custom-schemas)
- [Get PostgREST service config](https://supabase.com/docs/reference/api/v1-get-postgrest-service-config)

## 4. Finding and disposition

### F9.3-007 — OPEN / UNVERIFIED

The effective Exposed schemas value remains unavailable. The prior SQL session's `current_setting('pgrst.db_schemas', true)` result of NULL is not authoritative platform configuration evidence. The earlier no-row `Accept-Profile: jobs` HTTP probe failed DNS before reaching the project; it is evidence of neither exposure nor non-exposure. No Jobs view rows were read.

Do not call the schema publicly exposed or safe. If `jobs` is included, existing anon/auth privileges make the eight views and `jobs.search` REST-reachability candidates requiring object-by-object disposition. If absent, the current Data API route is not established through that allowlist, but the excessive catalogue grants and owner-executed view definitions still require least-privilege treatment before any future exposure. Neither branch proves a successful HTTP response or data disclosure.

Session 470's individual function dispositions remain unchanged: preserve RLS/trigger helpers; retain `mail_sent_today()` server access while deployed mail v4 uses it; keep `push_sub_count()` compatibility open until external/offline use is excluded. Registry ACL changes and PR #32 SQL candidates remain unapplied. Production migration history remains absent; the inactive validation project and 28-Nov schema snapshot are not production migration history.

## 5. Non-actions

No application/workflow/canonical-data changes; no production SQL, DDL, migration, grant, policy, RLS, RPC/function, Edge deployment, Cron, provider call/send, secret, live-data export/deletion, production deployment, paid resource, merge, close, retarget, branch rewrite or milestone acceptance.

The grouped changes in this session are documentation/continuity only. The branch update uses a non-force expected-head lease.

## 6. Acceptance truth

| Item | Status |
|---|---|
| Current-head PR #33 mail-lifecycle workflow | AUTOMATED PASS — 48579276220 at `51d3508b3898a1fdd9934395e0ae782c1a69c558` |
| Mail-content and web-regression candidate | AUTOMATED PASS — 48561695321 at source SHA `18d8f4342b259476c8e57f8828ea866f53680e74` |
| Docs-only ancestry | VERIFIED — 8 commits / 14 documentation paths |
| Cloudflare | PR PREVIEW ONLY |
| Production Exposed schemas value | UNVERIFIED |
| Jobs views/search HTTP reachability | UNVERIFIED |
| Clean PostgreSQL 17 / real concurrency | NOT RUN / BLOCKED |
| B2G-9.3 | IN PROGRESS / NOT ACCEPTED / NOT SEALED |
| B2G-9.4 | NOT STARTED |
| M5 | NOT ACCEPTED |
| M6 | CLOSED / NOT ELIGIBLE |

## 7. One next action

Obtain the exact production Dashboard → Integrations → Data API → Settings → **Exposed schemas** value for project ref `grpljrehqhauydoxvgwx`, especially whether `jobs` is listed. An equivalent trusted read-only response from the documented Management API endpoint is acceptable. Then freeze the Jobs view/search reachability disposition and proceed with the individual least-privilege plan.

Until this evidence is available, do not claim Jobs HTTP exposure, change grants/views/functions, or change production configuration.
