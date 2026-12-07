# Senior Session 315 — B2G-7.3 bounded consumer compatibility inventory

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Branch:** `senior/b2g73-owner-approved-normalization-2026-12-07`  
**Parent PR:** #16 head `fb6c6a65f892ef62f261defaa9ea6d372f8739a3`; continuation PR #17  
**Scope:** Read-only repository path inventory and source inspection.

## 1. Investigation

- Enumerated the repository tree at the Session 314 continuation head: 3,442 blob paths.
- Filtered Jobs, exam, cycle, syllabus, Life Engine, learning, Supabase and Phase 1.5 paths; inspected the principal readers, generators, editors, data contracts and candidate validator.
- Confirmed the Jobs build reads family-level exams/relations and optional cycle-authority relations; current `exam_cycles` and `exam_cycle_authority` arrays remain empty in the inspected snapshot.
- Confirmed the Life Engine independently selects cycle IDs from its own rules/windows.
- Confirmed Supabase `syllabus_map` is a separate internal mapping layer, with owner/editor writes and a generator that can fetch DB rows or fall back to editorial `examPaths.ts`.
- Confirmed the syllabus prototype and learning topic index are editorial learning artifacts, with explicit non-official/unknown-overlap disclosures.
- Identified that the existing Phase 1.5 candidate test script uses hard-coded `/home/user/` input/output paths and is not safe to execute as-is in this environment.

## 2. Artifact added

- `docs/b2g/B2G-7.3_CONSUMER_COMPATIBILITY_AND_REVERSIBLE_ADAPTER_MATRIX_SESSION315_2026-12-07.md` — consumer inputs, read/write behavior, compatibility requirements, rollback phases and operational hazards.
- `docs/project-control/session-reports/SESSION-2026-12-07-315-senior-B2G7-3-consumer-compatibility-inventory.md` — this session record.

## 3. Findings affecting implementation safety

1. `app/jobs/_gen/build.mjs` removes and rebuilds `public/jobs`; it must not be run as a casual read-only check.
2. `scripts/gen-syllabus-map.mjs` performs a Supabase network fetch and writes both export JSON and generated SQL.
3. `components/SyllabusMapEditor.tsx` contains direct owner/admin database update and publish actions.
4. `syllabus-engine-phase15/candidate-tests.mjs` writes to a hard-coded `/home/user/` path; a temporary-root offline harness is required before execution.
5. Generated Jobs pages/search/feeds and editorial blueprint/topic-index artifacts must remain unchanged until compatibility and parity gates pass.

## 4. Limits

The inventory is bounded to path-tree enumeration and selected source inspection; it is not an exhaustive content-wide search. GitHub code-search returned no indexed results for the tested identifiers and was not treated as proof of absence. No executable tests, build, generator, external fetch, DB query/write, canonical mutation, deployment or billing action occurred.

## 5. Next

- Finish source-level compatibility map for remaining consumers and generated output ownership.
- Design an isolated offline harness that copies only required inputs into a temporary root and writes only within that root.
- Define exact expected old/new projections and failure-injection checks.
- Obtain independent review before schema freeze or implementation recommendation.

**Status:** B2G-7.3 IN PROGRESS. B2-F G-11 remains DEFERRED. M5 NOT ACCEPTED.

## 6. Session 312 archive-path branch reconciliation

A final exact-ref check found that the Session 312 report path is **valid on the current PR #15 base head** `bd954198ea2f1665bb6d98a23d0b6126f88f6a52`: it resolves to a 10,926-byte Session 312 report with the expected B2G-7.3 content and route/cycle cardinality addendum. The stale PR #16 fork at its older base `3e4bcb9bb0afb862d055f1259ca6d0b3cb28f2ac` resolves the same path to WORK_REGISTER.csv content. Therefore, Session 313's archive-integrity note describes the stale fork snapshot, not the latest PR #15 branch. Do not overwrite the valid Session 312 report on PR #15. This consolidated continuation branch is based on the latest PR #15 head to retain the valid archive.

## 7. Consolidated PR publication

To avoid carrying the stale PR #16 fork snapshot forward, a clean consolidated branch was created from the latest PR #15 head `bd954198ea2f1665bb6d98a23d0b6126f88f6a52`. It preserves the valid Session 312 report path and carries Sessions 313–315 records/project controls as additive changes. Consolidated Draft PR #18: https://github.com/eduapexia-hub/apexia/pull/18. GitHub reports PR #18 OPEN / DRAFT / UNMERGED and mergeable against its immediate PR #15 base after metadata refresh. PR #15 remains OPEN / DRAFT / UNMERGED. PR #16 and PR #17 remain open/draft/unmerged on stale stacked branches; no merge, rebase or closure was attempted.
