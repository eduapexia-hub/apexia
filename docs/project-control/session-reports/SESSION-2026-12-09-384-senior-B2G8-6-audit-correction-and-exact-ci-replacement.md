# Senior Session 384 — B2G-8.6 static audit correction and exact-CI replacement (2026-12-09)

## Scope and current checkpoint
Continued B2G-8.6 from Session 383. Corrected the static artifact audit's route accounting and runtime profile, added a fixture regression, and started a replacement exact-head workflow. This report is a live checkpoint; the current workflow is still running and no final audit or inherited regression result is claimed.

- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g86-performance-regression-2026-12-09`
- PR #26: OPEN / DRAFT / UNMERGED; base remains B2G-8.5 branch.
- Current exact candidate: `e6ff51bbeee51e9c06da8d260a5c58a5664c2e19`
- Replacement Actions run: [48237067468](https://github.com/eduapexia-hub/apexia/actions/runs/48237067468)

## Changes made
1. `scripts/b2g86-static-artifact-audit.mjs`
   - Memoizes each static JS/CSS file's measurements so shared assets are compressed and hashed once rather than once per route.
   - Removes inline JavaScript from the external-JS subtotal. Inline script raw bytes are reported separately; inline code is already part of the HTML resource and must not be added a second time to combined HTML + external JS + CSS estimates.
   - Uses explicit Brotli quality 5 and gzip level 9 for deterministic, bounded compression cost.
   - Emits the complete observed generated HTML route inventory in `generatedHtmlRoutes` and a count in `counts.htmlRoutes`.
   - Retains missing-reference and path-escape failures. No route/reference coverage was intentionally removed.
2. Added `tests/b2g86/static-artifact-audit.test.mjs`
   - Fixture verifies inline JS is not double-counted in raw combined size, external JS/CSS totals remain separate, generated route inventory is emitted, and missing local assets fail.
3. Added `test:b2g86-audit` package script and wired the fixture test into the workflow before the full static audit. Both push and pull_request path filters include `tests/b2g86/**`.

## CI chronology and exact evidence
- Run [48234137643](https://github.com/eduapexia-hub/apexia/actions/runs/48234137643), candidate `517d005d00f5dacc8e47de481e8becddf1b9fe97`: steps 1–8 passed; static audit step 9 was cancelled when the subsequent correction commit triggered the branch concurrency policy; regression steps 10–13 were skipped. Not a failure, not a complete pass.
- Run [48236783051](https://github.com/eduapexia-hub/apexia/actions/runs/48236783051), intermediate candidate before explicit Brotli quality bound: steps 1–9 passed, including the new fixture regression; static audit step 10 was cancelled when the Brotli quality 5 optimization was pushed; regression steps 11–14 were skipped. The fixture test result is valid for its tested commit; do not treat the static audit or inherited regression suites as passed.
- Current run [48237067468](https://github.com/eduapexia-hub/apexia/actions/runs/48237067468), candidate `e6ff51bbeee51e9c06da8d260a5c58a5664c2e19`: latest poll shows setup, locked dependency install and TypeScript PASS; production build is IN_PROGRESS; route/bundle/fixture/audit and inherited regressions have not yet run on this exact candidate.
- Job log downloads returned a temporary storage 404 while jobs were active. This is not a test failure.

## Route denominator and policy boundaries
- Historical source inventory: 37/37 Next app route/page entry files enumerated in Sessions 344/355.
- Existing route smoke gate: 13 named export paths plus question-bank manifest/shard integrity.
- The revised audit will emit every generated `.html` path observed under the exact `out/` export. This gives the complete observed generated-HTML denominator for that build, but does not claim one-to-one mapping from 37 source entries to generated HTML (dynamic routes may expand).
- Approved B2G-8.1 contract remains network-required by default; no personal/account/admin/owner/mutation or Supabase-published content cache eligibility. Current worker remains network-only with no Cache Storage content reads/writes. Offline asset-cache completeness is NOT APPLICABLE to this implementation.
- No-JavaScript browser execution remains NOT RUN; no source/HTML inspection is substituted for browser proof.
- Fresh browser/Core Web Vitals, HTTP waterfall, actual third-party requests, image/font transfer, decoded-memory and device-storage measurements remain NOT RUN. Historical committed baselines are dated 2026-11-20.

## Regression and carried qualifications
- Existing workflow still runs B2G-8.3 service-worker/cache safety, B2G-8.4 network UX, B2G-8.4 AdminEditors safety, and B2G-8.5 installability/accessibility source suites after static audit.
- B2G-8.5 physical Android/browser installability, standalone launch, rendered accessibility/zoom, keyboard/screen reader, computed contrast, offline/API retry, storage, worker lifecycle, push/deep-link and no-JS manual checks remain NOT RUN and carry forward.
- No-JS browser execution and fresh browser performance evidence are not silently waived or marked passed.

## Boundaries and decisions
- No production deployment, DB/schema/RLS/auth/secrets change, Cache Storage enablement, paid service/billing, PR merge, branch rewrite or M5/M6 acceptance.
- No owner acceptance decision created. B2G-8.6 remains IN PROGRESS / NOT SEALED; B2G-8 overall NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.

## Next actions
1. Poll run 48237067468 until terminal; inspect every step and retrieve the audit summary.
2. Confirm audit counts, complete generated HTML route inventory, no missing local references, and largest HTML/JS/CSS size outputs.
3. Confirm inherited regression steps 11–14 pass on the exact candidate.
4. If the audit remains slow or fails, diagnose before changing code; do not weaken coverage.
5. Update Session 385 and all project-control records/PR #26 with terminal results and remaining qualifications. Do not mark 8.6 sealed without the objective gate review and owner approval.

## Evidence links
- PR #26: https://github.com/eduapexia-hub/apexia/pull/26
- Current run: https://github.com/eduapexia-hub/apexia/actions/runs/48237067468
- Current candidate: https://github.com/eduapexia-hub/apexia/commit/e6ff51bbeee51e9c06da8d260a5c58a5664c2e19
- Static audit: `scripts/b2g86-static-artifact-audit.mjs`
- Fixture test: `tests/b2g86/static-artifact-audit.test.mjs`

## Replacement run 48237067468 — completed audit and regression finding

Run [48237067468](https://github.com/eduapexia-hub/apexia/actions/runs/48237067468) on exact candidate `e6ff51bbeee51e9c06da8d260a5c58a5664c2e19` reached terminal FAILURE at B2G-8.3 service-worker regression step 11. This was not a build or audit failure:
- PASS: dependency install, TypeScript, production build, route/question-bank integrity, bundle/practice HTML bounds, audit fixture regression, full static artifact audit.
- Static audit PASS: 2,024 generated HTML files, 67 JS chunks, 1 CSS file, 0 missing local JS/CSS references.
- Aggregate export measurements (raw / gzip / Brotli quality 5): HTML 63,122,800 / 14,093,953 / 12,414,415 bytes; JS 3,485,886 / 1,257,027 / 1,147,221 bytes; CSS 53,946 / 9,949 / 9,218 bytes.
- Largest JS chunk is admin page bundle: 1,911,989 raw / 773,993 gzip / 692,283 Brotli bytes. Largest per-route referenced gzip total is admin.html at 1,021,796 bytes (HTML 4,206; referenced JS 1,007,641; CSS 9,949). Existing bundle gate passed; retain the admin bundle as a performance warning and not as a fresh browser metric.
- Audit emits all 2,024 generated HTML paths in its JSON report; this is the exact export denominator. It is distinct from 37 source entry points and the 13 named smoke paths.

### Regression failure diagnosis and fix
- B2G-8.3 service-worker suite: 5/6 passed. Only the offline notice wording assertion failed because the test expected stale text `Online-only pages and live updates may be unavailable`, while current `PwaSetup.tsx` correctly says `Your browser reports that you’re offline. Live requests may fail; no offline content is guaranteed.`
- This is a stale test expectation, not evidence of a runtime service-worker failure. Updated `tests/b2g83/service-worker-safety.test.mjs` to assert the actual current truthful copy and retain the negative assertion against the former false saved-pages claim.
- Workflow steps 12–14 were skipped after step 11 failed. Do not count those suites as passed.

### Current exact-candidate rerun
- Fix commit: `7b0470bccd369ee39c94a87cedd1973391d5e787`.
- A fresh exact-head run [48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428) is running on the test-fix commit. Latest poll: setup/dependency install/TypeScript PASS; build IN_PROGRESS; later gates pending. Only the stale assertion changed after the audited candidate; application, audit and build source remain unchanged.
