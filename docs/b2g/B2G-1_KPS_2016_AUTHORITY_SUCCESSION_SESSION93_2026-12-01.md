# B2G-1 — KPS 2016 authority succession evidence (Senior Session 93)

Date: 2026-12-01  
Status: Historical authority and statutory handoff evidence resolved; canonical patch remains proposal-only.  
Starting HEAD: 9e0bcadaa4ee96b91dc562d9f5cb73997702ece1

## Findings

1. **2017 Kolkata Gazette / statute.** West Bengal Act XXIII of 2017, The West Bengal Staff Selection Commission (Repealing) Act, 2017, dated 16-06-2017. Section 2 repeals the 2011 Act. Section 3 (Saving) provides that all selection/appointment processes undertaken or initiated by WBSSC are deemed to have been undertaken or initiated by PSC West Bengal and that the remaining process shall be executed by PSC. The same Gazette contains Notification No. 1125-PAR(Genl)/G8P-33/2014 dated 09-08-2017 setting commencement as 01-09-2017.
   - First-party source: https://wbpar.gov.in/writereaddata/WB%20SC-247_b.pdf
2. **WBAT O.A. 536/2018 judgment, 07-09-2018.** Lines 92–110 identify Advertisement 04/WBSSC/2016 and the 150-mark written scheme: Part I 120 marks (MCQ with negative marking), Part II 30 marks (English précis). Lines 119–127 record the written exam on 18-12-2016 and PSC taking charge after WBSSC repeal. Lines 188–190 record PSC counsel's statement that answer scripts had earlier been evaluated by SSC.
   - Primary source: https://www.wbat.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf
3. **PSC official final result, 06-10-2018.** Result No. A-131-P.S.C.(A), KPS Recruitment Examination 2016, first page expressly says “CONDUCTED BY ERSTWHILE WBSSC & FINALIZED BY WBPSC”.
   - First-party source: https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf

The prior Session 92 limitation about not directly inspecting the judgment/result is superseded. All three records above were opened and inspected.

## Secondary-only corroboration

A nine-page reproduction of Advertisement 04/WBSSC/2016 is hosted by JobsLab, not a first-party host. It gives Part I as General Knowledge 40, English 40, Mathematics & Test of Reasoning 40; Part II as English précis 30; document verification and interview 15 marks. WBAT independently confirms the total written scheme and précis, but not the complete Part I subject split or document-verification wording. Keep those details secondary-only until the original official detailed advertisement is recovered.

Copy: https://jobslab.in/wp-content/uploads/2016/02/wbssc-KPS16_detailed_adv.pdf

## Canonical snapshot reviewed

At starting HEAD, KPS is:
- exam slug `kps`; name `Krishi Prayukti Sahayak (KPS)`
- authority_slugs `psc-wb-gov-in, wbpsc-gov-in`
- stages `Written Test -> Interview | Written Exam, Interview`
- subjects `General Studies, English, Arithmetic. | Agriculture Science, General Knowledge, English, Arithmetic.`
- posts_covered `Krishi Prayukti Sahayak (Agriculture Department). | Agricultural Assistant`
- source_url null
- edges: (kps, psc-wb-gov-in, conducting) and (kps, wbpsc-gov-in, conducting).

No distinct historical West Bengal Staff Selection Commission entity exists in authorities.json. Existing WBSSC-looking rows for wbsschelpdesk.com / westbengalssc.org are the separate West Bengal Central School Service Commission and must not be reused.

## Exact proposed cycle-aware relationship diff — NOT APPLIED

Candidate new historical authority:
- slug: `wb-staff-selection-commission-2011`
- name: West Bengal Staff Selection Commission (constituted under 2011 Act; repealed effective 01-09-2017)
- status: legacy
- host wbssc.gov.in only as historical observation from the reproduced ad; first-party host verification outstanding.

| Operation | Exam cycle | Authority | Role |
|---|---|---|---|
| ADD | KPS 2016 | wb-staff-selection-commission-2011 | recruiting_authority |
| ADD | KPS 2016 | wb-staff-selection-commission-2011 | exam_conducting_body |
| ADD | KPS 2016 | psc-wb-gov-in | successor_finalising_authority |
| REMOVE | KPS 2016 | wbpsc-gov-in | conducting (duplicate hostname, not a second Commission) |
| REPLACE | KPS 2016 | psc-wb-gov-in | conducting → successor_finalising_authority |

Current relation rows lack cycle_id, notice_id and evidence_url. Do not apply this as unscoped duplicate rows. It must wait for the cycle-aware contract, role vocabulary and exact owner approval.

## Exam content disposition

- Exact cycle: Krishi Prayukti Sahayak Recruitment Examination, 2016.
- Primary-source written structure: 150 marks; Part I 120-mark MCQ with negative marking; Part II 30-mark English précis.
- Written examination date: 18-12-2016.
- PSC remaining-process/finalization role is statutory and explicitly stated by the final result.
- Part I subject breakdown and document-verification wording remain secondary-only.
- Agriculture Science and Agricultural Assistant variants are unsupported by primary records reviewed; any correction must be a separate exact exam patch after consumer review and owner approval.

## Status and safety

- F07 KPS evidence subtask: RESOLVED for historical identity, statutory handoff and finalization. Canonical edge/model implementation remains open.
- F03 KPS evidence subtask: PARTIALLY RESOLVED; exact cycle and written structure primary-supported, subject breakdown/DV wording secondary-only.
- No canonical data, code, generated output, DB, Supabase, production, deployment, secrets, billing or Actions changed. No runtime test run. Current 59 exam_authority edges remain unchanged.
- B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 deferred.

## Next steps

1. Obtain approval for role vocabulary and cycle-aware data contract.
2. Seek original first-party 2016 detailed advertisement; keep secondary-only fields qualified if unrecovered.
3. Continue remaining F03/F07 rows and all other B2G-1 gates.
4. Run pinned Termux validation and static CSV check on the final candidate SHA.
