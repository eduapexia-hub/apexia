# Senior Session 32 — Independent review of Session 31 route captures

- **Date/timezone:** 28 November 2026, Asia/Kolkata
- **Role:** Senior lead developer / project controller / evidence reviewer
- **Task/milestone:** M5 B2 continuation — independent review of nine Session 31 P4 route captures
- **Owner authorization:** Continue B2 only; senior-only; no junior execution; no B3 or M6.
- **Repository:** eduapexia-hub/apexia
- **Branch:** senior/m5-b2-identity-reconciliation-2026-11-27
- **Verified starting SHA:** 62782ad6c404df7baf7a156314470c290d17f25a
- **Ending evidence/control checkpoint SHA:** `f754a5706da380b83a634e291c13a3cb3e37df56` (verified PR #10 head after the evidence addendum, B2 README, archive index, CURRENT_STATE, SESSION_LOG and EVIDENCE_INDEX updates; this report's final receipt update follows).
- **PR #10:** open, draft, unmerged; base jobs/m5-primary-recovery.

## 1. Scope and continuity

Continued directly from Senior Session 31. Read the Session Reports archive README, Session 31 report, B2 evidence README, CURRENT_STATE, SESSION_LOG, WORK_REGISTER, EVIDENCE_INDEX, ACCEPTANCE_GATES and the row-level Session 31 route capture addendum. Confirmed PR #10 head matched the B2 branch at starting SHA.

The assigned work was independent review of all nine Session 31 route bodies, including embedded links and public route boundaries. This session does not start B3 and does not alter canonical or runtime data.

## 2. Evidence inspected

Inspected all nine preserved HTTP 200 HTML bodies and their embedded anchor targets under `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/route-captures/run-46057763348/`. Re-read the corresponding nine rows in `B2_ROW_LEVEL_ROUTE_CAPTURE_ADJUDICATION_SESSION31.csv`. Independently checked the official public pages and route variants listed in `B2_SESSION32_ROUTE_REVIEW.md` on 2026-11-28.

The nine record IDs are M5-FA-017, 035, 040, 046, 055, 057, 058, 059 and 062. Original captured response bytes were not modified. No robots-skipped route was retried or bypassed.

## 3. Principal findings

- **M5-FA-017 / ICDS Paschim Bardhaman:** page and registration endpoint explicitly state trial mode and that submitted applications are testing only. Not an operational recruitment source.
- **M5-FA-035 / SUDA:** official employment notice page confirmed; captured HTML contains 13 employment-PDF links. Public list's last dates are through 10-Apr-2026, so no current open vacancy was established at review date. Strong listing-profile candidate, not a live vacancy claim.
- **M5-FA-040 / WBFDCL:** captured notification page contains four 2024 GI/honey product notices. Non-recruitment corporate-notice route.
- **M5-FA-046 / Irrigation & Waterways:** recruitment-rules reference page only, with placeholder/dummy content. Vendor-host relationship remains qualified; no vacancy list.
- **M5-FA-055 / WBSETCL:** current official career listing confirmed. REC/2026/04 dated 25-Nov-2026 is live at review date, with five post types and online registration deadline 15-Dec-2026. The P4 route uses `www.wbsetcl.in`; canonical row host is apex `wbsetcl.in`. No host alias promotion.
- **M5-FA-057 / WBSIDCL:** captured P4 Notice/Circular route is mixed tender/administrative content with three pages (start=0/10/20 inferred from observed controls); a separate first-party Recruitment route exists and carries an October 2026 contractual engagement notice whose 04-Nov-2026 deadline had passed. Do not silently replace the P4 route.
- **M5-FA-058 / WBSTCB:** captured audited-financial-results route is non-recruitment. Separate bank Notices page contains a 2024 Cooperative Intern notice, not a current vacancy.
- **M5-FA-059 / WBTDCC:** mixed notice board includes historic recruitment notices, a final merit list and an explicit cancellation of a contractual Junior Engineer engagement. No current open vacancy established.
- **M5-FA-062 / WBSSC:** recruitment landing/cycle-notice profile confirmed. Current and old site routes are explicitly split for 2nd SLST(AT), 2025; preserve cycle and host distinctions.

Detailed source-by-source findings, official URLs, exact dispositions and next evidence actions are in `B2_SESSION32_ROUTE_REVIEW.md`.

## 4. Decisions and non-decisions

**Evidence-level dispositions:** three recruitment/employment route profiles (SUDA, WBSETCL, WBSSC), one distinct additional recruitment-route lead (WBSIDCL Recruitment, not the captured P4 route), one mixed notice board with historic recruitment records (WBTDCC), and four non-recruitment/reference/trial cases (ICDS trial, WBFDCL, IWD rules, WBSTCB audited results).

These are not reader acceptance decisions. No route was promoted, no canonical host or alias was changed, no assignment or reader-family value was changed, and no current vacancy was inferred where deadlines had passed or cancellation was shown.

## 5. Pagination and completeness

- WBSIDCL Notice/Circular exposes three pages; pages 2 and 3 were opened as independent official pages, but the entire set was not reconciled item-by-item and no completeness claim is made.
- SUDA's captured employment page exposes an archive link; its full attachment set and archive relationship remain to be inspected.
- WBSETCL, WBSSC and WBTDCC require cycle/notice lifecycle and completeness checks before a reader contract can be accepted.
- No route-wide crawl, pagination extraction, PDF download/parse, application submission or reader runtime test was performed.

## 6. Changes and validation

Created an evidence-only route review addendum and this Session 32 report; updated continuity records (B2 evidence README, session archive index, CURRENT_STATE, SESSION_LOG, EVIDENCE_INDEX and WORK_REGISTER). No application code, canonical data, P4 assignment, route config, reader/parser, database/schema/migration, security, deployment or production changes.

No automated test suite or workflow was run in this documentation/evidence review session. Session 31's 215 offline tests and exact-SHA validation remain historical evidence for its candidate SHA, not a fresh Session 32 test result.

## 7. Remaining B2 work and next action

1. Inspect the SUDA linked PDFs and archive boundary.
2. Inspect WBSETCL REC/2026/04 PDF/application endpoint and pagination/host alias evidence.
3. Reconcile WBSSC current/old cycle-specific route boundaries.
4. Inspect WBSIDCL's distinct Recruitment route and the three-page Notice/Circular population separately.
5. Review WBTDCC historical recruitment attachments and cancellation lifecycle.
6. Continue 268-row identity adjudication, 40 remaining non-corpus records and 186 primary B1 candidate dispositions as separate populations.
7. Continue historical 13+2 provenance recovery; R-001/R-002 remain blocked until original row-level artifacts or an explicitly approved replacement method exists.
8. Re-run exact-candidate validation only after the final B2 evidence and control updates.

**Ending disposition:** B2 IN_PROGRESS / NOT ACCEPTED; G-02 / CF-M5-07 FAIL / OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## 8. Handover

Start the next senior session from the ending SHA recorded after this report is committed. Read this report and `B2_SESSION32_ROUTE_REVIEW.md`. Preserve all original capture files. Continue only the enumerated B2 evidence actions; do not promote routes or readers from this review alone.


## Supplemental notice-link verification — Session 32 continuation

After the initial nine-route review, inspected the WBSETCL REC/2026/04 14-page PDF, SUDA Balurghat and Kamarhati notice PDFs, WBSIDCL engagement PDF, WBSSC old-site category-wise requisition PDF, and the WBTDCC cancellation attachment mapping. Details are in `B2_SESSION32_NOTICE_LINK_FOLLOWUP.md`.

- WBSETCL REC/2026/04 is a current 202-vacancy notice across five posts, dated 25-Nov-2026, with deadline 15-Dec-2026. The Digialm application destination returned HTTP 403 to the review tool; no application flow was tested.
- SUDA's two inspected PDFs confirm actual municipal employer-issued notices (Balurghat, one post, deadline 10-Apr-2026; Kamarhati, one post, walk-in 23-Feb-2026). SUDA's page footer says updated 21-Nov-2026 but its listed deadlines end 10-Apr-2026; no live vacancy claim.
- WBSIDCL's separate recruitment notice is for retired government officers and its 04-Nov-2026 deadline has passed.
- WBSSC old-site attachment is WBBSE category-wise requisition data for the 2025 IX-X Assistant Teacher cycle, not a new vacancy notice.
- WBTDCC first-party notice board marks the Junior Engineer engagement cancelled; linked cancellation PDF was not retrievable, so the board row and preserved HTML mapping are the evidence basis.

No route/reader promotion, canonical/assignment changes, application interaction or production operation. Session 32 remains evidence-only; no tests run.


## Supplemental non-corpus university identity batch — Session 32 continuation

Reviewed six additional non-corpus university rows: Jadavpur University, University of Calcutta, University of Burdwan, University of Kalyani, University of North Bengal and Presidency University. Added `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION32.csv` and `B2_SESSION32_NONCORPUS_UNIVERSITY_IDENTITY_REVIEW.md`.

Cumulative evidence-reviewed non-corpus rows are now 20/54 (14 from Session 31 plus six from this batch); 34 remain open. Key findings: Jadavpur's current first-party `jadavpuruniversity.in` versus WBSCHE/WBHED directory domains remains a domain-transition conflict; Kalyani's dedicated recruitment page exposes eight pages and structured status/expiry/download fields; NBU has a distinct university-maintained recruitment subdomain with category filters but unverified data completeness; Presidency's announcement route contains current recruitment advertisements; Calcutta and Burdwan identities/hosts are evidenced but dedicated recruitment routes remain unverified.

No canonical host/source URL, alias, assignment, route or reader value was changed. The 54-row B0 crosswalk and Session 31 register remain unchanged. No automated tests were run for this research-only batch.


## Session 32 structural validation receipt

A quote-aware CSV parse of the Session 31 and Session 32 non-corpus identity addenda confirmed 14 + 6 = 20 rows, 20 unique slugs, and no overlap. The original 54-row B0 crosswalk remains at 54 rows; 34 records remain unreviewed. All six Session 32 rows explicitly carry `canonical_or_assignment_change=NONE`. The B2 WORK_REGISTER row remains `IN_PROGRESS` and records 20/54 reviewed. This is a focused structural check, not an automated test suite or full B2 CSV validator. No CI/workflow or M5 test suite was run in Session 32.
