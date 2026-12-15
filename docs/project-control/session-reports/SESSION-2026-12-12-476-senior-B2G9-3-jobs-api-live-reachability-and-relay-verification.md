# Senior Session 476 — B2G-9.3 current-head Jobs API reachability and relay verification

**Date:** 12 December 2026  
**Work ID:** `B2G9-3-JOBS-API-LIVE-REACHABILITY-476`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**PR #32 start / ending application-source SHA:** `c94a2bd72fea91879faa2845c549384d12e493fc`  
**PR #32 base:** `senior/control-centre-m5-m6-reset-2026-12-10` at `b4f50c6ab5716a1365645298347e6cc46e63145b`  
**Grouped Session 476 control/report commit:** `e7fe248842250d1cbcef3a2dc56b2ba8868e83b9` (parent: `c94a2bd72fea91879faa2845c549384d12e493fc`; documentation-only).

## 1. Scope and continuity

Continued from Session 475. Reused Sessions 468–475, their bounded Jobs consumer review, production catalogue evidence, ACL/default-ACL dispositions and the existing PR #32 probe. This session performed a current-head, read-only HTTP reachability recheck, a focused mail-content source review, a repository/PR-stack status refresh and a local tool-capability check.

Frozen scope: improve confidence in F9.3-007 and the live PR/test relay without changing application code, workflow, production database, API settings or PR lifecycle.

## 2. Current-head Jobs Data API proof — F9.3-007 advanced

GitHub Actions run [48956124042](https://github.com/eduapexia-hub/apexia/actions/runs/48956124042) completed **SUCCESS** on the exact current PR #32 HEAD `c94a2bd72fea91879faa2845c549384d12e493fc`. The run passed all three jobs: `read-only-anonymous-Data-API`, `web-regression` and `mail-lifecycle`.

The exact-head probe job log records these anonymous requests as HTTP 200:

- `jobs.job_sources` relation route and operational-column projection;
- `jobs.job_notices` relation route and payload/signature projection;
- `jobs.jobs_live_version`;
- `jobs.authority_public` contact/notes projection;
- `jobs.source_public` watch/parser projection;
- `jobs.notice_public` memo projection; and
- `jobs.search` RPC using a unique no-match query.

The negative-control `jobs.watch_config` SELECT was denied with HTTP 401. The probe script blob is `fcc3f37e1b43a1dd73c426ae65c08a317806a256`. Relation checks use `HEAD` and `limit=0`; the RPC requires an empty array and withholds any response values. No relation rows or response bodies containing row values were retrieved.

**Disposition:** Jobs-schema Data API route/projection reachability is now **CONFIRMED** for these nine requests on the exact current PR #32 candidate. This is not a security pass, breach finding, row-disclosure proof, or hostile-path completion. The existing broad ACLs and view/function definitions still require a complete object-by-object target decision and reviewed migration. No MAINTAIN/maintenance HTTP or SQL operation was attempted.

## 3. PR #33 content-safety and stack continuity

PR #33 remains OPEN / DRAFT / UNMERGED / non-mergeable. Its current head is `738d500dd2c900205d1e7b150b57208a5aa8316d`; PR metadata still records base SHA `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`, while the named PR #32 base branch currently resolves to `c94a2bd72fea91879faa2845c549384d12e493fc`. The comparison shows 34 commits of advancement from the recorded base to PR #32's current head. No rebase, retarget, merge, close or branch update was attempted.

Actions run [48591652171](https://github.com/eduapexia-hub/apexia/actions/runs/48591652171) completed **SUCCESS** on the exact PR #33 head `738d500dd2c900205d1e7b150b57208a5aa8316d`; both `mail-lifecycle` and `web-regression` passed. Comparing the tested mail-content source candidate `18d8f4342b259476c8e57f8828ea866f53680e74` to the current PR #33 head shows nine later commits changing documentation only.

Focused source review confirmed:
- dynamic instant-alert titles, item types, dates and source-link attributes are escaped/validated;
- digest titles, dates and profile greeting names are escaped;
- mail subjects have control-character removal and a length bound;
- source links are HTTPS-only, reject credentials, controls and non-standard ports, and fall back to the Live Board; this is **not** an official-domain allowlist;
- the `email_alerts` opt-out guard is present in both the PR #32 parent and PR #33 child source; and
- the new Deno tests cover HTML metacharacters, unsafe URL schemes/credentials/ports/controls and subject controls/length.

This is SOURCE REVIEWED plus exact-head AUTOMATED PASS. It is not deployed verification; production mail v4 remains unchanged. The stale PR #33 stack remains an integration blocker despite its green checks.

## 4. Bounded repository consumer inventory

The connected GitHub account exposes two repositories for this owner: `eduapexia-hub/apexia` and `eduapexia-hub/agent-toolkit`. Code-search indexing is unavailable for both. The agent-toolkit tree is a small set of operational scripts, not evidence of a supported external Jobs API client. The already-inspected first-party Jobs search continues to use generated static JSON.

**External/partner Jobs API consumers remain UNKNOWN.** This bounded repository inventory does not establish that external consumers do not exist and does not resolve the owner API-contract choice (private/static-only versus a deliberately curated public API).

## 5. F9.3-010 environment blocker reconfirmed

Read-only Supabase project metadata reports project `grpljrehqhauydoxvgwx` ACTIVE_HEALTHY on PostgreSQL 17.11. The current `list_migrations` call again returned an empty list.

The current execution environment has Git, Node 22 and npm, but no local repository checkout and no `supabase`, `psql`, `pg_dump`, `postgres`, Docker/Podman or GitHub CLI executable. Therefore this session could not produce the required CLI-generated schema-only baseline or execute clean PostgreSQL 17 migration tests. Catalogue queries, HTTP probes and the 28-Nov snapshot are not substitutes for that baseline.

## 6. Gate disposition and non-actions

| Gate | Session 476 position |
|---|---|
| F9.3-007 API security | **Reachability confirmed** for nine anonymous Jobs routes/projections at exact current PR #32 HEAD; hostile-path/security acceptance remains OPEN. |
| F9.3-008 mail lifecycle/content | Content-safety source review and exact PR #33 workflow PASS; production mail v4/provider delivery remains unverified. |
| F9.3-010 production baseline | **OPEN — HARD DDL BLOCKER.** Migration list empty; CLI schema-only baseline, full semantic reconciliation and migration provenance absent. |
| F9.3-011 least privilege | **OPEN.** ACL/default-ACL findings and route reachability confirmed; remediation not implemented or clean-DB tested. |
| Other 9.3 gates | Unchanged from Session 475; manual accessibility/device, retention/data-rights, deployed mail/push and independent/owner acceptance remain open. |

No application source, workflow or test changed in this session. No new Actions run was triggered. No production SQL/DDL/migration/grant/revoke/default-ACL/RLS/policy/function/schema/API-setting change, direct maintenance operation, deployment, provider send, data read/export/delete, secret access, billing, merge, close, retarget, rebase, force-push or branch rewrite occurred.

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 is NOT STARTED. M5 is NOT ACCEPTED. M6 is CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 7. Single next action

Obtain an authorized environment with the private repository checkout, Supabase CLI and PostgreSQL 17 tooling; generate a fresh read-only schema-only baseline from the live project and reconcile it against the 28-Nov snapshot and repository migration files. Do not stamp migration history or apply DDL. Then complete the explicit owner Jobs API contract disposition and prepare only disposable-PostgreSQL-tested migration/rollback candidates for separate approval.
