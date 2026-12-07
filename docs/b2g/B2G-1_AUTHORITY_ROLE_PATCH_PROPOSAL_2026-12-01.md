## Session 93 — KPS exact-cycle authority disposition (2026-12-01)

KPS 2016 succession is now primary-source supported by the 2017 Repealing Act, WBAT O.A. 536/2018 and PSC final result dated 06-10-2018. Candidate cycle-aware rows are: (1) new distinct historical West Bengal Staff Selection Commission entity wb-staff-selection-commission-2011 as recruiting_authority and exam_conducting_body; (2) canonical PSC psc-wb-gov-in as successor_finalising_authority; (3) remove wbpsc-gov-in duplicate-domain edge. The historical WB Staff Selection Commission must not be confused with the West Bengal Central School Service Commission represented by westbengalssc.com / wbsschelpdesk.com. Full evidence and exact proposed before/after rows: docs/b2g/B2G-1_KPS_2016_AUTHORITY_SUCCESSION_SESSION93_2026-12-01.md. This remains an unapproved proposal pending cycle-aware contract/role vocabulary and exact owner approval; current relations.json remains untouched.

# B2G-1 — Authority-role and relationship patch proposal

**Status:** PROPOSAL ONLY / NOT APPLIED  
**Evidence base:** `B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md`  
**Current population:** 59 `exam_authority` edges across 35 exams; all 59 currently use role `conducting`.

## 1. Proposed role vocabulary (owner/data-contract approval required)

The current single role collapses distinct responsibilities. Proposed controlled values for review:
- `exam_conducting_body` — administers or conducts the examination.
- `recruiting_authority` — owns recruitment, eligibility, selection process and recruitment notice.
- `finalising_authority` — completes/finalizes a process inherited from another body.
- `appointing_authority` — issues appointment/placement decision.
- `employer` — employing organisation for the post.
- `issuing_department` — government department issuing the notice/requirement.
- `application_portal` — technology/platform accepting applications; never presented as conducting authority.
- `oversight_regulator` — regulatory body with oversight but not recruitment.
- `selection_committee` — district/notice-specific selection committee.

These are candidate names only. Do not add role values or change relations until the owner approves the controlled vocabulary and the v1 contract specifies cycle/notice scoping.

## 2. Candidate relation dispositions

| Exam slug(s) | Current edges | Evidence-backed proposal | Preconditions / status |
|---|---|---|---|
| `coop-bank` | `mscwb-org` conducting | MSCWB is not the co-operative recruitment commission. Remove its unsupported conducting edge; use `webcsc-org` only for vacancies that Rule 105 places under WEBCSC jurisdiction. | Composite exam spans different societies/groups and six untraced posts. Split by society/cycle and determine Group D/reportable scope before adding WEBCSC. REVIEW REQUIRED. |
| `kps` | `psc-wb-gov-in` and legacy `wbpsc-gov-in`, both conducting | Add `westbengalssc-com` as original WBSSC conducting/recruiting body; retain `psc-wb-gov-in` as successor/finalising authority; remove the legacy PSC domain as a second conducting edge. | Requires approved `exam_conducting_body` / `finalising_authority` vocabulary and a cycle-level record for the 2016 exam. |
| `gp-ps` | `dlsasouth24pgns-org` and `wbslsa-bangla-gov-in`, both conducting | Remove the two unsupported legal-services edges. Add `prd-wb-gov-in` as issuing/oversight department; represent `wbprms-in` as application portal only if the notice confirms it. | Actual selection is through district-level selection committees; the exam row may need notice/district cycles rather than one statewide exam. Add committee as a notice-level actor only after exact source/authority modelling. |
| `power-je`, `power-oe` | `wberc-gov-in` and `wbsedcl-in`, both conducting | Remove WBERC (regulator). Split by employer/cycle. For WBSETCL REC/2026/04, add `wbsetcl-in`; retain `wbsedcl-in` only for separately evidenced WBSEDCL recruitment cycles. | Current exam rows conflate WBSEDCL and WBSETCL. Separate cycles and post sets before changing edges. |
| `hc-clerical`, `hc-groupd`, `hc-ldc`, `hc-steno` | `calcuttahighcourt-gov-in` and `chc-formflix-org`, both conducting | Keep Calcutta High Court as the recruiting/issuing authority. Change Formflix to `application_portal` only after each official notice confirms the portal URL. | Portal-role correction requires approved vocabulary and exact official notice confirmation. |

## 3. Source references

- Co-operative Service Commission role and Rule 105: https://cooperation.wb.gov.in/organizational-structure and https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf.
- Municipal Service Commission UDMA remit: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf.
- KPS original WBSSC advertisement and PSC finalization: https://www.wbat.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf and https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf.
- P&RD district selection committees and recruitment rules: https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf and https://dppg.wb.gov.in/GovOrder/PNRD/NIRMAN_SAHYEK_RECRUITMENT.pdf.
- WBERC regulatory remit: https://wberc.gov.in/objectives_and_functions.
- WBSETCL REC/2026/04: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf.
- WBSEDCL separate recruitment notice: https://portal.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html.

## 4. Required next steps

1. Approve the role vocabulary and add cycle/notice scoping to the data contract.
2. Split composite exams by recruiting employer and cycle where necessary.
3. Produce an exact edge diff with before/after relation IDs, role values, evidence URL, cycle/notice scope and consumer impact.
4. Keep any uncertain or unverified edge out of public authority claims; do not replace an incorrect edge with an unscoped generic authority.
5. Obtain explicit owner approval for the exact relation diff before editing `relations.json`.
6. Run structural and semantic validation plus consumer compatibility tests on the exact candidate commit.

## 5. Safety

This is a review artifact only. No canonical `relations.json` or `authorities.json` data has changed. The current 59-edge population is preserved. The proposed role values are not approved or enforced.
