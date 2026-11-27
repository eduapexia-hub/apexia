# Senior Session 34 — historical scan follow-through and UDMA identity adjudication

- **Date:** 2026-11-28 (Asia/Kolkata)
- **Role:** Senior developer / B2 owner
- **Milestone:** M5 — B2 only
- **Repository:** eduapexia-hub/apexia
- **Branch:** senior/m5-b2-identity-reconciliation-2026-11-27
- **PR:** #10 — open, draft, unmerged
- **Scope boundary:** continue the existing B2 branch; no new branch, merge, B3 start, junior assignment or production/runtime change.

## 1. Historical archive scan — verified execution

The read-only deep archive scanner ran successfully in GitHub Actions workflow run 46063052170:

- 3 archive layers scanned:
  - B0_Historical_Recovery_Package.zip — 97 entries, 2,646,908 bytes, SHA-256 5656b273a6235b5cefa41996faf41b3d03800551b89f247896b69e44a1084ed2
  - AB0.zip — 74 entries, 346,066 bytes, SHA-256 9d1f5044b19be382688c112f2de3eff71d871f1af2a9616b06a6522c3bfe0be3
  - BB0.zip — 99 entries, 856,269 bytes, SHA-256 598ceae0e363a9cd8e8d2c15db152646871338540014345edb88fa52493bd22
- 33 candidate artifact/member paths.
- 403 matching lines.
- 0 scan errors.
- Full evidence output: B2_SESSION33_HISTORICAL_DEEP_SCAN.md.

### 1.1 What the scan did recover

- The B0 package contains B0_214_Parser_Recovery_Evidence.xlsx, including a 214 exact-host join, a P4 145 snapshot and a later 62-row reconstructed M5 assignment sheet. The 214-row historic register is evidence of a coarse historic parser assignment, not a modern detailed family crosswalk.
- The historic parser labels in the handoff are only custom, nic and s3waas. The handoff explicitly warns not to silently equate them with later detailed P4/M5 family labels.
- WAVE_STATE.md repeats the 13 family + 2 listing disagreement aggregate: 8 AGENT_DECISION, 5 OPEN and 2 listing AGENT_DECISION.
- The prior recovery evidence bible's Recovery Ledger explicitly marks family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json as NOT FOUND. The deep scan found no such original row-level artifact in the three archives.

### 1.2 New lead: WBSSC Group-D revision note reference

AB0.zip!/src/lib/jobs/b0/HANDOFF.md lines 206-207 refer to a WBSSC Group-D dispute documented in wbssc-group-d.revisionNote and a separate wbcs-exe.revisionNote for WBCS-2025.

- The revision-note file itself was not present among the scanned archive members.
- Exact-path checks in the current B2 branch, jobs/m5-primary-recovery, main and selected B0/B2 history branches did not recover the referenced note.
- The handoff places this under B0 registry/B1 preparation. It is **not established as one of the original 13 M5 family disagreements**, and it is not mapped to any of the 13+2 records.
- Preserve as an independent B0 historical recovery lead. Do not infer its row ID, decision, or relation to the 13+2 population.

### 1.3 Historical dispute disposition

The original 13 family and 2 listing row-level IDs, definitions, compared values, source pointers and decision rationale remain unrecovered. R-001/R-002 remain BLOCKED. No synthetic IDs or replacement mapping is authorized. The 19 family-taxonomy and 44 route-literal differences remain separate populations.

## 2. Six additional source-first identity adjudications

Added B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION34.csv. Cumulative source-first review is now **32/54** non-corpus records; **22 remain open**.

### 2.1 Asansol Durgapur Development Authority (ADDA)

- UDMA's official Development Authority roster lists ADDA in Paschim Bardhaman with CEO/contact details; addaonline.in identifies the same Authority and matching contacts.
- The site has active tenders and public notices. A first-party notification dated 13-Apr-2025, Memo ADDA/DGP/ESTT/11021(99)/30/2025/495, invited walk-in interviews for two Junior Assistant Planners on contractual basis on 30-Apr-2025; this is expired.
- No current dedicated recruitment feed was established. The site also rendered unrelated Dutch casino/SEO text in the page body near an iframe. Record as a content-integrity warning, not a fraud finding; do not promote the site as a clean recruitment source without owner review.
- The UDMA order 230/MA/O/C-4/1A-24/2012 dated 13-Jun-2016 authorizes Municipal Service Commission selection of personnel for all Development Authorities under UDMA. Apply this shared route only within the relevant statutory/notice scope.

Sources:
- https://udma.wb.gov.in/Main/development_authorites
- https://udma.wb.gov.in/public/circular
- https://addaonline.in/
- https://addaonline.in/public-notices/
- https://addaonline.in/wp-content/uploads/2025/04/JrAsstPlanner.pdf

### 2.2 Bakreswar Development Authority

- UDMA's official roster lists Bakreswar Development Authority in Birbhum and its CEO/EO contact.
- The UDMA circular archive lists its creation notification dated 01-Jun-2016.
- No individual authority website or recruitment feed was evidenced.
- The shared Municipal Service Commission route is supported by UDMA order 230/MA/O/C-4/1A-24/2012 dated 13-Jun-2016, for eligible DA personnel selection.

Sources:
- https://udma.wb.gov.in/Main/development_authorites
- https://udma.wb.gov.in/public/circular
- https://udma.wb.gov.in/history
- https://udma.wb.gov.in/page/eodbcms/eodb_ludcp

### 2.3 Birsingha Development Authority

- UDMA's roster lists Birsingha Development Authority in Paschim Medinipur.
- UDMA administrative-approval records dated 08-Jul-2026 list multiple Birsingha schemes; the fund-release page contains a 20-Aug-2026 release in favour of BSDA. These records establish current authority activity.
- No individual authority host or recruitment feed was evidenced. The shared MSC route applies to eligible DA personnel selection.

Sources:
- https://udma.wb.gov.in/Main/development_authorites
- https://udma.wb.gov.in/administrative_approval
- https://udma.wb.gov.in/fund_release
- https://udma.wb.gov.in/public/circular
- https://udma.wb.gov.in/history

### 2.4 Burdwan Development Authority

- bdaburdwan.org identifies Burdwan Development Authority, Government of West Bengal, as a statutory authority under WB Act XIII of 1979, formed in 2002. Its phone/email match the UDMA roster.
- A dedicated first-party Recruitment page exists and is labelled Career & Recruitment Opportunities, but the fetched page renders Loading... with no rows.
- Route identity is established; content completeness, pagination, API behaviour and lifecycle remain unverified. Preserve the BDA-local route as distinct from the shared MSC route.

Sources:
- https://bdaburdwan.org/about/bda-glance
- https://bdaburdwan.org/citizen-interface/recruitment
- https://udma.wb.gov.in/Main/development_authorites
- https://udma.wb.gov.in/public/circular

### 2.5 Chandannagore Municipal Corporation

- The first-party site identifies Chandernagore Municipal Corporation and exposes a Notice/Circulars page.
- Notice 1B/IN/2025/10 dated 11-Jun-2025 invited applications for seven purely temporary contractual teachers at Chandernagore Sri Aurobindo Vidyamandir: English 2, Physics 2, Statistics 1, Mathematics 1 and Hindi 1.
- Applications were offline from 12-Jun to 30-Jun-2025; selection was interview and class demonstration. The notice is expired and school-specific, not an open general Corporation staff feed.
- Preserve the Chandannagore/Chandernagore spelling variant; do not infer an alternate host or current vacancy.

Sources:
- https://www.chandernagoremunicipalcorporation.org.in/index.php
- https://www.chandernagoremunicipalcorporation.org.in/notice.php
- https://www.chandernagoremunicipalcorporation.org.in/Employment%20notice.pdf

### 2.6 Changra Bandha Development Authority

- UDMA's official roster lists Changra Bandha Development Authority in Cooch Behar; the UDMA LUDCP authority list spells it Changrabandha.
- This is a spelling variant supported by official UDMA pages, not evidence of a second authority.
- No individual host or recruitment feed was evidenced. Eligible DA recruitment is supported through the shared MSC route.
- The UDMA roster page footer says last updated 10-Oct-2025; treat it as official roster evidence, not proof that each listed officer remains current on 28-Nov-2026.

Sources:
- https://udma.wb.gov.in/Main/development_authorites
- https://udma.wb.gov.in/page/eodbcms/eodb_ludcp
- https://udma.wb.gov.in/public/circular
- https://udma.wb.gov.in/history

## 3. Validation

- Session 31: 14 rows; Session 32: 6; Session 33: 6; Session 34: 6.
- Combined non-corpus rows: 32 unique IDs; zero cross-batch overlap.
- Original 54-row crosswalk remains intact; 22 rows remain open.
- Session 34 CSV: six rows, 13 columns each, no unterminated quote.
- No canonical/assignment changes in any Session 34 row.
- The archive scanner completed successfully with 0 errors; its result is discovery evidence only, not original 13+2 row recovery.
- No full M5 offline test suite, app build, reader runtime, database, deployment or production checks were run in Session 34.

## 4. Control updates

- Added Session 34 six-row identity CSV.
- Updated R-003 and WORK_REGISTER: 32/54 non-corpus records reviewed, 22 remain.
- Added the deep archive scan report to the B2 evidence trail.
- No canonical, host, alias, assignment, public-label, source URL, reader, application, database, security, deployment or production changes.

## 5. Final disposition

**B2 remains IN_PROGRESS / NOT ACCEPTED.** G-02 / CF-M5-07 remain FAIL / OPEN. M5 remains NOT ACCEPTED. B3 remains NOT READY / NOT STARTED. M6 remains CLOSED. PR #10 remains draft and unmerged. No junior work or production changes.
