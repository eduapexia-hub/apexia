# Senior Session 222 — B2G-4.2 Vacancy/Notice Detail First Implementation

**Date:** 2026-12-04  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Status:** IN PROGRESS; code changes committed to existing PR branch; runtime validation NOT YET RUN.  
**Depends on:** Session 221 qualified B2G-4.1 closure; B2G-3 shared data/view contracts and current Jobs generator.

## 1. Source inspection
Read live branch:
- `app/jobs/_gen/build.mjs` (vacancy detail generation and strict memo/title join)
- `app/jobs/_gen/composites.mjs` (shared generated HTML components)
- `app/jobs/_gen/feeds.mjs` (vacancy/notice projection and join rule)
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs` (canonical relationship and data integrity tests)
- `public/data/jobs/relations.json` and vacancy CSV (current committed source snapshot)
- `docs/b2g/B2G-3.2_SHELF_DATA_CONTRACTS_AND_VIEW_MODEL_BOUNDARY.md`
- `docs/b2g/B2G-3_TO_B2G-4_MULTI_SESSION_DELIVERY_PLAN.md` section 4.2

Existing vacancy pages were already generated at `/jobs/vacancy/<slug>/`; 4.2 does not create a parallel router or standalone notice routes. Current generator strictly requires unique vacancy-to-notice memo/reference match (title fallback only for a notice with no memo), one-to-one use and all seven notices paired. Detail page showed only the vacancy `source_url`, omitted the linked notice's `href`, and displayed derived window status without a separately labelled committed notice `public_state`.

## 2. Implementation changes
- Added `app/jobs/_gen/vacancy-notice-detail.mjs`:
  - conservative HTTPS-only source URL projection;
  - include vacancy-record source URL and linked notice document URL;
  - deduplicate same normalized URL;
  - reject malformed, non-HTTPS, credentials-in-URL sources;
  - expose recorded notice state as raw source-recorded text only, without interpreting it as live/open/closed status.
- Updated `app/jobs/_gen/build.mjs`:
  - vacancy detail pages render both safe source links where present;
  - show “Recorded notice state (from the committed notice record)” separately from build-date-derived application-window status;
  - explicitly disclose committed snapshots are not live recruitment-site checks and that derived status is calculated from build date/deadline.
- Added `app/jobs/_tests/assert-b2g42-vacancy-notice-details.mjs` with ten fixture assertions for dual links, duplicate suppression, notice-href fallback, HTTP/unsafe schemes, URL credentials, known/unknown/null recorded states and non-inference.
- No canonical data, relations, NUMBERS, database/schema, API/auth/RLS, production or secrets changed.

## 3. Exact branch commits
- Helper: `6a637a14b578afecf90729cb4f881643aade40cd`
- Fixture test: `f58ac14dc23bbfc8d8d9dc6c08668df0dcb219fa`
- Generator integration: `74f5f3715f059dd9274abf51e64cd8eae60469be`
- Fixture assertion-count correction: `423d831830d34dc740a90d46c8fabb66f37639b6, 854e6fe1148bc05b0245a561f56fcf73d86d81a5 (source description wording correction)`
- Project-control closure/reconciliation commits precede these in branch history; latest report commit is to follow.

Live PR #15 remains OPEN / DRAFT / UNMERGED. Latest head observed during this report: `04b1168890148f8114fd04ad71a40ef8a02c4a99` before this report/control update. Compare from bootstrap head `0b37e1875dae3db7f472d18a196b7264a9e73fdd` showed 12 commits ahead, zero behind, and changes limited to Session 221 docs plus B2G-4.2 helper/test/build integration. No merge/main/production deployment occurred.

## 4. Validation status — be precise
- Fixture test authored: 10 assertions. **NOT RUN** in a Node runtime yet.
- Syntax checks: NOT RUN.
- Jobs generator: NOT RUN after source change.
- Life generator / combined output: NOT RUN.
- Full Jobs regression/data-foundation suite: NOT RUN.
- Generated route count, metadata, sitemap and link checks: NOT RUN after source change.
- Browser/Playwright, visual, Android, accessibility, live HTTP/Cloudflare: NOT RUN.
- No new Cloudflare preview result is claimed. GitHub Actions was not triggered manually.

This is an implementation checkpoint, not technical PASS or B2G-4.2 seal.

## 5. Immediate next steps
1. Obtain safe runtime access to exact remote candidate (owner Termux validation or safe container checkout; do not reset/clean dirty recovery archive).
2. Run Node syntax checks for helper/build/test and `node app/jobs/_tests/assert-b2g42-vacancy-notice-details.mjs`.
3. Run existing relevant Jobs suites and generator only in a clean/disposable checkout; follow Jobs generator with Life Engine generator, then compare complete output.
4. Validate all seven vacancy details, source-link behavior, recorded-vs-derived state separation, canonical URLs, fragment aliases, sitemap, no broken related links and frozen data/NUMBERS hashes.
5. Inspect full diff and exact HEAD, update project-control status, record warnings and owner acceptance request. Do not claim B2G-4.2 complete until the exit gate passes.

## 6. Safety
Zero budget. No Actions, paid service, billing, payment method, database/schema/API/auth/RLS/secrets, production, Cloudflare configuration, merge, main update or deployment. Do not force push, rebase, cherry-pick, clean/reset the dirty archive or claim its uncommitted work is integrated. Account for possible automatic Cloudflare branch-preview side effects; current preview status not checked after the new commits.


## Validation addendum — focused helper/fixture runtime (2026-12-04)

The exact committed helper and fixture-test file contents were copied from the live GitHub branch into a temporary isolated local validation directory (not a full repository checkout). Local Node v22.16.0:
- `node --check` helper: PASS
- `node --check` fixture test: PASS
- `node app/jobs/_tests/assert-b2g42-vacancy-notice-details.mjs`: **PASS, 10 assertions**

Scope limitation: this verifies the helper/test files as copied from the remote branch, not the complete generator integration in a full clean repository. `app/jobs/_gen/build.mjs` syntax, existing suites, full Jobs generator, Life generator, route/sitemap/link output and frozen artifact hashes remain NOT RUN. No Cloudflare preview result is claimed. Continue exact-candidate validation before treating B2G-4.2 as technical PASS.


## End-of-session GitHub reconciliation

- PR #15 live metadata rechecked: **OPEN / DRAFT / UNMERGED**; head observed `51829516a82394889a02fec5e44cea5104a064bd` at end-of-session reconciliation; base `senior/b2g-0-blueprint-reconciliation-2026-12-01`.
- Compare from the bootstrap PR head `0b37e1875dae3db7f472d18a196b7264a9e73fdd`: 31 commits ahead, zero behind; 14 changed files, limited to `app/jobs/_gen/build.mjs`, new helper/test, and Session 221/222 project-control records/checkpoints/indexes. No main branch update, PR merge or production deployment.
- Latest application-code commit in this session: `854e6fe1148bc05b0245a561f56fcf73d86d81a5` (description wording correction). Focused helper/test source is recorded as copied-file Node v22.16.0 PASS/10 assertions; full repo validation pending.
- No manual GitHub Actions run. Current Cloudflare preview/deployment state after these new branch commits was not verified; no deployment claim is made.
- Next senior must start by fetching current PR head and checking preview/build side effects, then validate exact candidate in a safe checkout before further code or any seal request.


## Live canonical-data inspection addendum — Session 223 continuation (2026-12-04)

Read the exact live branch snapshot public/data/jobs/relations.json at blob 15126f62c5949d16818bf230d8bd8d9212abd0c1 through GitHub file retrieval and performed read-only in-memory checks (no repository data writes):

- 7 vacancy records and 7 notice records are present.
- Existing generator join rule (memo/reference match, fallback title only when memo is absent) resolves all 7 vacancy records to exactly one notice.
- Every paired notice has a recorded HTTPS href; every vacancy has a recorded HTTPS source_url. Across the seven pairs, vacancy and notice source URLs are the same document per pair, so the new projection deduplicates to one safe link each on current canonical data (not two different files).
- Two distinct notice records share the same truncated slug recruitment-notification-under-department-of-health-family-welfare-office-of-the; they remain distinct source records and are correctly distinguished by their separate vacancy memo references and separate PDF hrefs. Do not invent a new notice-detail route or silently change either slug during 4.2.
- Notice public_state values remain raw record values (panel, open, cancelled, closed) and are separate from vacancy-kind/build-date status.
- The seven paired source links and recorded state values are data evidence only; the source PDFs were not opened in this check and their content was not independently verified.

This confirms current data-level pairing/source coverage, not full generated HTML route proof. Exact full repository checkout, build, generated route/sitemap/link checks, existing Jobs regression suites, Life Engine regeneration, browser/Android/accessibility and Cloudflare preview remain NOT RUN. GitHub Actions workflow runs and combined status checks queried for previously recorded candidate commits returned no results. B2G-4.2 remains IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED until exact-candidate runtime validation and the remaining exit gate evidence are completed.
