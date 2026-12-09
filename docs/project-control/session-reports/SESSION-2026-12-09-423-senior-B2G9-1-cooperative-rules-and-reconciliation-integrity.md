# Senior Session 423 — co-operative rules and reconciliation integrity (2026-12-09)

## Task and recovered context

Continue B2G-9.1 toward its exit gate on the existing isolated branch. The owner approved continued development. Read the Library master protocol `ApexJobMasterGPT.md`, current project-control records, Session 422 report, F07 crosswalk, 525-edge semantic/structural inventories and PR #28 metadata.

- Starting branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`.
- Starting HEAD supplied by the previous handover and verified at session entry: `07a2c583277a9bc34c0b648ed26c382cde2449f8`.
- PR #28: OPEN / DRAFT / UNMERGED; base `senior/b2g90-product-surface-inventory-2026-12-09`.
- B2G-9.0 remains SEALED WITH QUALIFICATIONS / OWNER ACCEPTED under D-B2G-031.
- B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- B2G-8 overall remains NOT SEALED; M5 NOT ACCEPTED; M6 ineligible.
- No authority to merge PR #28, alter canonical relations/identities/cycle IDs, write production data, deploy, or incur billing was inferred from the general continuation approval.

## Session 423 — first-party co-operative rules review

Reopened the Government of West Bengal Co-operation Department's official *West Bengal Co-operative Societies Rules, 2011*:

- Rules 104A–105 distinguish society-level post creation and direct recruitment from vacancies required to be reported to the Co-operative Service Commission. The Rules also state that the society's Board appoints its employees, subject to the Act.
- Rule 152(5) records the Co-operative Service Commission's recruitment-guideline/rules-of-business function; Rule 152(7) refers to employees appointed on the Commission's recommendation; Rule 152(8) addresses appointments made contrary to section 94(5).
- Official PDF: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf (reviewed pp. 39–41 and 65–67; rules 104A–106 and 152).

This first-party statutory evidence independently strengthens the distinction between the West Bengal Co-operative Service Commission and the West Bengal Municipal Service Commission. It does **not** prove that every co-operative post is Commission-recruited, nor does it bind a particular bank/post/advertisement to a cycle.

Session 422's issuer-authored WEBCSC Advt. 01/2025 and 02/2025 copies remain third-party-hosted. Official-hosted originals on webcsc.org and exact bank/post/cycle mapping remain outstanding. F07 #5 therefore remains contradicted/composite and unbound to an exact cycle/notice; no generic replacement edge or cycle ID is created.

Appended four Session 423 columns to `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`:
- 59 data rows / 124 columns; uniform row widths.
- Edge #5 receives the official statutory-rule evidence and explicit remaining gap.
- The other 58 rows are explicitly `NOT_REVIEWED_SESSION423`.
- The exact-cycle/notice-unbound denominator remains 37/59.

## 525-edge semantic reconciliation and candidate register

The source snapshot remains exactly:
- Authorities: 268 unique slugs; source blob `49b08381ec2af26409c3714860d9a094c4295b2d`.
- Exams: 35 unique slugs; source blob `5bf9c33877578fe0a68d1574d2ffad488296071b`.
- Posts: 348 unique slugs; source blob `bd99acaf4fae5c03b448df3c0c6951c5c90119df`.
- Relations: source blob `15126f62c5949d16818bf230d8bd8d9212abd0c1`.
- Legacy `authority_post`: 380; `exam_post`: 145; `exam_authority`: 59.
- Public `exam_cycles`: 0; `exam_cycle_authority`: 0; `vacancy_post`: 0; `notice_vacancy`: 7.

Reconciled the Session 419 structural inventory and Session 421 semantic inventory against the exact source snapshot:
- 380 authority-post and 145 exam-post edges have all endpoints resolving and unique pairs in the structural inventory.
- Structural inventory: 525 rows / 13 columns, all uniform.
- Semantic inventory: 525 rows / 20 columns, all uniform; 256 MEDIUM, 147 LOW and 122 HIGH confidence.
- The semantic inventory is a triage/disposition register, not proof that all 525 relationships have primary-source support. In particular, 95 exam-post rows are descriptive-text matches only.
- High-confidence clusters remain candidates, not approved canonical changes: 53 legacy-host duplicate edges; 36 contradicted/non-post-family or relation-scope candidates; 10 eligibility-test-to-appointment relation-type candidates; six unsupported PSC-SAE exam-post edges; and five conflicting PRB route flags. Do not conflate these classes or infer replacement edges.

Created `docs/b2g/B2G-9.1_LEGACY_RELATION_REMEDIATION_CANDIDATES_SESSION423_2026-12-09.csv`:
- 525 rows / 12 columns; one proposal row maps to each original semantic row.
- Candidate classes: 53 alias crosswalk/duplicate-edge reviews; 36 contradiction remove-or-reassign candidates; 10 relation-type redesign candidates; six unsupported-cycle holds; five conflicting-route reviews; 95 lexical-only source reviews; and 320 other scoped source reviews.
- Every row is `PROPOSED_NOT_APPLIED`. The register preserves the original evidence locator and separates owner approval gates from read-only follow-up.
- This is a candidate decision register only. It does not delete edges, merge identities, create aliases, add cycles, or modify canonical JSON.

## Notice-vacancy and structural checks

- Existing notice-vacancy lineage artifact: 7 rows / 24 columns; all seven rows pass notice-key/vacancy resolution, title, source URL, start-date and memo metadata checks.
- The four recruitment-notice to application-window mappings remain expected under the generator's distinct notice-kind and vacancy-kind taxonomies.
- Two Purulia CMOH notices share a notice slug but have distinct notice keys and source/vacancy identities.
- PDF bodies and SHA-256 hashes for the seven notices were not verified. Do not claim document-level verification.
- No vacancy-post edges were inferred; `vacancy_post` remains empty.

## Deterministic exact-snapshot CI gate

Added:
- `scripts/assert-b2g91-reconciliation.mjs` — read-only Node validator for exact Git blob SHA pins, population denominators, endpoint resolution, pair uniqueness, structural/semantic row mapping, 59/59 F07 key+role parity, 37 exact-cycle gaps, 7/7 notice metadata and the 525-row proposal-only remediation register.
- `.github/workflows/b2g91-reconciliation.yml` — least-privilege, Node 22 GitHub Actions workflow scoped to this branch and PR base.

The first run exposed an incorrect expected authority blob SHA in the new validator. The runner reported the actual Git blob SHA; the pin was corrected to `49b08381ec2af26409c3714860d9a094c4295b2d`, then the workflow was rerun.

Exact latest candidate `bb2b562970a8e106c682e71c064c4c54dbe2f5ca`:
- Push workflow run [48257054400](https://github.com/eduapexia-hub/apexia/actions/runs/48257054400): SUCCESS.
- Pull-request workflow run [48257067941](https://github.com/eduapexia-hub/apexia/actions/runs/48257067941): SUCCESS.
- One job, `exact-snapshot-integrity`; checkout, Node setup and deterministic validator passed.
- Scope limitation: this CI is an audit-artifact/source-snapshot integrity gate. It is **not** a full application build, browser/runtime test, notice-PDF content check, source-truth adjudication or independent human review.
- Earlier failed run 48256862891 (and corresponding PR run 48256871810) is retained in history; the fixture error was corrected and successful exact-head runs are recorded above.

## Changes made this session

- Appended official Rules 104A–106 and 152 evidence to F07 edge #5 in the existing crosswalk.
- Added the 525-row proposal-only remediation candidate register.
- Added the deterministic validator and branch-scoped GitHub Actions workflow.
- Added this Session 423 report and updated project-control continuity records.
- No canonical relations, authority identities, post/exam rows, cycle IDs, application code, database/schema, auth/RLS, secrets, live data, deployment, billing, branch protection or PR merge changed.
- No junior task was assigned; no junior submission or independent human review occurred. The senior performed the review and must not represent this as a second-person review.

## Exit-gate assessment — NOT READY TO SEAL

| Gate | Status | Reason |
|---|---|---|
| Source population / denominator integrity | PASS — SNAPSHOT | Exact pinned source files and expected population counts validated by Actions. |
| Legacy relation structural integrity | PASS — STRUCTURAL ONLY | 525/525 endpoints resolve and pairs are unique; semantic correctness is a separate gate. |
| Semantic triage coverage | PASS — INVENTORY ONLY | 525/525 rows have dispositions; 147 LOW-confidence rows and other scoped reviews remain source-open. |
| F07 cycle/notice binding | PARTIAL — OPEN | 37/59 remain unbound; #5 remains unbound despite improved statutory evidence. |
| Authority identity and route correctness | PARTIAL — OPEN | Alias and contradictory route candidates require source adjudication and owner-approved canonical decisions. |
| Exam-post semantic correctness | PARTIAL — OPEN | 95 lexical-only matches, 10 eligibility-test relation-type candidates and six unsupported PSC-SAE rows remain unresolved. |
| Notice-vacancy document lineage | PARTIAL — OPEN | Metadata checks pass; seven PDF bodies/hashes remain unverified. |
| Canonical remediation | NOT AUTHORIZED / NOT PERFORMED | Candidate register is proposal-only; no identity/edge changes or cycle IDs. |
| Independent review | NOT PERFORMED | No second human reviewer was assigned or available. |
| Overall B2G-9.1 | IN PROGRESS / NOT SEALED | Exit condition “no unsupported edge or identity merge” is not yet evidenced. |

## Precise next work

1. Continue primary-source recovery and exact cycle/notice adjudication for all 37 F07 gaps; keep family-level candidates distinct from cycle IDs.
2. Recover official webcsc.org originals and exact employer/post/cycle scope; keep the cooperative-vs-municipal distinction.
3. Review the 147 LOW-confidence semantic rows and the 95 lexical-only exam-post matches, preserving source status and denominator.
4. Complete primary-source/negative-scope review of contradictions, duplicate alias pairs, PRB conflicts, and portal/employer/commission role boundaries.
5. Obtain owner approval before applying any canonical alias, relation deletion/reassignment, relation-type migration or cycle-ID change; present exact row-level diffs and impact first.
6. Verify the seven notice PDFs and hashes where official source access permits.
7. Run the final validator on the exact final candidate, obtain independent review, update every exit gate and only then recommend owner acceptance.

B2G-9.1 remains IN PROGRESS / NOT SEALED. B2G-9.2 is not released by this session. B2G-9.0's qualified seal and B2-F G-11 deferred status remain unchanged.
