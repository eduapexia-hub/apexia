# Senior Session 110 — WBMSC municipal cycle separation
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `952c13297ac05da97e55ef89d08dd0e1ca461294`  
**PR #15:** Open / draft / unmerged at session start; no merge performed.

## Repository continuity
Verified the feature branch was identical to the Session 109 ending SHA before research. Re-read the canonical 35-exam inventory and municipal F03 review/patch material. No owner/local Termux checkout was available in this session.

## New municipal evidence and cycle distinctions

### Food Safety Officer
1. **Advt. 21/2018 (10-09-2018):** issuer-authored Municipal Service Commission notice copy identifies Food Safety Officer (Food Inspector) under KMC Health Department, 15 vacancies. Crucially, the notice states method of recruitment and syllabus will be notified later on the MSCWB website. It references applicants to Advt. 12/2018 and says they need not apply again, so 12/2018 and 21/2018 should be treated as a related/revised advertisement lineage, not presumed separate independent cycles. The notice does not substantiate the 2022 scheme. Third-party-hosted copy: https://examfinder.in/wp-content/uploads/2016/06/Notification-Municipal-Service-Commission-WB-Food-Safety-Officer-Food-Inspector-Posts.pdf. Original first-party WBMSC URL not recovered; mscwb.org returned HTTP 406 during direct retrieval.
2. **Advt. 3/2022 (17-03-2022):** complete three-page signed issuer-authored copy previously inspected in Session 109; six KMC Food Safety Officer vacancies; OMR written 300 (150 MCQ × 2; 2½ hours; −1 wrong) then Personality Test 60; qualifying thresholds and General Studies + detailed Food Science/Food Safety syllabus. Third-party mirror: https://blogmedia.testbook.com/blog/wp-content/uploads/2022/03/emp_notice_wbmsc_web_5_direct-i_dated-17032022-1-d7f88b0b.pdf. Do not assign mirror as canonical source_url.
Conclusion: FSO 2018 and 2022 are distinct advertised cycles/schemes; existing generic `municipal-fso` row cannot safely imply a single universal scheme. A cycle-aware split/relationship proposal is required.

### Conservancy Mazdoor
1. **Advt. 11/2020:** prior evidence in Sessions 107/109 records Written Examination + Personality Test + qualifying Field Test, syllabus deferred to a later notice. Keep this distinct.
2. **Advt. 4/2022:** 104 Conservancy Mazdoor posts under KMC. Secondary-hosted notice copy states two stages: (i) Read & Write ability test (candidate fills prescribed format in own handwriting); (ii) time-based Field Test including manual removal of waste/garbage using spade/shovel/tools and loading/unloading from carts/vehicles. PWD field-test provision includes sweeping an area. The notice states language literacy in Bengali, English and specified vernacular languages. No generic interview or academic subject syllabus is evidenced by this copy. Source: https://www.mysarkarinaukri.com/find/municipal-service-commission-jobs/109176. A separate copy/result listing: https://www.mysarkarinaukri.com/find/ex-servicemen-contributory-health-scheme-echs-jobs/109176. First-party original not recovered.
3. **Advt. 04/2025:** KMC Conservancy Mazdoor, 675 posts; issuer-authored first page copy identifies advertisement date 14-08-2025, read/write qualification, age and KMC duties. The one-page Scribd upload does not contain the selection/syllabus pages. Other aggregators mention a possible high-turnout preliminary screening test before personal interview, but full original clause and subsequent scheme were not verified; do not encode stages from aggregator snippets. Copies: https://www.scribd.com/document/905697537/A ; https://www.mysarkarinaukri.com/find/municipal-service-commission-jobs/148120.
Conclusion: 2020, 2022 and 2025 cycles must remain distinct. The 2022 cycle has materially different confirmed stages from the 2020 cycle. 2025 remains selection-scheme unresolved.

### Paribesh Bandhu
WBMSC **Advt. 05/2025** is a separate KMC Paribesh Bandhu recruitment, 64 vacancies. The 12-page issuer-authored advertisement copy identifies physically fit/outdoor-duty requirements and duties including cleaning KMC public toilets and animal waste from lanes/roads/streets. It is a distinct post/recruitment from Conservancy Mazdoor, even though both are municipal sanitation roles. The canonical `municipal-mazdoor` record currently includes “Paribesh Bandhu” in `posts_covered`, which is an unsupported cross-post merge. Source copy: https://www.scribd.com/document/1044803165/emp-notice-paribesh-bandhu-advt-no-05-of-2025. First-party original URL not recovered.

## Canonical inventory defects identified (proposal only)
- `municipal-fso`: mixes cycle-neutral label/post with materially different 2018 and 2022 evidence; 2018 method/syllabus expressly deferred; 2022 stages/marks/topics detailed.
- `municipal-mazdoor`: generic Written Exam + Interview and generic academic subjects do not accurately model all three reviewed cycles; Advt. 4/2022 Read & Write + Field Test is materially different; 2025 scheme remains unverified.
- `municipal-mazdoor.posts_covered`: includes Paribesh Bandhu, which has separate WBMSC Advt. 05/2025 and a distinct job description. Remove cross-post inclusion or create a separate cycle/post record only after approved schema/consumer review.
- `wbmsc-services`: broad umbrella currently includes Conservancy Mazdoor and other roles. Keep it clearly an authority/recruitment-family index, not a substitute for cycle-specific exam entities; assess duplicate relationship and consumer implications.

## Search limitations / evidence grades
WBMSC website `https://www.mscwb.org` returned HTTP 406 to direct retrieval and search did not surface stable first-party indexed PDF URLs. All recovered copies in this session are third-party-hosted copies of issuer-authored notices. Do not write these mirror URLs into canonical `source_url` fields. Retain first-party provenance as open.

## Actions / non-actions
- Added cycle-by-cycle findings and a documentation-only patch proposal.
- No canonical JSON/CSV, exports, application code, schema, database, production, security/RLS, deployment, billing, Actions, secrets, PR merge or base-branch changes.
- No runtime tests or exact-SHA Termux validation performed.
- No claim that F03 is closed; municipal family still has first-party provenance and cycle-identity/contract questions.

## Next priorities
1. Continue F03 across all 35 canonical exam rows; identify remaining unreviewed cycles and primary-source gaps.
2. Recover first-party WBMSC notices/corrigenda and any subsequent scheme/syllabus releases for FSO 2018, Mazdoor 2020/2022/2025 and Paribesh Bandhu 2025.
3. Draft approved schema-compatible cycle split / umbrella linkage proposal and consumer impact analysis; do not patch canonical records yet.
4. Continue F07 59-edge role reconciliation and remaining post, WB-DA, vacancy, notice, department, trust, contract and rollback gaps.
5. Final exact-SHA owner Termux validation only after stable candidate.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 open/unmerged.
