# Senior Session 383 — B2G-8.6 route, freshness and offline-boundary review (2026-12-09)

## Scope and checkpoint
Continued B2G-8.6 from Session 382. Re-polled the exact-SHA Actions run, reconciled the route denominator against the existing 8.0/8.4 inventories, reviewed the approved 8.1 freshness/privacy contract, and checked the fail-closed worker regression. No application source or workflow changes were made.

- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g86-performance-regression-2026-12-09`
- PR #26: OPEN / DRAFT / UNMERGED; stacked on B2G-8.5 branch. PR #25 remains OPEN / DRAFT / UNMERGED.
- Exact candidate: `517d005d00f5dacc8e47de481e8becddf1b9fe97`
- Actions run: [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643)

## Exact-SHA Actions status
Latest job poll still reports `exact-build-and-regression` IN_PROGRESS:
- Steps 1–8 PASS: setup, exact revision checkout, Node setup, locked dependency install, TypeScript, production build/repository assertions, exported route/question-bank integrity, and bundle/practice HTML bounds.
- Step 9, static artifact audit: IN_PROGRESS.
- Steps 10–13, service-worker/cache safety, B2G-8.4 network UX, B2G-8.4 AdminEditors, B2G-8.5 installability/accessibility source suites: PENDING.
- Job log retrieval returned a storage 404 while the job remains active. This is an evidence-storage retrieval issue, not a test failure.
- A separate PR-triggered run was cancelled before completing; it is not counted as failure or pass.
- No terminal conclusion, artifact counts, compression totals or missing-reference result is available. Do not seal or claim the pending suites passed.

The static audit implementation recompresses/re-hashes shared referenced JS/CSS files repeatedly for each HTML route. This is a plausible runtime bottleneck, not yet a proven defect. Allow the current exact run to reach terminal status/its 40-minute timeout before modifying the script or starting a replacement. If it times out, memoize per-file measurements without reducing route/reference coverage.

## Route and export denominator review
- Session 344's recursive Git tree inventory enumerated and source-inspected 37/37 Next app route/page entry files.
- The B2G-8.4 Session 355 contract independently records 37/37 route entry files enumerated; nested child/form semantics were still qualified.
- The current `scripts/check-routes.mjs` checks 13 named exported paths plus question-bank manifest/shard integrity. It does not enumerate all generated HTML files or compare a full expected route manifest against `out/`.
- The exact candidate's build step passed, but job logs are unavailable while active; do not infer a current generated-page count from prior builds that reported 1,300 static pages.
- Disposition: source-entry denominator = 37 (historical source inventory, not a fresh recursive tree enumeration in this session); named output smoke set = 13; complete generated-export denominator/reconciliation remains OPEN. No new routes were invented or assumed.

## Freshness, privacy and offline/cache boundary
- Re-read the owner-authorised B2G-8.1 contract: network-required is default; offline capability is explicit; only exact allowlisted public content could ever be cache-eligible; account/auth/profile/progress/answers/history/notifications/admin/owner and mutation responses are excluded; device-local state remains in its existing storage domain.
- The contract defines `checkedAt` as last successful validation of the exact cached representation and `publishedAt` as the authoritative source publication/update date. Build time, browser time or file modification time must not be substituted.
- Database-published exams/resources/PYQs/learning library and other Supabase-backed content have no service-worker cache or stale fallback under the contract. Official notices/current affairs/live boards remain network-required.
- Current `public/sw.js` remains network-only: no fetch handler and no Cache Storage content reads/writes; activation deletes only the exact known legacy namespace. No offline payload cache or approved asset allowlist is implemented.
- Therefore offline asset-cache completeness is NOT APPLICABLE to the current worker, not a passed cache implementation. Keep Cache Storage writes disabled and do not promise offline content.
- Existing `PwaSetup` copy is qualified; browser online/offline events remain connectivity hints, not proof of endpoint success or refreshed data. No no-JavaScript browser execution was performed. Static export HTML and source inspection do not prove no-JS functionality.

## Regression test source review
Reviewed `tests/b2g83/service-worker-safety.test.mjs`: it asserts no fetch interception/cache content access, exact legacy namespace deletion awaited during activation, fail-closed rejection on cleanup failure, and retained push/deep-link behavior. It contains six Node tests including the PWA copy assertion. This is source review only until exact-SHA workflow step 10 completes.

## Performance evidence limits
- `docs/PERF_BASELINE.json` and `docs/m2b/PERF_M2B_LOCAL.json` remain dated 2026-11-20.
- `assert-perf.mjs` consumes committed measurements and a supplied empty third-party list; it is not fresh browser/network measurement.
- No current browser LCP/CLS/Core Web Vitals, HTTP waterfall, live third-party request, image/font transfer, decoded-memory or device-storage evidence was obtained.
- Static audit only covers exported HTML/Next JS/CSS sizes, hashes and discovered local JS/CSS reference resolution.

## Changes, decisions and safety
- Compared exact candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97` with latest PR #26 head `70b9a269e06e2ed4213a76e5808aed5e3bdd2b58`: 30 commits ahead / 0 behind; all changed paths are project-control/session-report documentation. No application source, test, package or workflow file changed after the exact candidate.
- No application source, test, package, workflow or runtime behaviour changed.
- No production deployment, Cache Storage enablement, database/schema/RLS/auth/secrets, billing/paid service, PR merge, branch rewrite or M5/M6 acceptance.
- B2G-8.5 remains SEALED WITH QUALIFICATIONS under D-B2G-029; its manual device/browser/accessibility/network/storage/worker/push/deep-link/no-JS qualifications remain NOT RUN.
- B2G-8.6 remains IN PROGRESS / NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Next actions
1. Poll run 48234137643 until terminal; inspect every step and the static audit output.
2. If step 9 times out/fails, diagnose and optimize repeated per-file compression with memoization, preserve coverage, then run exact-SHA CI on the new candidate.
3. Complete full generated-export route denominator reconciliation; retain 37 source-entry inventory and 13 smoke paths as separate denominators.
4. Complete source-level no-JS/freshness/privacy evidence review and preserve no-JS browser execution as NOT RUN.
5. Update Session 384 and all project-control records/PR #26 only after terminal CI evidence is available. Do not seal without objective exit criteria and owner acceptance.

## Evidence links
- PR #26: https://github.com/eduapexia-hub/apexia/pull/26
- PR #25: https://github.com/eduapexia-hub/apexia/pull/25
- Exact Actions run: https://github.com/eduapexia-hub/apexia/actions/runs/48234137643
- Candidate: https://github.com/eduapexia-hub/apexia/commit/517d005d00f5dacc8e47de481e8becddf1b9fe97
- Route inventory: docs/b2g/B2G-8.0_EXISTING_PWA_IMPLEMENTATION_AND_CLAIMS_INVENTORY_2026-12-08.md
- Offline/freshness contract: docs/b2g/B2G-8.1_OFFLINE_PRODUCT_CONTRACT_AND_FRESHNESS_SEMANTICS_2026-12-08.md

## Static audit metric-accounting finding (source review)

A further source review found a deterministic accounting issue in the audit's per-route estimate: inline JavaScript bytes are included in the full HTML file's raw/gzip size and are then added again to `jsRaw`/`jsGzip`, which is included in `totalReferencedRaw`/`totalReferencedGzip`. This double-counts inline scripts in per-route total estimates. Global HTML totals and separate JS/CSS asset inventories are not affected by that specific double count, but per-route combined totals must be treated as provisional until corrected. The current CI run is allowed to finish unchanged; after its terminal result, correct the accounting and add a focused fixture regression, then rerun exact-SHA CI. Do not use the affected per-route total as a release acceptance metric before that fix.
