# Session 312 — B2G-7.3 Field-to-Evidence Mapping and Fixture Review

**Date:** 2026-12-07  
**Role:** Senior developer relay  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Scope:** Read-only canonical data and consumer review; logical schema mapping; adversarial fixture design review  
**Cost boundary:** $0; no paid service, billing, payment method, external acquisition or deployment action.

## 1. Objective

Continue B2G-7.3 after Session 311's consumer inventory and logical schema draft. Map every proposed field to actual repository evidence, test compatibility assumptions against the current snapshot, and review all 24 adversarial fixture expectations. Preserve the owner-approved 7.2 qualified seal; do not reopen 7.2.

## 2. Work completed

1. Fetched exact branch snapshots for Jobs exams, relations, authorities and posts; Life Engine rules, windows and coverage; syllabus completeness; Jobs build and existing regression tests.
2. Published `docs/b2g/B2G-7.3_FIELD_TO_EVIDENCE_MAPPING_SESSION312_2026-12-07.md`.
3. Mapped proposed fields for ExamFamily, RecruitmentCycle, CyclePostRoute, SyllabusNode/node revision, SourceArtifact/SourceVersion/EvidenceSpan, AuthorityRoleEdge and LifeEngineCycleCrosswalk.
4. Performed static snapshot reconciliation of identifiers, row counts, relation counts and current completeness status.
5. Reviewed all 24 proposed adversarial fixtures against the design's non-inference, parentage, revision, provenance and compatibility rules. This is a design-level consistency review, not an executable test-suite run.
6. Updated the 7.3 draft contract and project relay records.

## 3. Evidence-backed snapshot findings

| Area | Result |
|---|---|
| Exam family | 35 rows; 35 unique slugs; all have non-empty legacy stage and subject strings; 0 family source URLs |
| Authorities / posts | 268 authority rows; 348 post rows |
| Jobs relations | 145 exam-post edges; 59 legacy exam-authority edges; 0 Jobs exam cycles; 0 cycle-authority edges |
| Life Engine rules | 30 rules; 8 distinct cycle IDs across 8 exam-family slugs; all rule exam slugs resolve to current family rows |
| Life Engine windows | 8 windows; 4 distinct non-null cycle IDs; all 4 appear among the 8 rule-cycle IDs; 4 vacancy/application windows have null exam slug |
| Syllabus completeness | 35 family rows; every row has 0 topic corpus entries and `topics_status=MISSING` |

Important distinction: the four IDs shared by Life Engine rules and windows establish only internal Life Engine reference agreement. Jobs `exam_cycles[]` remains empty. No Jobs↔Life Engine canonical cycle mapping is proven. Rule eligibility scope and application windows do not establish syllabus hierarchy or complete cycle populations.

## 4. Field mapping result

The field map classifies current evidence as PRESENT, PARTIAL / DIFFERENT SEMANTICS, ABSENT, EXTERNAL ONLY or DERIVED PROHIBITED. Core result:
- Existing exam family slug/name and legacy text fields are present and must remain compatible.
- Jobs cycle IDs, cycle-scoped authority edges, route IDs, normalized syllabus node IDs/parent references, node revisions and normalized evidence-span IDs are absent in the current Jobs data.
- Life Engine cycle IDs/labels/advertisement numbers/issue dates are external-only or partial. They cannot be copied into Jobs as canonical cycles without exact identity and scope evidence.
- Legacy `exam_post` and `exam_authority` are not cycle-route or cycle-role evidence.
- Family-level topic gaps do not prove that an official syllabus is absent; they show the present catalogue lacks topic-level rows.

## 5. Fixture review

All 24 fixture expected outcomes in the logical schema draft were reviewed and found internally consistent with the proposed safeguards. The review covers multiple advertisements, multi-post cycles, corrigenda, repeated post identities, unresolved family links, skipped hierarchy levels, repeated labels, multilingual text, absent marks, node revisions, incomplete custody, third-party mirrors, Life Engine ID collisions, eligibility-only rules, editorial content, missing topic lists, unknown route populations and structural referential failures.

**Qualification:** no executable fixture suite has yet been committed or run. The 24 cases remain a specification-level design review, not test passes.

## 6. Compatibility and risk disposition

- Existing 35 family slugs/routes and all legacy fields remain untouched.
- Existing 145 family exam-post and 59 legacy exam-authority relations remain untouched.
- Jobs generator explicitly separates family-level stage/subject facts from verified cycle-role claims; preserve this separation.
- A future adapter must preserve current Jobs routes, search index, CSV projections, shelf/detail view models and Life Engine outputs.
- No migration, schema freeze, cycle insertion, syllabus node creation, denominator freeze or canonical data change is authorized by this session.

## 7. Gate status

**B2G-7.3 remains IN PROGRESS.**

Completed with qualifications:
- Existing hierarchy/consumer inventory (Session 311).
- Logical schema and field dictionary draft (Session 311).
- Field-to-evidence mapping (Session 312).
- Static repository snapshot compatibility reconciliation (Session 312).
- 24-case design-level fixture consistency review (Session 312).

Still open:
1. Convert all 24 fixtures into executable offline regression tests.
2. Complete repository-wide consumer search and generated-output compatibility mapping.
3. Define a reversible additive adapter/read-model and rollback proposal.
4. Obtain independent review of the 7.3 schema contract and test fixtures.
5. Obtain owner approval before any implementation or canonical mutation.

## 8. Explicit non-actions

No canonical JSON/CSV, database, schema, app/runtime, generated output, GitHub Actions, secrets, deployment, PR lifecycle, billing or paid-service changes. No new official-source acquisition. No independent review claimed. No 7.2 residual was used to reopen the sealed milestone.

## 9. Next senior handover

Continue with a bounded repository-wide consumer search and build an explicit compatibility matrix for every consumer that reads or emits exam family, cycle, post, authority, syllabus, rule or window data. Then create the executable offline fixture suite in a separate test-only change and run it only in a verified repository test environment. Keep all work additive and read-only until review and owner authorization.

**Session 312 disposition:** technical design evidence advanced; no milestone seal or schema freeze recommended yet.


## 10. Session 312 addendum — additional Supabase syllabus-map discovery

A broader consumer search found a distinct internal learning-alignment model omitted from the first inventory:
- `supabase/step579_syllabus_map_v2.sql` defines an additive `public.syllabus_map` extension while retaining legacy UUID FK columns.
- `components/SyllabusMapEditor.tsx` is the owner/editor interface for internal exam-to-syllabus-requirement mapping.
- `scripts/gen-syllabus-map.mjs` reads published Supabase rows; absent published rows, it falls back to `lib/examPaths.ts`, writes `lib/syllabus-export.json`, and generates a draft SQL seed.
- Current committed export is version 2, `source=examPaths-fallback`, provisional, with 43 exam slugs and 6 profiles.
- Generated seed has 6,015 rows across 43 exam slugs; every generated row is `draft` and `provisional`.
- The 43 study-map slugs have only 7 exact string intersections with the 35 Jobs family slugs. This is not an identity/cycle proof. 28 Jobs slugs and 36 study-map slugs are unmatched.

No live Supabase query, SQL execution, migration or seed application occurred. 7.3 schema proposal now separates official source-backed SyllabusNode from internal StudyRequirementMap and Life Engine cycle/eligibility records. This discovery is recorded as a correction/addendum to the initial Session 311 inventory; no canonical or runtime change.
