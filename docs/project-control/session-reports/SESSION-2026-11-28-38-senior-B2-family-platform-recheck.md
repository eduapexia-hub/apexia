# Senior Session 38 — B2 family/platform and reader-route recheck

- Date: 2026-11-28 (Asia/Kolkata)
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Starting HEAD: 1ec07015754c4722662c5957730f6b4e5c08757a
- PR #10 remains open/draft/unmerged; no new PR.
- Added B2_ROW_LEVEL_FAMILY_PLATFORM_RECHECK_SESSION38.csv (11 rows, 16 columns).
- Scope: B2 only; no juniors, B3, M6, canonical changes or production changes.

## Purpose and control rule

Session 31 left eleven P4-label-only family cases without direct platform/reader adjudication. This session rechecked all eleven current first-party routes. A hosting provider, attachment CDN, URL suffix or P4 historical label is not sufficient to prove runtime platform family. The evidence file records platform uncertainty where page source/runtime/headers were not captured. No family promotion, alias merge or reader profile was made.

## Eleven rechecks

1. M5-FA-008 City Civil Court Calcutta — official page has Notices > Recruitments; homepage announcements mix Supreme Court and district judgeship notices; Recruitment 2024 is historical/third-party. S3WaaS attachment CDN observed, parent page family unproven.
2. M5-FA-011 Dakshin Dinajpur — Recruitment category currently empty, archive link exists, NIC hosting explicit; exact S3WaaS runtime unproven.
3. M5-FA-014 eCourts — official national judicial-services portal; NIC designed/hosted/maintained. Not an employer/job feed; exact implementation family unproven.
4. M5-FA-015 Hooghly — Recruitment category empty, archive exists, NIC footer and S3WaaS-linked assets; parent platform unproven.
5. M5-FA-021 Kolkata Collectorate — mixed Notices page, tenders/quotations and retired-employee engagement; NIC hosting/S3WaaS CDN observed; no dedicated current recruitment feed.
6. M5-FA-022 MEELS — Advertisements page mixes EOI, scholarships, competitions, programme applications and tenders; not a recruitment feed by category name; NIC/S3WaaS delivery observed.
7. M5-FA-028 Purba Bardhaman — Recruitment category empty, archive exists, NIC hosting explicit; S3WaaS runtime unproven.
8. M5-FA-047 WBJEEB .in — first-party Employment index; latest visible OSD notice dated 22-Jan-2025; no current open cycle inferred; S3WaaS label unverified.
9. M5-FA-048 WBJEEB .nic.in — primary .in site links it, confirming official host relationship; visible route is exams/admission/counselling, no employment category. Hosts remain separate.
10. M5-FA-055 WBSETCL — first-party Career page lists REC/2026/04 dated 25-Nov-2026 for 202 vacancies across five post types; official PDF confirms online registration 25-Nov 11:00 to 15-Dec 23:55. DigiAlm application fetch returned 403; form runtime not verified. PHP path does not prove custom family.
11. M5-FA-061 WBSLSA — first-party Recruitments index contains WBSLSA Law Clerk, DLSA Accountant and NALSA deputation notices. Employer attribution differs by notice; NIC hosting/S3WaaS CDN observed, page family unproven.

## Source distinctions

- NIC hosting is not proof of S3WaaS runtime.
- S3WaaS attachment CDN is not proof the parent page is S3WaaS.
- A .php path is not proof the whole site is custom PHP.
- Recruitment menu is not proof of a current vacancy.
- Mixed notices/advertisements are not automatically employment feeds.
- Publisher and employer are distinct, especially WBSLSA/DLSA/NALSA.
- P4 family values remain historical metadata; no current family/reader promotion.

## Official sources checked 28-Nov-2026

- City Civil Court: https://citycivilcourtcalcutta.dcourts.gov.in/ ; https://citycivilcourtcalcutta.dcourts.gov.in/disclaimer/
- Dakshin Dinajpur: https://ddinajpur.nic.in/ ; https://ddinajpur.nic.in/notice_category/recruitment/
- eCourts: https://ecourts.gov.in/ecourts2.0/ ; https://hcservices.ecourts.gov.in/hcservices/static/webinfo.php ; https://csc.ecourts.gov.in/ecourtindia_v6/?p=about_us%2Findex
- Hooghly: https://hooghly.nic.in/ ; https://hooghly.nic.in/notice_category/recruitment/
- Kolkata Collectorate: https://kolkatacollectorate.wb.gov.in/ ; https://kolkatacollectorate.wb.gov.in/notices/
- MEELS: https://meels.wb.gov.in/ ; https://meels.wb.gov.in/advertisements/
- Purba Bardhaman: https://purbabardhaman.nic.in/ ; https://purbabardhaman.nic.in/notice_category/recruitment/
- WBJEEB: https://wbjeeb.in/ ; https://wbjeeb.in/employment/ ; https://wbjeeb.nic.in/
- WBSETCL Career: https://www.wbsetcl.in/career.php
- WBSETCL REC/2026/04 PDF: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf
- WBSETCL DigiAlm form (403 in this review): https://cdn.digialm.com/EForms/configuredHtml/33192/102617/6NAPMxbM4AHVLXvEDl/Index.html
- WBSLSA: https://westbengal.nalsa.gov.in/ ; https://westbengal.nalsa.gov.in/recruitments/

## Validation

GitHub Actions [run 46069051845](https://github.com/eduapexia-hub/apexia/actions/runs/46069051845) passed on exact candidate SHA `586ffa550d4a710900bf17f97bfe6e7ee60ef6bc`. Results: B2 CSV integrity PASS (20 CSV files / 1,756 rows); final integrity PASS; M5 offline unit suite 215/215 PASS; 28-row route-capture integrity PASS (9 fetched / 19 robots-policy skips); four WordPress HTML profile checks PASS; 15-row family/reader addendum plus Session 38 platform recheck PASS (11 unique rows, 0 family promotions); project-control integrity PASS; Sessions 31–37 identity continuity PASS (54/54, 0 remaining, 0 canonical/assignment changes). This is bounded structural/regression validation, not B2/M5 acceptance.

## Disposition

- Eleven unique rechecks recorded, one per P4-only case in the Session 31 family/reader addendum.
- No P4 family promoted to verified current platform family.
- No new reader profile accepted; no pagination-complete claim.
- WBSETCL has a source-grounded 2026 recruitment notice and application period; form runtime unverified due 403.
- WBSLSA is a recruitment publisher with multi-employer attribution.
- Empty district categories remain empty-at-capture, not proof of no recruitment.
- No canonical, host, source URL, family, assignment, reader, application, DB/schema, security, deployment or production changes.
- Original 13+2 remains unrecovered; R-001/R-002 BLOCKED; R-003 OPEN. The 19 family and 44 route discrepancy populations remain separate.
- B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## Ending checkpoint

- Candidate SHA tested: `586ffa550d4a710900bf17f97bfe6e7ee60ef6bc`.
- Validation receipt commit / ending branch HEAD: `e21019d800fd03a0414a76c46813864badf54b82`.
- Existing PR #10 remains open/draft/unmerged; no merge or production deployment.

## Next senior actions

1. Capture WBSETCL career page and REC/2026/04 PDF through the approved robots-first workflow; verify DigiAlm only if policy permits.
2. Inspect WBSLSA and court recruitment attachment chains and archive pagination; attribute employer per notice.
3. Obtain direct page-source/runtime evidence before any platform-family promotion for these eleven cases.
4. Continue the 19 family, 44 route and historical 13+2 closeout work.
