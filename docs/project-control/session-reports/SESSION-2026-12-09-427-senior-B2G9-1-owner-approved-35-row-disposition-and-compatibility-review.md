# Senior Session 427 — Owner-approved 35-row disposition and compatibility review (2026-12-09)

## Owner decision

- Owner explicitly approved the Session 425 owner packet's bounded **35 OWNER_DECISION_READY F07 rows**.
- Decision recorded as **D-B2G-032** in `docs/project-control/DECISIONS.md`.
- The 24 HOLD_SOURCE_OR_IDENTITY_GAP rows are excluded.
- Row-by-row approval disposition is preserved in `docs/b2g/B2G-9.1_APPROVED_35_ROW_IMPLEMENTATION_DISPOSITION_SESSION427_2026-12-09.csv` (35 rows, one-to-one with the owner-approved set).

## Contract and consumer review

Read the governing B2G-1 cycle-authority contract and inspected its implementation:
- `public/data/jobs/relations.json`: `exam_cycles[]` and `exam_cycle_authority[]` exist and are currently empty; 59 legacy `exam_authority` edges remain.
- `app/jobs/_gen/exam-contract.mjs`: controlled 11-role vocabulary and exact-primary verification predicate.
- `app/jobs/_gen/build.mjs`: reads the additive arrays, resolves cycle IDs, and derives public conductor claims only from verified `exam_conducting_body` cycle edges. The legacy graph remains compatibility-only.
- `app/jobs/_tests/assert-b2g1-exam-cycle-contract.mjs`: focused role/evidence contract regression.
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs`: validates unique cycle IDs, exam endpoints, role vocabulary, explicit source URL, evidence/status values, exact-primary verification threshold, unique cycle-authority tuples, and exact legacy `exams.authority_slugs` ↔ `exam_authority` membership parity.
- `docs/b2g/B2G-1_DATA_CONTRACT_V1.md`, `docs/b2g/B2G-1_EXAM_SOURCE_AND_CYCLE_AUTHORITY_CONTRACT_SESSION150_2026-12-01.md`, `docs/b2g/B2G-1_F07_CONSUMER_COMPATIBILITY_AUDIT_SESSION143_2026-12-01.md`, and B2G-7.3 compatibility/provenance documents were reviewed.

### Mandatory compatibility boundary

The existing owner-approved additive contract requires:
1. Keep all 59 legacy `exam_authority` rows unchanged.
2. Keep all 35 `exams.authority_slugs` membership values unchanged and in exact parity.
3. Treat legacy `role: conducting` as unverified compatibility association, not a public conducting claim.
4. Put source-backed roles only in `exam_cycle_authority[]`, linked to stable `exam_cycles[]`.
5. A public verified role requires `verification_status=verified`, `evidence_grade=primary_exact`, an HTTPS first-party source, a non-empty scope note, and a verified cycle.

Consequently, no v1 legacy edge or exam membership will be deleted or rewritten in this additive migration. Alias and contradiction decisions are represented in a separate row-level evidence/crosswalk artifact; aliases are not duplicated as cycle authority roles, and contradicted actors receive no positive role edge. Removing legacy membership would require a separately versioned compatibility migration.

## Source-quality reconciliation discovered during implementation review

The owner-approved packet authorizes the 35-row set, but it does not make every sub-scope or source locator factually exact. The row-level disposition CSV records each exception. Key findings:

- **F07 #9 Food SI:** proposed scope includes Food SI 2022 Advt. 04/2023, but the cited locator filename is an ICDS Supervisor 2019 PDF. Do not create a Food SI 2022 cycle from that locator. Restrict any implementation to the independently evidenced Food SI 2018 scope until the 2022 source is corrected.
- **F07 #11 Forest Service:** the 2018 WBFS/WBSFS examination is identifiable, but post/service mapping remains partial. Keep the cycle scope explicit and do not infer post routes.
- **F07 #32 Miscellaneous Services:** proposal includes 2023 and 2024 cycles but lists only the 2023 detailed advertisement. The 2024 cycle requires its own first-party source.
- **F07 #43 Power OE:** WBSEDCL Office Executive 2017 and WBSETCL REC/2026/04 are different employers and cycles. The WBSETCL PDF is a comparator, not evidence for the WBSEDCL cycle.
- **F07 #51/#58 WBSSC historical cycles:** current/legacy archive evidence identifies the family/cycle candidates, but original 2016 issuer advertisements were not recovered. These must remain review_required, not verified.
- **F07 #7 Fire Operator:** Session 108 records the PSC-hosted 2018 scheme and an archive-hosted copy of Advt. 15/2018; retain the original-ad custody qualification.
- **F07 #38 MVI:** use only the distinct Non-Technical 2018 cycle disposition; do not infer Technical or later cycles from it.

## Approved 35-row treatment

- PSC/WBSSC legacy-host rows: prepare a domain-alias crosswalk; do not create a separate cycle role for the alias. Preserve legacy edge and membership unchanged.
- DLSA/WBSLSA GP/PS and WBERC power-regulator rows: preserve the legacy compatibility row but record the contradiction; do not create a positive cycle role for those actors.
- Formflix: only an `application_portal` edge for the High Court LDA 2024 e-admit-card route; no broader conducting/portal claim.
- Exact cycle/recruitment role rows: split every multi-cycle scope into distinct cycle IDs; create only source-backed cycle-role tuples. Set review_required where exact cycle identity, source custody or scope is incomplete.
- No row among the 24 held set is changed.

## Session 427 work product and status

- Added the 35-row approval/implementation disposition CSV.
- Added D-B2G-032 owner decision record.
- No canonical JSON, authority identity, relation, alias, cycle or role data was changed in this session.
- No app/runtime, database/schema/auth/RLS/secrets, deployment, merge, billing or paid-service operation occurred.
- The current exact-head CI integrity PASS remains a snapshot/audit-artifact check, not a semantic acceptance result.

## Next implementation sequence

1. Complete the stable cycle-ID and role-edge before/after diff for each implementable sub-scope; include source locators, evidence grade, verification status and exact scope notes.
2. Add a separate alias crosswalk shape and validator only if the row-level source evidence supports it; do not mutate the 59-edge compatibility graph.
3. Correct the identified source-locator/scope mismatches before constructing affected cycles.
4. Add adversarial tests for wrong-exam source locators, cross-employer cycle contamination, alias duplicate authority promotion, contradicted-role promotion, and unverified/partial evidence.
5. Apply the additive relations change only after the exact diff is complete; run focused contract test, full B2G-1 data-foundation validator, static CSV parity, build, and B2G-9.1 integrity assertions at exact HEAD.
6. Prepare the independent-review packet for the owner. The owner's second review is an acceptance gate, not a blocker to non-destructive preparation.

## Exit decision

**B2G-9.1 remains IN PROGRESS / NOT SEALED.** Owner approval is recorded. The 35-row implementation disposition and consumer compatibility review are complete, but canonical cycle-role additions, exact source corrections, seven original vacancy PDF body/hash checks, remaining semantic dispositions, and independent review are still open.

## Carry-forward invariants

- PR #28 and the existing senior branch remain open and unmerged.
- B2G-9.0 remains owner-accepted SEALED WITH QUALIFICATIONS (D-B2G-031).
- B2-F G-11 remains DEFERRED.
- M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.
- No unsupported identity merges, cycle bindings, authority roles or vacancy-post joins.


## Session 427 source-recovery addendum — Food SI and Miscellaneous Services

A targeted recheck corrected two false-positive source-gap findings in the initial implementation review:

- **Food SI 2022 (Advt. 04/2023):** Session 100 already contains the exact PSC detailed advertisement locator `https://psc.wb.gov.in/Download?param1=An_20230822152428_Advt4-2023SIfood.pdf&param2=advertisement`. The Session 425 role proposal's second locator was an ICDS Supervisor 2019 PDF and is wrong, but the exact Food SI 2022 source is available in the prior evidence record. The Session 427 disposition CSV now substitutes the correct Food SI URL. Keep Food SI 2018 and 2022 as distinct cycle IDs.
- **Miscellaneous Services 2024 (Advt. 13/2024):** targeted official PSC search recovered the detailed advertisement `https://psc.wb.gov.in/Download?param1=Cur_20260425130515_DetailedAdvt132024.pdf&param2=advertisement` and scheme `https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement`. The detailed notice identifies the 2024 examination and three-stage process. The Session 427 disposition CSV now includes both 2023 and 2024 first-party locators; keep them as distinct cycles.

These corrections remove the earlier locator blockers for those two rows. They do not justify an umbrella cycle or merging stage/syllabus data across years. Row #43 employer split and rows #11/#51/#58 evidence qualifications remain.
