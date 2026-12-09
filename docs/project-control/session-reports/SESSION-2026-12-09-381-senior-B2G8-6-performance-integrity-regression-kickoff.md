# Senior Session 381 — B2G-8.6 performance, integrity and regression kickoff (2026-12-09)

## Instruction and scope
Continued after the owner-approved B2G-8.5 qualified seal under D-B2G-029. Began the next sequential B2G-8.6 workstream: exact-SHA performance, integrity, route coverage and regression validation. No M5 acceptance or M6 work.

## Repository and PR recovery
- Repository: `eduapexia-hub/apexia`.
- Starting branch: `senior/b2g85-device-accessibility-validation-2026-12-09`, verified head `badd9691833b36ccfe4c27ba1604201e906150b7` after Session 380 archive index publication.
- Created isolated branch `senior/b2g86-performance-regression-2026-12-09` from that exact 8.5 head.
- Created PR #26, OPEN / DRAFT / UNMERGED, base is the 8.5 task branch. PR #25 remains OPEN / DRAFT / UNMERGED. This is a stacked PR; no merge or production deployment.
- Initial source/test/workflow candidate: `517d005d00f5dacc8e47de481e8becddf1b9fe97`.

## Initial source inventory and findings
### Service worker and cache boundary
- `public/sw.js` exact blob `f3884875244cd4ba56a4869c7f59fe63d2e0bab3`: no fetch handler; no Cache Storage content reads/writes; activation awaits deletion of only `apexia-v253-2026-11-06-wave36-editorial`; push and notification-click handlers remain.
- `public/manifest.json` blob `9a63db483080c9d694cb0fab09864cd8628d803f` remains the current manifest source.
- No offline asset allowlist, trusted resource manifest, or cache-versioned content pipeline is implemented. This remains a fail-closed safety boundary, not a defect to bypass. Do not enable Cache Storage writes in 8.6.

### Existing performance and route gates
- `docs/PERF_BASELINE.json` measurement date: `2026-11-20T10:57:07.290783Z`; target deployment/commit are historical.
- `docs/m2b/PERF_M2B_LOCAL.json` measurement date: `2026-11-20T19:43:53Z`; it is a local static-serve measurement, not the current live preview.
- `app/jobs/_tests/assert-perf.mjs` reads those committed metrics; it does not measure the current build or issue network requests. Its candidate route mapping assigns `third_party: []` to each route, so this path cannot establish zero third-party requests. Treat it as a committed policy/data consistency assertion, not fresh performance evidence.
- `scripts/check-bundle.mjs` checks the largest eight JS chunks against a 750 KB raw threshold (admin chunks warn) and `out/practice.html` against 200 KB. `scripts/check-routes.mjs` checks 13 required static export paths and question-bank manifest/shard counts, unique IDs and required fields. Both existed as package scripts but were not included in the `npm run build` sequence; the new workflow invokes them after build.
- `docs/PERF_WAIVERS.json` currently contains no waivers.
- Historical Session 348 inventory records 762 public files / 22,218,709 Git blob bytes. These are repository byte counts, not HTTP transfer, decoded-memory or browser storage measurements; no cache path was admitted and the large blueprint remained excluded. This inventory is a historical lead, not a fresh device measurement.
- The current `package.json` has no Playwright dependency. No fresh browser/Core Web Vitals capture was run in this session.

## Changes made
1. Added `scripts/b2g86-static-artifact-audit.mjs`: after a completed static export it inventories HTML routes, JS chunks and CSS; computes raw/gzip/Brotli sizes and SHA-256; resolves local JS/CSS references from each HTML page; records largest route/chunk summaries; writes `out/b2g86-static-artifact-audit.json`. It makes no network calls and explicitly does not claim browser LCP/CLS or HTTP transfer.
2. Added package script `npm run audit:b2g86-static`.
3. Added a regression test to `tests/b2g83/service-worker-safety.test.mjs`: if deletion of the exact legacy cache rejects, service-worker activation's `waitUntil` promise rejects; no unknown cache namespace is introduced.
4. Added `.github/workflows/b2g86-performance.yml`, read-only and branch scoped. It runs locked install, TypeScript, full build/repository assertions, post-build route/bank integrity, bundle bounds, exact static artifact audit and B2G-8.3/8.4/8.5 source regression suites.
5. Updated project-control gates, current state, blockers, roadmap, work register, evidence index, README and session log. PR #26 description records scope and known metric limitations.

## Exact validation status at report checkpoint
- GitHub Actions run [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643), exact candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`, status IN_PROGRESS.
- Locked dependency installation completed PASS.
- TypeScript step was running; build, route/bundle/static audit and inherited regressions were pending.
- Do not claim any step after the checkpoint passed until the workflow reaches terminal SUCCESS and every job step is inspected.

## Qualifications and non-changes
- B2G-8.5 physical Android/browser installation, standalone launch, rendered zoom/reflow/safe-area, keyboard/focus, TalkBack/desktop reader, computed contrast, offline/API retry/input preservation, storage, worker lifecycle/multi-tab, push/deep-link and no-JS manual checks remain NOT RUN under D-B2G-029; carry forward.
- No application runtime behaviour or worker code changed. No cache writes, offline resource admission, production deployment, Cloudflare production control, database/schema/RLS/auth mutation, secrets, paid service or billing action. No junior assignment or independent second-person review.
- B2G-8.6 remains IN PROGRESS / NOT SEALED; B2G-8 overall NOT SEALED; B2G-8.5 SEALED WITH QUALIFICATIONS; B2G-8.4 D-B2G-028 unchanged; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Next action
1. Poll run 48234137643 to terminal state and inspect all steps/logs, especially static artifact audit output.
2. Fix only reproducible defects; never weaken source or artifact checks to force a green run.
3. Determine whether reproducible zero-cost browser tooling is already available. If yes, capture fresh exact-SHA LCP/CLS and network-request measurements on a named environment; otherwise keep browser metrics NOT RUN and report static artifact measurements only.
4. Complete exact route coverage, no-JS/freshness/privacy and offline-asset/cache-boundary review; preserve the network-only worker and 8.5 qualifications.

## Git chronology
- Start SHA: `badd9691833b36ccfe4c27ba1604201e906150b7`.
- Initial source/test candidate: `517d005d00f5dacc8e47de481e8becddf1b9fe97`.
- Main commits: package script `eca4c039c490d900dc3c997101ca3a894066b353`; fail-closed regression `831fdd570fbcd285d0211b415a89e6098d319cbd`; static audit `f2b84a56fd486230b9222467ddd399572ca0220a`; workflow/candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`.
- PR #26 remains OPEN/DRAFT/UNMERGED; PR #25 remains OPEN/DRAFT/UNMERGED.
