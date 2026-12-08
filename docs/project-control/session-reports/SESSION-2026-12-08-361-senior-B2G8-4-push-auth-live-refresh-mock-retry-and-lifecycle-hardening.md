# Senior Session 361 — B2G-8.4 push/auth/live-refresh/mock-retry and lifecycle hardening

**Date:** 2026-12-08  
**Workstream:** M5 → B2 → B2G-8.4  
**Disposition:** ADDITIONAL IMPLEMENTATION + EXACT-HEAD AUTOMATED VALIDATION PASS; **NOT SEALED**  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g84-network-status-live-region-2026-12-08`  
**Exact tested HEAD:** `649f168ae98c02821116170ffd955817afe3c5e2`  
**PR:** [#23](https://github.com/eduapexia-hub/apexia/pull/23) — OPEN / DRAFT / UNMERGED  
**Base:** `senior/b2g85-device-accessibility-validation-2026-12-08` at `91c426a2429e444b7ff44991d7ee32695f289ca5`

## 1. Relay and safety constraints

- Continued from Session 360 and the B2G-8.4 contract. B2-F G-11 remains DEFERRED.
- B2G-8.3's owner-accepted network-only safety interlock is unchanged: no Cache Storage reads/writes, no offline-content promise and no new persistence.
- No database/schema/RLS/auth configuration, push secret, billing, Cloudflare control, production branch or deployment change. No merge.
- PR #23 remains draft/unmerged. This session does not claim browser/device/runtime acceptance or a B2G-8.4 seal.

## 2. Additional implementation

1. **PushSetup:** Push POSTs now reject non-2xx responses. Heartbeat failure is shown separately from page connectivity with user retry. Subscription failure remains visible and retryable; an existing browser subscription is reused after failed server registration. Synchronous refs prevent rapid duplicate heartbeat/subscribe POSTs.
2. **Login and OwnerGate:** Email OTP requests validate the address, expose busy/status/error states, preserve local profile and entered email, and guard duplicate requests. OwnerGate distinguishes unavailable auth/profile service from genuine access denial, offers owner-check retry and guards duplicate OTP requests.
3. **Stale live-data disclosure:** DbPublic and LiveStrips retain previously loaded results during refresh and label them potentially out of date after a failed refresh. Busy refreshes are announced. DbResources no longer hides previously loaded files after failed refresh.
4. **LiveBoard strictness:** LiveBoard now uses `dbPublishedStrict` and new `feedPublishedStrict`, so swallowed helper failures reach the component. Failed refresh preserves last successful live items with stale disclosure; first-load failure shows system fallback and says it may not contain current updates.
5. **Question-bank retry correctness:** Failed manifest and subject-shard promises are evicted from module caches, so retry issues a fresh request. AutoSeries catalogue, /tests/series, /tests/auto and /tests/exam distinguish request failure from a genuinely growing/empty pool and provide retry. Missing route selections are not shown as endless loading.
6. **Optional live question supplements:** Static mock questions remain usable if the optional live admin-question supplement fails, but the affected paper explicitly says it uses the static bank only. A failed required static shard instead produces unavailable state and retry, not a smaller paper presented as complete.
7. **Admin count and Practice:** Admin's question-bank count distinguishes unavailable from zero and has retry. Practice result writes have a synchronous duplicate guard; if local persistence fails, answers remain on the page with an explicit error.
8. **PWA registration/update:** Service-worker registration failure is visible with retry. Browser-confirmed update failure has a user-initiated `registration.update()` retry. A successful update check alone does not clear failure; browser lifecycle progress must confirm it. No forced `skipWaiting` or `clients.claim` was added.

## 3. Exact-head validation

Two GitHub Actions validation jobs ran at exact HEAD `649f168ae98c02821116170ffd955817afe3c5e2`:
- Push run [48125440377](https://github.com/eduapexia-hub/apexia/actions/runs/48125440377) — focused-and-build job **SUCCESS**.
- Pull-request run [48125455507](https://github.com/eduapexia-hub/apexia/actions/runs/48125455507) — focused-and-build job **SUCCESS**.

Evidence:
- `npm ci`: PASS.
- `npm run test:b2g84-network-ux`: **28/28 PASS**, zero failures.
- `npx tsc --noEmit`: PASS.
- `npm run build`: PASS; production build generated **1,300/1,300** static pages.
- Repository assertions: NUMBERS, performance, learning-topic index, R18, gallery gate, editable-reasoning export and B2G-1 snapshot manifest passed.
- Snapshot manifest: 10 committed artifacts match exact Git blob hashes. Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`; hash integrity is not atomic-generation proof.
- Dependency installation still reports **8 vulnerabilities (1 moderate, 7 high)**. No unreviewed dependency upgrades were applied.

An earlier exact-head run at SHA `b48b109060fc9d3e9ad573a1b5fa6d1dd6975a3b` exposed a source-test assertion mismatch for the exam mock hook's expanded return object. The assertion was corrected; the application change is covered by the passing 28-test suite and TypeScript/build checks at `649f168ae98c02821116170ffd955817afe3c5e2`.

## 4. Remaining B2G-8.4 blockers

- **AdminEditors nested mutations:** content-editor child components still need a complete operation-by-operation review of create/update/import/delete requests, in-flight disablement, duplicate-mutation guards, failure retention and retry semantics. OwnerGate and admin question-bank count improvements do not close every nested editor action.
- Native Bengali and Hindi copy still needs a genuine native-language reviewer. No self-review is represented as native approval.
- No live Supabase/API fault injection, browser online-event-with-failed-request test, offline/reconnect test, service-worker waiting/update/multi-tab lifecycle test, no-JS smoke test, or React/component/E2E runtime suite was run.
- B2G-8.5 real Android/browser installability, keyboard, screen-reader, contrast, 200% zoom/reflow and reduced-motion checks remain downstream and unperformed.
- B2G-8.6 performance/device regression validation remains downstream and unperformed.
- Static source-contract tests and a successful build do not substitute for runtime/manual gates.

## 5. Disposition and next senior

**B2G-8.4: IN PROGRESS / NOT SEALED.** Request-state implementation has expanded and exact-head automated validation is green, but nested AdminEditors mutation semantics, native-language review and manual/runtime gates remain open.

**B2G-8 overall: NOT SEALED. B2-F G-11: DEFERRED. M5: NOT ACCEPTED. M6: INELIGIBLE.** PR #23 remains OPEN / DRAFT / UNMERGED. Do not merge or deploy.

Next senior: start at `649f168ae98c02821116170ffd955817afe3c5e2`, read this report plus CURRENT_STATE, BLOCKERS, ACCEPTANCE_GATES and the B2G-8.4 contract. First audit AdminEditors nested write actions and add deterministic per-operation tests/guards without touching the network-only service-worker boundary. Then arrange native BN/HI review and browser/device validation.
