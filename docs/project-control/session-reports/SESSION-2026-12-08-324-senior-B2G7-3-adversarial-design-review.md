# Senior Session 324 — B2G-7.3 adversarial design review

**Date:** 2026-12-08  
**Review status:** COMPLETED FOR THE DOCUMENTED DESIGN SCOPE — QUALIFIED AI REVIEW; NOT A HUMAN INDEPENDENT SIGN-OFF  
**Milestone:** M5 → B2 → B2G-7.3  
**Repository:** `eduapexia-hub/apexia`  
**Branch reviewed:** `senior/b2g73-integrated-design-2026-12-07`  
**PR:** #18 — OPEN / DRAFT / UNMERGED  
**Exact reviewed HEAD:** `5842202d57d9000f45b38e67974b90548d4a4c69`  
**Overall verdict:** **CONDITIONAL — DESIGN DIRECTION ACCEPTABLE; FIXTURE/ORACLE CORRECTIONS REQUIRED BEFORE IMPLEMENTATION; NOT SEALED**

## 1. Reviewer identity and independence qualification

Reviewer: **ChatGPT GPT-6 — separate AI adversarial-review agent/session**.

This review was performed afresh against the pinned repository content and GitHub PR state; it is not copied from the implementing sessions. However, the reviewer is an AI system, not a natural person. The Session 321 packet explicitly requires a reviewer who is a person other than the implementing senior. This report therefore provides a completed, separately conducted technical review, but **does not claim to satisfy the formal independent-person sign-off gate**. A human independent reviewer must still acknowledge/review this report or provide a separate exact-SHA review before the repository can mark that gate satisfied. No human reviewer identity is invented.

No conflict of interest or access to the prior implementer's private reasoning is claimed. This is a source-based review of committed artifacts only.

## 2. Exact review scope and evidence

Reviewed at exact HEAD `5842202d57d9000f45b38e67974b90548d4a4c69`:

1. `docs/b2g/B2G-7.3_INDEPENDENT_DESIGN_REVIEW_PACKET_SESSION321_2026-12-07.md` — blob `c1c63faead8d49688e3eb8b12e66ebc9dc13cde6`.
2. `docs/b2g/B2G-7.3_OWNER_APPROVED_IDENTITY_AND_PROVENANCE_CONTRACT_SESSION314_2026-12-07.md` — blob `8d6beabba806d336e7450825d6efb7d46dc9a6d8`.
3. `docs/b2g/B2G-7.3_STRUCTURED_SYNTHETIC_FIXTURES_DRAFT_SESSION319_2026-12-07.json` — blob `5885a761a16c947f66e53a9ce36b3663d7f3d4ac`.
4. `docs/b2g/B2G-7.3_STRUCTURED_FIXTURE_INPUT_CONTRACT_SESSION319_2026-12-07.md`.
5. `docs/b2g/B2G-7.3_PURE_ADAPTER_INTERFACE_AND_SEMANTIC_ASSERTION_CONTRACT_SESSION320_2026-12-07.md` — blob `50bb757276f02453b8ecfb3c1f3c39c9e6c662a1`.
6. `docs/b2g/B2G-7.3_OFFLINE_HARNESS_AND_ADVERSARIAL_EXECUTION_CONTRACT_SESSION318_2026-12-07.md` — blob `ddf99bfba5c3b3b915919486518b5bf7cf73912d`.
7. `docs/b2g/B2G-7.3_ADVERSARIAL_HIERARCHY_AND_PHASE15_MODEL_REVIEW_SESSION313_2026-12-07.md` — blob `fef165259063aa6e5cb1195cf41d5fc918c977da`.
8. `docs/b2g/B2G-7.3_CONSUMER_COMPATIBILITY_AND_REVERSIBLE_ADAPTER_MATRIX_SESSION315_2026-12-07.md`.
9. `docs/b2g/B2G-7.3_SOURCE_CONTENT_AND_GENERATED_OUTPUT_COMPATIBILITY_ADDENDUM_SESSION317_2026-12-07.md`.
10. Sessions 313–323 project-control reports and the current `CURRENT_STATE.md`, `BLOCKERS.md`, `SESSION_LOG.md` and archive index.

Review method: pinned-HEAD document inspection; GitHub PR/review/comment state inspection for PRs #15–#18; JSON parsing and targeted fixture/reference checks; comparison of the structured fixture's `sourceFixtureBlobSha` against the original A01–A30 source fixture blob. The structured fixture has 30 unique sequential IDs A01–A30, and its source-fixture SHA `b70add6f14976e66707c86d77db13a26b46dae44` matches the fetched original fixture blob.

**GitHub review state:** PR #18 has zero submitted reviews and zero inline review threads. PRs #15, #16 and #17 also have zero submitted reviews and zero inline review threads. The only PR #18 issue comment returned is the Cloudflare Pages deployment bot's success notice; it is not a code/design review. No reviewer findings or final verdict from an external human reviewer were found in these PR records.

## 3. Findings — PASS

### P-01 — Route-specific cycle identity and optional event grouping: PASS (design)

The owner-approved invariant is coherent: a RecruitmentCycle remains route-specific; an optional RecruitmentEvent groups route-specific cycles only where the same originating advertisement/notification is established by evidence. Shared index URLs, portal IDs, labels, titles or dates are explicitly insufficient. The model supports one event with multiple post streams without collapsing route identity, and supports unresolved route identity without minting a verified Cycle.

Evidence: owner contract §§1–2; Session 313 §§3 and 5; fixtures A01–A04, A07–A08 and A30; adapter oracle A01–A04, A07–A08 and A30.

Qualification: this is a design finding only. The adapter is absent and none of these semantic assertions has been executed.

### P-02 — Source provenance separation and claim scope: PASS (conceptual model)

The distinction between SourceArtifact, SourceVersion, SourceLocator and EvidenceSpan is necessary and correctly prevents URL equality from being treated as byte identity. Role-labelled SourceEvidenceLinks with explicit claim scope reduce the risk that downstream notices, corrigenda or portal indexes are used to prove claims outside their evidentiary role.

Evidence: owner contract §3, especially §§3.1–3.3; A05, A17–A20 and A27.

Qualification: the fixture-specific issues in C-01 and C-02 below prevent a full PASS for the current fixture implementation of these concepts.

### P-03 — Official hierarchy and learning boundary: PASS (design)

The model appropriately separates evidence kind, source verification, extraction state and content disposition. Variable-depth parentage avoids inventing absent Paper or Subject nodes. StudyRequirementMap, editorial lesson mappings and Life Engine eligibility are not promoted to official syllabus proof.

Evidence: owner contract §§4–5 and §6; fixtures A12–A16 and A22–A23; adapter oracle for those cases.

### P-04 — Namespace and institutional-role separation: PASS (design)

Jobs family slugs, Life Engine IDs, Phase 1.5 IDs and StudyRequirementMap identifiers are treated as separate namespaces. Issuer, employer, conducting, appointing and publisher roles are represented separately. Equality of a local identifier does not create a crosswalk.

Evidence: owner contract §6; fixtures A09–A10, A21 and A24–A25.

Implementation note: A21 deliberately repeats the local identifier `cycle-42` in three namespaces. Any fixture validator must key namespace records by the composite `(namespace, id)`, not by the local `id` alone.

### P-05 — Existing Phase 1.5 baseline and fail-closed posture: PASS (design direction)

Reusing/reconciling the existing Phase 1.5 candidate registry rather than introducing a competing hierarchy is the correct continuity choice. The documents do not represent that candidate registry as canonical or production-ready. The release gate remains NOT_READY and official export remains fail-closed.

Evidence: Session 312 Phase 1.5 reconciliation; owner contract §§1 and 7; Session 323 CURRENT_STATE and BLOCKERS.

### P-06 — Operational hazard identification: PASS (design controls)

The documents correctly identify destructive Jobs output generation, Life Engine's module-relative root, Supabase/networking build behavior, live editor writes and the existing candidate-test path/import hazards. They prohibit running those paths as part of design review and prescribe disposable staging for later tests.

Evidence: Session 315 compatibility matrix; Session 317 source/generated-output addendum; Session 318 harness §§3–4.

## 4. Findings — CONDITIONAL

### C-01 — A18 does not actually exercise positive byte-identity deduplication: BLOCKING

The A18 expected result says that two separately observed URLs may resolve to one Artifact only after byte identity is established. The structured input instead creates one retained SourceVersion with one SHA-256 and attaches both portal locators directly to that same SourceVersion. It does not create two independently observed retained byte versions with equal hashes and then test whether they may be reconciled to one Artifact. In addition, the `syn-a18-pdf` artifact row is unused, while the retained SourceVersion points to a differently named `SYNTHETIC_SOURCE` artifact.

As written, the positive branch assumes the one-artifact/two-locator result before the evaluator runs; it does not prove the byte-identity decision rule.

Required correction:
- Model two independent source observations/versions, each with retained bytes and the same synthetic SHA-256.
- Preserve two distinct locator observations.
- Make the expected adapter output explicitly assert one reconciled Artifact and two retained Locators, with the hash comparison as the reason.
- Keep the existing no-byte-identity negative pair and assert that it remains two separate Artifacts.

Evidence: structured fixture A18; adapter contract §4 A18; owner contract §3.3.

### C-02 — A27 needs explicit cross-version non-transfer semantics: CONDITIONAL

A27 contains a retained-byte SourceVersion `syn-a27-version` with a SHA-256, plus a different non-retained SourceVersion `syn-ver-syn-a27-version` that has a locator and EvidenceSpan. The EvidenceSpan is not attached to the retained-byte version, and the SourceEvidenceLink has an empty `evidenceSpanIds` array. This can validly test that custody of one version does not inherit a locator/span from another version, but the fixture title and expected disposition do not make that two-version distinction explicit. The structured input contract describes A27 simply as a retained source without an EvidenceSpan.

Required correction:
- State which exact version is the custody-only version and which separate version owns the locator/span.
- Add a machine-readable assertion that no locator or EvidenceSpan from the second version is transferred to the retained-byte version.
- Alternatively, remove the second version's locator/span if the intended test is only a single unlocated retained version.

Evidence: structured fixture A27; structured fixture contract §5; adapter contract §4 A27.

### C-03 — Expected semantic oracle is not machine-readable: BLOCKING

The fixture JSON contains `expectedDisposition` strings and invariant IDs, while the detailed A01–A30 expected output rules are expressed as prose in the adapter contract's §4 table. The harness requires exact per-case assertions, and the adapter contract's H2 readiness checklist explicitly requires every expected output assertion to be machine-readable. No structured expected-output object or executable assertion mapping is present in the reviewed artifacts.

Required correction:
- Add a separate test-only `expected` object per fixture, or a versioned machine-readable oracle file keyed by A01–A30.
- Encode expected counts, entity IDs/relationships, diagnostic codes, prohibited inferences and legacy projection expectations as structured values.
- Keep human-readable explanations alongside the machine-readable oracle; do not replace the original approved human-readable A01–A30 source vectors.
- Add a schema/structural check that proves every fixture has a complete oracle entry.

Evidence: adapter contract §§3–6; harness §§2 and 5; structured fixture contract §§1–6.

### C-04 — A29 has two parallel SourceVersion sets: CONDITIONAL

A29 creates three SourceVersion records used by the cyclic lineage edges, then three additional SourceVersion records for the same three artifacts; locators and EvidenceSpans point to the second set, while the lineage cycle points to the first. The graph cycle itself is representable, but the duplicate parallel records obscure which version identity is intended to be the source of the supersession edges.

Required correction: use one SourceVersion identity per intended version and attach locators/spans to those same IDs, or explicitly state that the cycle-only versions intentionally have no locator and remove the unused parallel set.

Evidence: structured fixture A29.

### C-05 — Compatibility inventory and H4 baseline are not exhaustive or executed: CONDITIONAL

Sessions 315 and 317 explicitly describe bounded inventories, not exhaustive semantic searches. H4 specifies that legacy Jobs rows, relations, CSVs, Life Engine artifacts and editorial outputs must remain byte-identical, but the reviewed packet does not contain a single complete pinned baseline manifest for all those inputs/outputs, and no H4 run exists.

Required correction before any implementation/parity claim:
- Produce a pinned baseline manifest with exact paths, blob hashes, counts and expected zero/non-zero relation cardinalities.
- Complete the remaining consumer/write-path search within the agreed repository scope and record exclusions.
- Execute parity only in the approved disposable environment; no production generator or live DB action.

Evidence: Session 315 §1; Session 317 §§1–3; Session 318 §6 and §9.

### C-06 — No-network guarantee is not established by the current harness specification: CONDITIONAL

The harness proposes static dependency checks and a throwing `fetch` sentinel, while expressly acknowledging that these are not OS-level network isolation. Other Node networking entry points could exist outside a fetch-based guard. The specification is honest about this limitation, but a later run must not be described as hard network-isolated unless an OS/container-level network deny policy is actually applied.

Required correction: use an environment-level network-disabled sandbox where available, or label the run precisely as application-level network-call guarded with OS-level network isolation NOT PROVEN.

Evidence: Session 318 §3, item 6.

## 5. FAIL / NOT READY findings

### F-01 — H2 semantic execution readiness: FAIL / NOT READY

H2 cannot start honestly because the adapter is not implemented, the machine-readable expected-output oracle is missing (C-03), and A18's positive byte-identity case is not correctly represented (C-01). This is a readiness failure, not a failure of the unexecuted adapter; no adapter result is claimed.

### F-02 — Implementation, schema and production correctness: NOT REVIEWED

No implementation, production schema, migration, canonical data, database, Supabase state, runtime consumer, generator output or deployment behavior was reviewed as an implementation. The adapter is only a proposal. No claim of implementation correctness or production readiness is made.

## 6. Review matrix

| Review area | Result | Rationale |
|---|---|---|
| Identity / event grouping | PASS — design only | Route-specific cycles and evidence-backed optional event grouping are coherent; semantic execution absent. |
| Provenance / claim scope | CONDITIONAL | Model is sound; A18 and A27 fixture clarity/correctness need correction. |
| Official hierarchy / learning boundary | PASS — design only | Evidence, extraction, classification and editorial mapping are separated. |
| Namespace / roles / denominator | PASS — design only | Explicit namespace and role separation; no real denominator freeze. |
| Legacy compatibility | CONDITIONAL | Strong preservation requirements, but bounded inventory and no H4 byte-parity run. |
| Harness safety | CONDITIONAL | Good staging controls; OS-level no-network isolation not proven. |
| Semantic fixture coverage | FAIL — H2 not ready | A18 positive test is inadequate; machine-readable expected-output oracle absent; no semantic run. |

## 7. Exact reviewer verdict and rationale

**CONDITIONAL — THE OWNER-APPROVED DESIGN DIRECTION IS COHERENT, BUT THE CURRENT FIXTURE/ORACLE PACKAGE IS NOT READY FOR ADAPTER IMPLEMENTATION OR H2 EXECUTION. B2G-7.3 MUST REMAIN IN PROGRESS / NOT SEALED.**

Rationale:
1. The core architecture correctly prevents false event merges, preserves route-specific cycle identity, scopes provenance claims, separates official syllabus evidence from editorial learning, and isolates identifier namespaces.
2. The current A01–A30 structured fixture file is not yet a sufficient executable oracle. A18 does not test the positive byte-identity reconciliation it claims to test; A27 needs explicit version isolation; A29 has ambiguous parallel version records.
3. The exact semantic assertions remain prose, despite the H2 gate requiring machine-readable expected outputs.
4. Consumer compatibility and legacy parity remain bounded/unexecuted, and hard OS-level network isolation is not proven.
5. No adapter implementation or semantic execution exists.
6. The formal independent-person review gate remains open because this report is AI-authored, not a human review submission.

## 8. Blocking corrective actions and acceptance conditions

| ID | Required action | Acceptance evidence |
|---|---|---|
| CA-01 | Correct A18 positive byte-identity fixture | Two independently retained versions with equal hashes; two locators; structured expected one-artifact/two-locator reconciliation; negative pair remains separate |
| CA-02 | Clarify A27 version isolation | Explicit retained/unlocated version and separate located version; machine assertion prevents evidence transfer |
| CA-03 | Resolve A29 duplicate version representations | One unambiguous version identity set or explicit test-only rationale; all lineage/locator/span refs align |
| CA-04 | Add machine-readable A01–A30 expected oracle | Complete per-case structured expected outputs and validation that all 30 cases have assertions |
| CA-05 | Pin compatibility baseline and scope | Exact path/hash/count manifest and bounded search exclusions; H4 later run in disposable staging |
| CA-06 | Enforce or qualify network isolation | OS-level network disabled, or limitation explicitly reported as NOT PROVEN |
| CA-07 | Obtain human independent review | Named human reviewer, independence/conflict statement, exact reviewed SHA, area findings, overall verdict and recheck of CA-01–CA-06 |
| CA-08 | Separate owner implementation decision | Owner decision names exact adapter/harness files, tests, isolated output boundary, rollback, cost and prohibited production changes |

No schema/DB/runtime implementation is authorized by this report. The existing owner approval remains design-direction-only.

## 9. Explicitly not performed

- No adapter/reference implementation created or run.
- No H0–H6 harness implementation or execution.
- No A01–A30 semantic execution.
- No legacy parity, generator, build, browser, or rollback run.
- No Phase 1.5 candidate validator or registry mutation.
- No canonical data, SQL, Supabase, database, production runtime or generated output change.
- No GitHub Actions run, secret access, deployment configuration change, billing or paid service.
- No PR merge, close, reviewer assignment or lifecycle change.
- No independent human review submission.

The Cloudflare Pages bot's preview-deployment success comment is deployment evidence only, not design-review or functional-test evidence.

## 10. Next-step instruction for the continuing senior

1. Correct CA-01 through CA-04 as documentation/test-fixture work on the existing B2G-7.3 development branch, preserving the original A01–A30 source fixture unchanged.
2. Re-run the structural/reference audit and publish exact results; do not call this semantic execution.
3. Complete CA-05/CA-06 design controls without running production generators or accessing live Supabase.
4. Obtain a human independent reviewer for the corrected exact HEAD. This AI report may be supplied as the reviewer's starting findings; it must not be represented as human sign-off.
5. After reviewer corrections/recheck, obtain the separate owner implementation decision before creating the pure offline adapter/harness.
6. Keep B2G-7.3 IN PROGRESS / NOT SEALED until the later implementation, parity, failure-injection, rollback and acceptance gates are completed.

**B2-F G-11 remains DEFERRED. B2G-7.1 and B2G-7.2 are not reopened. B2G-8 remains gated. M5 is not accepted.**
