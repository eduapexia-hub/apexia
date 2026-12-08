# Senior Session 317 — B2G-7.3 source-content and generated-output compatibility

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-7.3  
**Pinned starting and ending source revision:** `664c6d040d64cbb2c4bcfd72c70a6534da0f9284`  
**Branch:** `senior/b2g73-integrated-design-2026-12-07`  
**PR:** #18 OPEN / DRAFT / UNMERGED  
**Scope:** Bounded read-only source inspection, generated-output/write-boundary mapping, and relay documentation. No runtime execution or implementation.

## 1. Starting state and constraints

Rechecked the live PR #18 branch and confirmed HEAD `664c6d040d64cbb2c4bcfd72c70a6534da0f9284`; PR #18 remains open, draft and unmerged, based on PR #15 SHA `bd954198ea2f1665bb6d98a23d0b6126f88f6a52`. Re-read Session 316 and the Session 315 compatibility matrix.

Preserved owner decisions: route-specific RecruitmentCycles with optional evidence-backed shared RecruitmentEvents; no accidental grouping from shared indices; source-role/provenance separation; official syllabus, editorial study recommendations and Life Engine eligibility remain distinct. B2-F G-11 stays deferred; B2G-7.1/7.2 remain sealed with their existing qualifications; B2G-8 remains gated; M5 not accepted. No implementation/schema/database approval is inferred.

## 2. Repository tree and exact snapshot

Fetched the recursive Git tree at `cdca38e8e2d578e08be26f0dd603ec42096d202a`; GitHub returned `truncated=false` and 3,445 blob paths. Bounded path counts: 739 tracked `public/jobs/` files, 13 `public/data/jobs/` files, 18 named syllabus-related artifacts, and six workflow files.

Exact relation snapshot `public/data/jobs/relations.json` (blob `15126f62c5949d16818bf230d8bd8d9212abd0c1`) has zero `exam_cycles` and zero `exam_cycle_authority`; it has 145 legacy exam-post and 59 legacy exam-authority links. `public/data/jobs/exams.json` (blob `5bf9c33877578fe0a68d1574d2ffad488296071b`) has 35 family rows. `authorities.json` has 268 records. Existing Jobs cycle relationships are therefore not populated in this snapshot.

## 3. Source-level findings

1. Jobs build (`app/jobs/_gen/build.mjs`, blob `f7640db43626c4dceeb2bd8e3501889b3d02832e)) reads committed Jobs JSON and NUMBERS; validates optional cycle/authority edges; recursively deletes `ROOT/public/jobs`; rebuilds HTML, search JSON/terms, CSS/assets and report; then invokes feeds. It has a test-only `APEXIA_BUILD_ROOT` override.
2. Feeds (`app/jobs/_gen/feeds.mjs`, blob `164fd24d22645c6a3c65b11075786570d59eaa8d)) writes `public/data/jobs/vacancies.csv`, `public/jobs/rss.xml`, `public/sitemap.xml`, and removes the retired Jobs-only sitemap.
3. Search browser code reads `/jobs/search.json` and `/jobs/search-terms.json`. Life client reads `/jobs/life/data/catalogue.json`, stores profile locally and registers a scoped service worker.
4. Life generator (`app/jobs/life/_gen/build-life.mjs`, blob `16ace1edb2aa0c69b8271c7f40e9853d4e08480c)) reads M3 rules/windows/coverage, source PDFs, Jobs family data and F1 coverage; writes catalogue, Life HTML, service worker, report and copied assets. Its root is module-location-derived, with no root override observed; it must run after Jobs build because Jobs build clears `public/jobs`.
5. Static CSV exporter (`app/jobs/_gen/static-csv.mjs`, blob `a890affb518f3ee953b34c39e634e21cfc1342be)) defaults to read-only `--check`; write mode requires both explicit flags. Not run.
6. SyllabusMapEditor (`components/SyllabusMapEditor.tsx`, blob `f2497fc7605eea1c5e679ca7b2e5fe975d63c61d)) has live Supabase read, row-update and publish paths with audit logging. No DB action taken.
7. Syllabus generator (`scripts/gen-syllabus-map.mjs`, blob `65201c24adf1589807024dea06bc27c12ec94547)) attempts a Supabase REST fetch and writes `lib/syllabus-export.json` plus generated SQL. It is invoked by `npm run build` in package.json (blob `549ae989f5a4dedbfe0bc80155a7325069570c7a`), so the ordinary package build is not a safe no-network validation command.
8. Existing syllabus export blob `5fade8e89f4174bf8184fa8b53063a7287b7f064` identifies itself as provisional `examPaths-fallback`. The 17,144,211-byte blueprint blob `174ad6bc7339ab73001d64a56fab9315f1d2d39b` explicitly identifies itself as editorial, not official.
9. Legacy exam pages use `lib/exams.ts` and explicitly disclaim that their general study outline is not a verified exam syllabus. The syllabus prototype fetches the separate editorial blueprint.
10. Phase 1.5 candidate engine (`engine.mjs`, blob `0acc4cfbf3ecebed93542873f6114ec759fbf0a8`) is a separate pure validator; its groups do not include RecruitmentEvent or explicit source-role-link collections. Existing uniqueness key is `routeId|year|sourceId`.
11. Existing `candidate-tests.mjs` (blob `16ccb3301e9a5155bc64f592b836a085b5127da4`) writes to hard-coded `/home/user/` and imports a case-sensitive uppercase validator path absent from the pinned tree; the repository contains lower-case `variable-depth-validator.mjs` paths instead. It was not run.
12. Six Actions workflow files exist; none is a dedicated B2G-7.3 offline fixture/adapter workflow.

Full exact paths, blob SHAs, read/write details and required safeguards are in [the Session 317 compatibility addendum](../../b2g/B2G-7.3_SOURCE_CONTENT_AND_GENERATED_OUTPUT_COMPATIBILITY_ADDENDUM_SESSION317_2026-12-07.md).

## 4. Safety decisions

No Jobs build, feeds generator, Life generator, static CSV check, package build, syllabus generator, candidate tests, browser tests, Actions workflow, network retrieval, database read/write, deployment, billing, canonical data/schema mutation or PR merge was performed. This avoided destructive output rebuild, Supabase access, generated SQL/export writes and writes to `/home/user`.

The next harness design must stage a disposable repository-shaped root. Jobs generator's explicit root override can confine its delete/write boundary to that staged root. Life generator requires a disposable copy preserving module-relative paths. Do not run the existing candidate-tests script as-is; a new harness must use a corrected import and temporary-root-only outputs.

## 5. Disposition and next actions

**B2G-7.3 remains IN PROGRESS / NOT SEALED.** Session 317 completes a bounded source-content/generated-output investigation and identifies an additional candidate test import portability blocker. It does not prove exhaustive content search, runtime parity or adapter behavior.

Next:
1. Finish any remaining targeted consumer search only where a concrete unresolved path remains; preserve the explicit non-exhaustive limitation.
2. Write the no-network temporary-root harness specification and safe staging manifest.
3. Define old-versus-proposed projection parity, deterministic-output and failure-injection/rollback assertions.
4. Keep implementation, schema freeze, DB changes and consumer switching gated on separate owner approval.
5. Obtain independent review; the 7.2-only exception does not apply.

No junior task was assigned. Relay from this exact PR #18 head and read Session 317 plus its compatibility addendum.
