# Senior Session 163 — reasoning deep-lesson export reconciliation

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Starting PR head:** `969fb89afa0193731f941377b166d1a664bc45a7`  
**Current PR head:** `61576a6a12c7adea3f2e0b118bee8b6a3bc03194`  
**PR #15:** OPEN / DRAFT / UNMERGED

## 1. Exact Cloudflare result

Owner supplied the complete Cloudflare Pages log for exact SHA `969fb89afa0193731f941377b166d1a664bc45a7`.

- Dependency installation completed; npm reported 8 advisories (1 moderate, 7 high). They were not the build-stopping error.
- Numbers/performance assertions, learning topic index, syllabus export, bank shards and Jobs skeleton passed.
- Next.js 15.5.29 compiled; lint/type checks passed; all 1,300 static pages generated and exported.
- R18 and gallery gates passed.
- The editable reasoning assertion then failed on `/learn/reasoning/rx-alpha-series/letter-number-pairs-a1-c3-f6-r1.html`: archived main 10,321 characters; generated main 21,521; first difference at character 400. The generated main contained the DeepLesson “WHAT YOU WILL LEARN” panel before the heading.

## 2. Source-backed diagnosis

The route is rendered by `app/learn/[subject]/[chapter]/[lesson]/page.tsx`. Its `deepLessonFor()` lookup selects `DeepLesson`, not the legacy `LessonReader`.

- The preserved page is the earlier five-section lesson.
- Current editable source contains a Master-Lesson-Standard record with objectives, why-it-matters, foundation, teaching steps, visual table, worked examples, misconceptions, memory cue, exam lens, recap and checks.
- Commit `c847c519701f` introduced the shared DeepLesson renderer in the reasoning pilot.
- Commit `038ff9a1c717` added the exact letter-number deep lesson record and corrected its older reasoning-universe copy.
- Repository inventory: 87 archived reasoning lesson URLs; 85 have matching deep source records; two remain legacy (Number Series seed and shadow/clock/facing). The 88th archived HTML route is the subject index.

Therefore the mismatch is a deliberate old-renderer → deep-source migration, not evidence that the generated route is missing. The previous all-88 exact-markup assertion incorrectly treated these different source-owned renderers as if their output should remain identical.

## 3. Narrow assertion correction

- Commit `88ed08873925233c2b3a3281dc6efc5747010197` added field-by-field checks for every visible field in a current deep lesson, loading `lib/deepLessonsReasoning1.ts` through the repository's installed TypeScript compiler.
- Commit `61576a6a12c7adea3f2e0b118bee8b6a3bc03194` corrected the route-key mapping from exported `learn/...` paths to the `reasoning/...` source keys.
- Deep routes are not silently skipped: each source-owned visible objective, foundation, step, table cell, example, misconception, memory cue, exam lens, recap item, check question and option must appear in the generated main markup.
- The two legacy lesson routes retain strict full-main equality, with only the already documented exact Number Series copy normalization. The subject index retains its exact, count-guarded additive-card normalization.
- The assertion also requires exactly 85 deep-source routes and 3 parity routes, in addition to all 88 generated URLs, current root-layout assets and mobile-header checks.
- The implementation diff is limited to `scripts/assert-editable-reasoning-export.mjs`. Current script blob: `05a25273678ffff20b1610f98cbaa58070706711`.

## 4. Validation status and next action

The new assertion has been source/diff-verified and committed, but **has not yet been executed by Cloudflare or a local full build**. Do not claim the reasoning gate passed.

**Next action:** obtain the Cloudflare Pages log for exact latest PR head `61576a6a12c7adea3f2e0b118bee8b6a3bc03194`. Confirm that it cloned this exact SHA and inspect whether all 85 deep lessons pass source-field verification while the three legacy/baseline routes pass strict parity. If another failure appears, use the exact route and missing field to diagnose; do not widen exemptions or weaken the checks.

## 5. Scope and verdict

No lesson source, preserved archive, canonical Jobs data, Supabase/production, secrets, billing, deployment target, GitHub Actions workflow, merge or PR-close action was changed or invoked. Only the export assertion script changed. Zero-cost boundary preserved.

- **B2G-1: IN PROGRESS / NOT ACCEPTED / NOT SEALED.**
- **B2G-2: BLOCKED.**
- **B2F G-11: DEFERRED / OPEN / NOT SEALED.**
- **M5: NOT ACCEPTED.**

All existing F03/F07, Jobs provenance, department/vacancy, snapshot/reproducibility, external-consumer, rollback/recovery, independent-review and owner-acceptance gates remain open.
