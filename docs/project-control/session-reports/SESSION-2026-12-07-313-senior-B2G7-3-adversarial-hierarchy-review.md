# Senior Session 313 — B2G-7.3 adversarial hierarchy and Phase 1.5 model review

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Task:** Continue B2G-7.3 from Session 312; test the proposed hierarchy against actual Phase 1.5 registry structures and adversarial cases.  
**Starting PR #15 head:** `3e4bcb9bb0afb862d055f1259ca6d0b3cb28f2ac` on `senior/b2g-1-data-foundation-2026-12-01`.  
**Isolated work branch:** `senior/b2g73-adversarial-review-2026-12-07`.  
**Substantive review commit / end-of-review SHA:** `6c57759f7f65a0dc8e09a572c0feee59dd971d85`.  
**PR #15:** OPEN / DRAFT / UNMERGED; not modified by this session.

## 1. Context and records recovered

Read the full Library `ApexJobMasterGPT.md` v2.0, including senior role, bootstrap, project-control centre, session archive, evidence, GitHub/change-control, acceptance and end-of-session requirements.

Recovered the current B2G-7.3 handover from:
- `docs/b2g/B2G-7.3_EXISTING_HIERARCHY_CONSUMER_INVENTORY_SESSION311_2026-12-07.md`
- `docs/b2g/B2G-7.3_LOGICAL_SCHEMA_AND_FIELD_DICTIONARY_DRAFT_SESSION311_2026-12-07.md`
- `docs/b2g/B2G-7.3_FIELD_TO_EVIDENCE_MAPPING_SESSION312_2026-12-07.md`
- `docs/b2g/B2G-7.3_PHASE15_CANDIDATE_REGISTRY_RECONCILIATION_SESSION312_2026-12-07.md`
- `docs/b2g/B2G-7.3_CONSOLIDATED_HIERARCHY_MODEL_DRAFT_SESSION312_2026-12-07.md`
- `docs/b2g/B2G-7.3_PHASE15_EDITORIAL_ARTIFACT_PARITY_GAP_SESSION312_2026-12-07.md`
- B2G-7.2 extraction rubric/20 synthetic fixtures and current B2G-7.2 qualified owner-seal records.

## 2. Investigation performed

- Rechecked the exact PR #15 head and created an isolated senior branch from it after detecting concurrent commits on the shared PR branch. No concurrent work was overwritten.
- Fetched and statically parsed the exact Phase 1.5 `registry.json` blob; inspected `engine.mjs` and its references/uniqueness rules.
- Reconciled registry counts and statuses for authorities, organisations, post families, posts, routes, cycles, stages, scheme versions, sources, official items, learning taxonomy, mappings, review decisions and exceptions.
- Rechecked Jobs and Life Engine denominators already documented in Session 312.
- Reviewed the separate editorial artifact parity gap and kept it distinct from official syllabus coverage.
- Prepared a 30-case adversarial extension and design recommendations in `docs/b2g/B2G-7.3_ADVERSARIAL_HIERARCHY_AND_PHASE15_MODEL_REVIEW_SESSION313_2026-12-07.md`.

## 3. Material findings

1. The Phase 1.5 registry is the best existing candidate baseline, not canonical production data. Its release gate remains NOT_READY; 142 requirement mappings are blocked/provisional; 0 review decisions exist.
2. `src-c28-wbpsc-index` is reused across seven unrelated route/cycle records. Shared index/source identity must never merge cycles or imply a common recruitment event.
3. B4C-048 is a useful multi-post advertisement adversarial scenario, but the available copy remains third-party-hosted / discovery-only. Recommended design: route-specific Cycles, optionally grouped by an evidence-backed RecruitmentEvent.
4. Current Cycle `sourceId` and uniqueness key `routeId|year|sourceId` are insufficient as full identity/provenance semantics. Add role-labelled, scope-aware source links; event identity must be evidence-backed.
5. OfficialItem evidence kind, source verification, extraction completeness and content disposition must remain distinct. An OFFICIAL-EXPLICIT label does not override unresolved evidence.
6. Jobs family strings, Life Engine cycle IDs, Phase 1.5 cycles, StudyRequirementMap, learning taxonomy and editorial curriculum remain separate namespaces.
7. Editorial parity remains unresolved: three committed snapshots contain 260/2,306 ordered IDs; separate candidate bundle 260/2,081 (difference 225); historical Wave 2 evidence 238/1,905. This is not official syllabus coverage.
8. Archive integrity defect: the Session 312 report path currently resolves to WORK_REGISTER.csv content, not a session report, and the archive README had not indexed Session 312. The original path/blob is preserved; this session adds a correctly formed follow-on report and correction note rather than overwriting history.

## 4. Deliverables and changes

Created:
- `docs/b2g/B2G-7.3_ADVERSARIAL_HIERARCHY_AND_PHASE15_MODEL_REVIEW_SESSION313_2026-12-07.md`
- This Session 313 report.

Only documentation was added on the isolated branch. No canonical data, candidate registry, validator, schema, DB/Supabase, app/runtime, generated output, tests, Actions, secrets, deployment, billing, paid service, merge or PR lifecycle action occurred.

## 5. Tests and verification

- Static JSON parse of Phase 1.5 registry: completed; group counts recorded in review artifact.
- Static source inspection of `engine.mjs`: completed.
- Executable candidate validator: NOT RUN.
- Candidate tests / executable A01–A30 fixture suite: NOT RUN; A01–A30 are design cases only.
- Jobs/Next.js/Node tests, build, Actions, runtime or network checks: NOT RUN.
- Live Supabase query: NOT RUN.
- Source-byte custody / official-source acquisition: NOT performed in this session.
- Independent review: OUTSTANDING. The B2G-7.2 independent-review exception does not extend to 7.3.

## 6. Current milestone status and next action

- B2G-7.1: SEALED WITH QUALIFICATIONS by owner acceptance; preserve its seven no-overlay candidates, 9 partial / 5 blocked outcomes, incomplete source custody and unfrozen denominator.
- B2G-7.2: owner-qualified seal accepted in the preceding handover; preserve all six qualifications and the 7.2-only independent-review exception.
- B2G-7.3: IN PROGRESS — consolidated model and field map exist; adversarial review completed with qualifications; schema freeze/implementation not eligible yet.
- B2-F G-11: DEFERRED.
- M5: NOT ACCEPTED.
- M6: GATED / NOT STARTED.
- PR #15: OPEN / DRAFT / UNMERGED.

Next: complete executable offline fixtures only after the logical cardinality and field decisions are settled; finish consumer/compatibility impact map and reversible additive adapter/rollback proposal; obtain independent review. Do not modify canonical data, candidate registry, DB, runtime or production as part of this design stage.

## 7. Continuity note

The detailed findings, A01–A30 expected outcomes, open decisions and archive integrity note are in the linked B2G-7.3 review artifact. The next senior must continue from the isolated branch/PR handoff and verify the latest PR #15 head before any integration. Do not overwrite the Session 312 report path; repair its archive representation through an append-only correction entry.
