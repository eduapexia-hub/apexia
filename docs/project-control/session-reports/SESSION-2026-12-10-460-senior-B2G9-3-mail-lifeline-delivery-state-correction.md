# Senior Session 460 — B2G-9.3 mail-lifeline delivery-state correction

**Date:** 10 December 2026 (IST)  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-9.3  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g92-truthfulness-audit-2026-12-10`  
**Starting HEAD:** `7b6037247a85c73c3c8691843fd02f8a077753a5`  
**Ending HEAD:** `26b0d9d6cc267240a71e39693b1235f36688704a`  
**PR #30:** OPEN / DRAFT / UNMERGED  
**Disposition:** Source correction committed; runtime and CI validation pending. B2G-9.3 NOT ACCEPTED / NOT SEALED.

## Instruction and recovery

Read Library `ApexJobMasterGPT.md` v2.0, verified the canonical repository and PR #30, reviewed the indexed Session 459 report and mail-log lifecycle addendum, and re-fetched the mail-lifeline source and Step 527 schema. Session 459 is present in the repository and identifies the live deployed function as ACTIVE v4. No exact-head Actions runs were returned for the Session 459 head or this session's final head.

## Scope and implementation

Corrected `supabase/functions/mail-lifeline/index.ts` for instant and digest sends:

1. New mail-log claims explicitly insert `status: pending`; they no longer rely on the schema's misleading `sent` default before delivery.
2. Provider success finalizes the pending row as `sent`; a provider non-2xx response or thrown transport error finalizes it as `failed`.
3. A unique `ref_key` collision is not blindly treated as success. The code reads the existing state and only attempts retry when it is `failed`.
4. Retry uses a conditional `UPDATE ... WHERE ref_key = ? AND status = 'failed'` to claim the row as pending. The conditional update is intended to prevent two concurrent retries from both claiming the same failed row.
5. Finalization updates only a row still in `pending` and logs an error if the status write fails. A provider-accepted send remains counted in the invocation response even if finalization fails, avoiding a false local undercount.
6. Daily-cap comparisons now use a shared boundary helper and local successful-send count, allowing the last available slot and stopping the current invocation at the cap.

Added `supabase/functions/mail-lifeline/lifecycle.ts` with pure delivery-state, retry eligibility and cap-boundary helpers; added `lifecycle.test.ts` for success, failure, retry eligibility, duplicate/sent/pending exclusion and cap boundaries; registered `test:b2g93-mail-lifecycle` in `package.json`.

## Important limitations / residual risks

- The cap remains a **per-invocation count check**, not an atomic cross-invocation reservation. Concurrent Edge Function invocations can still race beyond the daily cap. A transactional database reservation/RPC would require a separately reviewed schema/security change and owner approval; none was made.
- A process crash after inserting `pending` but before finalization can leave a pending row that is not automatically recovered. No stale-pending timeout/recovery policy is introduced.
- If the provider accepts a message but the final status update fails, the row can remain pending. The function logs this; the message is counted as accepted for the current invocation. Reconciliation/monitoring is still needed.
- Historical rows previously marked `sent` before provider delivery cannot be safely classified or retried automatically. No historical data was queried or modified.
- Test-mode behavior remains unchanged (log inserted after provider acceptance).
- No retention period, pruning, recipient-data deletion, account-deletion propagation or provider-log retention was implemented.
- The live ACL/RLS state remains as recorded in Session 459. The B2-F staging-only security migration was not applied and must not be treated as production-authorized.

## Files changed

- `supabase/functions/mail-lifeline/index.ts`
- `supabase/functions/mail-lifeline/lifecycle.ts` (new)
- `supabase/functions/mail-lifeline/lifecycle.test.ts` (new)
- `package.json`

Commits on the PR branch:
- `5ea95ce5065cee965872d7268ae83f464d9d9f19` — pending/sent/failed lifecycle and retry implementation
- `37f88c5f30ac5ba9a1814e7125e4d996b3b755a5` — lifecycle helper module
- `683689d8d8ed30732f9d4296fc7b96456d949c4e` — initial lifecycle tests
- `9d4f7dc33502ac65a45b76f5f2fac9b9cd5805a0` — explicit failed-state retry gate
- `a18ad33dd75e95fefd6792f4be745bbd0580b5f8` — preserve accepted-send accounting on log finalization failure
- `937a2973bf79d1f800366566fd70a6db1faa99d0` — remove unused local
- `25faa7344289897dae8b2c7e080aab47ead6b8ec` — remove remote test dependency
- `ed5f891ebe6d0a6832591255833d677ed4cf703a` — test import formatting
- `26b0d9d6cc267240a71e39693b1235f36688704a` — register test command

## Validation

- GitHub re-fetch confirms PR #30 head `26b0d9d6cc267240a71e39693b1235f36688704a`, OPEN / DRAFT / UNMERGED.
- Exact-head pull_request workflow runs: 0 returned.
- Exact-head push workflow runs: 0 returned.
- Source files and package script re-fetched from the final branch head.
- Deno lifecycle test command is registered but **NOT RUN**; Deno runtime availability was not established.
- Node repository guard, TypeScript, full build, broader regressions, deployed Edge Function, email-provider delivery, browser/device/accessibility, mailbox, retention and end-to-end export/deletion: NOT RUN.
- No production function deployment/invocation, database/schema/RLS/ACL change, data read/write/deletion, secret access, mailbox test, merge or PR-close action.

## Status and next actions

- F9.3-008 delivery-state source defect: **SOURCE CORRECTION COMMITTED; TEST EXECUTION / CI / DEPLOYED VERIFICATION OPEN**.
- F9.3-008 retention, historical-state reconciliation, provider logs and account-deletion propagation: OPEN.
- B2G-9.3: IN PROGRESS / NOT ACCEPTED / NOT SEALED.
- B2G-8.3: separately OPEN / NOT SEALED.
- B2-F G-11: DEFERRED.
- M5: NOT ACCEPTED. M6: CLOSED / NOT ELIGIBLE.

Next: run `npm run test:b2g93-mail-lifecycle` in a Deno-enabled runner, then repository Node guard, TypeScript and build; inspect exact-head Actions. Review the complete diff and add tests for the Supabase claim/finalization adapter, including unique collision, failed retry, sent/pending duplicate, update errors and crash/pending recovery. Keep the daily-cap concurrency limitation explicit; do not introduce a database RPC or production hardening without a separate approved plan. Complete the remaining B2G-9.3 retention/data-rights/runtime gates before any seal recommendation.

No deployment or production mutation occurred.
