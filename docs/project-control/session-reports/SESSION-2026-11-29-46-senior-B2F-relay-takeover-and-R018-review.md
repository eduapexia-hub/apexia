# Senior Session 46 — B2F relay takeover and R-018 independent review

**Date:** 2026-11-29 (Asia/Kolkata)  
**Role:** Senior Project Controller / Developer  
**Owner instruction:** Read the master protocol, recover the B2F handover, continue on `apexia-b2f-validation`, preserve production, and complete B2F before B2G.  
**Repository:** `eduapexia-hub/apexia`  
**Working branch:** `senior/b2f-r018-hardening-2026-11-29`  
**Starting documentation checkpoint:** `b357798ff5423ca8063b1feaa39226bb837f1366` (Session 45 report/control-record update).  
**R-018 implementation/test checkpoint:** `abe9966884db139464b44a6650631492380d5df8`.  
**Canonical development branch:** `jobs/m5-primary-recovery` (not changed).  
**Production Supabase project:** `grpljrehqhauydoxvgwx` (not changed).  
**Validation Supabase project:** `pvrkpqtajiitmogvorwz`.

## 1. Recovery and governance

- Read the Library copy of `ApexJobMasterGPT.md`, Version 2.0, including bootstrap, project-control, session archive, senior/junior boundaries, Supabase and production approval rules, acceptance gates and end-of-session requirements.
- Read the Session 45 handover, R-018 proposal, session archive index and current/candidate B2F control records.
- Confirmed GitHub repository identity and permissions. The repository default is `main`; project-control records designate `jobs/m5-primary-recovery` as canonical development. No canonical branch, immutable audit branch, PR #12 or PR #13 was merged or changed by this session.
- No junior task was assigned or started. `JUNIOR_TASKS.md` remains outside this session's changes.
- No Codespace was used. The connected Supabase integration provides read-only access to the healthy validation database; a Codespace is not required for read-only database inspection.

## 2. Live validation database recheck (read-only)

Supabase project identity was independently resolved by listing projects and retrieving project details:

- `apexia-b2f-validation`, ref `pvrkpqtajiitmogvorwz`, status `ACTIVE_HEALTHY`, PostgreSQL 17.12.
- Ten rows remain in `supabase_migrations.schema_migrations`.
- `public.push_subscriptions` and `public.push_log` exist.
- `public.push_rate_limits` does not exist.
- `public.consume_push_rate_limit(text, integer, integer)` does not exist.
- The validation project's Edge Function inventory is empty.
- The read-only security advisor reports 15 RLS-enabled/no-policy INFO findings and one authenticated SECURITY DEFINER `public.is_owner_admin()` warning. These findings were not modified in this session.

No SQL writes, migrations, fixture writes/deletes, function deployments/invocations, credential changes, cron changes, or production queries/writes were performed.

## 3. GitHub candidate and implementation evidence

- Session 45 records PR #13, `senior/b2f-r018-hardening-2026-11-29`, as OPEN / DRAFT / UNMERGED and stacked on PR #12 at `e5214702397edeb8da295342fd034efb7231cd7d`. This session preserved both PRs and did not merge or retarget them.
- Compared the recorded PR #12 base SHA `e5214702397edeb8da295342fd034efb7231cd7d` to R-018 implementation SHA `abe9966884db139464b44a6650631492380d5df8`: 23 commits ahead, with seven implementation/workflow/proposal paths changed. The later Session 45 control-record changes are documentation-only.
- GitHub Actions run #21 (`46282185115`) on the Deno-tested checkpoint is SUCCESS. Session 45 records eight Deno security tests passed and the Edge Function TypeScript check passed. This is not the full M5/M4 regression and does not establish hosted database/function integration.
- The candidate source adds body/JSON validation, HTTPS provider endpoint checks, bounded target handling, trusted-IP hashing, rate-limit RPC calls, subscription key ownership checks, unsubscribe server mode/client helper, and restricted CORS.
- The SQL remains a proposal only. The proposal requires an owner-approved validation-only migration before any database object is created. No validation or production deployment occurred.

## 4. Independent code-review findings

### Finding R46-01 — request body limit is checked after full buffering

`parsePushRequest()` calls `await req.arrayBuffer()` and only then checks `bytes.byteLength > MAX_PUSH_BODY_BYTES`. When Content-Length is absent or untrusted, an oversized body is fully buffered before the 8 KiB rejection. This enforces a post-read payload limit but does **not** enforce a bounded-memory read. The existing oversized-body test checks the response status, not peak buffering.  
**Disposition:** `REWORK_REQUIRED` before R-018 acceptance. Replace with a bounded streaming reader that stops once the byte budget is exceeded, and add tests for chunked/no-Content-Length oversized streams and stream cancellation.

### Finding R46-02 — rate-limit trust boundary requires deployment confirmation

The function trusts `cf-connecting-ip` as the client identity. Unit tests verify header selection but do not prove that the deployed Supabase request path overwrites/removes client-supplied copies. Before relying on this as an abuse boundary, verify the provider's edge-header guarantee for this exact function ingress or use a trusted upstream mechanism.  
**Disposition:** open verification requirement; do not infer trust from the unit test.

### Finding R46-03 — no end-to-end integration evidence yet

The Deno workflow tests the pure `security.ts` helpers and type-checks the function. It does not invoke the request handler against the rate-limit RPC, prove concurrent database bucket exhaustion, test subscription ownership against PostgREST, or exercise CORS and RPC failure through the deployed function. The validation project has no Edge Functions deployed and the required RPC/table are absent.  
**Disposition:** G-11 remains PARTIAL / OPEN. Add isolated mock/harness and validation integration evidence after the migration approval; do not deploy as a substitute for tests.

### Finding R46-04 — unsubscribe is not user-facing

`disablePushNotifications()` is exported from `lib/push.ts`, but no settings/UI control calls it. The Session 45 report already records this gap.  
**Disposition:** open product requirement; do not call unsubscribe complete until a user can invoke it and see a reliable result.

### Finding R46-05 — production compatibility remains deliberately untested

The candidate's client code points at the existing production Supabase function URL, while the candidate's revised heartbeat/unsubscribe contract has not been deployed to validation or production. No end-to-end browser request was made. Keep PR previews and any test harness isolated; do not deploy or change the production function.  
**Disposition:** integration blocked until a separately approved validation endpoint and deployment plan exist.

## 5. Gate reconciliation

| Gate | Session 46 position |
|---|---|
| G-09 — Persistence | PASS for the previously accepted validation/JWT/PostgREST/fixture-cleanup scope only; not re-run in this session |
| G-10 — Regression | PASS only on exact prior SHA `7829316f4c3e4d3d0358eeb92e42b6a38b9f4388` / run #65; R-018 Deno-only run is not full G-10 |
| G-11 — Operations | PARTIAL / OPEN; R-018 migration/integration, unsubscribe UI, backup/restore, consumer inventory and student delivery remain open |
| G-12 — Risk review | COMPLETE for the report deliverable only; no gate waiver |
| G-13 — Owner acceptance | NOT ACCEPTED; authoritative O1–O7 checklist/decisions still not located |

**B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED.**

## 6. Owner approval still required

The next database step is the exact SQL proposal in `docs/project-control/B2F_R018_VALIDATION_HARDENING_PROPOSAL.md`: create `public.push_rate_limits` with RLS and no direct client grants, plus `public.consume_push_rate_limit(text, integer, integer)` with service_role-only EXECUTE.

This is a validation-only schema/security change. The owner must explicitly approve it before application. Production project `grpljrehqhauydoxvgwx` must remain untouched. After approval, the migration still requires a reviewed migration artifact, preflight/rollback plan, grants/RLS/function-owner verification, advisors and concurrency tests. The connected session has no repository-mounted Supabase CLI workspace; do not claim a CLI-generated migration exists until one is actually created.

## 7. Exact next actions

1. Obtain explicit owner approval for the exact validation-only R-018 migration; do not apply it before approval.
2. Resolve R46-01 with a bounded streaming body reader and negative tests, then independently review the updated diff and exact-SHA CI.
3. Verify the trusted client-IP header guarantee for the Supabase function ingress.
4. Apply and test the approved migration only in `pvrkpqtajiitmogvorwz`; verify table ACLs/RLS, function owner/search_path/EXECUTE grants, advisors and concurrent rate-limit behaviour.
5. Test the function with a disposable/mock push harness; wire a real unsubscribe settings control.
6. Run full M5/M4/build regression on the exact final candidate SHA.
7. Continue G-11 backup/restore, external consumer, monitoring and student-delivery evidence; recover authoritative O1–O7 decisions for G-13.
8. Keep PRs unmerged and production untouched until the complete acceptance review and required owner decisions.

## 8. Session actions and limitations

- Read-only Library, GitHub and Supabase inspection only.
- No source files or database objects changed by this session.
- No production access or changes.
- No claims of B2F acceptance, deployment, migration application or end-user delivery.
- This report is an audit/handover, not a declaration that R-018 or B2F is complete.
