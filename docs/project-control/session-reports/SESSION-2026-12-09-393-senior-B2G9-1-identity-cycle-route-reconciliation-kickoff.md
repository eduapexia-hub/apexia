# Senior Session 393 — B2G-9.1 identity/cycle/route/relation reconciliation kickoff (2026-12-09)

## Instruction and authority
Proceed to B2G-9.1 after the owner-approved qualified B2G-9.0 seal (D-B2G-031). This is the first read-only population baseline. No canonical changes are authorized by this kickoff.

## Repository and branch
- Repository: `eduapexia-hub/apexia`.
- Parent workstream: B2G-9.0 PR #27 branch `senior/b2g90-product-surface-inventory-2026-12-09`.
- New isolated branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, created from the final documentation/control commit on PR #27.
- Starting base SHA: `0529297383bcdf57df3cb69b9b611064ce6ae9f7`.
- This workstream is read-only and will be submitted as a draft stacked PR targeting the B2G-9.0 branch; no merge is implied.

## Blueprint and accepted contract recovered
- B2G-7-to-B2G-9 blueprint: `docs/b2g/B2G-7_TO_B2G-9_M5R0_SUBMILESTONE_BLUEPRINT_2026-12-06.md`.
- B2G-7.3 owner-approved identity/provenance contract: `docs/b2g/B2G-7.3_OWNER_APPROVED_IDENTITY_AND_PROVENANCE_CONTRACT_SESSION314_2026-12-07.md`.
- F07 59-edge cycle/evidence ledger: `docs/b2g/B2G-1_F07_59_EDGE_CYCLE_EVIDENCE_LEDGER_SESSION144_2026-12-01.md`.
- B2G-7.0 route-population/denominator diagnostic: `docs/b2g/B2G-7.0_ROUTE_POPULATION_AND_DENOMINATOR_DIAGNOSTIC_2026-12-06.md`.

Critical approved invariants retained:
- RecruitmentCycle is route-specific. An optional RecruitmentEvent groups route-specific cycles only when the same originating recruitment advertisement/notification is established by evidence.
- Shared portal/index URLs, generic source IDs, titles, dates or matching labels do not establish event identity.
- Reusable Post identity and route-specific Cycle/Route remain distinct.
- Existing Phase 1.5 registry is a candidate baseline, not canonical production data; no schema freeze, ID assignment, canonical relation population or migration is authorized.
- Existing F07 cycle IDs are evidence-tracking candidates only, not canonical IDs. Preserve unresolved and contradictory records.

## Read-only public relation baseline
Inspected committed public JSON/CSV inputs on the B2G-9.1 branch. Exact blob SHAs are retained in the companion CSV:
- Authorities: 268 records, 268 unique slugs.
- Exam families: 35 records, 35 unique slugs.
- Posts: 348 records, 348 unique slugs.
- Public relation arrays: authority_post 380; exam_post 145; exam_authority 59; register_member 70; vacancy 7; notices 7; notice_vacancy 7; authority_contact 268; research_added_evidence 14.
- Public relation arrays `exam_cycles` and `exam_cycle_authority` are empty (0 each).
- `vacancy_post` is empty (0); no vacancy-post relation may be inferred or created.

Important interpretation:
1. These are public-export counts, not proof of the full database/candidate-registry population.
2. The 35 exam rows are exam families, not 35 verified recruitment cycles.
3. The 380 authority-post and 145 exam-post edges are legacy compatibility relations, not cycle-scoped proof.
4. The 59 exam-authority rows are legacy role edges. The F07 ledger records all 59 current roles as `conducting`, but many remain unbound to exact cycle/notice; alias/successor cases must not be treated as extra authorities or verified conducting relationships.
5. The absence of public `exam_cycles` and `exam_cycle_authority` rows must not be filled by guessed IDs or by promoting Phase 1.5 candidate rows.
6. The seven notice-vacancy links require lineage/source review before any edge is accepted or altered.

## Evidence artifact
Created `docs/b2g/B2G-9.1_RELATION_POPULATION_BASELINE_SESSION393_2026-12-09.csv`, a 16-row count/status/source-SHA register. It is a read-only inventory, not an adjudication or canonical crosswalk.

## Work still required
- Reconcile authority identity vs host/domain aliases, legal issuer, portal host, conducting body and employer as separate entity/role concepts.
- Reconcile the 59 exam-authority legacy edges against the F07 ledger and exact primary-source cycle evidence; retain all unresolved/contradicted dispositions.
- Reconcile the 380 authority-post and 145 exam-post compatibility edges without assuming cycle-specific semantics.
- Review B2G-7.0 candidate cycle inventory/crosswalk and Phase 1.5 registry as distinct evidence populations; define denominators and exclusions before asserting coverage.
- Inspect notice-vacancy lineage and retain zero vacancy-post joins unless source evidence explicitly supports them.
- Produce append-only identity/edge disposition CSVs and deterministic assertions. No canonical JSON/DB mutation without a separate owner-approved plan.

## Verification and limits
- Verified public export counts by reading and parsing complete source arrays/line ranges in GitHub.
- No application tests, Actions, external source requests, browser/runtime checks, database reads/writes, migrations, deployment or billing actions were performed.
- No independent reviewer was available; independent review remains required at B2G-9.5.
- No identity merge, relation creation/deletion or canonical ID change was performed.

## Next action
Build a row-level reconciliation register for the 59 `exam_authority` edges using the existing F07 ledger as a prior disposition source, then inspect primary-source evidence for unresolved rows. Preserve current canonical/public arrays unchanged.

## Publication and PR verification addendum
- Draft PR #28 opened: https://github.com/eduapexia-hub/apexia/pull/28
- PR #28 base: `senior/b2g90-product-surface-inventory-2026-12-09`; head: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`.
- Session 393 report, baseline CSV, archive README index, CURRENT_STATE, MASTER_ROADMAP, SESSION_LOG and WORK_REGISTER updates are committed on the B2G-9.1 branch.
- At the last verified control-record update, the branch head was `874ed523244d14ad10aed3055bfc24cc6cb7a215`. This report amendment itself creates a further documentation-only commit; use the live PR #28 head as the authoritative final SHA.
- PR #27 remains OPEN/DRAFT/UNMERGED and carries D-B2G-031 owner acceptance in its description. No merge/deployment occurred.
