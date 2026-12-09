# Senior Session 394 — B2G-9.1 exact 59-edge exam-authority reconciliation baseline (2026-12-09)

## Scope
Continue B2G-9.1 read-only reconciliation using the public relation export and the prior F07 59-edge ledger. This session checks structural correspondence only; it does not independently re-verify the underlying primary-source claims or authorize canonical relation changes.

## Exact source inputs
- Public relations: `public/data/jobs/relations.json`, blob `15126f62c5949d16818bf230d8bd8d9212abd0c1`.
- Prior edge ledger: `docs/b2g/B2G-1_F07_59_EDGE_CYCLE_EVIDENCE_LEDGER_SESSION144_2026-12-01.csv`, blob `2cb0ba4c52b85b202e30ae95c6ffb1ca61b42ae4`.
- Prior explanatory ledger note: `docs/b2g/B2G-1_F07_59_EDGE_CYCLE_EVIDENCE_LEDGER_SESSION144_2026-12-01.md`.
- Owner-approved identity/provenance contract: `docs/b2g/B2G-7.3_OWNER_APPROVED_IDENTITY_AND_PROVENANCE_CONTRACT_SESSION314_2026-12-07.md`.

## Structural reconciliation
- Public `exam_authority` relation array: 59 rows.
- F07 ledger: 59 rows.
- Matched every relation to exactly one ledger row by composite key `exam_slug|authority_slug`: **59/59 exact matches**.
- Existing public role vs ledger `current_role`: **59/59 exact matches** (all currently `conducting`).
- No unmatched relation keys and no duplicate key collision were observed in the join.
- Created `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv` with one row per edge, preserving prior ledger disposition, cycle-binding status, candidate role note, evidence pointers, next action and explicit `CARRY_FORWARD_ONLY_NOT_REVERIFIED_IN_B2G9_1` status.

## Prior disposition distribution retained
- 12 rows labelled **DUPLICATE / LEGACY DOMAIN**, all PSC alias dispositions.
- 37 rows remain **UNBOUND_TO_EXACT_CYCLE_OR_NOTICE**.
- Other carried cycle-binding states: two contradiction-only cycle/notice bindings; one successor/finalisation binding; one partial exact cycle within a composite family; one exact cycle for an official legacy notice host; three current-Commission identity-only rows; two legacy-host identity-only rows.
- Matrix dispositions remain mixed: substantive-but-cycle-scope-required, alias, contradiction, composite/overbroad family, role misclassification, employer/cycle scope, unresolved domain conflict and other limited evidence categories. The CSV preserves each original row-level label without collapsing them.

## Interpretation and constraints
1. This is a structural crosswalk, not a new source verification. Every row is explicitly marked carry-forward only.
2. A matching key and matching legacy role do not prove the role is correct for a specific recruitment cycle.
3. The 12 PSC legacy-domain aliases are not 12 additional Commission identities; do not remove public edges or rewrite authority IDs in this session.
4. The 37 unbound rows remain unbound. Do not populate cycle IDs from broad exam-family labels.
5. The owner-approved B2G-7.3 contract keeps route-specific RecruitmentCycle identity separate from optional evidence-backed RecruitmentEvent grouping. No event/cycle IDs are created here.
6. Do not infer vacancy-post joins or authority roles. No canonical data or DB mutation.

## Verification and limits
- The complete 59-row public relation array and complete 59-row F07 CSV were read and joined in-memory by exact composite key.
- No official source URLs were newly opened or revalidated in this session. Existing ledger citations are preserved as leads/evidence pointers only.
- No tests, Actions, external HTTP/browser/runtime checks, database operations, deployment, billing or merge were performed.
- No independent reviewer was available; B2G-9.5 remains responsible for independent review.

## Next action
Prioritise the 37 unbound exam-authority edges and the four role-misclassified/overbroad cases for evidence triage. Begin with existing evidence pointers and official sources; distinguish identity/alias from recruiting authority, exam conductor and employer roles. Preserve a BLOCKED/UNVERIFIED disposition where exact cycle and role evidence is unavailable.