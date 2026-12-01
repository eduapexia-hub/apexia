# Senior Session 87 — B2G-1 read-only acceptance review

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED (per current project records)  
**Scope:** Recover operating instructions, reconcile Session 86 runtime handover with repository state, independently review F16/F03/F07 and WB-DA evidence. Read-only: no canonical data or generated output changed.

## 1. Control and Git recovery

- Read `ApexjobmasterGPT.md` from the Library and reviewed the repository control records.
- Confirmed this is the sole-senior relay workflow; no junior delegation.
- Confirmed M5 → B2 → B2G-1 is active; B2G-2 remains blocked; B2F G-11 remains deferred.
- Code SHA tested in Session 86: `695eda0cca629964ad060b9a8d5fad247f004c83`.
- Branch HEAD reported: `815018a6fe04628c5b5314187e733dc8d396473a`.
- Git comparison shows branch HEAD is 20 commits ahead of the tested code SHA and not behind; the intervening changed paths are documentation/project-control files. No later code change was identified in that comparison.
- Session archive previously indexed Session 85 as latest; Session 86 runtime details were present in the owner-provided handover but had not been separately archived. Session 86 is therefore recorded as a reconstruction, not a verbatim transcript.

## 2. F16 — Purulia notice freshness

Repository identity is exact: `vac-007` references Memo CMOH/Samiti/990 dated 02-11-2026, with start date 2026-11-05 and deadline/end date 2026-11-19. `notices.json` stores `public_state=closing-soon`; `relations.meta.exported_on` is 2026-11-22.

Primary-source review:
- Official Purulia recruitment category: https://purulia.gov.in/notice_category/recruitment/
- Official notice page: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/

The official listing identifies Memo CMOH/Samiti/990 with 05-11-2026 to 19-11-2026. It separately lists Memo CMOH/Samiti/1039 with 19-11-2026 to 03-12-2026. These are separate notices/cycles; the later notice does not extend the 990 recruitment deadline.

The original official PDF and linked corrigendum PDF timed out during retrieval. Secondary reporting describes the corrigendum as correcting BAMS to BHMS, but that is not treated as definitive primary evidence or as a date extension.

**Finding:** the stored `closing-soon` value was inconsistent with the end date at the dataset's own export date. The validator correctly flags the stale snapshot state. However, the public-state field's intended semantics (current status versus state-at-capture) remain unresolved. Do not mutate the canonical value until that contract question is settled. F16 MEDIUM / OPEN.

## 3. F03 — six PSC exam content/cycle records

Compared the six current `exams.json` records with official PSC material:

- `sae-psc`: PSC Advertisement 09/2022 is for Junior Engineers (Civil/Mechanical/Electrical), not a generic Sub-Assistant Engineer exam. The official scheme is engineering-branch written examination followed by interview.
- `mvi`: PSC's 2019 Motor Vehicles Inspector Non-Technical scheme is distinct from the 2024 Technical advertisement. The current generic record blends technical/non-technical scope and cycles. The detailed 2024 technical source still needs capture.
- `icds-supervisor`: official PSC material specifies ICDS Supervisor (Female Only), Examination for AWWs/CWs, 2019. Current record loses important eligibility/source scope; exact cycle-stage mapping still needs full source review.
- `kps`: PSC's official result says the KPS Recruitment Examination 2016 was conducted by erstwhile WBSSC and finalized by WBPSC. The original WBSSC advertisement and scheme remain necessary for exact cycle/role modelling.
- `misc-services`: official detailed Advertisement 13/2024 lists 19 post categories and three stages; current record's post coverage is incomplete.
- `forest-service`: official PSC material names both West Bengal Forest Service and West Bengal Sub-Ordinate Forest Service; current title omits the latter.

Primary-source URLs:
- SAE advertisement: https://psc.wb.gov.in/Download?param1=Cur_20221115120312_Advertisement_PDF_compressed.pdf&param2=advertisement
- SAE scheme: https://psc.wb.gov.in/Download?param1=20221205164746_09_2022SYBwithAdden.pdf&param2=advertisement
- MVI Non-Technical scheme: https://psc.wb.gov.in/Download?param1=20200306164417_MVI-Syllabus.pdf&param2=advertisement
- MVI 2024 Technical indicative advertisement listing: https://psc.wb.gov.in/notification_announcement.jsp
- ICDS official PSC recommendation: https://psc.wb.gov.in/Download?param1=20240412162452_ICDSpromo2.pdf&param2=advertisement
- KPS official PSC result: https://pscwbapplication.in/pdf18/RECOMMENDED-CANDIDATES-RESULTS-OF-KRISHI-PRAYUKTI-SAHAYAK-RECTT-EXAM16.pdf
- Miscellaneous Services detailed advertisement: https://psc.wb.gov.in/Download?param1=Ad_20260425125928_Detailed_Advt_13_2024.pdf&param2=advertisement
- Forest Service official PSC material: https://psc.wb.gov.in/Download?param1=20191212101332_2728026.pdf&param2=advertisement

**Disposition:** F03 HIGH / OPEN. The findings support cycle-specific correction proposals, not blind edits. The full 35-exam source/semantic audit remains open; no exam record changed.

## 4. F07 — authority-role semantics

The current `relations.json` has 59 `exam_authority` edges across 35 exams; all 59 use role `conducting`. The existing proposal correctly identifies the need to distinguish exam-conducting body, recruiting authority, finalising authority, appointing authority, employer, issuing department, application portal, oversight regulator and selection committee. These are candidate vocabulary values only; no values have been approved or applied.

Independent official-source checks corroborate:
- Co-operative Service Commission is a statutory parastatal; Rules 104A/105 and Chapter XIIIA/CCE status prevent a blanket WEBCSC substitution: https://cooperation.wb.gov.in/organizational-structure and https://cooperation.wb.gov.in/assets/pdf/public/WBCS%20Rules%2C%202011.pdf.
- P&RD order 5198-PN/O/III/2E-12/2012 reconstitutes District Level Selection Committees for Gram Panchayat, Panchayat Samiti and Zilla Parishad/Mahakuma Parishad recruitment: https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf.
- WBERC's statutory functions are regulatory under Electricity Act section 86: https://wberc.gov.in/objectives_and_functions.
- WBSETCL's REC/2026/04 independently recruits Junior Engineer (Electrical) Gr-II and Office Executive: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf.
- WBSEDCL's official career page shows separate MPP/2025/04 recruitment for its own posts: https://portal.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html.
- Official Calcutta High Court notices direct applicants to Formflix for online application/admit-card workflow: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994.

**Disposition:** F07 HIGH / OPEN. No global edge deletion/replacement. Obtain owner approval for the role vocabulary, cycle/notice scoping and exact edge diff before canonical relation changes.

## 5. WB-DA register evidence

Current `WB-DA` register: total=21, named=8, members=21. The original eight-name subset matches the historical source subset. The 13 research-added WB-DA identities all exist in the 21-member list, but each of the 13 corresponding `relations.research_added_evidence[].evidence_url` fields is null.

Official UDMA Development Authority Information page: https://udma.wb.gov.in/Main/development_authorites

The page lists 21 development authorities and provides the official authority names/contact details. The 13 research-added WB-DA authority names match 13 entries on that page exactly after the repository's established name normalization. This is a first-party source candidate for the 13 missing evidence pointers. The separate `ceowestbengal-wb-gov-in` research-added row is not a WB-DA member and must not be included in the 13-row patch.

**Disposition:** source match confirmed for 13/13 WB-DA added identities; canonical `evidence_url` patch remains NOT APPLIED pending approval. Preserve `total=21`, `named=8`, and 21 members.

## 6. Runtime gate and acceptance status

Session 86 handover reports five successful Termux checks: exporter syntax, validator syntax, five-CSV byte parity, fixtures-only validation and full enhanced validation. Full validator: 18 checks, 7 warnings, 0 failures. These results apply to code SHA `695eda0` and local snapshot identified in the Session 86 reconstructed report. The terminal output itself was not attached in this session.

**Do not treat runtime PASS as acceptance.** Open items include F03, F07, F16, WB-DA evidence pointers, 35 exam source URLs, 348 post source URLs, 27 post lineage exceptions (including six co-operative posts), 238 withheld post_department rows, 12 vacancy-post candidates/seven new post identities, two unreadable vacancy attachments, public contract approval, consumer compatibility, trust/evidence model and rollback assessment.

## 7. Safety and no-mutation record

No canonical `authorities.json`, `exams.json`, `posts.json`, `registers.json`, `relations.json`, `notices.json`, generated CSV, database, Supabase production, schema, secrets, deployment or PR merge was changed. No paid resource or billing action was used. Exporter `--write` was not run.

## 8. Next-session work order

1. Finalize F16 status semantics and document exact approved disposition.
2. Prepare cycle-specific F03 patch proposal; obtain missing primary sources for KPS and MVI Technical; continue full 35-exam audit.
3. Finalize F07 role vocabulary and cycle/notice relation model; prepare exact diff for owner approval.
4. Prepare the 13-row WB-DA `evidence_url` patch against the official UDMA page.
5. Continue exam/post first-party provenance review.
6. Reconcile departments and 238 withheld `post_department` rows without substituting distinct populations.
7. Resolve vacancy attachments, candidate edges, post identities and department-context conflicts.
8. Complete public data contract, consumer compatibility, trust/evidence and rollback reviews.
9. Rerun all required validators against the final pinned commit; update all records; obtain explicit owner acceptance.

**Final status:** B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED.
