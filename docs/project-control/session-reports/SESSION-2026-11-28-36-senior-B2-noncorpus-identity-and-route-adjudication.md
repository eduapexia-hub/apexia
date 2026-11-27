# Senior Session 36 — B2 non-corpus identity and recruitment-route adjudication

- Date: 2026-11-28 (Asia/Kolkata)
- Role: Senior developer / evidence and control owner
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/m5-b2-identity-reconciliation-2026-11-27`
- Existing PR: #10, open, draft, unmerged; base `jobs/m5-primary-recovery`
- Starting SHA: `f3d2c9c2f1ab3d4693504801cd23fcc69a31db64`
- Evidence CSV commit: `763a334d42c57149c63590bb1173ece84b838350`
- Validator update commit: `06f6342b1f8f5caf40d8189e6951cfba5c8313db`
- Validation receipt commit: `fcb5bc89f8f745bc676db5148489cbc530f0c0d7`
- Scope: B2 only. No B3, M6, junior agents, new branch or new PR.

## 1. Context recovered

Reopened the Session 35 current-state record, 54-row non-corpus reconciliation, independent 54-row audit, Sessions 31–35 identity addenda, Kalyani key reconciliation, residual uncertainty register, work register, Session Reports index, B2 identity README and existing Session 31–35 validation harness.

The Kalyani key mapping was preserved: Session 32 uses `kalyani-university`, while the canonical 54-row population uses `university-of-kalyani`. It is one identity, not two. Session 36 therefore begins from 38/54 reviewed, with 16 outstanding.

## 2. Six source-first reviews

Added `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION36.csv`. Each row includes identity, host/alias, recruitment-route and lifecycle qualifications, primary evidence, source URLs, next actions and `canonical_or_assignment_change=NONE`.

### Chief Electoral Officer, West Bengal — application portal

- Former `ceowestbengal.nic.in` page explicitly announces migration to `ceowestbengal.wb.gov.in`.
- Current first-party site identifies the CEO office and exposes electoral services, office orders and notifications.
- The available evidence does not establish this as an employment application portal or prove a CEO-office recruitment feed. Retained this role distinction as unresolved; no job-portal inference.

### Furfura Sharif Development Authority

- Current UDMA authority directory lists FSDA, district and CEO/EO contact.
- UDMA-hosted 2024 letter signed by the Executive Officer and Member Secretary identifies FSDA as a statutory Government of West Bengal authority and describes land-use planning.
- UDMA's 03-Mar-2025 order on recruitment through the Municipal Service Commission supports a shared route for eligible ULB/DA posts. It does not prove an FSDA-owned recruitment page or that every post is covered.

### Gangasagar Bakkhali Development Authority

- UDMA's current authority directory lists GBDA.
- A 03-Oct-2024 authority letter hosted by UDMA identifies `www.gbdaonline.in` as the authority website and is signed by the Executive Officer & Member Secretary.
- A fresh 28-Nov-2026 fetch of that domain redirects to unrelated online crash-gambling promotions and affiliate content. This is a severe current domain/content-integrity conflict. The review does not determine whether the domain expired, was compromised or changed ownership.
- Blocked the live domain from current official-host and recruitment use pending confirmation by UDMA/GBDA. Preserved the historical official letter and its URL reference. No fraud/compromise conclusion is made.

### Jaigaon Development Authority

- UDMA's current authority directory lists JDA in Alipurduar with CEO/EO contact.
- UDMA's 14-Aug-2026 circular index lists Notice 161/JDA/2026 on proposed amendments to JDA's Land Use and Development Control Plan. This is planning/regulatory evidence, not recruitment.
- The UDMA 03-Mar-2025 order supports the shared MSC route for eligible ULB/DA personnel recruitment.
- Candidate `jdaonline.co.in` was not fetchable. An older AMDA directory has the different string `idaonline.co.in`; that discrepancy does not validate the candidate or establish an alias.

### High Court / district judiciary route

- Calcutta High Court first-party Notices contains a dedicated Recruitment (District Judiciary) category.
- It lists district judgeship notices, including a 13-May-2026 Uttar Dinajpur Fast Track Courts contractual recruitment notice uploaded 20-May-2026.
- The page exposes pagination and mixes advertisements, examination notices and results. This is a shared publishing index for multiple district judgeships, not one employer or a single application endpoint.
- Individual judgeship, post, application destination, reservation scope and lifecycle must remain attributable to the issuing district court. High Court establishment recruitment remains separate.

### WBPHIDCL for its own competitive contract recruitment

- First-party West Bengal Police Housing & Infrastructure Development Corporation website identifies the corporation and exposes a dedicated Recruitment category.
- Recruitment Advertisement 03/2025 is evidenced through the recruitment/news index, written-examination notice, e-admit-card and Assistant Engineer corrigendum.
- A first-party 20-Jan-2026 interview notice states 392 candidates were selected for viva-voce across AE/SAE Civil and Electrical posts.
- The index also lists older 2024 and 2022 advertisements. No live application window was established on 28-Nov-2026. Full pagination, attachment hashes and final-result/cancellation chains remain to be audited.

## 3. Official sources reviewed

All source checks were performed 28-Nov-2026.

- UDMA Development Authority Information: https://udma.wb.gov.in/index.php/Main/development_authorites
- UDMA public circular index (including UDMA Order 127(Law), 03-Mar-2025, and Notice 161/JDA/2026): https://udma.wb.gov.in/public/circular
- FSDA signed 2024 planning letter: https://udma.wb.gov.in/public/uploads/file_doc/ludcp_compliance_letter_fsda.pdf
- GBDA signed 03-Oct-2024 planning letter: https://udma.wb.gov.in/public/uploads/file_doc/lumr_notification_gbda.pdf
- GBDA candidate website as currently observed: https://www.gbdaonline.in/
- CEO legacy migration page: https://ceowestbengal.nic.in/
- CEO current first-party portal: https://ceowestbengal.wb.gov.in/
- Calcutta High Court District Judiciary recruitment: https://www.calcuttahighcourt.gov.in/Notices/district-recruiment-notice
- Calcutta High Court 2026 district recruitment resumption notification: https://cdnbbsr.s3waas.gov.in/s3ec019cb9ed4f35cf7c2f295cc2bc6f73/uploads/2026/10/2026100513.pdf
- WBPHIDCL official site and recruitment: https://wbphidcl.com/ ; https://wbphidcl.com/recruitments ; https://wbphidcl.com/news
- WBPHIDCL Advertisement 03/2025 detail: https://wbphidcl.com/news/details/386
- WBPHIDCL 20-Jan-2026 interview notice: https://wbphidcl.com/wbpolicehousing_adm/webroot/writereaddata/upload/2026-01-20-161349notice_for_interview.pdf
- AMDA older development-authority member directory (the distinct `idaonline.co.in` string): https://amdaindia.org/wp-content/uploads/2019/11/Detail-of-Development-Authorities-AMDA-members-n-non-menbers.pdf

## 4. Population and structural validation

- 54-row non-corpus reconciliation: 54 unique slugs.
- Independent 54-row audit: 54 unique slugs; key sets exactly equal.
- Sessions 31–34: 32 raw review keys; Kalyani alias mapping produces 32 unique canonical keys.
- Session 35: six new unique canonical identities.
- Session 36: six new unique canonical identities/route records; no overlap with prior 38.
- Cumulative unique canonical identities reviewed: **44/54**.
- Remaining: **10/54**.
- Session 36 CSV: 13 columns; six rows; all row widths valid; source/evidence/next-action fields populated; zero canonical/assignment changes.
- Residual register: 24 unique IDs.
- Work register: B2 remains IN_PROGRESS.

The bounded structural receipt is `B2_SESSION36_VALIDATION_RESULTS.md`. This was a quote-aware parse of GitHub-fetched files within the orchestration session, not a repository Python test run.

## 5. Validation limits

- No new GitHub Actions run or CI PASS was visible through the available workflow-run lookup. The validator script was extended to include Session 36 and cumulative 44/54 checks, but its execution is not claimed.
- Session 35's 215-test offline suite PASS is prior-SHA evidence only; it was not rerun in Session 36.
- No app build, live route pagination crawl, complete notice/attachment audit, reader runtime, DB/schema, security, deployment or production test was run.
- Structural identity review is not full legal identity adjudication of all 268 canonical authorities. The 186 unmatched B1 primary observations remain a separate population.

## 6. Control decisions and status

- All six Session 36 rows record `canonical_or_assignment_change=NONE`.
- No host, alias, source URL, public label, assignment, route promotion, reader, application, database, security, deployment or production changes.
- GBDA current domain is blocked pending authority confirmation; CEO portal employer/recruitment role remains unresolved; JDA current notice is planning, not recruitment; High Court district route remains multi-employer/pagination-qualified; WBPHIDCL route lifecycle is not fully audited.
- Original 13 family + 2 listing dispute IDs/definitions/source values remain unrecovered; R-001/R-002 BLOCKED.
- R-003 remains OPEN / NOT ADJUDICATED. G-02 and CF-M5-07 remain FAIL/OPEN.
- B2: IN_PROGRESS / NOT ACCEPTED. M5: NOT ACCEPTED. B3: NOT READY / NOT STARTED. M6: CLOSED.

## 7. Next senior actions

1. Adjudicate the remaining ten non-corpus rows; prioritize SRMUJ, judiciary/commission role classification and remaining Development Authority hostless records.
2. Escalate GBDA domain/content conflict to UDMA/GBDA and obtain an authoritative ownership/recovery statement.
3. Complete MSC notice-level authority/post attribution for the development authorities; do not infer direct vacancy feeds.
4. Audit all pages and lifecycle links for the High Court District Judiciary index and WBPHIDCL recruitment archive.
5. Continue the separate 19 family and 44 route row-level adjudications and historical 13+2 recovery.
6. Keep all owner-approval boundaries and B2 acceptance gates intact.

No junior work was assigned. No B3 work was started.
