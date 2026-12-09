# Senior Session 432 — Owner review and notice PDF custody

Date: 2026-12-09  
Milestone: M5 → B2 → B2-G → B2G-9.1  
Working branch: senior/b2g91-identity-cycle-route-reconciliation-2026-12-09  
PR: #28 OPEN / DRAFT / UNMERGED  
Upload branch: owner-review-b2g91-documents-2026-12-09 at 3b48ab7b83bb35c24d3a276860658ea7b8a1bb0d (standalone branch; no separate PR found)

## Objective

Receive and reconcile the six owner review documents, retrieve the seven remaining notice/panel PDF files from the owner archive/upload branch, inspect their bodies, capture hashes and carry all material discrepancies into repository records.

## Work completed

- Read ApexJobMasterGPT.md and the current project-control state before acting.
- Materialized apexiaReview.zip from Library. Size 6,426,586 bytes; SHA-256 2dc8e28c73dfd1938370720d98548ac3ee2751a71431685a6e68081e17520e93.
- Located the owner upload branch owner-review-b2g91-documents-2026-12-09 at 3b48ab7b83bb35c24d3a276860658ea7b8a1bb0d. It is a branch, not a PR. PR #28 is the active B2G-9.1 PR.
- Extracted all 13 PDFs (six owner review documents plus seven notice/panel source documents). Computed SHA-256 and Git blob SHA-1 for every PDF. All 13 Git blob SHA-1 values match the upload branch tree exactly; archive/branch custody parity is established.
- Inspected all seven notice/panel PDF bodies using text extraction and page-image inspection where needed. Three filenames do not match their document bodies; a fourth row's source-page title overstates the body (Counsellor only, no House Father).
- Cross-checked owner research notes against official source material where accessible: Calcutta High Court LDA notification, WBBPE migration notice, PSC ICDS scheme, PSC KPS recommendation, PSC Miscellaneous 2024 advertisement, MVI notices and Forest Service advertisement.
- Owner's second-review input is now received as requested. It is owner-performed review, not an external independent review.

## Source/body findings requiring careful treatment

- Purulia BCW Memo 3158 PDF is dated 16-11-2026 (not 26-11-2026 in the current lineage row); the body says applications run 17-11-2026 to 07-12-2026, while 19-11-2026 is the source-page posted/listing date. The Additional Inspector PDF is restricted to retired BCW&TD / extension / clerical personnel; its memo number comes from listing metadata, not the PDF body.
- Bankura panel PDFs disclose Memo 1342/DPCS/BNK and 1343/DPCS/BNK, both dated 11-12-2025; existing lineage memo fields are blank. The Counsellor body does not identify House Father.
- The source PDF custody and body mapping is recorded in docs/b2g/B2G-9.1_OWNER_REVIEW_PACKET_CUSTODY_SESSION432_2026-12-09.csv.

## Semantic review disposition

- PSC sae-psc is a Junior Engineer 09/2022 record; the distinct SAE post belongs under WBMSC. Rename/reclassification remains proposal-only.
- MVI Technical 18/2024 and Non-Technical 17/2024 remain separate; 2024 notices are indicative and no detailed scheme/confirmed occurrence was found. Use explicit INDICATIVE_ONLY, not inferred older-cycle data.
- ICDS direct recruitment 08/2019 is female-only with complete scheme (100 qualifying prelim + 400 mains + 50 viva). AWW/Case Worker promotion selection under Notification 1128-SW/O/3E-16/15 is separate (400 written + 50 viva).
- Repository KPS means Krishi Prayukti Sahayak. Official PSC recommendation says the 2016 exam was conducted by erstwhile WBSSC and finalized by WBPSC, under Agriculture. The owner's WBPRB note is not applicable to this KPS row; owner clarification requested.
- Miscellaneous Services 13/2024 lists 19 posts but vacancy numbers are later/absent in the advertisement and it does not provide post-wise appointing authorities. No unverified post/employer/appointment edges may be emitted.
- WBFS and WBSFS are distinct services in a combined PSC exam; keep WBFS/Assistant Divisional Forest Officer separate from WBSFS/Forest Ranger.
- Calcutta High Court LDA 2024 original notification explicitly names chc.formflix.org for online application; follow-up notification uses it for e-admit cards. Formflix is a portal, not recruiter. Do not generalize P&H Steno to Calcutta or Formflix to Group-D.
- WBBPE Notice 1082/WBBPE/2025 confirms old sites wbbpe.org and wbbprimaryeducation.org, discontinued 26-05-2025 and replaced by wbbpe.wb.gov.in. This does not verify wbbeprimary.org.
- wbhealthprotal.org is not verified as government-owned in this pass; the live site self-asserts official status, but no government cross-link/redirect was found. hrb.wb.gov.in remains an issuer-owned historical host candidate from the owner-supplied signed Board document; wbhrb.in remains unverified.
- WBMSC owner review preserves FSO, Junior Assistant, Conservancy Mazdoor and SAE as separate posts; Junior Assistant Planner and Paribesh Bandhu must not be merged with the similarly named roles. WBMSC direct PDF URLs 09/2025 and 12/2025 were supplied, but binary fetch was unavailable; no upstream hash claim is made.

## Current gate

B2G-9.1 remains IN PROGRESS / NOT SEALED. Historical F07 gap disposition remains 16/37 cycle-bound, 3/37 contradicted, 6/37 source-ready held and 12/37 evidence-open; #41 is source-ready outside the denominator. The seven PDF files are retrieved and archive/branch hash parity passes, but full notice-row body alignment is PARTIAL due filename/title/date/application-window discrepancies and no upstream byte fetch.

No canonical data mutation, alias merge, role change, cycle addition, post/employer/appointing-authority edge change, DB/schema/auth/RLS/secrets change, merge, deployment, billing or paid-service action was performed.

## Next

Resolve KPS clarification; recover House Father evidence; correct the audit-only Purulia Memo 3158 date/window discrepancies; append source-body memo details to the notice lineage; continue exact-cycle and semantic review; obtain post-specific employer/appointing-authority sources before any such edge is published.

B2-F G-11 remains DEFERRED. M5 remains unaccepted; M6 remains ineligible.
