# Apexia Jobs — Senior Session 510

**Date:** 16 December 2026  
**Task:** B2G-8.3 — discover and retire the nested Life Engine service worker; reconcile the release-resource inventory  
**Role:** Sole Senior — project controller, architect, implementer and reviewer  
**Repository:** `eduapexia-hub/apexia`

## 1. Continuity and authority

Continued directly from Session509 on the live PR #37 branch `senior/m5-b2g83-release-inventory-2026-12-16`. PR #37 remained OPEN / DRAFT / UNMERGED and based directly on PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #35 and PR #36 are separate M5 R10/WBMSC workstreams; their stack relationships were preserved.

- Starting PR #37 source head: `afcba3806eeef57cd7577261ed4d52867077d3a4`.
- Application/test candidate produced in this session: `6e973aa5cae453e6f4b3a1bda2cd46c1c7a02d2f`.
- PR #37 remains OPEN / DRAFT / UNMERGED; no retarget, merge, close or force-push.

The governing manual was read from repository root `ApexJobMasterGPT.md` (canonical v3.0, 10 December 2026), together with project controls and the relevant B2G-8.1/8.2/8.3 records. Existing owner decision D-B2G-033 authorizes B2G-8.3 implementation under those controls. It does not authorize production cache activation/deployment or waive acceptance evidence.

## 2. Frozen scope and exclusions

**In scope:** review the existing PR #37 worker source, generator, Life client, cache lifecycle and prior offline test; correct the duplicate worker and outdated contract; expand focused tests; classify the nested worker correctly in the deterministic inventory; record a dated continuity report.

**Out of scope:** enabling or activating production caching; production deployment; signing-key creation/custody or secret changes; DB/schema/Auth/RLS/data changes; push backend changes; paid services; merge/close/ready-for-review or PR retargeting; reopening B2G-8.4/8.5/8.6.

## 3. Finding — B2G83-F-LIFE-SW-001

The Session509 candidate claimed the site was network-only after Session347's root worker safety interlock. A bounded source review of the actual Life route found that this assertion did not cover the whole application:

- `public/jobs/assets/life.js` registered a second worker at `/jobs/life/sw.js`, with scope `/jobs/life/`.
- `public/jobs/life/sw.js` precached the Life dashboard, profile, calendar, examination pages, catalogue and supporting assets.
- Its fetch handler intercepted GETs in the Life scope and wrote successful responses to a separate `apexia-life-*` Cache Storage namespace.
- The nested worker also used `skipWaiting()` / `clients.claim()` and its own cache cleanup lifecycle.

This conflicted with B2G-8.1's single-existing-worker invariant and meant the root-worker-only Session347 review had missed a second cache path. The previous blanket “network-only” statement was therefore overbroad. No evidence was found that a specific user's private data was cached; no such inference is made.

## 4. Changes committed on PR #37

One grouped source/test commit, `6e973aa5cae453e6f4b3a1bda2cd46c1c7a02d2f`, changed:

1. `app/jobs/life/_gen/build-life.mjs`: the build generator now emits only a one-time retirement shim at the legacy scoped path; it no longer emits a Life cache/precache/fetch worker.
2. `app/jobs/life/_client/life.js`: the Life client registers root `/sw.js` with scope `/`; it asks an exact existing `/jobs/life/` registration to update so the compatibility shim can retire it. Service-worker support remains optional and failures do not make an offline claim.
3. `public/jobs/assets/life.js`: generated client output matches the maintained source exactly.
4. `public/jobs/life/sw.js`: shim uses only the positively owned `apexia-life-*` prefix, awaits cleanup, then unregisters itself. It has no install/fetch handler and no Cache Storage open/read/write. If cleanup fails, activation rejects and unregister is not reached.
5. `tests/b2g83/service-worker-safety.test.mjs`: three tests added for owned-cache-only retirement, failed cleanup not unregistering, and the shared root-worker/generator/client contract.
6. `scripts/b2g83/resource-inventory.mjs` and `tests/b2g83/resource-inventory.test.mjs`: `jobs/life/sw.js` is explicitly `CONTROL_OR_NAVIGATION` / `NOT_ADMITTED`.
7. `app/jobs/life/_tests/offline_test.py`: replaced obsolete “offline after one visit” assertions with a fresh-context root-worker and uncached-catalogue network-required probe.

The shim is a migration artifact, not offline feature delivery. Existing old registrations will only retire when the updated file is served and the browser activates that new worker after prior controlled clients release it. No deployed/browser migration is claimed.

## 5. Exact candidate validation

Integrated PR Actions run [49662184232](https://github.com/eduapexia-hub/apexia/actions/runs/49662184232) completed **SUCCESS — 6/6 jobs** at source/test SHA `6e973aa5cae453e6f4b3a1bda2cd46c1c7a02d2f`.

Exact log evidence:
- `npm run test:b2g83-sw`: **17/17 PASS**, 0 failed, 0 skipped. This includes the three Life-worker retirement tests.
- Complete M5 Python reader/offline-contract suite: **294/294 PASS**.
- M3 Life Engine regression suite: **189/189 PASS**.
- TypeScript check, production build/repository assertions, client bundle/static routes, B2G-1 source bundle and validators, B2G-9.1 cycle/legacy parity, B2G-2 component/layout/domain/accessibility contracts, M2B role compatibility, M4 feeds/routes, protected canonical data check, B2G-8.3 worker regression, B2G-8.4/8.5/8.6 and mail-lifecycle validations all passed in the web-regression or respective successful jobs.
- B2G-7.3 network-disabled synthetic adapter job and disposable PostgreSQL 17 migration contract passed.
- Read-only anonymous Jobs Data API probe job passed. This is reachability evidence only, not a production security acceptance.

### Exact inventory generated in the same workflow

- Workflow release identity: `778c5ba61f550df1cafea1adb964a7d4821f2b30` (PR workflow checkout/release commit; distinct from the PR head SHA).
- Inventory digest: `70512ec85b36f4140dea31432bdb4a2ed024092c38488cb3e1acbfbdc5a23e56`.
- 795 public entries; 44,057,110 decoded bytes; 6,724,520 synthetic gzip estimate.
- Class counts: CONTROL_OR_NAVIGATION 5; GENERATED_JOBS_PAGE_REVIEW 726; OTHER_PUBLIC_FILE_REVIEW 38; OVERSIZED_BLUEPRINT 1; PUBLIC_DATASET_REVIEW 16; STATIC_ASSET_CANDIDATE_REVIEW 9.
- Disposition: 794 NOT_ADMITTED, 1 EXCLUDED, **0 admitted**; the service worker may not consume this inventory.

The synthetic gzip estimate is not actual HTTP/CDN transfer measurement or supported-device storage measurement. It cannot be used as a final cache budget.

## 6. Baseline and disposition

Reused Session509's complete public-resource inventory baseline, B2G-8.1 freshness/product contract, B2G-8.2 cache integrity/privacy/security/update design, Session347's root-worker safety interlock and D-B2G-033. The only delta reopened was the concrete nested Life worker and associated inventory classification; no unrelated authority, syllabus, host, source-family or M5 dataset re-audit was performed.

**Disposition:** `B2G83-F-LIFE-SW-001` is source-remediated and exact-candidate CI-verified on PR #37. Deployed browser state and legacy Cache Storage cleanup remain UNVERIFIED / NOT RUN.

**B2G-8.3 overall remains IN PROGRESS / NOT SEALED.** Open gates include:
- trusted release root/authenticity and key custody model;
- semantic per-resource allowlist, version/freshness/schema/identity validation;
- actual HTTP transfer and supported-device storage budgets;
- complete staged snapshot/atomic commit, failure recovery, quota, active pointer, old-known-good retention, update/rollback and concurrent-tab tests;
- browser/Android Cache Storage lifecycle and manual validation.

No resource has been admitted. The retirement shim does not establish offline availability.

## 7. Owner intervention and non-actions

No new owner decision is needed for this source-level correction: D-B2G-033 already authorizes implementation. A separate explicit owner approval remains required before production cache activation/deployment or any new secret/key custody.

No production deployment, Cache Storage activation, DB/schema/Auth/RLS, production data, secret/key, billing, provider, destructive, branch-history or PR lifecycle action occurred. No network acquisition or manual browser/Android test occurred in this session.

## 8. M5 status and next action

M5 remains **NOT ACCEPTED**. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M6 remains **CLOSED / NOT ELIGIBLE**.

**Next:** continue bounded resource-by-resource provenance, freshness/schema and trust-root design using the refreshed Session510 inventory. Keep every resource `NOT_ADMITTED` until each B2G-8.2 gate has evidence. Do not start M6 or claim B2G-8.3 sealed.

## 9. Files changed and publication

Application/test paths in the candidate commit:
- `app/jobs/life/_gen/build-life.mjs`
- `app/jobs/life/_client/life.js`
- `public/jobs/assets/life.js`
- `public/jobs/life/sw.js`
- `tests/b2g83/service-worker-safety.test.mjs`
- `scripts/b2g83/resource-inventory.mjs`
- `tests/b2g83/resource-inventory.test.mjs`
- `app/jobs/life/_tests/offline_test.py`

Control records updated together with this report: canonical manual continuation checkpoint, project-control README/current state/work register/session log/evidence index/blockers, report index and Session509 technical note dated addendum. Final PR head and fetch-back state are recorded in the corresponding current checkpoint after publication.
