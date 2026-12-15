# Session 478 — PostgreSQL 17 candidate-migration contract validation

**Date:** 12 December 2026  
**Work ID:** `B2G9-3-PG17-MIGRATION-CONTRACT-478`  
**Project:** `eduapexia-hub/apexia` · PR #32  
**Status:** DISPOSABLE POSTGRESQL 17 MIGRATION / ACL / CONCURRENCY CONTRACT PASS. F9.3-010 remains the hard production-baseline blocker. B2G-9.3 is NOT ACCEPTED / NOT SEALED.

## 1. Continuity and exact candidate

Continued directly from Session 477. Reused its frozen F9.3-001…011 matrix; did not restart 9.0–9.2, repeat the earlier Jobs API catalogue or ACL inventories, or change any owner decision.

- PR #32 remains **OPEN / DRAFT / UNMERGED** on `senior/b2g93-alert-runtime-truthfulness-2026-12-10`.
- Exact candidate commit: `9e1039e11c04a2d5aa34d840398f995df5101828`; parent: `df64188ba671cd36a575c2a49f882bea28ac73fe`.
- PR base remains `senior/control-centre-m5-m6-reset-2026-12-10` at `b4f50c6ab5716a1365645298347e6cc46e63145b`.
- PR #33 remains untouched, open/draft/unmerged and non-mergeable on its stale base.
- The commit adds only a test harness, fixture/assertion SQL and workflow integration. It does not change either existing production-candidate migration or deployable application runtime.

## 2. New disposable PostgreSQL 17 validation

Added these repository files:

- `scripts/security/b2g93-postgres-migration-contract.sh`
- `supabase/tests/b2g93-migration-fixture.sql`
- `supabase/tests/b2g93-migration-assertions.sql`
- Updated `.github/workflows/b2g93-mail-lifecycle.yml` with a `postgres:17` service job and path filters for the new test assets.

The new job starts a fresh, isolated PostgreSQL 17 service database on the GitHub Actions runner, creates a deliberately minimal synthetic schema and roles, then executes the **exact two existing PR #32 SQL candidate files**:

1. `20261210113000_b2g9_mail_atomic_daily_cap_20261210.sql`
2. `20261210124000_b2g93_push_rate_limit_production_candidate_20261210.sql`

The assertions cover:

- Mail `last_attempt_at` type and index; conservative UTC-day backfill for sent/pending/unknown rows; exclusion of failed rows.
- Daily reservation results, cap handling, invalid-cap rejection, non-pending rejection and UTC-day timestamp bounds.
- Browser-role revocation on `mail_log`; retained service-role requirements; service-role-only execution of the mail helper/reservation RPC.
- Push rate-limit table RLS, lack of direct table access for browser/service roles, preservation of service-role access to the subscription/log registries, SECURITY DEFINER ownership and service-role-only RPC execution.
- Push digest input validation and rate-window rollover.
- Competing mail reservations at a one-slot cap and competing push increments for one bucket.

The harness passed on the disposable PostgreSQL 17 service. The job log states:

> PASS: exact B2G-9.3 candidate SQL executed on disposable PostgreSQL 17; ACL, UTC reservation, throttle rollover and concurrent cap contracts passed.

It also explicitly states:

> LIMIT: synthetic fixture only; this is not the authoritative production schema baseline or rollout approval.

**Evidence boundary:** this is a real PostgreSQL execution of the candidate SQL against a clean *synthetic fixture*, not a complete copy of the production schema. It does not establish semantic compatibility with every production object, historical migration provenance, complete ACL/default-ACL parity, provider-managed object compatibility, or deployment safety. The SQL files have still not been generated/recreated through the Supabase CLI workflow. Do not call this a production baseline or a production migration approval.

## 3. Exact-candidate automated validation

GitHub Actions run [48971269926](https://github.com/eduapexia-hub/apexia/actions/runs/48971269926) completed **SUCCESS** on exact candidate `9e1039e11c04a2d5aa34d840398f995df5101828`. All four jobs passed:

| Job | Result | Evidence |
|---|---|---|
| `web-regression` | PASS | TypeScript; production build and repository assertions; B2G-8.3, B2G-8.4 network/editor, B2G-8.5 and B2G-8.6 regressions |
| `mail-lifecycle` | PASS | Truthfulness guard; mail Edge Function type-check; **32/32** mail lifecycle/content tests; push Edge Function type-check; **4/4** push validation tests |
| `read-only-anonymous-Data-API` | PASS | Nine anonymous Jobs routes/projections returned HTTP 200; restricted negative control HTTP 401; no row values read |
| `clean-PostgreSQL-17-migration-contract` | PASS | Exact candidate SQL applied and asserted on the disposable PG17 fixture; concurrent mail and push cap contracts passed |

The standalone row-free Jobs API probe [48971269923](https://github.com/eduapexia-hub/apexia/actions/runs/48971269923) also completed SUCCESS on the same SHA. This remains reachability evidence, not a security acceptance or evidence of row disclosure.

The CI run is bound to `9e1039e11c04a2d5aa34d840398f995df5101828`; no later source change is being inferred from an earlier run.

## 4. Read-only production state recheck

The connected Supabase read-only inspection still reports:

- Project `grpljrehqhauydoxvgwx`: ACTIVE_HEALTHY, PostgreSQL 17.11.
- Production migration API: empty list; the authoritative migration-history relation remains absent.
- Deployed `mail-lifeline`: v4; deployed `push-lifeline`: v3.
- The new mail column/RPC and push rate-limit table/RPC remain unapplied in production.

No production database, migration history, schema, function, grant, policy, RLS setting, API exposure setting, Edge Function, Cron schedule, provider or row was changed.

## 5. F9.3 disposition update

- **F9.3-003:** push rate-limit candidate now executes and passes the synthetic PG17 DDL/ACL/rollover/concurrency contract; push v3 is still deployed. Subscription retention/account cleanup and real deployed unsubscribe/rate-limit verification remain open.
- **F9.3-007:** row-free reachability was reconfirmed. Full API-surface/hostile-path security acceptance and the owner decision between private/static-only and curated public API remain open; external consumers remain UNKNOWN.
- **F9.3-008:** current source and exact-candidate CI pass, including content safety; deployed mail v4 and provider delivery/finalization remain unverified.
- **F9.3-009:** the mail candidate now has real synthetic PostgreSQL 17 execution plus concurrent one-slot-cap evidence, in addition to the 32/32 mail Deno tests. Production-schema reconciliation, CLI-generated/recreated migrations, independent review, rollout and provider verification remain open.
- **F9.3-010:** **OPEN — HARD BLOCKER.** The empty production migration list and absent history relation remain unresolved. A synthetic fixture cannot replace the authoritative read-only production schema-only baseline and provenance reconciliation.
- **F9.3-011:** the narrow mail/push registry ACL candidate passes its synthetic role-grant contract. Full Jobs API exposure review, broad public future-object defaults, other MAINTAIN tuples and owner API disposition remain open.
- F9.3-001/002/004/005/006 retain the Session 477 qualified/source/manual/operational states; no manual owner, responsive, accessibility, provider or data-rights gate is being marked complete by this CI work.

## 6. Safety and lifecycle boundary

No production DDL/SQL/migration/ACL/default-ACL/RLS/Auth/API-setting write, deployment, Edge Function or Cron change, provider request, email/push send, data deletion, secret access, paid resource, merge, PR close, rebase, retarget, force-push or branch rewrite occurred.

PR #32 remains a draft review candidate. The branch commit is not a production rollout and does not grant permission to apply either SQL candidate.

## 7. Next action

Obtain an authorised CLI-enabled repository environment and produce a fresh, read-only PostgreSQL 17 production schema-only baseline. Reconcile the actual production relation/column/constraint/view/function/trigger/ACL/default-ACL/extension/role state and migration provenance against the bounded 28-Nov snapshot and the candidate SQL. Only then recreate/review the migration candidates through the repository's Supabase CLI workflow and validate against the complete relevant schema on clean PostgreSQL.

Keep the separate owner Jobs API contract decision, deployed mail/push verification, manual owner-path/accessibility tests, operational data-rights/retention gates and independent review open. Do not apply production DDL or start 9.4 until the frozen 9.3 gates are met and the owner accepts the exact candidate.

**Current programme state:** B2G-9.3 IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE; B2-F G-11 DEFERRED / OPEN / NOT SEALED.
