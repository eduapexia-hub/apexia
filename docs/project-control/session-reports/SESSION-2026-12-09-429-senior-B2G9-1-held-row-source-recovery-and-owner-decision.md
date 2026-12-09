# Senior Session 429 — Held-row source recovery and owner decision packet (2026-12-09)

## Scope and safety

- Continued on the existing B2G-9.1 senior branch / PR #28.
- No canonical data changes were made for the 24 held rows.
- Research recovered first-party sources for a bounded subset of seven previously held F07 edges: #1, #15, #17, #19, #21, #41 and #50.
- Exact cycle candidates and limits are recorded in `docs/b2g/B2G-9.1_HELD_ROW_SOURCE_RECOVERY_CANDIDATES_SESSION429_2026-12-09.csv` (16 rows) and the owner packet `docs/b2g/B2G-9.1_HELD_ROW_OWNER_DECISION_PACKET_SESSION429_2026-12-09.md`.

## Source recovery

1. **F07 #1 — Audit & Accounts / PSC:** official PSC advertisement index identifies Advt. 13/2022; PSC's 2024 indicative advertisement 10/2024 explicitly states the Commission will hold the 2024 Audit and Accounts recruitment examination. No distinct 2023 advertisement was found; do not create a 2023 cycle from a 2022 stage.
2. **F07 #15 — High Court LDA:** High Court Appellate Side Notification 6785-RG (2024) identifies 291 Lower Division Assistant vacancies on Appellate and Original Side establishments. This supports only the High Court LDA 2024 cycle.
3. **F07 #17 — Group-D:** primary notices distinguish Bankura Judgeship Employment Notification 01-2024, City Civil Court Employment Notification 01-2024, and Commercial Court Employment Notification 01-2025. Bankura Judgeship lacks a distinct authority entity in the canonical authority list; City Civil Court exists. Do not attribute these district/city-court posts to the High Court.
4. **F07 #19 — LDC:** Bankura Judgeship 2024 and Commercial Court at Calcutta 2025 notices support distinct LDC cycles. Bankura Judgeship entity is missing; City Civil Court entity exists.
5. **F07 #21 — Stenographer:** High Court PA/Stenographer Grade-C 2024, City Civil Court Stenographer 2024/2025, and Murshidabad Judgeship Stenographer 2018 are distinct cycles. Murshidabad Judgeship entity is missing. The City Civil Court 2024 notice specifies its own application portal; Formflix is not supported for these cycles.
6. **F07 #41 — Power JE:** official WBSEDCL MPP/2025/04 notice identifies Junior Engineer (Electrical) Grade-II 2025. This does not prove 2022 or 2024 cycles.
7. **F07 #50 — SET:** official College Service Commission sources identify 26th SET 2024 (Advt. 26/SET) and 27th SET 2025 (Advt. 27/SET), two distinct cycles.

## Current 37-edge disposition refinement

The Session 428 current gap CSV now distinguishes:
- 16/37 historical gaps with cycle records/role edges already applied.
- 3/37 contradicted with no positive role edge (#5, #40, #42).
- 6/37 source-ready held edges within the historical 37-row denominator (#1, #15, #17, #19, #21 and #50).
- 12/37 remain evidence-open.
- F07 #41 is an additional source-ready held edge outside the historical 37-row denominator.

The 7 source-ready rows are not part of D-B2G-032's approved 35 rows. They are not added to `exam_cycles[]`, `exam_cycle_authority[]` or `authority_aliases[]` in this session. They require a new bounded owner decision. Where new authority identities are needed, those are explicitly called out in the packet.

## Remaining held-row evidence work

- F07 #30/#31: historical KPS 2016 / successor authority identity remains unresolved; PSC legacy host alias is now crosswalked but does not prove a 2016 recruiting role.
- F07 #23/#24: HRB alias/current-host ownership and exact post-cycle scopes remain unresolved.
- F07 #34–#37: municipal FSO/JA/Mazdoor/SAE; third-party copies were found for some notices, but original first-party source custody is insufficient for canonical verified edges.
- F07 #46: WBBPE legacy domain alias ownership not proven.
- F07 #48: unsupported PSC-SAE association remains without positive role.
- F07 #53/#54: Upper Primary / SLST boundary and issuer identity remain unresolved.
- F07 #57: WBMSC service notice PDF body/text remains unavailable; do not infer from the notice title alone.

## Exact validation status

- Session 428 exact-head run 48266804027 SUCCESS at `c8087d0ec50f631b30667fe3dc585c54e0c1f82b`: focused cycle contract PASS; B2G-1 validator 24 checks PASS / 6 warnings / 0 failures; B2G-9.1 integrity PASS; Jobs build 688 pages / 732 sitemap URLs PASS.
- A new Session 429 validator extension checks the seven source-ready held-row candidates without adding them to canonical data. Exact-head push run 48267265734 and PR run 48267282430 both PASS.

## Exit decision

**B2G-9.1 remains IN PROGRESS / NOT SEALED.** The approved 35-row additive migration is applied and validated. Seven further held rows now have source-backed candidate cycles but require a separate owner decision; 11 other cycle gaps remain evidence-open, three are contradicted without positive role, seven original vacancy PDF bodies/hashes remain unverified, residual semantic review remains, and independent review is not yet completed.


## Exact-head CI result — Session 429 closeout

- GitHub Actions push run **48267265734** and PR run **48267282430** both completed **SUCCESS** for the source-recovery/current-gap validator revision `9af5298033739fd747d5eaca9ea9bc96f89e4732` (PR merge-test commit `de8174a`).
- Focused cycle contract PASS; B2G-1 data foundation **24 checks PASS / 6 warnings / 0 failures**; B2G-9.1 integrity PASS; Jobs build **688 pages / 732 sitemap URLs PASS**.
- Current 37-edge denominator validated: 16 cycle-record/role edges; 3 contradicted with no positive role; 6 source-ready held edges within the 37-row set; 12 remain evidence-open. F07 #41 is an additional source-ready held edge outside the historical 37-row denominator.
- Current branch head `79ea8164cbbad28391fdb2c7a6474bec14a6c532` is 11 documentation-only commits beyond tested source revision `9af5298033739fd747d5eaca9ea9bc96f89e4732`; compare confirms no application/data/test files changed after the green run.
- The seven held-row candidate set remains unapplied. It requires explicit owner approval, including any new Bankura and Murshidabad Judgeship authority entities.
