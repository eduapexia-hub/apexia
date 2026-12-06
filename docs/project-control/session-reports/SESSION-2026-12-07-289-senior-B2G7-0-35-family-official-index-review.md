# Senior Session 289 — B2G-7.0 bounded 35-family official-index completeness review

**Date:** 2026-12-07  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `6e7bc8711ad7b9af4182535d9f246bedfcdc7bee`  
**Owner approval:** Explicit approval in this ChatGPT session, 2026-12-07, for a separate bounded, manual/read-only official-index completeness review across the 35 exact exam-family slugs in the existing crosswalk. Recorded as D-B2G-021.  
**Scope:** Official issuer index/portal review only, for the existing 35 family slugs. No broad crawling, no download of individual recruitment documents, no new candidate-row adjudication, no canonical application data mutation, no database/schema writes, no runtime/Actions, no deployment, merge, PR closure or billing.

## 1. Bootstrap and source-of-truth recovery

- Read `ApexJobMasterGPT.md` v2.0 and followed its evidence-before-claims, denominator, official-source-first, session archive and control-centre requirements.
- Read the session archive index and recovered the latest Session 286–288 reports, plus current README, CURRENT_STATE, MASTER_ROADMAP, WORK_REGISTER, DECISIONS, BLOCKERS, EVIDENCE_INDEX, SESSION_LOG and ACCEPTANCE_GATES.
- Recovered the 35-row family-to-candidate crosswalk and 69-row B4C candidate inventory. The 35 family slugs are the exact review population; no family was added or removed.
- Verified repository `eduapexia-hub/apexia`, branch `senior/b2g-1-data-foundation-2026-12-01`, and starting HEAD `6e7bc8711ad7b9af4182535d9f246bedfcdc7bee`. GitHub compare reported the named branch identical to that starting SHA before work.
- PR #15 was rechecked: OPEN / DRAFT / UNMERGED. No PR lifecycle action taken.

## 2. Review method and status definitions

For each exact family slug, the reviewer identified the responsible issuer/authority, opened or searched the relevant official recruitment/notice/archive index, recorded the index URL and visible family entries, and documented additional cycle/post leads and access limitations. Where one family spans multiple employers or district judgeships, the reviewed indexes are named individually and the unreviewed remainder is explicitly disclosed.

Disposition meanings:

- `REVIEWED_MATCHES_FOUND`: an accessible official index exposed one or more relevant family notices/cycles. This is evidence of family activity, not proof the index is historically exhaustive.
- `REVIEWED_PARTIAL`: the responsible index, employer set or historic archive remains incomplete, unresolved or inaccessible in part.
- `BLOCKED_ISSUER_INDEX`: the WBMSC official issuer index could not be accessed; no first-party completeness finding is possible.
- A search result was used only for discovery unless the official issuer page itself was opened or the exact official-hosted record was previously inspected and referenced in the session archive.
- Third-party mirrors were not promoted to primary evidence. Frameworks, eligibility tests, promotion/limited-departmental routes, draft notices, lineage and downstream results were not reclassified as open recruitment cycles.

## 3. Matrix result

Published the 35-row review matrix:

`docs/b2g/B2G-7.0_35_FAMILY_OFFICIAL_INDEX_COMPLETENESS_REVIEW_2026-12-07.csv`

| Disposition | Families | Meaning |
|---|---:|---|
| REVIEWED_MATCHES_FOUND | 21 | Relevant official index entries located |
| REVIEWED_PARTIAL | 9 | Partial index/issuer coverage or exact source identity unresolved |
| BLOCKED_ISSUER_INDEX | 5 | WBMSC index inaccessible |
| **Total** | **35** | Exact crosswalk family population reviewed |

This is a completed bounded review pass, **not a certification that all 35 families are cycle-complete**. Fourteen families retain explicit partial/blocked status, and all 21 match rows still require reconciliation of the visible official entries against the 69 candidate rows and distinct-cycle denominator.

## 4. Material family-level findings and new leads

### 4.1 WBPSC families

Official index: `https://psc.wb.gov.in/notification_announcement.jsp`

The current notification index contains, among others:

- Clerkship Examination 2019 and Clerkship Examination Part I 2023 (Advt. 13/2023).
- Miscellaneous Services 2023 (Advt. 11/2023) and 2024 (Advt. 13/2024).
- WBCS 2023 (Advt. 01/2023) and 2024 (Advt. 08/2024).
- Judicial Service 2022, 2023 and 2024; a 2025 indicative advertisement (Advt. 02/2025) is also indexed.
- Audit & Accounts 2020, 2021, 2022 and 2025 indicative recruitment (Advt. 9/2025), alongside a separate limited-departmental route.
- Food SI 2022 (Advt. 04/2023), with four session-wise question-paper entries.
- Fire Operator 2018 (Advt. 15/2018), ICDS Supervisor 2019, MVI Non-Technical 2018/2019, Junior Engineers 2022 and Forest Service 2018.

These findings reinforce the need for year/post-specific cycle identities. The 2025 Judicial Service item is indicative pending final notice confirmation. Audit & Accounts limited-departmental and half-yearly exams remain separate populations. MVI Technical and Non-Technical are not interchangeable. WBCS 2025 supersession/cancellation remains governed by the existing Session 132 evidence.

### 4.2 WBPRB families

Official indexes:

- `https://prb.wb.gov.in/recruitments`
- `https://prb.wb.gov.in/recruitments/archived`

Current and completed-drive indexes identify separate WBP and Kolkata Police Constable routes, WBP SI and Kolkata Police SI/Sergeant routes, 2023 Warder/Female Warder recruitment and the 2019 Excise Constable route. The archive exposes additional historical generations. Employer and selection-sequence distinctions must remain intact.

### 4.3 WBSSC / school recruitment families

Official portals:

- `https://www.westbengalssc.com/otrgrpcd/recruitment/`
- `https://www.westbengalssc.com/otr/recruitment/`

The current portal explicitly identifies 2nd SLST(AT) 2025, 1st SLST(SPL EDU) 2025 and 1st SLST(NTS) 2025 as separate tracks. It also references the old website for historical notices. The 3rd RLST NT 2016 family is not visible in the current page reviewed; Session 287 separately recorded an official downstream 2016 list on the legacy host. The original 2016 notice/scheme and the original 2025 notices/schemes remain unresolved. The 2025 rules remain framework evidence, not a recruitment cycle.

### 4.4 WBBPE eligibility-test families

Official index: `https://wbbpe.wb.gov.in/notice.html`

The Board index contains TET-2017, TET-2022 and TET-2023 notifications, guidelines, model questions, answer-key and result-stage notices. TET-2023 is an additional family cycle to reconcile. The same index explicitly covers Primary Classes I–V and has no Upper Primary TET match. The Upper Primary TET issuer/index responsibility remains unresolved. Both TET families are eligibility-test populations, not direct appointment recruitment.

### 4.5 WBCSC SET

Official index: `https://www.wbcsconline.in/`

The official WBCSC index exposes 25th, 26th, 27th and 28th SET generations. The existing candidate register contains 27th SET only. These are distinct eligibility-test cycles and must not be included in the direct appointment recruitment denominator.

### 4.6 WBHRB health routes

Official index: `https://www.hrb.wb.gov.in/notice`

The official index confirms GNM Staff Nurse Grade-II Advt. 7/2025, Pharmacist Grade III Advt. 10/2023 and 11/2025, GDMO Advt. 6/2025, Homoeopathic Medical Officer Advt. 5/2024, Medical Officer Specialist routes, several Medical Technologist routes and older combined notices that reference Physiotherapist Grade III. This establishes that the health family is broader than the three current B4C rows. B4C-064 requires exact post-specific decomposition only after each original notice is inspected. Do not collapse posts into one exam.

### 4.7 District courts / High Court

Indexes inspected include City Civil Court Calcutta documents pages 2 and 3, Bankura past recruitments, Purba Medinipur recruitments and Jhargram past recruitments; the exact High Court 2024 PA/Stenographer notice was search-indexed on the official High Court host, while the index page itself was inaccessible to the current opener.

City Civil Court entries show Employment Notification 01-2025 streams for Group-D, LDC/LDA, Stenographer and DEO. Bankura and Purba Medinipur expose separate judgeship recruitment processes; Jhargram lists English Stenographer Grade-II/III 01/RC-24 and Process Server/Summon Bailiff history. These are employer-specific cycles, not one state-level judicial clerical exam. Other district judgeships were not exhaustively enumerated.

### 4.8 WBSEDCL / WBSETCL

Official indexes:

- `https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html`
- `https://wbsetcl.in/career.php`

WBSEDCL's readable career page exposes 2025 Junior Engineer Electrical Grade-II recruitment under MPP/2025/04. The WBSETCL career index search result exposes REC/2026/04 and 2026 notices; Session 115 already established the distinct WBSETCL 2026 JE route and WBSEDCL 2017 Office Executive cycle. The WBSETCL page itself was not readable in the current opener. Employers and schemes remain separate.

### 4.9 P&RD, co-operative and WBMSC limitations

- P&RD index `https://prd.wb.gov.in/notifications` is accessible, but the rendered current index and exact Secretary Gram Panchayat/recruitment searches did not surface the target 2024–25 bulletin. DLSC/district appointing-authority indexes remain a separate, multi-employer search population.
- Co-operation Department official Acts & Rules and Orders & Circulars indexes were inspected. The WEBCSC portal `https://webcsc.org/` was inaccessible. No secondary mirror was promoted.
- WBMSC official root `https://www.mscwb.org/` and the frozen direct B4C-040 locator remained inaccessible. The five WBMSC-led family rows (municipal-mazdoor, municipal-fso, municipal-ja, wbmsc-services and municipal-sae) are therefore BLOCKED_ISSUER_INDEX.

## 5. Additional candidate leads — not yet cycle adjudications

The matrix records potential family-level leads for later reconciliation, including Clerkship 2019, Miscellaneous Services 2023, Primary TET 2023, SET 25th/26th/28th, Audit & Accounts 2025, Judicial Service 2025 indicative, WBHRB's additional post-specific routes, City Civil Court Employment Notification 01-2025 and additional district-judgeship entries.

These leads have **not** been inserted into the 69-row B4C candidate inventory, family crosswalk or canonical application data in this session. They must be reconciled for exact employer, post, advertisement, year, route type and duplicate/lineage relationship before receiving new stable candidate IDs or changing the denominator.

## 6. Evidence and non-actions

- The matrix records official index URLs, observed entries, access status, family-level gaps and denominator cautions for all 35 exact slugs.
- No original recruitment-document bytes were downloaded or retained as part of this index-only pass; no SHA-256, MIME type, byte size or page count is claimed.
- No B4C base row, 35-family crosswalk row, canonical application data, source ledger adjudication, DB/schema or live data changed.
- No broad crawling, automation, paid resource, login/CAPTCHA bypass, Actions, runtime, secrets/account access, deployment, billing, merge or PR closure.
- No junior task was assigned; no independent reviewer participated.

## 7. Acceptance and project status

**B2G-7.0 remains IN PROGRESS / ENTRY GATE NOT MET.** The bounded 35-family index review pass is complete as an evidence-matrix deliverable, but family completeness is not certified:

- B4/R4: PARTIAL.
- B5/R5: OPEN.
- 35-family index pass: REVIEWED — 21 MATCHES / 9 PARTIAL / 5 BLOCKED.
- Distinct recruitment-cycle denominator: NOT FROZEN.
- Stage/paper/component/subject/topic denominator: NOT FROZEN.
- Independent review: OUTSTANDING.
- B2G-7.1 onward: GATED.
- B2G-8/9: PLANNED / NOT STARTED.
- M5: NOT ACCEPTED.
- B2F G-11: DEFERRED / OPEN / NOT SEALED.
- Separate M6: CLOSED / NOT ELIGIBLE.
- PR #15: OPEN / DRAFT / UNMERGED.

## 8. Next work

1. Build a separate family-lead-to-candidate reconciliation table, mapping every index-discovered lead against B4C-001…B4C-069 and marking duplicate, distinct cycle, post stream, framework, eligibility, promotion, indicative, draft or unresolved.
2. Prioritise material additions: WBCSC SET 25/26/28; WBBPE TET-2023; WBPSC Miscellaneous 2023, Audit & Accounts 2025 and Judicial Service 2025; WBHRB post-specific routes; City Civil 01-2025 and additional judgeship notices.
3. Keep the five WBMSC families blocked until an accessible official index or issuer-controlled endpoint is available.
4. Keep P&RD, WEBCSC, Upper Primary TET and district-court family coverage partial until exact responsible index/employer scope is resolved.
5. Independently reconcile the resulting distinct recruitment-cycle population, then stage/paper/subject/topic denominator. Do not seal B2G-7.0 or start B2G-7.1 before all acceptance gates and independent review pass.

**Disposition:** All 35 exact family slugs received a documented bounded official-index review disposition. This is a complete review pass with explicit partial/blocked outcomes, not a complete-cycle certification. The next task is lead-to-candidate reconciliation and defensible denominator derivation.
