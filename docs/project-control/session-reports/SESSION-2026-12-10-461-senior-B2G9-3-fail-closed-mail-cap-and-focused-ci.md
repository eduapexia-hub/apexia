# Senior Session 461 — B2G-9.3 fail-closed mail-cap validation and focused CI

**Date:** 10 December 2026 (IST)  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-9.3  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Starting HEAD:** `7d2e51cb9148e59d4878ba895d248c5683ffcbfd`  
**Source commits:** `72b07d7c17c2c2d92ec7193ccde43894938e908e`, `71ee59df26c839c179bf293615318db97ce5bf07`, `44304c84e9cdb05e5eeeba5bd8d57471b7c95d01`  
**Workflow commit:** `c16505313484996e34d3709b0dff92651add4ef7`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Disposition:** Additional fail-closed source correction and dedicated Deno CI workflow committed. Tests/Actions have not yet returned. B2G-9.3 NOT ACCEPTED / NOT SEALED.

## Recovery and scope

Re-fetched PR #30, exact branch, mail-lifeline source, lifecycle helper/tests, package scripts and current project-control records. The current PR head had advanced from Session 460's source commit through control-document commits; no unrelated branch or production target was changed.

## Additional defect found and corrected

Session 460 had changed `sentToday()` to throw on RPC errors, but a successful RPC response with a non-number/null payload still fell back to zero. That could fail open and permit sends when the daily sent-count was malformed.

- Added `parseSentCount(value)`: only a non-negative safe integer is accepted; null, strings, negative values, fractions, NaN and unsafe integers throw.
- `sentToday()` now calls `parseSentCount(data)`; RPC errors and malformed payloads both fail closed before any instant/digest send loop.
- `canClaimExistingStatus` now accepts unknown input and returns true only for the exact `failed` state.
- Expanded Deno tests to cover null/invalid status and daily-count payloads, in addition to send-state, retry eligibility and daily-cap boundaries.

## Focused CI

Added `.github/workflows/b2g93-mail-lifecycle.yml`:
- PR path filter for the mail-lifeline source, package script and workflow.
- Manual `workflow_dispatch` trigger.
- Read-only repository permission, bounded timeout and concurrency cancellation.
- Deno 2 setup and execution of `deno test supabase/functions/mail-lifeline/lifecycle.test.ts`.

The workflow is deliberately limited to pure lifecycle tests. It does not access Supabase, Brevo, secrets, production data or deployment.

## Exact validation status

- GitHub PR #30 re-fetched OPEN / DRAFT / UNMERGED; head updated to the workflow commit as commits were pushed.
- Exact SHA `44304c84e9cdb05e5eeeba5bd8d57471b7c95d01`: pull_request and push workflow-run queries returned zero runs; commit status had no status records (state pending).
- No run result is yet available for workflow commit `c16505313484996e34d3709b0dff92651add4ef7` at report preparation.
- Deno test suite is registered and workflow added, but execution is NOT VERIFIED.
- Repository Node guard, TypeScript, full build, regression suites, browser/device/accessibility, deployed Edge Function, Brevo delivery, mailbox, live ACL/RLS, retention and export/delete remain NOT RUN / UNVERIFIED.
- No database/schema/RLS/ACL/secret/data mutation, function invocation/deployment, mailbox action, merge or PR close.

## Residual risks and blockers

1. Daily cap is still not an atomic cross-invocation reservation. Concurrent Edge Function invocations can race. Do not claim the 275/day cap is globally enforced under concurrency; a transactional reservation requires separate design/security review and approval.
2. A process crash after pending claim can leave a stuck pending row; no stale-pending lease/recovery policy exists.
3. Provider acceptance followed by log-finalization failure can leave pending state; reconciliation/monitoring remains absent.
4. Historical rows previously marked sent before delivery cannot safely be reclassified/retried automatically.
5. F9.3-003 retention/pruning and F9.3-004 operational data-rights/export/delete remain open; no retention period or data deletion was inferred.
6. F9.3-008 production ACL/RPC hardening remains a separate approval gate. The B2F restrictive migration is validation-project-only and not production-authorized.

## Status

- F9.3-008: source lifecycle correction plus malformed-count fail-closed correction committed; test/CI/deployed verification open.
- B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED.
- B2G-8.3: separately OPEN / NOT SEALED.
- B2-F G-11: DEFERRED.
- M5: NOT ACCEPTED. M6: CLOSED / NOT ELIGIBLE.

## Next actions

1. Recheck Actions after PR synchronize; confirm the dedicated Deno workflow runs on the exact final head and passes.
2. Execute the repository Node truthfulness guard, TypeScript and build/regression in a supported exact checkout; do not infer success from source inspection.
3. Add a safe fake-client adapter test for insert collision, conditional failed retry, sent/pending duplicate, update errors and crash/pending recovery; define stale-pending behavior before implementing any automatic recovery.
4. Resolve cap concurrency with a reviewed transactional design only if approved; otherwise retain explicit limitation.
5. Continue the full B2G-9.3 manual/deployed privacy, accessibility, data-rights, retention, mail-provider and export/delete acceptance matrix.

No production mutation occurred.


## Session 461 verification addendum — push-trigger follow-up

Added a push trigger restricted to the active PR branch and the same mail-lifecycle paths, so the focused test workflow can run on branch updates as well as PR synchronization and manual dispatch. Workflow update commit: `eb30c5f309142b403598abfa9ca569bb23587935`. Exact push and pull_request run queries for this SHA still return zero; commit status remains pending with zero status records. Therefore the workflow is committed but execution is NOT VERIFIED. Do not interpret an empty run list as a pass or a failure. PR #30 remains OPEN/DRAFT/UNMERGED. Later control-document commits are documentation-only.


## Session 461 exact CI result — PASS

GitHub Actions run **48499107776** completed with conclusion **SUCCESS** on exact PR head `acdd1501f239435e774f5bb074c5f6f3ad11ebca`. The Deno 2 setup, exact candidate checkout and `deno test supabase/functions/mail-lifeline/lifecycle.test.ts` step all completed successfully. Run: https://github.com/eduapexia-hub/apexia/actions/runs/48499107776. This proves the focused pure lifecycle helper tests only; it does not validate the Supabase query adapter, live function, provider delivery, global cap concurrency, retention, deployed ACL/RLS or broader B2G-9.3 gates. The final branch may have later documentation-only commits; the tested source SHA is recorded explicitly.
