# Senior Session 164 — shadow/clock/facing route provenance reconciliation

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Starting verified investigation commit:** `c340ce4c8f861a4afb23d0b4b085a5ad6460fcee`  
**Implementation commit:** `9952922b8788ae2e79f761d45d95fcda778c7e8c`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR #15:** OPEN / DRAFT / UNMERGED

## 1. Task and recovered context

Continued the Session 163 Cloudflare reasoning-export investigation. Read the master operating prompt, the supplied Session 163 handover, current project-control records and Sessions 156, 162 and 163. The supplied Cloudflare log for `c340ce4c8f861a4afb23d0b4b085a5ad6460fcee` failed only at the reasoning assertion for:

`/learn/reasoning/rx-blood-direction/shadow-clock-facing-puzzles-r4.html`

Archived main: 10,962 characters; generated main: 10,948; first difference: 1,084. The differing archived/generated sentence was reported in the owner-supplied handover. This report treats that log as evidence for c340ce4 only.

## 2. Source lineage — verified

Inspected these files at c340ce4:

- `lib/lessons.ts`: merges `reasoningUniverseChapters()` into the `reasoning` subject; it does not itself contain the generated universe lesson tuple.
- `lib/reasoningUniverse.ts`: the failing route is a tuple in chapter slug `rx-blood-direction`, with lesson slug `shadow-clock-facing-puzzles-r4`. This establishes the route's editable registry source.
- `app/learn/[subject]/[chapter]/[lesson]/page.tsx`: resolves the exact registry tuple and calls `deepLessonFor(`${subject}/${chapter}/${lesson}`)`; if no exact deep record exists, it renders `LessonReader`.
- `lib/deepLessons.ts`: `deepLessonFor(key)` is a direct `DEEP_LESSONS[key]` lookup. No alias or key normalization exists.
- `lib/deepLessonsReasoning1.ts`: the related `shadow-sun-advanced-sets-r3` record is keyed under `reasoning/rx-direction-lab/...`, not the failing `rx-blood-direction/.../shadow-clock-facing-puzzles-r4` route.
- `preserved-production/manifest.json`: the failing archived HTML route is present (43,402 bytes; recorded SHA-256 `40a2d2a29eea8f34fcf591d7c181653bf8d3e8443e83fc323346b74994cb4908`).

**Conclusion:** the failing URL is a real legacy LessonReader route, not a missing deep-lesson alias. The similar deep lesson is a separate lesson in the Direction Split Lab; it does not supply this URL.

Git history provides the source provenance. Commit `a40c442aff80212d8ad201287d76ebd37ac5ca9d` explicitly replaced the legacy tuple's old broad morning/evening shadow heuristic with the more careful idealised-light-source wording. The same commit added the separate advanced deep lesson under the Direction Split Lab. Therefore the current generated sentence is an existing source-owned editorial revision, not evidence of accidental route remapping. The exact change is narrow and directly supported by the commit diff.

## 3. Assertion correction

Committed `9952922b8788ae2e79f761d45d95fcda778c7e8c` (`scripts/assert-editable-reasoning-export.mjs`; new blob `e6b0cc6285bd6dfde017cbabe622f37979b1f97c`).

For only `/learn/reasoning/rx-blood-direction/shadow-clock-facing-puzzles-r4.html`, the assertion now normalizes the one exact archived sentence to the exact current source wording. The first Cloudflare run for exact SHA `61327d374a8928b25c658d7596fe192b8a92ca6a` exposed a wrong assumption in the initial guard: the old sentence occurs **twice inside the archived `<main>`**, not once. Direct inspection of the archived HTML established main length 10,962 and exactly two occurrences (the full HTML has four because the RSC payload repeats the lesson data). The duplication is intentional in the editable source: `universeLesson()` sets `inShort: hook` and also sets the first `learn` section body to the same `hook`; `LessonReader` renders both. The source tuple contains the revised sentence once, and the renderer places it twice. Therefore the correct narrow reconciliation is exactly two archived occurrences, with both replaced by the exact current sentence before the unchanged strict full-main equality comparison. The guard now requires exactly two and uses `split(...).join(...)` to normalize both. It still fails closed for any other count; no generic waiver was added.

This follow-up is committed as `89434de834bed6dece5429a0302a4bcda3e75ac2` (script blob `c3945fd79f78ce9327ca59efc9d1ebb32ab24e06`). No local Node/full build was available. The next Cloudflare preview must validate the exact new branch head; do not infer a pass from the previous build's successful stages. No broad ignore rule, deep-route count change, archive edit, lesson-source edit or generic content exemption was added.

Previously resolved selector, syntax, Number Series, deep-source and route-key corrections were preserved.

## 4. Validation and Cloudflare status

GitHub verified the implementation commit and exact one-file diff. The Cloudflare Pages bot initially posted **Build in progress** for code commit `9952922`. The required project-control report/index/state updates then advanced the branch through four documentation-only commits to `b08ca1aabdbd1ca69f5e83b1464aba2fdca2784a`. GitHub compare confirms those four commits changed only the Session 164 report, archive README, CURRENT_STATE and SESSION_LOG; the assertion script is unchanged from blob `e6b0cc6285bd6dfde017cbabe622f37979b1f97c`. Cloudflare's latest PR comment now reports **Build in progress** for exact branch head `b08ca1a`. This is not a pass. The latest dashboard log is:
https://dash.cloudflare.com/?to=/57b2e9329664cf6704da924f0d6eca8c/pages/view/apexiawb/6dd823b6-d427-496c-87d0-4446ad6a1d2d

No local checkout/full build or Node execution was available in this session. No runtime PASS is claimed. Next action is to obtain the completed Cloudflare log for exact SHA `9952922b8788ae2e79f761d45d95fcda778c7e8c`, confirm the cloned SHA, and inspect the reasoning assertion result. If another mismatch appears, trace its exact route/source and retain narrow count-guarded checks.

## 5. Scope and acceptance

Only the export assertion script changed in this implementation. No canonical Jobs data, archive, lesson source, Supabase/database, production, secrets, billing, Actions workflow, deployment configuration, merge or PR-close action was changed or invoked. The Cloudflare Pages preview was automatically triggered by the PR branch update; its build was in progress at the latest returned comment. No paid service was intentionally enabled.

- B2G-1: IN PROGRESS / NOT ACCEPTED / NOT SEALED.
- B2G-2: BLOCKED pending B2G-1.
- B2F G-11: DEFERRED / OPEN / NOT SEALED; no criteria waived.
- M5: NOT ACCEPTED.

All other B2G-1 Jobs provenance, F03/F07, departments/vacancy relationships, snapshot/reproducibility, consumer compatibility, rollback/recovery, independent review and owner-acceptance gates remain open. No criteria were lowered.
