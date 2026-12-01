# Senior Session 107 — Panchayat, Co-operative and Municipal recruitment semantics

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `a829f2613eb6a4785c9df600aa570936c747dc78`  
**Scope:** Evidence review of `gp-ps`, `coop-bank` and `municipal-mazdoor`; no canonical mutation.

## Executive findings

Three current generic exam rows should not be treated as uniform, current-cycle examinations. The source record points to post-/society-/cycle-specific recruitment routes, committees and selection schemes.

## 1. Panchayat bodies — `gp-ps`

The Government of West Bengal P&RD notification No. I/488949/2024-PRD-30011/85/2023-PRI, dated 27 February 2024, directs the district-level selection committees (DLSCs), including the hill-area committee, to undertake direct recruitment for the specified three-tier Panchayat body vacancies in accordance with extant post-specific recruitment rules and prior departmental orders. Its annexure separately lists Gram Panchayat, Panchayat Samiti and Zilla Parishad tiers and their post families. It does not establish one common examination syllabus or stage sequence for all GP/PS/ZP posts.

The P&RD order 5198-PN/O/III/2E-12/2012 dated 28 August 2023 reconstitutes the DLSC for all three tiers together in each district (with the stated GTA hill-area exception) and sets out its composition. This supports a district-level selection-committee role, not the claim that the P&RD Department itself conducts every written examination.

The official PNRD HRMS 2024–25 bulletin for Secretary (GP) gives one specific pattern: MCQ 85 marks (English 25, Bengali 25, Arithmetic 25, GK 10 with rural-life/rural-development emphasis) plus interview 15. This is a post-specific example, not a universal GP/PS syllabus. The 2024 notification annexure and this bulletin are separate evidence artefacts; do not infer every post in the annexure uses the Secretary pattern.

Sources:
- https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf
- https://pnrdblob.blob.core.windows.net/public/PNRD_HRMS_PROD/BULLETINBOARD_IMG/7385cba7-577c-43b6-a9d2-3bb1985be990-Secretary.pdf
- https://prd.wb.gov.in/acts-and-rules

**Disposition:** Keep each post family, district/drive, applicable recruitment rule and DLSC/other authority role cycle-scoped. Current generic subjects and “written → interview/practical” must be treated as unverified unless the exact post/district notice supports them. Do not encode DLSC as a single statewide conducting body edge without the authority-role evidence model.

## 2. Co-operative bank and society recruitment — `coop-bank`

The official West Bengal Co-operative Societies Rules, 2011 (as amended), distinguish multiple recruitment pathways:
- Rule 104A: society boards may create employee/officer posts subject to section 43 and General Body approval; Co-operative Credit Structure Entities are excepted and have freedom to set their own recruitment/posting/compensation policies.
- Rule 105: vacancies not required to be reported to the Co-operative Service Commission are notified by the society; its selection committee may use such test and interview/viva as it considers expedient.
- Rule 105A provides different selection-committee compositions by society type and has specific treatment for Managing Director/CEO of the State Co-operative Bank and Central Co-operative Banks.
- The Appendix to Chapter V distinguishes Groups A-D; direct recruitment generally uses written examination and interview, while Group D selection is determined by the Board. The Board is the appointing authority under that Appendix.
- The Commission has statutory responsibilities for its covered recruitment scope; the rules do not support assuming that every co-operative bank/society vacancy is recruited through one common commission exam.

Official sources:
- https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf
- https://cooperation.wb.gov.in/organizational-structure

**Disposition:** The generic `coop-bank` entity is not a defensible single examination record. Split/normalise by employer/society, post, group, applicable statutory route, recruitment cycle and actual notice. Do not assert a standard syllabus (Quant/Reasoning/English/Banking/Computer/Bengali) or one conducting authority unless the exact employer notice supports it. This also matters to the six internally untraced co-operative post rows: no blanket WEBCSC or common syllabus assumption.

## 3. Conservancy Mazdoor — `municipal-mazdoor`

A copy of the original WBMSC Advertisement No. 11/2020 for Conservancy Mazdoor under KMC was recovered from a third-party archive. The document identifies the original issuer/signatory as WBMSC and states:
- The detailed method of recruitment and syllabus would be notified later on the WBMSC website.
- Shortlisted candidates would undergo Written Examination and Personality Test, and then qualify a practical Field Test involving manual waste handling/loading.
- The notice does not state the written-examination subject syllabus.

Source copy:
- https://www.careerindia.com/downloads/2020/3/MSCWB.pdf

The official WBMSC website was not machine-readable during this audit, and the 2025 Advertisement 04/2025 original official PDF/scheme was not recovered from an official host. Secondary listings disagree or incompletely describe the selection process, so they are not used to infer 2025 stages or subjects.

**Disposition:** Do not populate generic Basic GK/Reading Comprehension/Arithmetic as a verified 2020/2025 syllabus. Preserve 2020 as a cycle with Written Examination + Personality Test + qualifying Field Test, with subject syllabus unverified. Keep 2025 distinct and pending its original notice and subsequent scheme. Source provenance for the 2020 PDF is qualified because the copy is hosted outside the issuer domain.

## Follow-up / proposed modelling

1. `gp-ps`: separate district/drive/post-specific selection cycles; store DLSC as a cycle-specific selection committee role, not a universal conducting edge; map each post to its own recruitment rule and notice.
2. `coop-bank`: replace the one-size-fits-all exam abstraction with employer/society + post/group + statutory pathway + cycle records; distinguish Commission-covered recruitment from society-run selection and credit-structure-entity policies.
3. `municipal-mazdoor`: retain 2020 and 2025 as distinct cycles; 2020 syllabus is explicitly deferred to a later notice; retrieve the official follow-up syllabus and 2025 original scheme before any canonical stage/subject correction.
4. Preserve current canonical IDs until a cycle-aware contract, stable alias policy, consumer impact and exact owner-approved diff exist.

## Verification and safety

- Official P&RD notification/order, PNRD HRMS post bulletin, official Co-operation Department Rules and organizational structure inspected.
- WBMSC 2020 original advertisement copy inspected with third-party-host qualification; official WBMSC site and 2025 original scheme not recovered.
- No canonical JSON/CSV, source_url, relation, application code, DB/Supabase, secret, Actions, billing, deployment, PR metadata, merge or base branch changed.
- No Termux/runtime test was run.
- F03 remains HIGH / OPEN; F07 remains HIGH / OPEN; B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked; B2F G-11 remains deferred/open.
