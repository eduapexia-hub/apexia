# Senior Session 366 — B2G-8.4 nested editor retry-order remediation

**Date:** 2026-12-09 (Asia/Kolkata)  
**Workstream:** M5 → B2 → B2G-8.4  
**Disposition:** SOURCE REMEDIATION COMMITTED; EXACT-HEAD AUTOMATED CI PASS; RUNTIME/MANUAL ACCEPTANCE OPEN  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g84-admineditors-audit-2026-12-08`  
**Starting PR HEAD:** `f3c236586907355f5c8b176b6c8ca856affd14e9`  
**Exact candidate under Actions:** `e3821d1d72e25ecdaa1d4062ff22c58dbc566261`  
**PR:** #24 — OPEN / DRAFT / UNMERGED

## 1. Recovery and current state

Re-read the Library master operating prompt `ApexJobMasterGPT.md`, then reconciled PR #24, the Session 365 report, archive index, current-state/blocker/acceptance/roadmap/work-register records, and exact branch source. PR #24 remains OPEN / DRAFT / UNMERGED, base `senior/b2g84-network-status-live-region-2026-12-08`.

Session 365 had fixed stale responses in the normal nested subject/chapter effects and isolated subject/chapter/lesson error states. Exact tested code SHA was `0a82ec09719361ab84923d6c28d5f460b580704b`, run `48141169333` SUCCESS (network 28/28, AdminEditors 14/14, TypeScript/build/repository assertions, 1,300 static pages).

A further exact-source review found the manual `retryLoad` path performed chapter/lesson reads without the same request invalidation as the normal effects. A delayed retry could overwrite the selected list after the administrator changed subject/chapter.

## 2. Changes committed

Updated `components/AdminEditors.tsx`:

- Added a ref-backed current subject/chapter selection snapshot, updated synchronously by selector handlers.
- Added independent request-generation refs for chapter and lesson reads.
- Normal effect requests and manual retry requests now share generation invalidation, so a newer request supersedes an older one.
- Retry handlers capture selected IDs and verify both request generation and current selection after awaits before mutating list/error state.
- Effect cleanup increments the request generation, invalidating outstanding retry work on selection change and unmount.
- Existing independent subject/chapter/lesson error states and stale-response lifecycle checks are retained.

Updated `tests/b2g84/admin-editors-safety.test.mjs`:

- Added a fifteenth AdminEditors source-contract assertion covering synchronous selection tracking, request-generation coordination, selector wiring and retry response guards.
- Updated the earlier nested-effect assertions to match generation-based invalidation and cleanup paths. These were corrected to test the implementation contract, not to reduce coverage.

## 3. Commit and validation history

Commits on the task branch:

- `7b962165a751a7e999a869ae7357e1894ab64258` — retry response generation guards.
- `26ffe7f4e96517643dd4bca14ad80baee270ac4e` — retry regression assertion.
- `bdf342680494608a66f738a9fed8c08c497c2774` — cleanup invalidates retry work on unmount.
- `454ee26a8e0a75d79343c7b060b2c7261bc265ee` — cleanup regression expectations.
- `63cb2275948033b51cf5bdc158f3dc63f35285fa` and `e3821d1d72e25ecdaa1d4062ff22c58dbc566261` — corrected nested-effect assertions for the request-generation contract.

Validation history retained honestly:

- Actions runs `48146146273` and `48146152299` failed at the AdminEditors suite because an existing test still expected the old four plain cleanup callbacks. Network UX 28/28 passed; later steps skipped.
- Run `48146416979` failed the same older test's assumption that stale guards were expressed as `if (!active) return`; the implementation now also checks request generations. Network UX 28/28 passed; later steps skipped.
- The expectations were updated to assert the actual generation-aware cleanup and stale-response contract. They were not removed or relaxed.
- Exact candidate run `48146684143` (#236) on `e3821d1d72e25ecdaa1d4062ff22c58dbc566261` completed SUCCESS. Network UX 28/28 PASS; AdminEditors 15/15 PASS; TypeScript PASS; production build PASS; 1,300/1,300 static pages generated; repository build assertions PASS. Additional logged assertions: B2G-1 snapshot manifest 10/10 artifact hashes; NUMBERS 138 values / 11 identities / 6 files; performance assertion PASS; R18 60 typed counts across 728 Jobs pages; gallery exclusion PASS; editable reasoning export 88/88 URLs with 85 deep lessons verified and 3 legacy/baseline parity checks. `npm ci` reported 8 vulnerabilities (1 moderate, 7 high); no uncontrolled upgrades were made.

## 4. Remaining acceptance blockers

This remediation is source-level request coordination and source-contract coverage. It does not yet prove rendered React/database behaviour.

Still OPEN / NOT RUN:

- Deterministic rendered component/browser test with delayed subject/chapter/lesson responses and retry races.
- Safe non-production API fault injection for read failures/retries and resource upload/delete cleanup failures.
- Durable orphan-storage cleanup/recovery beyond component state.
- Genuine native Bengali and Hindi copy/content review.
- Browser offline/reconnect, service-worker update/waiting/multi-tab lifecycle validation.
- B2G-8.5 Android/browser installability, keyboard, screen-reader/TalkBack, contrast, 200% zoom/reflow and reduced-motion validation.
- B2G-8.6 performance/regression validation.
- Dependency vulnerability triage: prior `npm ci` reported 8 vulnerabilities (1 moderate, 7 high); no uncontrolled dependency upgrades were made.

The repository's current package scripts/devDependencies do not include a dedicated React component testing harness. Avoid claiming component-level proof from the Node source-contract suite. Evaluate a zero-cost isolated harness or browser runner without touching production services or changing dependencies without a reviewed reason.

## 5. Boundaries and review

- No live Supabase/database writes, schema/migration/RLS/auth changes, production data changes or credential/secrets actions.
- No Cloudflare production deployment/control change, billing change, PR merge or branch-history rewrite.
- No service-worker Cache Storage behaviour change; worker remains network-only.
- No junior task was assigned; senior retained implementation and review accountability.
- Source review was performed by this senior; no independent human reviewer is claimed.

## 6. Disposition and next action

B2G-8.4 remains **IN PROGRESS / NOT SEALED**. B2G-8.5 must not be accepted as complete or used to bypass unresolved 8.4 gates. B2-F G-11 remains **DEFERRED**. B2G-8 overall and M5 remain **NOT ACCEPTED**; M6 remains ineligible.

Next exact actions:
1. Re-fetch run `48146684143` and record its final outcome against exact candidate `e3821d1d72e25ecdaa1d4062ff22c58dbc566261`.
2. If the production build/repository assertions pass, continue with a deterministic delayed-response runtime harness design and non-production validation preparation; do not call the source suite runtime proof.
3. Update all control records and archive index with the final Actions result and precise residual blockers.
4. Keep PR #24 OPEN / DRAFT / UNMERGED until all required gates and owner acceptance are satisfied.

## 7. Runtime-harness feasibility check

A follow-on read-only inspection of `package.json` and `package-lock.json` found no installed React component/browser test harness packages: `@testing-library/react`, `@testing-library/dom`, `react-test-renderer`, Playwright, Puppeteer, jsdom, Vitest, Jest and happy-dom are absent. No dependency was added and no install/lockfile mutation was made. The next senior should first design a bounded, isolated delayed-response test strategy; if a new dependency is necessary, document its size/security/vulnerability impact and zero-cost CI feasibility before changing the lockfile. Do not relabel source-contract tests as runtime proof.
