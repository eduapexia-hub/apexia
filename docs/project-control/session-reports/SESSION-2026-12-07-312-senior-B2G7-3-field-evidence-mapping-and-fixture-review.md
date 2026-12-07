# Session 312 — B2G-7.3 Field-to-Evidence Mapping and Candidate Registry Reconciliation

**Date:** 2026-12-07  
**Role:** Senior developer relay  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Scope:** Read-only repository inventory, schema reconciliation, static compatibility checks and design review  
**Cost boundary:** $0; no paid service, billing, payment method, source acquisition, deployment or production action.

## 1. Objective

Continue B2G-7.3 after Session 311. Map proposed fields to actual repository evidence, discover all materially separate syllabus/cycle models, reconcile the new schema draft against existing candidate architecture, and identify compatibility blockers. Preserve the owner-approved B2G-7.2 qualified seal; do not reopen 7.2.

## 2. Work completed

1. Fetched Jobs family, authority, post and relation data; Life Engine rules/windows/coverage; syllabus completeness; existing Jobs generator and regression contracts.
2. Published the field-to-evidence mapping:
   `docs/b2g/B2G-7.3_FIELD_TO_EVIDENCE_MAPPING_SESSION312_2026-12-07.md`.
3. Discovered and documented the Supabase `public.syllabus_map` internal study-mapping layer and its editor/export/seed pipeline.
4. Discovered and reconciled the existing Phase 1.5 candidate registry and validator:
   `docs/b2g/B2G-7.3_PHASE15_CANDIDATE_REGISTRY_RECONCILIATION_SESSION312_2026-12-07.md`.
5. Published the consolidated hierarchy direction:
   `docs/b2g/B2G-7.3_CONSOLIDATED_HIERARCHY_MODEL_DRAFT_SESSION312_2026-12-07.md`.
6. Compared committed editorial blueprint/topic-index artifacts with Wave 3 Part 3 candidate release evidence and documented a 225-sub-concept count discrepancy:
   `docs/b2g/B2G-7.3_PHASE15_EDITORIAL_ARTIFACT_PARITY_GAP_SESSION312_2026-12-07.md`.
7. Updated the B2G-7.3 contract, inventory, field map, consolidated model, current state, roadmap, session log, work register and report archive.

## 3. Jobs and Life Engine snapshot

| Area | Observed branch snapshot |
|---|---|
| Jobs exam families | 35 unique slugs; 35 non-empty legacy stage and subject strings; 0 family `source_url` values |
| Jobs authorities / posts | 268 authorities; 348 posts |
| Jobs relations | 145 family exam-post edges; 59 legacy family exam-authority edges; 0 `exam_cycles`; 0 `exam_cycle_authority` |
| Life Engine rules | 30 rules across 8 distinct `cycle.id` values and 8 family slugs |
| Life Engine windows | 8 windows; 4 distinct non-null cycle IDs, all present among rule cycle IDs; 4 vacancy/application windows have null exam slug |
| Syllabus completeness | 35 family rows; every row has zero topic corpus entries and `topics_status=MISSING` |

The four shared Life Engine rule/window IDs prove only internal M3 reference agreement. They do not map to Jobs cycles or Phase 1.5 cycles. Eligibility rules and application windows do not prove syllabus hierarchy or full recruitment-cycle population.

## 4. Supabase StudyRequirementMap discovery

The repository contains:
- `supabase/step579_syllabus_map_v2.sql`: additive `public.syllabus_map` migration, preserving legacy UUID columns while adding slug-based mapping fields.
- `components/SyllabusMapEditor.tsx`: owner/editor interface for internal exam-to-learning-unit mappings.
- `scripts/gen-syllabus-map.mjs`: exports published Supabase rows or falls back to `lib/examPaths.ts`.
- `lib/syllabus-export.json`: committed export currently says `examPaths-fallback`, provisional, with 43 exam slugs and 6 profiles.
- `supabase/seed_syllabus_map_v2.generated.sql`: 6,015 generated rows, all `draft` and `provisional`.

The 43 internal study-map slugs have only 7 exact string intersections with the 35 Jobs family slugs. This is not identity or cycle proof. No live Supabase query, migration or seed application occurred. Keep this model separate from official source-backed items.

## 5. Phase 1.5 candidate registry reconciliation

The existing `syllabus-engine-phase15/lib/syllabus-intelligence/registry.json` is an open/incomplete discovery snapshot dated 2026-11-06. It already models authorities, organisations, post families, posts, routes, cycles, stages, scheme versions, sources, official items, subjects, topics, learning units, requirement mappings, lesson mappings, prerequisites, change events, review decisions and exceptions.

| Group | Count / status |
|---|---:|
| Authorities / organisations | 12 / 25 |
| Post families / posts / routes | 26 / 25 / 26 |
| Cycles / stages / scheme versions | 30 / 41 / 23 |
| Sources / official items | 44 / 257 |
| Subjects / topics / learning units | 8 / 41 / 0 |
| Requirement mappings / lesson mappings | 142 / 38 |
| Review decisions / exceptions | 0 / 29 |

All 23 scheme versions are REVIEW_REQUIRED. Of 257 official items, 231 remain UNRESOLVED_EVIDENCE, 19 are NON_LESSON_SELECTION_STAGE and 7 have NO_TOPIC_DETAIL_PUBLISHED. All 142 requirement mappings and all 38 lesson mappings are PROVISIONAL_NOT_PUBLISHABLE.

The Phase 1.5 Wave3 Part3 release gate is NOT_READY. Official export is fail-closed (0 publishable / 142 blocked); checklist reconciliation, route/stage reconciliation, editable-source parity, live DB parity and live public parity remain blocked. Stage scope is unverified.

**Bounded static integrity subset performed by Session 312:** zero duplicate IDs across primary entity groups; zero broken references in the candidate engine's primary relationship map; zero route authority/post-family mismatches; zero officialItem stage/scheme cycle mismatches; zero duplicate cycle/scheme uniqueness keys; all 44 source locators match HTTPS syntax. This is not execution of the Phase 1.5 `engine.mjs` validator or the full release gate.

The consolidated design now recommends reconciling/reusing this candidate registry rather than creating a parallel canonical hierarchy. Its one-route-per-cycle relation still needs a multi-route notice/event cardinality decision.

## 6. Editorial blueprint and learning-engine parity

Three committed files were fetched:
- `public/data/syllabus-intelligence-blueprint-v1.json`
- `syllabus-engine-phase15/canonical-curriculum-blueprint.json`
- `app/learning-engine/topic-index.json`

All three have identical ordered topic and sub-concept ID sequences: **260 topics / 2,306 unique sub-concept IDs**. `scripts/assert-learning-topic-index.mjs` enforces exact public-bundle/topic-index parity as part of the package build.

Separate Wave 3 Part 3 candidate artifacts report **260 topics / 2,081 concepts** for bundle `ae57e910a83866dff8d1d9e93e93478153e3ac7d5b82b7bf14ae9e7ac6689f4f`. Candidate tests report 10/10 structural checks passed; build proof reports local build exit 0; seal verification reports candidate counts pass. However, the release gate remains NOT_READY and five release gates are blocked. No hash match proves that the 2,081 candidate bundle is the same artifact as the three committed 2,306 files. The 225-record difference remains unresolved. Do not overwrite the committed public bundle or learning-engine index.

A repository-held prior live Wave 2 record reports 238 topics / 1,905 sub-concepts and Wave3Published=false; Session 312 did not query the live DB.

## 7. Design and compatibility disposition

- Reuse Phase 1.5 candidate entity groups as the preferred prior architecture baseline, not canonical production data.
- Keep officialItems (exact source text/location) distinct from learning Subjects/Topics and all provisional requirement mappings.
- Keep Supabase StudyRequirementMap separate from Phase 1.5 requirementMappings.
- Keep owner-directed editorial curriculum and the public prototype separate from official syllabus claims.
- Keep Life Engine cycle IDs separate from Phase 1.5 and Jobs cycle namespaces until an evidence-backed crosswalk exists.
- Keep Jobs family slugs, legacy edges, routes, search and view models intact.
- Resolve one-route-per-cycle versus shared RecruitmentEvent/multi-route semantics before schema freeze.
- Reconcile the 2,081 versus 2,306 editorial artifact counts before any candidate promotion or replacement.

## 8. Fixture review

The 24 Session 311 adversarial fixture expectations were reviewed at design level and remain internally consistent with non-inference, parentage, versioning and compatibility constraints. They are not executable tests. The Phase 1.5 candidate tests observed in repository artifacts are historical candidate-build evidence, not tests executed by Session 312.

## 9. Explicit non-actions

No canonical Jobs JSON/CSV, Phase 1.5 registry, editorial blueprint, learning-engine index, Supabase database, SQL migration, app/runtime, generated output, Actions, secrets, deployment, PR lifecycle, billing or paid-service change. No independent review claimed. No 7.2 residual used to reopen the sealed milestone.

## 10. Gate status and next senior handover

**B2G-7.3 remains IN PROGRESS.** Completed with qualifications: initial consumer inventory, field-to-evidence map, Phase 1.5 candidate registry reconciliation, consolidated hierarchy draft, bounded static integrity checks, 24-case design review and artifact-parity gap report.

Next bounded work:
1. Resolve cycle↔route and shared recruitment-event cardinality with real multi-route notice examples.
2. Reconcile the Phase 1.5 source/scheme/officialItem model against 7.2 source custody and extraction records.
3. Resolve the 2,081/2,306 editorial artifact discrepancy using exact bundle inputs and hashes; preserve current files.
4. Complete the full consumer compatibility map, including build outputs, Jobs search/CSV/RSS/sitemap, Life Engine and study pages.
5. Convert adversarial fixtures into executable offline tests and run the Phase 1.5 candidate validator in a verified repository test environment.
6. Prepare a reversible additive adapter/rollback plan.
7. Obtain independent review and owner approval before schema freeze or implementation.

**Session 312 disposition:** design evidence substantially advanced; no schema freeze, implementation or milestone seal recommended.


## 11. Session 312 addendum — route/cycle cardinality evidence

The 30 Phase 1.5 cycles reference 26 distinct routes; four routes have multiple cycles over time (WBCS, WBPSC Clerkship, Hooghly DRP, WBCSC Librarian). One general WBPSC index source is shared by seven cycles across seven routes, but each has a different advertisement number/year; this is not one common recruitment event. Hooghly DRP July/October 2025 has separate source IDs; the change event notes October references July and reapplies for two themes, but does not establish legal supersession.

Recommendation (not frozen): retain one route per route-scoped Cycle and allow multiple cycles per route. Add a parent RecruitmentEvent/event-group only where an exact official notice proves a common event across multiple routes. A shared index URL alone is insufficient. Revise fixture F02 accordingly.
