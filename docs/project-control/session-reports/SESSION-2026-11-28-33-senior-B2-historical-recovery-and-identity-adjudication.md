# Senior Session 33 — historical dispute recovery and identity adjudication

- **Date:** 2026-11-28 (Asia/Kolkata)
- **Role:** Senior developer / B2 owner
- **Milestone:** M5 — B2 only
- **Repository:** eduapexia-hub/apexia
- **Branch:** senior/m5-b2-identity-reconciliation-2026-11-27
- **Starting SHA:** 5bb1ef745c67ba6534d859cac9e3c77feaae16e8
- **Evidence checkpoint SHA before report/control archive updates:** e134be8942ede586b9c61e81adf616d79995dc1f
- **Post-report evidence-source hygiene correction:** b5e74fc18fcae735d363a1d0e84ba938376476ba (removed two unverified URL pointers from the Session 33 identity CSV; retained directly inspected first-party URLs only).
- **PR:** #10 — https://github.com/eduapexia-hub/apexia/pull/10 (rechecked open, draft, unmerged)
- **Scope boundary:** continue the existing B2 branch; no new branch, merge, B3 start, junior assignment or production/runtime change.

## 1. User request

Continue development, prioritizing historical dispute recovery and the work beyond it.

## 2. Historical 13+2 recovery — result and boundary

The original row-level source artifacts for the historical 13 family disputes and 2 listing disputes remain unrecovered. The preserved B0 package still supports only the aggregate checkpoint:

- 13 family disagreements: 8 marked AGENT_DECISION and 5 OPEN.
- 2 P4-versus-DB listing URL disagreements: both marked AGENT_DECISION.
- The original row IDs, compared values, source pointers and per-row decision rationale are not present in the inspected recovery evidence.
- The 19 legacy-parser/M5-family differences and 44 route-literal differences remain separate populations. No synthetic IDs, one-to-one mappings or replacement decisions were inferred.

A deeper read-only archive scanner and isolated workflow files were added under scripts/b2_historical_deep_scan.py and .github/workflows/. The scan's execution result and generated report were not available for independent verification at this report freeze. Therefore this tooling is **not counted as a completed archive scan or as new 13+2 recovery evidence**. R-001 and R-002 remain BLOCKED pending the original row-level register or an explicit owner-approved replacement scope.

## 3. Six additional non-corpus identity adjudications

Added B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION33.csv with six source-first records. Combined with Session 31's 14 and Session 32's 6:

- 26 of 54 non-corpus records have now received row-level source evidence review.
- 28 of 54 remain open.
- Quote-aware structural validation: 14 + 6 + 6 = 26 rows; 26 unique IDs; no cross-batch overlap; all six Session 33 rows have 13 columns; 54-row crosswalk retained; no canonical/assignment changes.

### 3.1 Harichand Guruchand University

- Current first-party site is harichandguruchanduniversity.ac.in. It identifies the university, contact details and 2026 notices; a first-party admission document cites the Harichand Guruchand University Act, 2018.
- The West Bengal Higher Education directory still lists harichandguruchanduniversity.com. Direct open on 28-Nov-2026 redirected to platypuskitchen.com and rendered unrelated commercial/gambling content. This is recorded as an off-domain redirect observation, not a fraud finding and not an alias.
- The .ac.in homepage exposes General Notice and other notice categories, but no Recruitment-labelled route was established in the inspected navigation.
- Disposition: retain the .ac.in first-party host candidate; preserve the stale .com directory pointer as unresolved/off-domain redirect evidence; no host promotion or recruitment-route acceptance.

Sources:
- https://www.harichandguruchanduniversity.ac.in/
- https://banglaruchchashiksha.wb.gov.in/university_campuses
- https://www.harichandguruchanduniversity.ac.in/Pdf/Admission/Admission%20advertisement%20HGU%202024-26.pdf

### 3.2 Hindi University

- First-party host and recruitment archive: https://www.hindiuniv.ac.in/category/recruitment/
- The 09-Sep-2026 Employment Notification sought retired officers for Deputy Registrar and Development Officer roles; the last application date was 15-Sep-2026.
- July 2026 notices covered Office Executive (contractual), Registrar/OSD Examinations and May 2026 Finance Officer engagement; their observed application/interview windows have expired.
- A 05-Nov-2026 notice titled Withdrawn the engagement of Registrar appears on the general notice feed, but its exact relationship to the July Registrar notice was not established.
- Disposition: recruitment category confirmed; classify each post, deadline and withdrawal/cancellation separately; no current vacancy inferred.

Sources:
- https://www.hindiuniv.ac.in/category/recruitment/
- https://www.hindiuniv.ac.in/wp-content/uploads/2026/09/Employment-Notification-.pdf
- https://www.hindiuniv.ac.in/wp-content/uploads/2026/07/Engagement-Office-Executive-Contractual.pdf
- https://www.hindiuniv.ac.in/wp-content/uploads/2026/07/Recruitment-officer-Registrar_OSD-Examinations.pdf
- https://www.hindiuniv.ac.in/wp-content/uploads/2026/05/Recruitment-Finance-officer-27.06.2026.pdf

### 3.3 Mahatma Gandhi University, Purba Medinipur

- First-party host and recruitment page: https://www.mguwb.ac.in/ and https://www.mguwb.ac.in/news/recruitments
- The About University page states establishment under the Purba Medinipur University Act 2017 and 2018 amendment.
- WBHED lists mguwb.org.in. The current .ac.in Recruitments page links to mguwb.org.in/achievement; that linked page carries the same university identity/contact details. This proves a first-party linked content route, not a redirect or blanket host alias.
- The 2026 recruitment list includes 27-Aug interview rescheduling, 21-Aug contractual re-employment walk-ins and July guest-faculty reschedule/postponement notices. All observed interview dates are past on 28-Nov-2026.
- Disposition: preserve .ac.in as current primary-host candidate and .org.in as a first-party-linked achievement content route; do not collapse the hosts without redirect/ownership evidence.

Sources:
- https://www.mguwb.ac.in/about-university/about-university
- https://www.mguwb.ac.in/news/recruitments
- https://www.mguwb.org.in/achievement
- https://banglaruchchashiksha.wb.gov.in/university_campuses

### 3.4 Murshidabad University / Murshidabad Maharaja Krishnanath University

- First-party host and notice route: https://msduniv.ac.in/General-notice.aspx
- WBHED lists Murshidabad Maharaja Krishnanath University with msduniv.ac.in; WBSCHE separately lists Murshidabad University with murshidabaduniversity.ac.in. The name identity is supported, but redirect/alias status between the two hosts remains unresolved.
- Registrar notification MU(R)/21/D/1230/26, dated 19-Nov-2026, identifies Murshidabad Maharaja Krishnanath University, Berhampore, and invites Guest Teachers for Bengali, Sociology and Political Science. Walk-in dates are 30-Nov, 01-Dec and 14-Dec-2026.
- This provides fresh first-party evidence that msduniv.ac.in belongs to Murshidabad University and that General-notice.aspx is a recruitment-notice route, not MAKAUT.
- Updated CONFLICT-001 and the independent conflict register with this evidence. M5-FA-023 remains owner-approval gated; no canonical or assignment change.

Sources:
- https://msduniv.ac.in/General-notice.aspx
- https://msduniv.ac.in/Notice/b16d99fa83ea42968f193cb2479a6efc.pdf
- https://banglaruchchashiksha.wb.gov.in/university_campuses
- https://wbsche.wb.gov.in/universities
- https://makautwb.ac.in/

### 3.5 Netaji Subhas Open University

- First-party identity, Act and host evidence: https://www.wbnsou.ac.in/ and official UGC disclosure dated 21-May-2026 citing West Bengal Act XIX of 1997.
- Dedicated 2026 recruitment page: https://www.wbnsou.ac.in/recruitments/recruitments_2026.shtml
- Three 2026 rows observed: 04-Aug Project Assistant advertisement under an AAOU-CRP international project; 22-Jul Project Assistant selection notice; 24-Apr Project Assistant advertisement with 15-May application deadline.
- These are project/research appointments, not substantive faculty/general staff recruitment. The route is confirmed; the 2026 items are historical/expired as of review date. Year-selector and full archive completeness remain open.

Sources:
- https://www.wbnsou.ac.in/recruitments/recruitments_2026.shtml
- https://www.wbnsou.ac.in/UGC_Disclosure/CERTIFICATION_FORM_.pdf
- https://banglaruchchashiksha.wb.gov.in/university_campuses

### 3.6 Rabindra Bharati University

- First-party recruitment route: https://www.rbu.ac.in/home/requitmentall
- The route lists 2026 temporary engagements (Theatre Repertory, Coaches, Museum Trainees, Technical Assistants) and a 14-Jan-2026 Deputy Registrar notice with 16-Feb-2026 deadline.
- Two Registrar press releases dated 06-Nov-2026 record cancellation of pending teaching recruitment notifications from 2015-2019 and the 12-Feb-2020 non-teaching recruitment notification.
- Disposition: route confirmed, but the reader must preserve the distinct notice lifecycles and cancellations; no vacancy inferred from the mixed archive.

Sources:
- https://www.rbu.ac.in/home/requitmentall
- https://rbu.ac.in/upload/220c0f23a2e34882819c19e184ca4d45.pdf
- https://rbu.ac.in/upload/4068bcdfcbd3379812d7ea65bc76658f.pdf
- https://rbu.ac.in/upload/952bb2298791f70999c88c4be35b57a3.pdf
- https://banglaruchchashiksha.wb.gov.in/university_campuses

## 4. Control and evidence updates

- Added Session 33 six-row identity CSV.
- Updated R-003: 26/54 non-corpus records reviewed; 28 remain.
- Updated B2 WORK_REGISTER row and current residual population.
- Added Session 33 evidence to CONFLICT-001 and B2_CONFLICT_REGISTER_INDEPENDENT.csv.
- Updated MGU and Murshidabad host relationship wording: MGU .org.in is first-party-linked content, not proven alias; Murshidabad .ac.in domains are separate directory observations with no proven redirect/alias.
- No canonical, host, alias, assignment, public-label, source URL, reader or route promotion.

## 5. Validation

- Quote-aware CSV parse: Session 31 = 14 rows; Session 32 = 6 rows; Session 33 = 6 rows.
- Combined: 26 rows, 26 unique stable IDs, zero overlap.
- Session 33: six rows, 13 columns each, no unterminated CSV quote.
- Original 54-row non-corpus crosswalk remains intact; 28 rows remain unreviewed.
- The B2 structural/canonical population remains unchanged.
- No full M5 offline test suite, app build, reader runtime, database, deployment or production checks were run in Session 33.
- No automated archive-scan result was available for independent verification; no claim is made that the 13+2 originals were recovered.

## 6. Decisions and unresolved owner approvals

- No inferred historical dispute IDs or replacement row mappings.
- No canonical, alias, source URL, route, reader, family, assignment or public-label changes.
- M5-FA-023 remains a high-confidence evidence-level identity mismatch with canonical correction gated by explicit owner approval.
- The .com/.ac.in HGU relationship, MGU .org.in/.ac.in alias status and Murshidabad .ac.in dual-host relationship remain unproven.
- Reader route acceptance remains separate from host identity and recruitment-notice presence.

## 7. Next actions

1. Recover original 13 family + 2 listing row-level registers from owner/source archives or obtain explicit owner-approved replacement scope; do not synthesize IDs.
2. Inspect the deeper archive scanner execution if/when a verified Actions result is available; treat any output as discovery until original row identity/source provenance is established.
3. Continue the remaining 28 non-corpus identity rows.
4. Resolve MGU, HGU, Murshidabad, Jadavpur and other qualified host/domain relationships with redirects, registrar confirmation or explicit government links.
5. Inspect Kalyani's eight recruitment pages, NBU's custom recruitment data/pagination, Jadavpur's domain transition and Presidency's announcement attachments.
6. Continue 19 family / 44 route / 7 public-label row-level reconciliation and 24 alias/shared-host relationships.
7. Complete full B2 audit and gates before any seal/acceptance. B3 remains NOT READY / NOT STARTED.

## 8. Final disposition

**B2 remains IN_PROGRESS / NOT ACCEPTED.** G-02 / CF-M5-07 remain FAIL / OPEN. M5 remains NOT ACCEPTED. B3 remains NOT READY / NOT STARTED. M6 remains CLOSED. PR #10 remains draft and unmerged. No junior work or production changes.


## Post-report update — verified archive scan follow-through (2026-11-28)

The deep archive scan completed successfully in GitHub Actions run 46063052170 after this report was first committed. It scanned three archive layers (B0_Historical_Recovery_Package.zip, AB0.zip and BB0.zip), enumerated 33 candidate artifact/member paths, produced 403 matching lines and recorded zero scan errors. The full output is B2_SESSION33_HISTORICAL_DEEP_SCAN.md, including archive sizes and SHA-256 hashes.

The scan confirms that the original family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json artifacts are absent from the scanned archives. The preserved WAVE_STATE aggregate remains the only source for the 13 family + 2 listing counts; the original row-level IDs, compared values and provenance were not recovered.

A separate B0 lead was found in AB0.zip!/src/lib/jobs/b0/HANDOFF.md lines 206-207: it refers to a WBSSC Group-D dispute documented in wbssc-group-d.revisionNote. The referenced note itself is absent from the scanned archive members and exact-path checks in selected B0/B2 branches did not recover it. The handoff places this issue under B0 registry/B1 preparation; it is not established as one of the 13 M5 family disagreements and is not mapped to the 13+2 population.

This scan is discovery evidence only. R-001/R-002 remain BLOCKED; no replacement IDs or mappings are inferred.
