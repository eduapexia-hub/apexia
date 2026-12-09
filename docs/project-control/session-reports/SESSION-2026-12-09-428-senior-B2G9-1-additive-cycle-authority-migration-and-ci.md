# Senior Session 428 — Additive cycle-authority migration and exact CI (2026-12-09)

## Owner authorization and scope

- Implemented under owner decision **D-B2G-032**, which approves exactly the 35 Session 425 F07 OWNER_DECISION_READY rows.
- The 24 HOLD_SOURCE_OR_IDENTITY_GAP rows remain excluded.
- No PR merge, deployment, database write, DB schema/RLS/auth/secrets change, paid service or billing action was performed.

## Canonical additive migration applied

Updated `public/data/jobs/relations.json` with:
- **27** stable, advertisement/cycle-specific records in `exam_cycles[]`.
- **27** corresponding cycle-scoped authority-role edges in `exam_cycle_authority[]`.
- **2** authority host-alias crosswalk records in `authority_aliases[]`.

Evidence disposition:
- **20 verified** cycle-role edges meet the exact-primary HTTPS source and verified-cycle threshold.
- **7 review_required** cycle-role edges remain visible in the canonical evidence layer but do not create public verified-role claims.
- PSC legacy host `wbpsc.gov.in` → `psc-wb-gov-in` is verified from the Commission's official migration announcement.
- WBSSC old host `old.westbengalssc.com` → `westbengalssc-com` remains review_required.
- Contradicted DLSA/WBSLSA and WBERC associations do not receive positive cycle-role edges.
- Formflix is represented only as `application_portal` for the High Court LDA 2024 e-admit-card route.
- WBSEDCL Office Executive 2017 is not conflated with WBSETCL REC/2026/04.
- Food SI 2018 and 2022, Judicial Service 2023 and 2024, Miscellaneous Services 2023 and 2024, WBP/Kolkata Police constable and SI cycles, TET 2022/2023 and the WBSSC 2016/2025 cycles are represented as distinct cycle IDs where applicable.

## Legacy compatibility preserved

- All **59** legacy `exam_authority` edges are byte-order/value identical to the Session 425 baseline.
- All **35** `exams.authority_slugs` values are byte-order/value identical to the Session 425 baseline and remain in exact parity with legacy edges.
- Legacy `role: conducting` remains compatibility-only and is not promoted to a verified conducting role.
- `vacancy_post[]` remains empty (0); no inferred vacancy-post joins were added.
- Seven notice-vacancy metadata relationships remain unchanged; original PDF body/hash verification remains open.

## Cycle-gap progress

The Session 425 historical F07 exact-cycle gap ledger remains immutable as the baseline. Session 428 adds a current 37-row disposition:
- **16/37** historically unbound edges now have cycle records/role edges.
- **12/37** remain evidence-open; **6/37** are source-ready held rows awaiting owner decision; **3/37** are contradicted with no positive role.
- **3/37** are now explicitly dispositioned as contradicted, with no positive role edge.
- Some of the 16 have review_required role evidence; a cycle row is not automatically a verified public role.
- Four additional role edges (WBSSC 2016/2025) are outside the historical 37-row gap denominator because they were not marked unbound in the Session 425 baseline.

Artifacts:
- `docs/b2g/B2G-9.1_APPROVED_CYCLE_ROLE_MANIFEST_SESSION427_2026-12-09.csv`
- `docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION428_2026-12-09.csv`
- `docs/b2g/B2G-9.1_LEGACY_EXAM_AUTHORITY_PARITY_BASELINE_SESSION425_2026-12-09.json`
- `docs/b2g/B2G-9.1_APPROVED_35_ROW_IMPLEMENTATION_DISPOSITION_SESSION427_2026-12-09.csv`

## Source corrections

- Food SI 2022 Advt. 04/2023 locator corrected to PSC's detailed advertisement from Session 100 evidence; it is distinct from Food SI 2018.
- Miscellaneous Services 2024 Advt. 13/2024 detailed advertisement and scheme recovered from the official PSC source. The 2023 and 2024 cycles are separate. See official detailed advertisement and scheme: https://psc.wb.gov.in/Download?param1=Cur_20260425130515_DetailedAdvt132024.pdf&param2=advertisement and https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement.
- Fire Operator original advertisement custody remains qualified; PSC-hosted 2018 scheme and later official process evidence support the cycle.
- Food SI 2018 original detailed advertisement/rules remain unrecovered; its cycle role is review_required.
- MVI Non-Technical 2018 exact first-party cycle locator is not pinned; review_required.
- WBSEDCL Office Executive 2017 source is recorded but kept review_required pending tighter source custody; WBSETCL is separate.
- WBSSC historical 2016 original first-party advertisements are not recovered; those cycle records remain review_required.
- WBBPE TET-2022 uses an official notice index and remains review_required until the exact original notice PDF is pinned; TET-2023 is verified from the Board's exact notice.
- WBCS 2023 is review_required pending exact originating source; WBCS 2024 has the official scheme and is verified.

## Automated validation — exact candidate SHA

GitHub Actions workflow `B2G-9.1 reconciliation integrity`, run **48265571977**, completed **SUCCESS** on exact SHA `ee8a510b514bfc9084beb830d233cfcdc6538038`.

All workflow steps passed:
1. Focused B2G-1 exam cycle-authority contract regression.
2. Full B2G-1 offline data-foundation validator — **24 checks passed, 6 warnings, 0 failures**.
3. B2G-9.1 source snapshot, legacy parity and approved cycle manifest integrity.
4. Jobs static build — **688 pages**, every displayed count matched `docs/NUMBERS.json`, no dangling relation slugs; sitemap contained **732 URLs**.

The six B2G-1 warnings are retained: exam content semantic review remains open for `sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services` and `forest-service`. They are not test failures and must not be represented as source acceptance.

A follow-up Session 428 current-gap CSV and validator assertion were committed after the successful run above; the resulting latest head requires its own exact-head workflow result before this new 37-row disposition assertion can be claimed PASS.

## Remaining B2G-9.1 gates

1. Exact-head rerun including the new current 37-edge gap disposition assertion.
2. Resolve or explicitly retain the 21 still-open exact-cycle F07 gaps.
3. Continue the 525-edge semantic triage: review coverage is 147/147 LOW and 95/95 lexical-only, but partial/unresolved rows remain.
4. Verify the seven original vacancy PDF bodies and hashes, or retain a source-specific unavailable disposition.
5. Prepare and complete independent owner review of the complete exact diff, source evidence, consumer impact and qualifications.
6. Re-run all affected validators/build at the final exact SHA and prepare the qualified exit matrix.

## Exit decision

**B2G-9.1 remains IN PROGRESS / NOT SEALED.** The approved additive cycle model is implemented and passed its first exact-head full validation/build. The latest current-gap assertion still awaits exact-head CI; 21 cycle gaps, seven PDF body/hash checks, residual semantic dispositions and independent review remain open.

## Carry-forward invariants

- PR #28 remains OPEN / DRAFT / UNMERGED on the existing senior branch.
- B2G-9.0 remains owner-accepted SEALED WITH QUALIFICATIONS (D-B2G-031).
- B2-F G-11 remains DEFERRED.
- M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.


## Follow-up current-gap validator correction

- The new 37-row current-gap disposition assertion initially failed in run **48265923699** because the historical gap CSV was referenced before its declaration (`ReferenceError: Cannot access 'cycleGapCandidates' before initialization`). The focused contract and full B2G-1 data-foundation checks had passed in that run; the B2G-9.1 validator failed before build.
- Corrected the declaration order in `scripts/assert-b2g91-reconciliation.mjs`; no data or expected counts were relaxed.
- Expanded the workflow path filter to include B2G-9.1 review-packet Markdown files.
- Exact-head rerun **48266096490** is in progress on `9670ed76a05597f8e4a29b7258bdcd4c02020867`. Do not claim the current-gap assertion passed until this run completes successfully.
- Independent review packet is prepared at `docs/b2g/B2G-9.1_SESSION428_INDEPENDENT_REVIEW_PACKET.md`.


## Latest exact-head validation — Session 428 closeout update

- Follow-up GitHub Actions workflow **48266148423** completed **SUCCESS** on the then-current PR #28 head `53f0c0e55ee65dd5e005cedff795602a63a2859e`.
- All four workflow gates passed on this exact SHA: focused cycle-authority contract; full B2G-1 data foundation (24 checks, 6 warnings, 0 failures); B2G-9.1 source/legacy-parity/manifest/current-gap integrity; and Jobs static build (688 pages / 732 sitemap URLs).
- The new current-gap assertion passes: **16/37** historical exact-cycle gaps have cycle records/role edges; **12/37** remain evidence-open, **6/37** are source-ready held rows awaiting owner decision, and **3/37** are contradicted with no positive role. F07 #41 is an additional source-ready held row outside the historical 37-edge denominator. No cycle IDs, row counts or expected values were relaxed to obtain the pass.
- The earlier ReferenceError in run 48265923699 was a validator declaration-order defect; the correction is covered by the successful exact-head rerun. This is recorded transparently and the failed run is not represented as a pass.
- The latest source/implementation state is therefore CI-green, but B2G-9.1 remains IN PROGRESS / NOT SEALED pending the 12 evidence-open cycle gaps, seven original vacancy PDF bodies/hashes, residual semantic dispositions and independent review.
