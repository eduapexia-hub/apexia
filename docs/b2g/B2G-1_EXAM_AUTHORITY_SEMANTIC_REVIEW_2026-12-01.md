## Session 90 — F07 role-model checkpoint (2026-12-01)

A fresh read-only parse of the branch's public `relations.json` reconfirms exactly 59 `exam_authority` edges across the 35 exam rows, with 59/59 role values still `conducting`. The existing candidate defects remain unchanged: KPS WBSSC→PSC succession and legacy-domain role; GP/PS district selection committees versus DLSA/WBSLSA; WBERC regulatory versus WBSETCL/WBSEDCL employer cycles; High Court Formflix application portal; and co-operative employer/CCE/Group-D scope.

**No canonical edge has been changed.** F07 remains HIGH / OPEN pending an approved role vocabulary, cycle/notice-scoped relationship model and exact owner-approved edge diff. Do not bulk-relabel all edges or globally replace authorities.

# B2G-1 — Exam/authority semantic review

**Audit date:** 2026-12-01  
**Scope:** Read-only review of all 59 `exam_authority` edges, with primary-source checks for the clearest suspected misassignments.  
**Disposition:** Confirmed semantic defects are documented; no canonical relationship or authority record was changed.

## 1. Structural observation

The current `relations.json` contains 59 `exam_authority` edges across 35 exam records. **All 59 edges use the same role value `conducting`.** This collapses distinct concepts—exam conductor, recruiting authority, employer, issuing department and application portal—into one role. The current model cannot accurately represent several known cases below.

This is not a stylistic issue: it can cause the product to tell aspirants that a regulator, legal-services body or application portal conducts an examination.

## 2. Evidence-backed findings

### 2.1A Statutory scope clarification — Co-operative Credit Structure Entities

A further review of the official consolidated Act/Rules and the Calcutta High Court judgment dated 09-07-2026 requires a qualification to the shorthand above:

- WBCS Act Section 94(5) gives the Commission selection jurisdiction for non-Group-D and non-promotion posts in Fifth Schedule societies. The Fifth Schedule includes apex co-operatives, central co-operatives (including DCCBs), ARDBs and primary co-operative banks.
- Chapter XIIIA has overriding effect (Section 134A). Section 134B(1)(a) expressly includes WB State Co-operative Bank, District Central Co-operative Banks, Primary Agricultural Credit Co-operative Societies, WB State Agricultural & Rural Development Bank and Primary Co-operative ARD Banks within the Co-operative Credit Structure Entity definition.
- In *Sk. Rajibul Islam & Ors. v. State of West Bengal & Others*, WPA 2023 of 2026 (Calcutta High Court, 09-07-2026; 2026:CHC-AS:1004), the Court held that Chapter XIIIA overrides Section 94 and that recruitment of the respondent CCE was not governed by Section 94/2011 Rules. This is a fact-specific judgment; apply it only after verifying the actual employer's CCE status and relevant legal regime.
- Official consolidated Act PDF: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Act%202006.pdf
- Official consolidated Rules PDF: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf
- Judgment text: https://indiankanoon.org/doc/123413187/

The Act PDF's Section 134C(2)(d) text lists "posting and compensation to staff"; the judgment discusses autonomy in personnel policy/staffing/recruitment and reaches its holding on the respondent CCE. Do not silently rewrite the statute to insert wording absent from the clause.

**Revised assessment:** do not infer WEBCSC authority from Fifth Schedule status alone. Check Chapter XIIIA/CCE status first. The post row explicitly naming Central Co-operative Banks and the State Co-operative Bank names institutions within the CCE definition; it must not automatically be linked to WEBCSC. The other five post rows have no named employer and remain unclassified. Existing five Group-C codes are also unverified. The composite `coop-bank` exam has no employer/cycle granularity, so neither a global WEBCSC replacement nor a global edge deletion is authorized by this evidence alone.

### 2.1 Co-operative Bank & Society Recruitment (`coop-bank`)

Current edge:
- `mscwb-org` — role `conducting`.

Repository evidence:
- `webcsc-org` already exists in `authorities.json` as West Bengal Co-operative Service Commission.
- `mscwb-org` is West Bengal Municipal Service Commission.

First-party statutory evidence:
- The Co-operation Department, Government of West Bengal identifies the West Bengal Co-operative Service Commission as one of its statutory parastatals: https://cooperation.wb.gov.in/organizational-structure (page lines 104–107).
- The official West Bengal Co-operative Societies Rules, 2011 (Co-operation Department PDF) distinguishes vacancies required to be reported to the Co-operative Service Commission from other direct recruitment under Rule 105; Rule 106 and the Appendix define recruitment/service conditions; the Commission's functions include fixing recruitment rules/guidelines: https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf (PDF pages 40–43 and 66).
- A 09-07-2026 Calcutta High Court judgment explains that, for posts covered by the Commission, selection other than Group D is by the Co-operative Service Commission, while Group D selection follows the society's own process: https://indiankanoon.org/doc/123413187/ (page 5, paragraphs 11–13).
- By contrast, the UDMA order dated 03-03-2025 defines the Municipal Service Commission's recruitment remit for Urban Local Bodies, Development Authorities and organisations under UDMA: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf (lines 8–36).

Assessment:
- The existing MSCWB edge is inconsistent with the stated Co-operative Bank/Society exam scope; MSCWB is not the co-operative recruitment commission.
- WEBCSC is the supported candidate authority for the portion of cooperative recruitment that falls under Commission jurisdiction. Rule 105 has exceptions; some cooperative credit-structure entities and Group D roles may have independent recruitment.
- The current `coop-bank` exam row is composite (Clerk-cum-Typist, Assistant Manager, Supervisor, Field Officer) and does not identify each society, group or whether a vacancy is reportable to the Commission. The six related co-operative post rows also remain without exact first-party advertisement evidence.
- Proposed treatment: remove the unsupported `mscwb-org` edge and map only Commission-governed cycle(s) to `webcsc-org` with a cycle-scoped recruiting/conducting role after exact advertisement/employer scope is established. Do not assign all six co-operative post rows to WEBCSC without their exact notices.

### 2.2 Krishi Prayukti Sahayak (`kps`) — original WBSSC / PSC succession is missing

Current edges:
- PSC West Bengal and its legacy application-domain authority, both role `conducting`.
- No WBSSC authority edge.

First-party evidence:
- West Bengal Administrative Tribunal judgment O.A. 536/2018 records original Advertisement 04/WBSSC/2016 by the West Bengal Staff Selection Commission, the written exam structure, and that PSC West Bengal took charge after WBSSC was repealed: https://www.wbat.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf (lines 90–136).
- PSC's official result explicitly says KPS Recruitment Examination 2016 was “conducted by erstwhile WBSSC & finalized by WBPSC”: https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf.

Assessment:
- The current graph omits the original recruiting/conducting body and collapses WBSSC and PSC succession into a single `conducting` role.
- Proposed treatment: add WBSSC as original recruiting/conducting authority and retain PSC as successor/finalising authority using cycle-scoped role semantics. Do not treat the legacy PSC application domain as a second conducting authority.

### 2.3 Gram Panchayat / Panchayat Samiti Recruitment (`gp-ps`)

Current edges:
- `dlsasouth24pgns-org` — role `conducting`.
- `wbslsa-bangla-gov-in` — role `conducting`.

First-party evidence:
- Government of West Bengal, Panchayats & Rural Development Department Order No. 5198-PN/O/III/2E-12/2012 dated 28-08-2023 reconstitutes District Level Selection Committees (DLSCs) for recruitment to Gram Panchayat, Panchayat Samiti and Zilla Parishad/Mahakuma Parishad establishments: https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf (lines 0–20; hill-area committee at lines 22–35).
- The order identifies the District Magistrate, Zilla Parishad/Mahakuma Parishad officers, SDO and District Panchayat & Rural Development Officer as committee members; it does not identify DLSA or WBSLSA as recruiting committees.
- P&RD's 2013 order on MCQ recruitment for Gram Panchayat and Panchayat Samiti posts is available at https://prd.wb.gov.in/services/resources/Notification/80_PN_O_III_2E-135_12.pdf.
- The 2007 Gram Panchayat recruitment rules identify the District Level Selection Committee and the relevant posts/methods: https://dppg.wb.gov.in/GovOrder/PNRD/NIRMAN_SAHYEK_RECRUITMENT.pdf.

Assessment:
- The two current legal-services authority edges are unsupported by the P&RD recruitment framework and should not be presented as conducting authorities.
- The actual recruitment committee is district-level and may vary by district/notice. A single statewide exam row may be the wrong abstraction.
- Proposed treatment: remove DLSA/WBSLSA from this exam's conducting edges; model P&RD as the issuing/oversight department and district DLSCs as the recruiting committees, with `wbprms-in` represented as an application/notice portal only if the exact workflow confirms it. Consider splitting the record into district/notice recruitment cycles rather than implying one statewide examination.

### 2.4 Power Junior Engineer / Office Executive (`power-je`, `power-oe`)

Current edges for both records:
- `wberc-gov-in` — role `conducting`.
- `wbsedcl-in` — role `conducting`.

First-party evidence:
- WBERC's official functions are regulatory: tariff determination, regulation of electricity procurement, licensing, standards and dispute adjudication under section 86 of the Electricity Act, 2003: https://wberc.gov.in/objectives_and_functions.
- WBSETCL's official career page lists Employment Notification REC/2026/04 dated 25-11-2026 and links the detailed notification: https://www.wbsetcl.in/career.php (lines 73–80). The notification lists Junior Engineer (Elect.) Gr.-II and Office Executive among its posts: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf.
- WBSEDCL's official career page separately lists recruitment under Notification MPP/2025/04 dated 24-11-2025 for Assistant Manager and Junior Engineer (Electrical) Grade-II: https://portal.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html (lines 19–24).

Assessment:
- WBERC is a regulator, not the employer/recruiting company for WBSEDCL or WBSETCL job recruitment. The WBERC edges are misassigned.
- WBSETCL is missing from the current edges despite direct official recruitment evidence for both JE (Electrical) Grade-II and Office Executive.
- WBSEDCL is a valid employer/recruiter for its own JE cycle; the reviewed career page does not establish an Office Executive cycle there.
- Proposed treatment: remove WBERC from both exam edges; add WBSETCL for the 2026 WBSETCL cycle; retain WBSEDCL only for separately evidenced WBSEDCL cycles. Split the broad combined records by employer/cycle and preserve each notification as the source of truth.

### 2.5 Calcutta High Court recruitment portal edges

Current edges for `hc-clerical`, `hc-groupd`, `hc-ldc` and `hc-steno`:
- `calcuttahighcourt-gov-in` — role `conducting`.
- `chc-formflix-org` — role `conducting`.

Repository identity:
- `chc-formflix-org` is explicitly named “Calcutta High Court Recruitment Cell — application portal”; it is not a recruiting commission.
- The edge role `conducting` is inconsistent with that identity.

Proposed treatment:
- Keep the High Court as the relevant recruiting/issuing authority, subject to each notice.
- Change the Formflix edge to an `application_portal`-type relationship only after the allowed role vocabulary is agreed and the official notice's portal link is verified. Do not represent the portal as conducting the exam.

## 3. Broader authority-role issue

All 59 edges currently say `conducting`, while the underlying authority rows include employers, regulators, departments, commissions and application portals. The v1 data contract must distinguish at least:
- recruiting/appointing authority;
- exam-conducting body;
- employer;
- notice/issuing department;
- application portal;
- oversight/regulatory body.

One authority may hold multiple roles for different cycles, but roles must be evidence-backed and scoped to a cycle/notice. A generic authority homepage is not enough to establish that it conducted a particular exam.

## 4. Recommended disposition

1. Treat the `coop-bank`, `gp-ps`, `power-je` and `power-oe` edge sets as **REVIEW REQUIRED / NOT TRUSTED FOR PUBLIC AUTHORITY CLAIMS**.
2. Treat the four `chc-formflix-org` edges as portal-role misclassifications, pending official notice confirmation.
3. Add a cycle-level authority-role relation to the v1 contract; do not patch the canonical 59 edges in bulk.
4. Prepare an exact proposed relation diff and source ledger for owner approval before editing `relations.json`.
5. Re-run structural validator and targeted semantic assertions after any approved relation patch.

## 5. Safety and current status

This review changes documentation only. No canonical `relations.json`, `authorities.json`, exam record, source URL, database, Supabase or production data was changed. The current 59-edge population is preserved. B2G-1 remains IN PROGRESS / NOT ACCEPTED until the role model, proposed edge changes, exact source records and owner approval are complete.
