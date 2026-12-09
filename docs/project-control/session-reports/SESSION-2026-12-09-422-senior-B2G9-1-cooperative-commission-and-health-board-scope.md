# Senior Session 422 — B2G-9.1 cooperative commission and health-board scope (2026-12-09)

## Scope and starting state

Continue read-only B2G-9.1 reconciliation on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28. Starting checkpoint after Session 421 control sync: `cd51e5ae3dbbc3a827da3a5a78546677ce5af700`. Review F07 #5 (co-operative recruitment vs municipal commission), #23 (HRB current host and post scope) and #24 (alternate HRB domain). No canonical mutations or cycle IDs authorised.

## Finding 1 — F07 #5: MSCWB is not the co-operative recruitment commission

Official UDMA Order 127(Law), dated 03-03-2025, states that West Bengal Municipal Service Commission is constituted under the 2018 Act and conducts examinations/selection for establishments of Urban Local Bodies, Industrial Township Authorities, Development Authorities and other organisations under UDMA. It also reiterates requisitions through Director of Local Bodies or UDMA depending on employer type:
https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf

This remit does not identify co-operative banks/societies as MSCWB employers or recruitment establishments.

Issuer-authored WEBCSC advertisements recovered as third-party-hosted copies:
- Advertisement 02/2025: identifies West Bengal Co-operative Service Commission, directs applications to `webcsc.org`, and names posts/societies including Junior Office Assistant, Field Supervisor/Office Assistant and Supervisor: https://www.westbengalcareers.com/wp-content/uploads/2025/02/WEBCSC-Recruitment-2025-Apply-Online-for-92-Assistant-Field-Supervisor-Posts-Notification.pdf
- Advertisement 01/2025: identifies WEBCSC and recruitment in six Central Co-operative Banks, with Assistant/Clerical and other bank posts: https://thesarkarinaukri.com/wp-content/uploads/2025/02/WBCSC.pdf

**Disposition:** F07 #5 remains `CONTRADICTED / COMPOSITE SCOPE`; the evidence now more strongly supports that the MSCWB edge is incorrect for the co-operative-bank recruitment family and that WEBCSC is the relevant selection/recommendation commission for the reviewed notices. The copies are issuer-authored but hosted on third-party mirrors, not first-party webcsc.org; official-hosted originals and exact per-bank cycle/post map remain outstanding. Do not create a generic replacement edge or cycle ID.

## Finding 2 — F07 #23: current HRB host and bounded post families

The current West Bengal Health Recruitment Board site states that `wbhealthprotal.org` is its **only official website** and provides an official advertisement archive:
- Current site: https://www.wbhealthprotal.org/
- Archive: https://www.wbhealthprotal.org/archive

The archive identifies Board advertisements for:
- Homoeopathic Medical Officer — Advt. R/Homoeopathic Medical Officer/5/2024.
- Medical Officer (General Duty) — Advt. R/GDMO/43/2022.
- Medical Officer (Specialist) — Advt. R/MO(Specialist)/44/2022.
- Pharmacist Grade III — Advt. R/Pharmacist Grade III/10/2023.
- Physiotherapist Grade III — Advt. R/Physio/03/2021.
- Staff Nurse Grade-II (GNM and Basic/Post Basic B.Sc.) — Advts. R/Staff Nurse Grade-II/GNM/46/2022 and R/Staff Nurse Grade-II/Basic & Post Basic B.Sc./45/2022.

This supports the Board's recruitment/selection association for those bounded post families. It does **not** prove that the historical `hrb.wb.gov.in` host is an official alias/migration target of `wbhealthprotal.org`, nor does it establish the other posts in the broad family.

**Disposition:** F07 #23 remains cycle-unbound. The 525-edge semantic CSV refines six corresponding `hrb.wb.gov.in` authority-post rows as current-Board post-family support with the legacy host alias unresolved. ANM, CHO, GNM label variants, Health Assistant, Lab Technician, Paramedical Staff and Radiographer remain unverified or require separate designation mapping. No blanket family promotion or host merge.

## Finding 3 — F07 #24: wbhrb.in remains unresolved

The current HRB site says `wbhealthprotal.org` is its only official website. No first-party ownership, migration, redirect or alias evidence for `wbhrb.in` was found. F07 #24 remains unresolved and cycle-unbound. Do not merge the domain or infer a Board role from its label.

## Artifacts and verification

- Appended four columns to `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`: Session 422 source status, locators, verified scope and remaining gap. 59 rows / 120 columns; all row widths uniform; only #5, #23 and #24 annotated, other 56 explicitly `NOT_REVERIFIED_SESSION422`.
- Refined six HRB post-family rows in `docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_SEMANTIC_RECONCILIATION_SESSION421_2026-12-09.csv`; it remains 525 rows / 20 columns with uniform widths.
- F07 cycle-binding denominator remains 37 unbound of 59. No cycle IDs or event IDs created.
- No canonical JSON/relations, application code, database/schema, auth/RLS, live writes, tests, Actions, build/runtime/browser/device checks, deployment, billing, merge or PR closure. No junior task assigned.

## Current disposition and next action

B2G-9.1 remains IN PROGRESS / NOT SEALED. PR #28 remains OPEN / DRAFT / UNMERGED. The 9.0 qualified owner seal D-B2G-031 is untouched; B2-F G-11 remains deferred; M5 remains unaccepted; M6 remains ineligible.

Next: continue exact first-party notice/cycle review for remaining F07 gaps and the medium/low-confidence legacy relation rows; recover official-hosted WEBCSC originals if accessible; preserve the HRB host boundary; then prepare an evidence-backed remediation proposal for owner review. No canonical changes without separate approval.

## Acronym/domain boundary preserved

A separate official recruitment page at `https://www.wbmsc.gov.in/recruitment-notice.php` identifies its owner as **West Bengal Medical Services Corporation Ltd.**, not the West Bengal Municipal Service Commission. This is an acronym collision, not evidence of a second municipal commission host. Keep `wbmsc.gov.in` separate from the municipal commission identity; the UDMA Order 127(Law) remains the statutory evidence for the Municipal Service Commission. This preserves the prior Session 414 domain-boundary finding.
