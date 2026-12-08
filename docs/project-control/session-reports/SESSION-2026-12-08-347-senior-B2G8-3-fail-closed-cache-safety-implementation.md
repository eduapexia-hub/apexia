# Apexia Jobs — Senior Session 347

**Date:** 2026-12-08  
**Task:** B2G-8.3 initial fail-closed service-worker cache-safety implementation  
**Role:** Sole Senior — project controller, architect, implementer and reviewer  
**Repository:** eduapexia-hub/apexia

## 1. Owner authority

The owner explicitly approved proceeding with B2G-8.3 implementation in the current conversation, subject to the B2G-8.2 security constraints, zero-cost policy, isolated changes and no production deployment/database mutation without separate approval.

This authorizes implementation within the B2G-8.2 design; it does not waive unresolved trust, budget, test, review or release gates. No production deployment, database/Supabase mutation, auth/RLS change, paid service, billing action, primary-branch merge or production adoption was authorized or performed.

## 2. Bootstrap and source recovery

Read the Library copy of `ApexJobMasterGPT.md`, including the senior role, source-of-truth, bootstrap, project-control, session archive, review and end-of-session requirements. Recovered Session 346, B2G-8.2 governing design, B2G-8.1 contract, B2G-8.0 inventory, current control centre, archive index and live PR #19.

Verified:
- Repository: `eduapexia-hub/apexia`.
- Predecessor branch: `senior/b2g80-close-b2g81-entry-2026-12-08`.
- Prior recorded Session 346 final head: `5c51313f01bb171d8435246ab37f6020aab267e6`.
- New isolated branch created from the live predecessor branch ref: `senior/b2g83-cache-safety-baseline-2026-12-08`.
- Branch creation response did not expose its exact parent SHA; no unverified parent SHA is asserted.
- PR #19 remains OPEN / DRAFT / UNMERGED and was not modified, merged or closed.

## 3. Source findings

Fetched and inspected the exact current predecessor-branch source for `public/sw.js`, `public/manifest.json`, `components/PwaSetup.tsx`, `components/PushSetup.tsx`, `app/layout.tsx`, package scripts and the 8.2 design.

The existing worker:
- precached a mixed `CORE` route list including `/notifications` and `/onboarding`;
- cached arbitrary same-origin GET page responses except only `/api`, `/admin` and `/auth`;
- cached bank shards without status/MIME/schema/size/digest validation;
- performed cache writes without consistently awaiting them;
- fell back to the homepage for any failed uncached page request;
- used unconditional `skipWaiting()`, deleted every other cache namespace and called `clients.claim()`.

The static blueprint JSON referenced in the old precache is 17,144,211 UTF-8 text characters at retrieval. This is not a candidate for unbounded precaching. No claim is made that a specific personal response was actually cached on a user's device.

## 4. Changes made

On the isolated B2G-8.3 branch:

1. Replaced `public/sw.js` with a fail-closed safety worker:
   - no fetch event handler;
   - no Cache Storage reads, opens, writes or namespace enumeration;
   - activation waits for deletion of only the exact legacy cache `apexia-v253-2026-11-06-wave36-editorial`;
   - no `skipWaiting()` or `clients.claim()`;
   - push display and notification-click deep-link behaviour retained.
2. Updated `components/PwaSetup.tsx` to replace the unsupported saved-pages/lessons promise with: “You’re offline. Online-only pages and live updates may be unavailable.”
3. Added `tests/b2g83/service-worker-safety.test.mjs` with five focused Node VM tests.
4. Added `npm run test:b2g83-sw` to `package.json`.
5. Added governing implementation record `docs/b2g/B2G-8.3_FAIL_CLOSED_SERVICE_WORKER_CACHE_SAFETY_IMPLEMENTATION_2026-12-08.md`.

No new dependencies, manifest changes, push backend changes, DB/Supabase changes, secrets or infrastructure were introduced.

## 5. Tests and exact evidence

Fetched back from the implementation branch:
- `public/sw.js`: blob `f3884875244cd4ba56a4869c7f59fe63d2e0bab3`
- `components/PwaSetup.tsx`: blob `e04fa127e780cb94740d0310e5c07cb5284d2ecd`
- `package.json`: blob `46d733feb88e5d53158d88c97611aca9ea877d91`
- `tests/b2g83/service-worker-safety.test.mjs`: blob `e8f3b4f8d85dc097f6de023af3779dcf3768aed6`

The fetched worker, PWA setup source and test file were reproduced in an isolated local Node workspace. Command:
```sh
node --test tests/b2g83/service-worker-safety.test.mjs
```

Result: **5 tests, 5 passed, 0 failed, 0 skipped**. The cases cover no fetch interception/cache reads/writes, exact legacy-cache deletion awaited by activation, push delivery, notification deep-link navigation and truthful offline banner text.

This is mocked Node VM evidence only. It is not execution inside a complete Git checkout, a real browser Service Worker, Android, persistent Cache Storage, offline network, concurrent tabs or a deployed preview. No full build, dependency install, GitHub Actions run, browser/device/accessibility/performance test, deployment, DB/Supabase action or billing action was performed.

## 6. Open qualifications and disposition

**B2G-8.3: IN PROGRESS — FAIL-CLOSED SAFETY INTERLOCK IMPLEMENTED; OFFLINE CACHE IMPLEMENTATION NOT COMPLETE; NOT SEALED.**

- Trusted release-manifest authenticity/key custody remains OPEN. No signing key or paid key service was created. No cryptographic authenticity claim is made.
- Numeric cache budgets remain OPEN. Complete asset inventory and supported-device measurements are not available. The 17,144,211-character blueprint JSON is excluded.
- Lesson/topic, seed-test, bank-shard and hashed-build-asset caching is not implemented. Current behaviour is network-only after the new worker activates.
- Browser/Android Cache Storage, offline/update/rollback, multi-tab, quota, accessibility and performance evidence remain NOT RUN.
- Independent human review was NOT PERFORMED.

This is a conservative security transition, not delivery of the full offline product.

## 7. Next actions

1. Establish a zero-cost release-manifest trust model and explicit trust-root/compromise statement.
2. Inventory all candidate resources and sizes; retain strict privacy exclusions and do not cache the large blueprint JSON by default.
3. Implement the trusted build manifest and validation/commit pipeline only after the trust/build boundary is settled.
4. Add per-class positive/negative and failure-injection tests, including staged commit, pointer recovery, quota and old-build retention.
5. Run exact-SHA tests and, when available without billing risk, browser/Android offline/update checks.
6. Keep 8.3 open until all applicable 8.2 acceptance gates are evidenced; then proceed to 8.4.

B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED; M6 remains ineligible.


## 8. End-of-session publication verification

- Session 347 implementation and control artifacts were published on `senior/b2g83-cache-safety-baseline-2026-12-08`.
- Final pre-report-closeout branch head: `2c003d4692d11b13bd2e963589833ee60984e2a4`. The final report amendment is the closeout commit after this checkpoint.
- PR #20: OPEN / DRAFT / UNMERGED; base branch `senior/b2g80-close-b2g81-entry-2026-12-08`, base SHA `5c51313f01bb171d8435246ab37f6020aab267e6`; head branch `senior/b2g83-cache-safety-baseline-2026-12-08`. No merge or deployment.
- PR #19 remains OPEN / DRAFT / UNMERGED; it was not modified or merged.
- Exact-head Actions/CI execution was not initiated. No Actions result is claimed.
- Source files, test file, B2G-8.3 implementation record and project-control/session archive updates were published through GitHub and are subject to final fetch-back verification.
- No full build, browser/device/offline, accessibility/performance, database/Supabase, auth/RLS, secret, deployment or billing action occurred.


### Runtime environment closeout

- Node runtime: `v22.16.0`.
- Execution workspace: isolated temporary local workspace containing the exact fetched-back worker and test source blobs listed in §5; no package installation or full repository checkout.
- Command actually executed: `node --test tests/b2g83/service-worker-safety.test.mjs`.
- Result: 5/5 PASS, 0 fail, 0 skipped.
- Final pre-amendment branch head: `7fe9a16d26829658ee1d45e3cabedcb66fd7570c`; this report amendment is the final Session 347 closeout commit.
