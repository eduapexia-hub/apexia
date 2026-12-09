# Senior Session 382 — B2G-8.6 exact-run follow-up and source-boundary review (2026-12-09)

## Instruction and scope
Continue B2G-8.6 from Session 381. Poll and inspect the exact-SHA Actions run, independently reconcile the live PR head, review the static audit implementation and service-worker/PWA boundaries, and record only evidence actually available. No B2G-8 closure or M5 acceptance is inferred.

## Repository and PR state
- Repository: `eduapexia-hub/apexia`.
- B2G-8.6 branch: `senior/b2g86-performance-regression-2026-12-09`.
- Live PR #26: OPEN / DRAFT / UNMERGED; base `senior/b2g85-device-accessibility-validation-2026-12-09`; current observed head `bb091656fc9b47765c2198d6b95ed2f9ef486aa3`.
- PR #25 remains OPEN / DRAFT / UNMERGED.
- Compared tested candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97` to current PR #26 head: 10 commits ahead, 0 behind; all 10 intervening commits are project-control/session-report documentation only.
- Compared 8.5 base `badd9691833b36ccfe4c27ba1604201e906150b7` to tested candidate: 4 commits ahead, 0 behind; exactly four changed paths: `.github/workflows/b2g86-performance.yml`, `package.json`, `scripts/b2g86-static-artifact-audit.mjs`, and `tests/b2g83/service-worker-safety.test.mjs`.

## Exact Actions run — observed checkpoint
- Run [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643), push event, exact candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`.
- At the latest inspection the workflow remained IN_PROGRESS; job `exact-build-and-regression` was active.
- Steps 1–8 completed successfully: job setup; exact revision checkout; Node setup; locked dependency install; TypeScript; production build/repository assertions; exported route/question-bank integrity; bundle/practice-HTML bounds.
- Step 9, “Measure exact static-export artifacts”, remained IN_PROGRESS.
- Steps 10–13 remained PENDING: B2G-8.3 service-worker/cache-safety; inherited B2G-8.4 network UX; inherited B2G-8.4 AdminEditors; inherited B2G-8.5 installability/accessibility source regressions.
- No terminal workflow conclusion or static-audit output was available. Job-log retrieval returned a storage 404 while the run was active; this is not a test failure. Do not claim the audit or inherited suites passed.
- The workflow has a 40-minute job timeout. Re-poll the same run before starting another run or changing source.

## Independent source and audit review
### Static artifact audit
- Reviewed `scripts/b2g86-static-artifact-audit.mjs`: reads the completed `out/` export, inventories HTML, Next static JS and CSS, calculates raw/gzip/Brotli sizes and SHA-256, resolves discovered local JS/CSS references from HTML, and fails on missing local references or paths escaping the export root.
- The script makes no network requests and expressly does not measure browser LCP/CLS or HTTP transfer.
- Coverage limitation: it does not inventory image/font/media payloads, runtime decoded memory, device storage, live third-party requests or browser performance. Per-route referenced JS/CSS sums are transfer-size estimates from local files, not observed HTTP responses.
- The audit JSON is written inside `out/`; no workflow artifact upload is configured. The step's compact JSON summary and pass/fail message are the durable run-log evidence if the run completes. Do not add artifact retention without reviewing the user's $0/Actions storage boundary.
- Existing `check:routes` verifies 13 named static paths and question-bank manifest/shard integrity; it does not establish the complete generated-route denominator. Existing `check:bundle` checks the largest eight JS chunks against the 750 KB raw bound (admin chunks warn) and `out/practice.html` against 200 KB. Both are explicitly invoked after build by the new workflow.

### PWA/cache and privacy boundary
- Re-fetched `public/sw.js` from the live 8.6 branch: no fetch handler; no Cache Storage content reads/writes; activation awaits deletion of only `apexia-v253-2026-11-06-wave36-editorial`; push and notification-click handlers remain.
- Re-fetched `public/manifest.json`: standalone display, root start URL, 192/512 icons.
- Re-fetched `components/PwaSetup.tsx`: offline notice explicitly says live requests may fail and no offline content is guaranteed; status notices use live-region semantics; install/update UI is browser-controlled. Dismissal uses localStorage; no cache-content logic is present in this component.
- Re-fetched `components/PushSetup.tsx`: push subscription/heartbeat uses its own service request and local profile/follow targets; this is not an offline cache. No push or network runtime test was performed in this session.
- `app/offline/page.tsx` was not found at the queried path. This alone does not establish whether any other no-JS or fallback route exists. No no-JS browser execution was performed.
- Root layout includes Supabase preconnect/dns-prefetch; the existing performance assertion's empty third-party list is not evidence of zero third-party network requests.

## Performance evidence qualification
- `docs/PERF_BASELINE.json` and `docs/m2b/PERF_M2B_LOCAL.json` are dated 2026-11-20.
- `app/jobs/_tests/assert-perf.mjs` consumes committed measurements and the current route candidate mapping supplies an empty third-party list. It is a policy/data consistency check, not fresh browser or network measurement.
- No fresh LCP/CLS/Core Web Vitals, HTTP request waterfall, browser cache, decode-memory or device quota measurement was obtained. Keep these NOT RUN unless reproducible, already-available, zero-cost browser tooling is confirmed.

## Changes and decisions in this session
- No application source, tests, package scripts, workflow or runtime behaviour changed.
- No GitHub commit was created in this investigation before this report.
- No junior task was assigned; no independent human review was available.
- No production deployment, Cloudflare production-control change, database/schema/RLS/auth/secret change, Cache Storage enablement, paid service, billing action, PR merge or branch rewrite occurred.
- No acceptance definition was lowered. B2G-8.5 remains owner-accepted SEALED WITH QUALIFICATIONS under D-B2G-029; B2G-8.6 remains IN PROGRESS / NOT SEALED; B2G-8 overall remains NOT SEALED; B2-F G-11 remains DEFERRED; M5 remains NOT ACCEPTED; M6 remains ineligible.

## Exact next actions
1. Re-poll run 48234137643 until terminal; inspect every step and, on completion, obtain logs/summary for static artifact counts, raw/gzip/Brotli totals, missing references and all inherited test counts.
2. If the audit step fails or times out, diagnose its exact failure before changing code. Review whether repeated per-route Brotli recompression is a material runtime bottleneck; if optimization is needed, cache per-file measurements without weakening coverage, then run exact-SHA CI on the new candidate.
3. After exact CI, complete the 8.6 route-denominator, no-JS/freshness/privacy and offline-asset/cache-version review. Preserve the worker's network-only/fail-closed boundary.
4. Keep browser/Core Web Vitals/network waterfall and all carried 8.5 manual device/accessibility/storage/worker/push/no-JS checks explicitly NOT RUN unless actually executed with reproducible evidence.
5. Update project-control records and PR #26 with final exact-SHA evidence; prepare a separate B2G-8 disposition and owner acceptance request only after the objective 8.6 exit criteria are met.

## Evidence links
- PR #26: https://github.com/eduapexia-hub/apexia/pull/26
- PR #25: https://github.com/eduapexia-hub/apexia/pull/25
- Actions run: https://github.com/eduapexia-hub/apexia/actions/runs/48234137643
- Tested candidate: https://github.com/eduapexia-hub/apexia/commit/517d005d00f5dacc8e47de481e8becddf1b9fe97

