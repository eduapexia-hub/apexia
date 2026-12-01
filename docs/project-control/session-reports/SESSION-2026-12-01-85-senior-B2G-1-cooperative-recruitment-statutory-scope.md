# Senior Session 85 — co-operative recruitment statutory scope review

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Scope:** Read-only statutory/source investigation for F03/F07 and the six untraced co-operative post rows.

## 1. Repository facts verified

The six rows in `public/data/jobs/posts.json` are:
- `assistant-manager-co-operative-co-operative`
- `bank-assistant-co-operative`
- `clerk-co-operative-co-operative`
- `junior-assistant-co-operative-co-operative`
- `manager-co-operative-bank-co-operative`
- `officer-cadre-in-central-co-operative-banks-state-co-operative-bank`

All six have `source_url: null`. The five first rows have `group_code: "C"`; the officer-cadre row has `group_code: null`. All six remain `UNTRACED` in `docs/w2/post_provenance.csv`; the first five do not match a source line in the 20 captured corpus files, and the officer-cadre row only matched through an alias. No canonical data was changed.

## 2. Primary statutory evidence

Official West Bengal Co-operative Societies Act, 2006:
- Section 4(2) defines an apex co-operative society to include West Bengal State Co-operative Bank Ltd. and West Bengal State Co-operative Agriculture and Rural Development Bank Ltd.
- Section 4(13) defines a Central Co-operative society and includes a Central Co-operative Bank Ltd.
- Section 94(5) says the Co-operative Service Commission selects persons for appointment to posts other than Group D and posts filled by promotion in Fifth Schedule societies.
- Fifth Schedule lists all apex co-operative societies, all central co-operatives (including district co-operative unions), all Agriculture & Rural Development Banks and all Primary Co-operative Banks.
- Chapter XIIIA: Section 134A gives that chapter overriding effect. Section 134B(1)(a) defines Co-operative Credit Structure Entities to include the West Bengal State Co-operative Bank, a District Central Co-operative Bank, a Primary Agricultural Credit Co-operative Society, the West Bengal State Agricultural and Rural Development Bank and a Primary Co-operative Agricultural and Rural Development Bank. Section 134C(2)(d) text in the consolidated Act PDF lists autonomy in posting and compensation to staff.

Official source: `https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Act%202006.pdf`.

Official West Bengal Co-operative Societies Rules, 2011:
- Rule 104A(3) says Rule 104A does not apply to a Co-operative Credit Structure Entity, which has freedom to make its own recruitment, posting and compensation policy.
- Rule 105 covers direct recruitment by co-operative societies for vacancies other than those required to be reported to the Co-operative Service Commission.
- Rule 106 and the Appendix distinguish Group A (top-level management), Group B (medium-level management), Group C (clerical and operative) and Group D (subordinate staff); Group D has a different selection treatment.
- The consolidated Rules PDF also records that Rule 106's Appendix does not apply to Co-operative Credit Structure Entities.

Official source: `https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf`.

## 3. Judicial interpretation — critical qualification

Calcutta High Court, `Sk. Rajibul Islam & Ors. v. State of West Bengal & Others`, WPA 2023 of 2026, judgment dated 09-07-2026, reported as `2026:CHC-AS:1004`:
- The Court recites Section 94(5)'s general Commission selection scope for non-Group-D/non-promotion posts in Fifth Schedule societies.
- It records that the respondent was a Co-operative Credit Structure Entity.
- It holds Chapter XIIIA has overriding effect over Section 94 and, on the facts of that CCE respondent, recruitment was not governed by Section 94 or the relevant 2011 Rules; the entity had autonomy in recruitment.
- This is a fact-specific judicial decision and should not be expanded beyond the employer/entity classification and applicable law without review.

Judgment text: `https://indiankanoon.org/doc/123413187/`.

The judgment's description of the CCE definition aligns with Section 134B. The consolidated Act PDF's wording of Section 134C(2)(d) and the Court's broader discussion of staffing/recruitment should be retained side by side; do not silently paraphrase the statute as if it expressly lists the word "recruitment" in clause (d).

## 4. Consequences for the project

1. The old shorthand "Fifth Schedule non-Group-D post => WEBCSC" is incomplete. The Chapter XIIIA CCE overriding/autonomy regime must be tested first for each actual employer.
2. The row explicitly naming Central Co-operative Banks and the State Co-operative Bank points to entities included in the Act's CCE definition. It must not automatically be assigned to WEBCSC. The actual recruitment notice, employer and legal regime still need confirmation.
3. The other five generic rows lack employer identities. A generic designation is insufficient to decide whether the employer is a CCE, a Fifth Schedule society outside Chapter XIIIA, or another co-operative society.
4. Existing `group_code: "C"` on five generic rows is not source-supported. Assistant Manager/Manager/Officer designations cannot be classified from their names alone; obtain the actual employer cadre/service rules or recruitment notice.
5. For the `coop-bank` exam, the existing `mscwb-org` edge is unsupported and semantically mismatched. `webcsc-org` exists, but the exam is composite (Clerk-cum-Typist, Assistant Manager, Supervisor, Field Officer) and does not identify each employer/cycle. Do not replace the edge globally or assign WEBCSC until each employer/cycle's legal regime is established.
6. Section 94(5) says the Commission "select[s]" persons; it does not, by itself, prove the Commission physically conducts every exam. Keep selecting/recommending/recruiting/conducting roles distinct in the authority model.
7. The Commission's official website was unresponsive during this session. Exact official PDF endpoints linked from a secondary 2021 notice page timed out when opened. Secondary mirrors were used only to discover candidate notices, not as first-party evidence and not to change any source_url.

## 5. Disposition

**No canonical post, authority or relationship changed.** All six post rows remain UNTRACED; source_url remains null; existing group_code values remain untouched pending evidence. The current MSCWB edge remains a documented candidate defect, not a silent code change.

## 6. Next steps

- Obtain first-party recruitment notice and exact employer for each of the six rows, or formally disposition them as untraced/withheld if no first-party record can be recovered.
- Verify CCE status under Section 134B for each named employer; apply Chapter XIIIA/Section 134A judicial interpretation where relevant.
- Verify actual group/cadre through the specific society's service rules/bylaws or recruitment notice.
- For the composite `coop-bank` exam, split by advertisement/employer/cycle only when supported by source evidence; then adjudicate whether MSCWB should be removed and whether WEBCSC has any applicable cycle-specific role.
- Keep F07 open and do not seal B2G-1 on the basis of statutory context alone.

**Disposition:** statutory scope clarified; six posts remain UNTRACED; no canonical mutation; B2G-1 NOT ACCEPTED / NOT SEALED.
