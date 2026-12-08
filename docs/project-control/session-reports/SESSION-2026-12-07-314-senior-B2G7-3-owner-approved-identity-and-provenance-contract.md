# Senior Session 314 — Owner-approved B2G-7.3 identity and provenance contract

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Owner decision:** Approved the exact working architecture: route-specific Cycles with optional shared RecruitmentEvent grouping only where a common originating advertisement/notification is established by evidence.  
**Starting PR #16 head:** `fb6c6a65f892ef62f261defaa9ea6d372f8739a3`.  
**Working branch:** `senior/b2g73-owner-approved-normalization-2026-12-07`.  
**No canonical or runtime mutation.**

## 1. Work performed

- Recovered and re-read Session 313's adversarial review, Session 311 logical schema and consumer inventory, Session 312 field/evidence map, and the existing Phase 1.5 registry and validator.
- Rechecked the actual Phase 1.5 validator implementation. It defines Cycle references as `routeId` and `sourceId`, and its uniqueness key is `routeId|year|sourceId`. It has no RecruitmentEvent entity or source-role link collection. This confirms the documented identity gap is present in code, not merely a prose concern.
- Re-parsed the exact Phase 1.5 registry: 30 cycles, 26 routes, 44 sources, 257 OfficialItems, 23 scheme versions, 142 provisional requirement mappings, 38 provisional lesson mappings, zero review decisions. Release remains NOT_READY / fail-closed.
- Published the owner-approved working architecture and detailed identity/provenance/OfficialItem/variable-depth/namespace/reversible-adapter contract addendum.
- Published 30 machine-readable synthetic adversarial test vectors A01–A30. They are design specifications, not executed tests.
- Created an isolated continuation branch from PR #16's exact head. PR #16 and PR #15 remain unchanged.

## 2. Material design resolutions

1. **Cycle/Event:** one Cycle per route; optional RecruitmentEvent groups multiple route-specific Cycles only on evidence of the exact same originating event. A Cycle may have zero or one RecruitmentEvent at this stage; one event may group multiple Cycles.
2. **Cycle identity:** `routeId|year|sourceId` is only a legacy duplicate-warning key, not a canonical identity rule. Event identity must be issuer-scoped and supported by originating-advertisement evidence. Unresolved candidates stay unresolved and are never auto-merged.
3. **Provenance:** distinguish SourceArtifact, SourceVersion, SourceLocator and EvidenceSpan; introduce role-labelled, scope-aware links. Existing singular `sourceId` is retained for compatibility only.
4. **OfficialItem:** separate evidence kind, source verification, extraction state and content disposition. `OFFICIAL-EXPLICIT` does not imply verified, complete or publishable.
5. **Variable depth:** typed parent references preserve source-stated hierarchy without synthetic intermediate subjects/papers.
6. **Namespaces:** Jobs, Phase 1.5, Life Engine and StudyRequirementMap remain separate; crosswalks require explicit namespace pair, scope, evidence and review.
7. **Rollback:** additive read-only adapter/shadow projection only; legacy registry and consumers remain unchanged until independent review and separate owner implementation approval.

## 3. Artifacts added

- `docs/b2g/B2G-7.3_OWNER_APPROVED_IDENTITY_AND_PROVENANCE_CONTRACT_SESSION314_2026-12-07.md`
- `docs/b2g/B2G-7.3_ADVERSARIAL_FIXTURES_SESSION314_2026-12-07.json`
- `docs/project-control/session-reports/SESSION-2026-12-07-314-senior-B2G7-3-owner-approved-identity-and-provenance-contract.md`

Project-control files and the archive index are updated append-only. No prior session report or historical evidence was overwritten.

## 4. Explicit limitations

- No executable fixture suite or candidate validator was run.
- No exhaustive repository-wide consumer search is claimed.
- No adapter, schema, migration or application code was implemented.
- No candidate rows were adjudicated and no denominator was frozen.
- No independent reviewer has reviewed this session.
- PR #16 is still OPEN / DRAFT / UNMERGED and GitHub had reported it non-mergeable against its moving base; this branch is stacked on PR #16, not an integration resolution.
- PR #15 remains OPEN / DRAFT / UNMERGED.
- B2G-7.3 remains IN PROGRESS; no seal recommendation is made.

## 5. Next exact actions

1. Complete repository-wide consumer and generated-output search, recording exact paths and read/write behavior.
2. Build consumer-by-consumer compatibility matrix for old registry, proposed adapter and rollback behavior.
3. Define executable test harness boundary and run synthetic A01–A30 only in isolated offline scope after recording exact command and SHA.
4. Prepare independent-review packet and obtain a reviewer distinct from this session.
5. Reconcile PR #16/PR #15 branch divergence without rewriting or merging either branch; integration remains a separate gate.

**No change statement:** No canonical JSON/CSV, Phase 1.5 registry/validator, SQL/Supabase, DB, app/runtime, generated output, tests, Actions, secrets, deployment, billing, source acquisition or PR lifecycle action occurred.
