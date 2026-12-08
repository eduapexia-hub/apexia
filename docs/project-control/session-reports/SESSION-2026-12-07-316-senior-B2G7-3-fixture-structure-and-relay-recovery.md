# Senior Session 316 — B2G-7.3 fixture structure validation and relay recovery

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-7.3  
**Validation baseline SHA:** `23db2f2b839de08eb4fa474f5b0b1a310063264d`  
**Branch:** `senior/b2g73-integrated-design-2026-12-07`  
**PR:** #18 OPEN / DRAFT / UNMERGED at inspection  
**Scope:** Read-only GitHub recovery and structural validation of the synthetic fixture document. No implementation or canonical mutation.

## 1. Governing context

Read the complete Library `ApexjobmasterGPT.md` v2.0 (all 14 sections). Recovered Sessions 313–315, the owner-approved identity/provenance contract, A01–A30 fixtures and Session 315 compatibility matrix.

Approved architecture remains: route-specific RecruitmentCycles; optional shared RecruitmentEvent only when the exact common originating advertisement/notification is established by evidence. Phase 1.5 remains a candidate reconciliation baseline, not canonical production data.

## 2. Live repository and PR verification

- Repository: `eduapexia-hub/apexia` (private).
- PR #18 head: `23db2f2b839de08eb4fa474f5b0b1a310063264d`, branch `senior/b2g73-integrated-design-2026-12-07`; base PR #15 head `bd954198ea2f1665bb6d98a23d0b6126f88f6a52`.
- PR #18: OPEN / DRAFT / UNMERGED; GitHub returned mergeable=true, mergeable_state=`unstable`; no merge attempted.
- PR #15: OPEN / DRAFT / UNMERGED at `bd954198ea2f1665bb6d98a23d0b6126f88f6a52`.
- PR #18 contained 15 changed files, 20 commits, 1,016 additions and zero deletions at the observed head.
- Reviewed changed-file list contains documentation/project-control artifacts only. No application, schema, canonical data or generated artifact was changed in this session.

## 3. Fixture structure validation

Fetched and parsed `docs/b2g/B2G-7.3_ADVERSARIAL_FIXTURES_SESSION314_2026-12-07.json` at the exact PR #18 head. Blob SHA: `b70add6f14976e66707c86d77db13a26b46dae44`.

**10/10 structural assertions PASS:**
1. Schema version 1.
2. Status remains `DESIGN_TEST_VECTORS_NOT_EXECUTED`.
3. Top-level synthetic-only flag is true.
4. Exactly 30 fixture entries.
5. Unique IDs.
6. IDs exactly A01–A30 in order.
7. Every row marked synthetic.
8. Every row has title, input and expected outcome.
9. Every row has a non-empty invariant-reference array.
10. Prohibited-inference list present with at least five entries.

This was a connector-side JavaScript parse/assertion against the fetched blob. It was **not** a local Node CLI test, semantic execution of A01–A30, adapter test, Phase 1.5 candidate validator run or runtime compatibility proof. Fixtures remain design specifications marked NOT EXECUTED.

## 4. Compatibility and safety

Session 315 remains a bounded, non-exhaustive inventory. It identifies these hazards:
- `app/jobs/_gen/build.mjs` removes and rebuilds `public/jobs`.
- `scripts/gen-syllabus-map.mjs` fetches Supabase and writes export/SQL files.
- `components/SyllabusMapEditor.tsx` exposes owner/admin database update/publish actions.
- `syllabus-engine-phase15/candidate-tests.mjs` uses hard-coded `/home/user/` paths and is unsafe to run as-is.

None was executed. Jobs family data, Life Engine IDs, Phase 1.5 candidate registry, Supabase StudyRequirementMap and editorial learning artifacts remain separate. No inferred crosswalk, candidate mutation, DB access, generator, network source acquisition, Actions, deployment, billing or merge occurred.

## 5. Disposition

- B2G-7.1: owner-sealed with qualifications; preserve residuals.
- B2G-7.2: owner-sealed with six qualifications; independent-review exception is 7.2-only.
- **B2G-7.3: IN PROGRESS / NOT SEALED.** Architecture/design artifacts exist and fixture-document structure passed 10/10. Semantic fixture execution, exhaustive consumer inventory, offline harness, adapter review and independent review remain outstanding.
- B2-F G-11: DEFERRED / OPEN / NOT SEALED.
- B2G-8: gated on B2G-7 closure.
- M5: NOT ACCEPTED. M6 is not eligible to start.

## 6. Exact next actions

1. Continue bounded source-level search for remaining consumers/writers and generated-output ownership; record exact paths and read/write behavior. Do not claim exhaustive discovery without supporting method/results.
2. Specify a temporary-root offline harness with explicit input allowlist, no network, no writes outside a newly created temporary root, deterministic output, fail-closed behavior and cleanup confined to that root. Do not run the existing hard-coded-path candidate test script as-is.
3. Define old-versus-proposed projection parity and failure-injection assertions before adapter implementation.
4. Obtain independent review by someone other than this implementing senior. The 7.2 exception does not apply.
5. Seek a separate owner decision before schema freeze, adapter/runtime implementation, database/schema work or consumer switching. Architecture approval is not implementation approval.

## 7. Change/limitation statement

Read-only GitHub inspection and connector-side fixture-document structural validation only. No local checkout/test runner, semantic fixture runner, candidate validator, build, generator, source retrieval, canonical data/schema/database/application/runtime/Actions/secrets/deployment/billing change, PR lifecycle change or merge. No junior task was assigned or submitted.

**Relay:** Resume from the verified PR #18 head above, recheck the live head before edits, read this report and the updated control centre, and continue §6. Do not reopen accepted B2G-7.1/7.2 or deferred B2-F G-11.
