## 2026-11-28 — Senior Session 50: B2 branch authority and continuity cleanup

- Verified PR #10 is not a branch: its head is `senior/m5-b2-identity-reconciliation-2026-11-27`; its base is `jobs/m5-primary-recovery`; state OPEN / DRAFT / UNMERGED.
- Verified the separate `senior/b2-identity-reconciliation-2026-11-27` branch is the original B2 checkpoint. Both senior branches share merge base `271595d05963fc1414fd3edf3afd3d057475b30e`, but diverged; comparison shows 728 active-branch commits and 18 predecessor-only commits.
- Complete recursive tree comparison: 2,981 predecessor blobs and 3,328 active blobs; 11 predecessor files are absent at the same paths, four have byte-identical renamed counterparts and seven have no byte-identical counterpart elsewhere. Predecessor retained for evidence provenance; no wholesale merge or deletion.
- Established one active B2 branch and one active PR. The old branch is historical-only. Created `BRANCH_AUTHORITY.md` and synchronized README, CURRENT_STATE, SESSION_LOG, session-report index and B2 evidence README; predecessor B2 README is marked historical-only.
- No canonical/application/reader/DB/security/Cloudflare/deployment changes; no branch deletion, force update, PR retargeting or merge.
- B2 remains IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.

## 2026-11-28 — Senior Session 48: 54-row non-corpus source-review coverage reconciliation (B2 only)

- Starting branch checkpoint after Session 47 control update: `fd797f6c67d38f7a29a4e7e72b7fb7c25b4c9a36`; PR #10 remains open/draft/unmerged.
- Independently unioned Sessions 31–37 row-level non-corpus identity review files and matched all 54 unique review keys to the 54-row canonical non-corpus crosswalk. 53 exact canonical slug matches plus one documented Session 35 map from `kalyani-university` to `university-of-kalyani`; 54/54 canonical rows covered, zero remaining unreviewed. All row-level records retain `canonical_or_assignment_change=NONE`.
- Added `B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv`; updated 54-row crosswalk dispositions to point to this coverage matrix.
- Reconciled residuals: R-003 remains NOT_ADJUDICATED for the 268-authority population, but the stale “10 non-corpus rows remain” action is removed; R-005 is SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS; R-010/R-011 remain OPEN; R-022 PARTIALLY_VERIFIED. Explicitly preserved that 54/54 source-review coverage is not legal identity closure or 54 standalone/current feeds.
- GitHub Actions [run 46123252863](https://github.com/eduapexia-hub/apexia/actions/runs/46123252863) PASS on candidate SHA `2edc8d7fbdfd2b03a1baaef072b6e646f0c0132b`: 258 M5 tests + 6 Session48 + 3 Session47 + 4 Session46 + 5 Session45 targeted tests PASS; B2 CSV/final integrity PASS.
- No canonical/assignment changes; no application/reader production dispatch, DB/schema/migration, security, Cloudflare or deployment changes.
- B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 blocked; R-003 not adjudicated for all 268; R-005 bounded review complete with qualifications; R-010/R-011 open; R-022 partial; G-02 FAIL; CF-M5-07 OPEN; M5 not accepted; B3 not started; M6 closed.

## 2026-11-28 — Senior Session 47: Bankura pagination and robots-204 adjudication (B2 only)

- Continued on the B2 branch after Session 46. M5-FA-003 page-1/page-2 cached fixtures independently re-read with the actual `reader_table.read_listing` parser and SHA-256 checks.
- Page 1: 122,940 bytes; 4 items; `Page - 1 of 42` (whitespace-normalised); explicit page-2 link. Page 2: 116,665 bytes; explicit EMPTY message “No notice matched this category”; no pagination controls. Page 2 is EMPTY, not UNRECOGNISED or header-only.
- Dedicated capture run 46121631461 passed six fixture/config/safety tests; robots-first request returned HTTP 204 / 0 bytes, so both page routes were skipped. No external CDN, WordPress API, route bypass, retry or canonical/assignment change.
- Added Session47 row-level CSV and three live-capture result tests. Full validation [run 46121742658](https://github.com/eduapexia-hub/apexia/actions/runs/46121742658) PASS: 252 M5 tests + 3 Session47 + 4 Session46 + 5 Session45 targeted tests; B2 CSV/final integrity and all existing bounded checks PASS.
- Pagination completeness remains OPEN; 42-page declaration not proven complete. B2 IN_PROGRESS / NOT ACCEPTED; R-001/R-002 blocked; R-003 open; G-02 FAIL; CF-M5-07 OPEN; M5 not accepted; B3 not started; M6 closed.

## 2026-11-28 — Senior Session 46: Alipurduar route refresh and robots-204 adjudication (B2 only)

- Continued on the B2 branch after Session 45; starting SHA `d67d59a6690143cc89510089c8735c13238059f1`; PR #10 remains draft/open/unmerged.
- M5-FA-001 prior evidence conflicted: P4 sample count=5 vs later empty cached snapshot. Added a strict robots-first capture using existing CaptureRunner; two runs 46120750543 and 46120782701 both returned HTTP 204 / empty robots body. Route GET correctly skipped fail-closed; no route body, no external origin, no WordPress API, no retries, no bypass.
- Added one-row `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION46.csv` and four tests proving 204 is unknown/fail-closed, both captures made one request only, no route GET occurred, and 404 remains distinct.
- Added session-specific capture script/workflow and safety tests. Updated full validation workflow trigger paths and receipt serialization; updated full validation script to report Session 46 tests.
- GitHub Actions [run 46121138276](https://github.com/eduapexia-hub/apexia/actions/runs/46121138276) PASS on candidate SHA `2cdfba4ce15abdedeb850c477d20029ea2d4c311`: 243 M5 tests + 4 Session 46 tests + 5 Session 45 tests PASS; B2/final integrity and all existing bounded checks PASS.
- No canonical/assignment/family/reader/app/DB/security/deployment/production changes. M5-FA-001 current content remains unknown; no empty/retired conclusion.
- B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 blocked; R-003 open; G-02 FAIL; CF-M5-07 OPEN; M5 not accepted; B3 not started; M6 closed.

## 2026-11-28 — Senior Session 45: WBSIDCL evidence audit and CI repair (B2 only)

- Continued on `senior/m5-b2-identity-reconciliation-2026-11-27`; starting SHA after Session 44: `035112fb02a05de7d7b74b9824bec7108eab10e8`; PR #10 remains draft/open/unmerged.
- Recovered and reviewed Sessions 41–44 reports. Identified that Session 43/44 reports were not indexed and the session log/current-state records were stale; repaired the archive/control index.
- Independently checked WBSIDCL M5-FA-057: 3 pages / 28 items (10/10/8), terminal page 3, 13 route entries (12 HTTP 200, one HTTP 404), distinct root/notice-board/dedicated recruitment route roles, 4 PDF hashes and per-run extraction metadata; 2 historic recruitment notices, one closed 2026 engagement and one procurement corrigendum.
- Added five independent Session 45 evidence tests for robots-first manifest policy, same-origin route states, pagination row counts/terminal state, row-level CSV disposition, exact PDF hashes/source runs/URLs/OCR mode and extracted content/deadlines.
- Repaired validation workflow dependencies (pypdf 5.3.0, poppler-utils, tesseract-ocr), Session 44/45 path coverage and race-safe receipt push; added dedicated Session 45 workflow; updated validation script to report the targeted evidence test.
- GitHub Actions [run 46120245668](https://github.com/eduapexia-hub/apexia/actions/runs/46120245668) PASS on tested SHA `ed1fe4880f3a046e883badb1edac5b3741301a1e`: 236 full M5 tests + 5 targeted tests PASS; 20 CSVs/1,756 rows; all bounded B2 validators PASS. Validation receipt/control commit: `7a3891ff8523b24ca30e12db90c1f1d79711f069`.
- No canonical, P4 assignment, family, production reader, application, database/schema/migration, security, Cloudflare, deployment or production changes.
- B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN / NOT ADJUDICATED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.

## 2026-11-28 — Senior Session 44: WBSIDCL recruitment-route and pagination adjudication (B2 only)

- Robots-first capture run 46073053845; three notice-board pages contain 10/10/8 = 28 items; page 3 terminal. 13 route entries: 12 HTTP 200, one 404 negative route. No external origins or application submissions.
- Extracted Consultant Task Force (2025), Technical Advisor Electrical (2025), and retired-officers engagement (2026, deadline passed 04.11.2026). Correctly classified the 02.04.2025 textile-park RFP corrigendum as procurement, not recruitment.
- Added M5-FA-057 route-role addendum; general root, mixed notice board and dedicated recruitment page remain distinct; no canonical/assignment change.
- PDF extraction/provenance run 46074515160 PASS; four PDFs with exact capture-run provenance and OCR/no-OCR limitations.
- B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 blocked; R-003 open; no B3.

## 2026-11-28 — Senior Session 43: WBSSC recruitment-route and cycle adjudication (B2 only)

- Confirmed P4 `/otr/recruitment/` as official recruitment landing page, distinct from historical root/general entry. Robots-first capture run 46071108560; four same-origin routes HTTP 200; two PDFs complete; one 4,997,376-byte PDF exceeded 2 MiB cap and was not saved.
- Teacher 2nd SLST(AT) 2025 and non-teacher 1st SLST(NTS) 2025 cycles kept distinct; old-site/helpdesk external hosts not fetched; no current open vacancy inferred.
- Added M5-FA-062 row-level route disposition; no canonical/assignment change.

## 2026-11-28 — Senior Session 42: WBSETCL reader completeness (B2 only)

- Captured 18 nonempty notice rows (17 unique references and one unnumbered Director Operations advertisement); DataTables 2.0.0 client-side pagination observed; all rows in initial HTML. UI interaction and terminal-page runtime remain untested; reader candidate not production-accepted.

## 2026-11-28 — Senior Session 41: WBSETCL family evidence adjudication (B2 only)

- M5-FA-055 first-party PHP/HTML page evidence supports observed custom family and aligns with historical parser custom; P4 NIC label remains historical/unverified. No family/assignment promotion; reader candidate not accepted.

## 2026-11-28 — Senior Session 36: non-corpus identity and recruitment-route adjudication

- Continued from Session 35 on the existing B2 branch and PR #10; no new branch/PR, no junior agents, no B3/M6 work.
- Starting branch checkpoint: f3d2c9c2f1ab3d4693504801cd23fcc69a31db64. Session 36 evidence CSV added in commit 763a334d42c57149c63590bb1173ece84b838350.
- Added six source-first rows for the CEO West Bengal portal, Furfura Sharif DA, Gangasagar Bakkhali DA, Jaigaon DA, the shared Calcutta High Court District Judiciary recruitment route, and WBPHIDCL's own recruitment route.
- UDMA's 21-authority roster and authority-specific documents support identity/official contact for FSDA, GBDA and JDA. The UDMA order on recruitment through the Municipal Service Commission is a shared route subject to eligible post/statutory scope, not evidence of authority-owned vacancy pages.
- GBDA's 2024 UDMA-hosted signed letter names gbdaonline.in as its website, but a fresh 28-Nov-2026 fetch redirected to unrelated online crash-gambling promotional content. Recorded a severe domain/content-integrity conflict; no ownership-compromise conclusion and no recruitment use pending authority confirmation.
- CEO West Bengal's legacy nic.in page explicitly announces migration to ceowestbengal.wb.gov.in. Current first-party portal is electoral-services/office-notification focused; employment application role not established.
- JDA's 2026 UDMA-specific notice is a land-use planning notice, not recruitment. AMDA's old PDF contains the distinct string idaonline.co.in; it does not validate jdaonline.co.in.
- Calcutta High Court District Judiciary recruitment is a shared publishing index for multiple judgeships, not one employer/apply endpoint; first-page pagination and mixed notice lifecycle remain open.
- WBPHIDCL's first-party recruitment category and Advertisement 03/2025 written/viva progression are evidenced; no live application window established.
- All six rows record canonical_or_assignment_change=NONE. No canonical host, source URL, assignment, route, reader, application, database, security, deployment or production changes.
- Cumulative non-corpus source-first identity review: 44/54; 10 remain. This remains an evidence-review count, not full legal identity acceptance.
- B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 BLOCKED; R-003 OPEN/NOT ADJUDICATED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## 2026-11-28 — Senior Session 32: independent review of Session 31 route captures

- Continued from verified B2 branch head `62782ad6c404df7baf7a156314470c290d17f25a`; PR #10 remains open/draft/unmerged.
- Read Session Reports archive instructions, Session 31 report and current B2/project-control records. Inspected all nine preserved route HTML bodies, extracted embedded anchors and independently checked official public route variants on 2026-11-28.
- Added `B2_SESSION32_ROUTE_REVIEW.md` and the Session 32 report. Three recruitment/employment profiles confirmed (SUDA, WBSETCL, WBSSC); WBSIDCL's separate recruitment route was distinguished from its captured P4 mixed Notice/Circular route; WBTDCC retained as mixed notice/history with cancellation; ICDS trial-mode; WBFDCL/WBSTCB captured routes non-recruitment; IWD recruitment-rules reference only.
- WBSETCL REC/2026/04 current at review date (dated 25-Nov-2026, deadline 15-Dec-2026); 14-page PDF confirms five posts and 202 vacancies. Its Digialm application destination returned 403 to the review tool; no application flow was tested. SUDA PDF inspection confirms two municipal-issued notices (both closed); page footer updated 21-Nov-2026 but displayed last dates end 10-Apr-2026. WBSIDCL recruitment notice deadline 04-Nov-2026 passed; WBSSC legacy PDF is WBBSE requisition data for 2025 cycle; WBTDCC contractual JE engagement explicitly cancelled (board row evidence; attachment body inaccessible). Details: `B2_SESSION32_NOTICE_LINK_FOLLOWUP.md`.
- WBSIDCL Notice/Circular exposes three pages; no full pagination completeness claim. SUDA archive, WBSETCL www/apex relationship, WBSSC cycle split and WBTDCC lifecycle require follow-up.
- No route/reader promotion, canonical/host/alias/assignment changes, app/runtime/DB/security/deployment/production changes. No juniors. No tests run in Session 32; Session 31 validation remains historical evidence only.
- Continued source-first identity adjudication for six more non-corpus university rows (Jadavpur, Calcutta, Burdwan, Kalyani, North Bengal, Presidency). Cumulative 20/54 reviewed, 34 open. Evidence CSV and memo: `B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION32.csv`, `B2_SESSION32_NONCORPUS_UNIVERSITY_IDENTITY_REVIEW.md`. No canonical writes.
- Quote-aware structural check passed: Session 31 14 rows + Session 32 6 rows = 20 unique slugs, no overlap; 54-row crosswalk unchanged; all six new rows have `canonical_or_assignment_change=NONE`; B2 WORK_REGISTER remains IN_PROGRESS. This is not a full B2 test/CI run.
- B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.
---

## 2026-11-27 — Senior Session 24: B2 baseline and discrepancy audit

- Owner authorized B2 continuation as senior-only; no juniors; B3 not started.
- Verified development base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`; created isolated senior branch `senior/m5-b2-identity-reconciliation-2026-11-27`; opened draft PR #10 (unmerged).
- Parsed the 268 canonical records, recovered 214 historic parser rows, and 62 current P4/M5 assignment rows. Current inspected P4 readiness file is 62 hosts; the previously referenced 145-host population was not located and is not silently assumed.
- Exact structural comparison: historic 214/214 join and equality on host/name/entry vs source_url/lifecycle status; assignment 62/62 join, 62/62 host match canonical and historic.
- Recorded 19 literal historic-parser/M5-family differences; 44 literal historic-entry/P4 listing route deltas (43 after simple normalization); seven public-label differences; 50 hostless and 42 source_url-less canonical rows.
- Added B2 canonical 268 structural audit, enriched 62 assignment crosswalk, 70-row discrepancy register (19 +44 +7), and B2 README with source population, caveats and next actions.
- B1 alias register and official source references used as leads; label and route dispositions remain evidence-qualified. M5-FA-023 MAKAUT/Murshidabad stays unresolved.
- Updated B2 work-register row to IN_PROGRESS and prepended current state. No canonical or app data/code, readers, DB/schema/migration, security, Cloudflare or production changes. No build/tests/deployment claimed; no junior work.
- B2 remains OPEN. Next senior actions: primary-source identity/lifecycle review; recover the original 13+2 row definitions; adjudicate M5-FA-023; reconcile alias/vendor/shared-host records; triage 50 hostless and 42 URL-less rows; determine whether 145-host snapshot is a separate population. Stop before B3.
---
# Session Log

## 2026-11-25 — Senior bootstrap and foundation audit

- **Starting repository:** `eduapexia-hub/apexia`
- **Verified branch:** `jobs/m5-primary-recovery`
- **Verified starting HEAD:** `362ca5939d7d1e3e086837abc5cf0c3972450c0c`
- **M4/main reference:** `39f0929b5b389dfee6036e9c20e69b67d5449327`
- **Audit branch/PR:** `audit/m5-independent-dossier`; PR #1 open/unmerged; actual PR head SHA `55924701ece555411c59841dba9770cd59bc0558`.
- **Working branch created:** `work/senior-project-control-bootstrap`, based exactly on the verified M5 HEAD.
- **Bootstrap content commit:** `3f14aa4bd86e75bbfd24efee248d38cc082777c7`.
- **Bootstrap PR:** [PR #2](https://github.com/eduapexia-hub/apexia/pull/2), open/unmerged, 12 documentation files changed, no application/data deletions.
- **Repository access:** Admin / maintain / push / pull permissions verified.
- **Local working tree:** Not observable through GitHub connector.
- **Project-control directory:** absent on development branch at bootstrap; now proposed on the isolated senior branch.
- **Audit review:** README, executive report, methodology, technical findings, architecture, source coverage, pagination, classification, persistence, testing/acceptance, risk register, remediation roadmap, open questions and evidence index reviewed. Audit branch untouched.
- **Data audit:** 268 authorities; 50 null hosts; 42 null source URLs; 35 exams; 35 null official exam source URLs; 35/35 syllabus topics recorded missing; 28/240 authority role split; 62 reconstructed M5 assignments.
- **Important UI finding:** Current generated Jobs pages already separate the all-websites directory from the competitive examination index and distinguish bodies that conduct exams from those that do not. No redesign was made; the existing gold/cream tokens are owner-locked. A clearer two-entry public navigation is a later, evidence-led UX decision.
- **Reader baseline:** Four verified WP profiles; five custom assignment dispositions but no complete custom reader; two NIC assignments not inspected; S3WaaS/Bankura and WBCSC pagination issues persist.
- **Classifier/persistence:** classifier ground truth absent; Stage 1/Stage 2 are in-memory; deployed Supabase catalog not inspected; no writes or schema changes.
- **Test evidence:** latest known 211-test run is on `5a63b1ec...`, not current development HEAD.
- **Changes in this session:** 12 documentation files prepared on an isolated branch. No application source/data, audit files, database or deployment changed.
- **Commit trail:** `3f14aa4bd86e75bbfd24efee248d38cc082777c7` (control-centre content), `cdd9139a031a34d21e7ceae6c47a2f9242e2f768` (session/work-register bookkeeping), and `9e8f315efd3515b83e269eec55eefb2ce629cf5a` (CSV quoting correction). The exact final branch HEAD is verified from the PR #2 head ref and repeated in the session handover.
- **Next action:** Owner reviews/merges the documentation-only project-control PR into `jobs/m5-primary-recovery`; then the senior refreshes the exact development HEAD and activates J-SOURCE-001. Do not start junior work while task status is PROPOSED.


## 2026-11-25 — Post-merge verification and J-SOURCE-001 activation

- **Owner update:** Owner confirmed PR #2 was merged.
- **PR #2 verified:** CLOSED / MERGED at 2026-11-25 14:06:36 UTC; base `jobs/m5-primary-recovery`; head `work/senior-project-control-bootstrap`; head SHA `bb2e86eca8bfa8e1bd34bea9ccc0e9f55eda3037`; merge commit `a783d659443953086eeda0f5bfd82b35f5542788`.
- **Development branch:** GitHub branch listing showed `jobs/m5-primary-recovery` at exactly the merge commit immediately after merge.
- **PR #1:** Still OPEN / UNMERGED; no audit-branch changes or rebase performed.
- **Changed-file scope of PR #2:** 14 files, 1,028 additions, zero deletions; project-control bootstrap and archive only.
- **Official-source preflight (2026-11-25):** IGOD West Bengal departments URL surfaced 53 results. Both WB Government department pages surfaced at `https://wb.gov.in/government-departments.aspx` and `https://wb.gov.in/government-departments-page.aspx`; their labels/order/grouping differ. Search-indexed page content is not substituted for direct row-by-row capture. Junior task must capture entries, destinations and evidence itself.
- **Task-control decision:** J-SOURCE-001 advanced from PROPOSED to READY. Its bounded scope and allowlisted outputs remain unchanged. The senior execution prompt supplies the exact live development HEAD as starting SHA after the control-record synchronization is complete.
- **No app/data work:** No application code, canonical datasets, reader code, tests, database, secrets or deployment files changed. No application tests were run.
- **M5/M6:** M5 remains NOT ACCEPTED; M6 remains CLOSED.
- **Next:** Issue the bounded J-SOURCE-001 prompt using the final verified development HEAD; review the junior's submission independently; keep the 214-record crosswalk and remaining M5 gates open.



## 2026-11-25 — Senior independent review of J-SOURCE-001 / PR #3

- **Reviewed PR:** [#3](https://github.com/eduapexia-hub/apexia/pull/3), OPEN / UNMERGED; base `jobs/m5-primary-recovery@ca71f78c3b49da2f2d092758afaf9aa3812ad66b`; head `work/junior-m5-J-SOURCE-001@d8d81ca330b8fc705f9474f4cbaf44aaf2969b8a`.
- **Changed paths:** Exactly three permitted files: task register, 53-row CSV and evidence README. No app or canonical data files changed.
- **Independent CSV structural checks:** 53 data rows, 18 columns per row, zero duplicate exact rows, valid enumerations and capture date on every row. PASS for structure only.
- **Independent evidence review:** Chief Electoral Officer already exists in the base corpus as `wbceo-in` (plus a distinct `ceowestbengal-wb-gov-in` application-portal record), so the NO_MATCH/six-gaps claim is false. MEELS advertisements do not establish staff recruitment. Transport notice is for WBTIDCL and has a 2021 deadline. P&RD examples name WBSRLM, a separate society. Blocked/no-page rows use the wrong role disposition. Archive replay URLs are in the canonical URL field. WB indexes' counts and Food Processing cross-list narrative do not reconcile. The blocked-site list contradicts the CSV. A 2024-06-09 archived gambling-spam capture is described too broadly as current live defacement.
- **Senior decision:** `REWORK_REQUIRED`, NOT ACCEPTED. PR #3 remains open/unmerged and must not be merged.
- **PR review communication:** Detailed correction checklist posted as PR comment [#7168780934](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7168780934). Formal REQUEST_CHANGES review submission returned GitHub 422 because the connected repository author cannot request changes on its own PR; outcome is preserved as a conversation comment and in project-control records.
- **No implementation work:** No application source, canonical data, reader/parser, contracts, DB, migration, deployment or production changes. No application tests run; independent structural CSV checks only.
- **M5/M6:** M5 remains NOT ACCEPTED; M6 remains CLOSED.
- **Next:** Junior corrects the same three allowed paths, submits a new commit/updated PR, and senior repeats source/row review. Keep source-universe and exam/syllabus gates open.



## 2026-11-25 — Second senior independent review of J-SOURCE-001 corrected resubmission

- **PR:** [#3](https://github.com/eduapexia-hub/apexia/pull/3), OPEN / UNMERGED, mergeable; exactly 3 changed files.
- **Reviewed head/base:** `8a8e662adbabd3af00218b7019b1ba02c0ee2eb7` / `jobs/m5-primary-recovery@0239c14c597f840345b99c860277a2b4395ecb97`.
- **Independent CSV checks:** 53 rows, 18 columns per row, zero duplicates. Counts reproduced: match 34/9/5/5; roles 26/22/3/2; evidence 30/17/3/2/1. All EXACT/ALIAS slug values exist in the base corpus.
- **Corrections that substantially pass:** CEO identity match; issuer distinctions; blocked/no-page role semantics; canonical URL separation; reconciled blocked breakdown; time-bounded Minorities archive statement; reproducible basic CSV validation.
- **Remaining defects:** Food Processing Industries and Horticulture is already in the base 268-row corpus as `wbfpih-gov-in`, so README's “absent from corpus” claim is false. The purported row-level A↔B crosswalk enumerates only categories/aliases/splits, not all 36 exact pairs. Several ALIAS relationships are not proven by first-party identity evidence (blocked, no-link, service portal, archive wrapper/compromised capture). PR body still states first-submission SHA and obsolete counts/security wording.
- **Decision:** `REWORK_REQUIRED`, NOT ACCEPTED. Detailed comment [#7170111227](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7170111227). PR #3 not to be merged.
- **No app/canonical data work:** only independent review; no code, canonical data, DB, migrations or deployment changed. No application tests run.
- **M5 remains NOT ACCEPTED; M6 remains CLOSED.**
- **Next:** junior fixes the same three files and PR metadata; senior repeats exact-head review.


## 2026-11-26 — Third senior review, completion and merge of J-SOURCE-001

- **User direction:** After repeated junior rework cycles, senior should accept the bounded work where supportable, perform remaining corrections directly, preserve audit history, update GitHub continuity records and state any owner action.
- **Context reviewed:** Uploaded `J-SOURCE-001-senior-handover.md`; PR #3 metadata, PR patch, README, CSV, task register, prior review comments #7168780934 and #7170111227, current project-control records, and Cloudflare bot comment #7168400663.
- **Repository:** `eduapexia-hub/apexia`; development branch `jobs/m5-primary-recovery`; base before integration `7ba45ffb681274c33c03ea5b232cf0dc980c4703`.
- **Junior resubmission:** PR #3 head `a64cb23860363abd62a551e3d98867dd57876695`; exactly three changed paths. Independent compare confirmed no files outside `JUNIOR_TASKS.md`, the task CSV and README.
- **Senior audit:** 53 CSV records × 18 columns; zero duplicate rows; expected match counts 35/7/7/4, role counts 30/15/5/3/0 and evidence counts 37/10/3/2/1 independently reproduced. Confirmed no stray whitespace, excerpt ellipses or non-HTTPS routes. Reviewed the 49 A-row / 54 B-entry crosswalk (36 exact, 9 label variants, 3 splits, 1 scope difference; 2 B-only) and the 268-row corpus comparison including Food Processing `wbfpih-gov-in`.
- **Evidence refinements made by senior:** CID reviewer wording now treats recruitment notices as an archived 2026-09-11 observation, with current live status unverified. S&T&BT remains PUBLISHES on the rendered recruitment-labelled homepage link, but the issuer/employer of the image-only 2026 Project Fellow PDF is UNVERIFIED; the distinct 2023 JRF/SRF notice is no longer used to attribute the 2026 notice. README §0/§9 also discloses that the raw 60-capture junior bundle was not committed and the senior did not independently byte-verify all 39 junior-reported quotations.
- **Senior overlay commit:** `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`, parent `a64cb23860363abd62a551e3d98867dd57876695`. Updated only the same three permitted task paths; no force update.
- **Review outcome:** ACCEPTED WITH QUALIFICATIONS for the bounded 53-IGOD-department discovery register. Four NO_MATCH cases remain unadjudicated research candidates; no canonical records added. Two no-hyperlink IGOD cases remain ambiguous; blocked/unverified and archive limitations remain explicit.
- **PR metadata/comment:** PR description updated; senior acceptance comment [#7172590362](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7172590362).
- **Merge:** Standard GitHub merge API succeeded with expected head `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0`; PR #3 CLOSED / MERGED. Merge commit and development branch HEAD `1fdfea7d01810e5997fbd1e62b682f4d7ab80dae`. Compare from base reports the three expected changed paths (task register, CSV, README); no application/canonical/DB/deployment configuration change.
- **Cloudflare:** Cloudflare Workers and Pages app bot comment #7168400663 reports Build failed for commit `84c842b`. Check suite conclusion FAILURE; commit status endpoint had zero individual statuses. Failure log not accessible through the repository connector. The merge was not forced and no check bypass was used. Track PC-B-008; owner may need to open the bot's View logs link and share the first error block.
- **Validation scope:** Junior reports README suites §8.1–§8.4 all PASS with embedded outputs matching fresh runs. Senior independently re-parsed the committed CSV and reviewed count/crosswalk consistency. No application/unit test suite or Cloudflare log was run by senior in this session.
- **M5/M6:** M5 remains IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- **Next:** Continue broad official-source discovery beyond departments; recover the historical 214-authority parser/family crosswalk and reconcile the distinct 268/145/62 populations; proceed to official exam and syllabus source inventories only with explicit evidence and denominators.


**Final read-back correction addendum — 2026-11-26:** The first control-centre synchronization commit `6a3ca1b589dd75eb9657d96634bc0bb390bcec1c` was built from a pre-overlay tree and unintentionally reverted the three J-SOURCE-001 task files. Senior caught this during final verification and restored the exact reviewed senior-overlay blobs in corrective commit `38a94c3c42389472e7326114a83caf5cae0df329` (parent `6a3ca1b589dd75eb9657d96634bc0bb390bcec1c`), while retaining all project-control and archive changes. This follow-up is explicitly documented in the session report. No history was rewritten or force-pushed.


## 2026-11-26 — Cloudflare root cause confirmed, tree restored and recovery build passed

- **Owner upload:** `apexiawb.3bd99592-bf61-4bb3-a0ad-c6238d867ba9.log.txt`. Cloudflare clone of `84c842b86c76efbfa5b67bbf6f5df23a5f5136e0` succeeded; root `npm run build` failed only because `/opt/buildhome/repo/package.json` was absent (ENOENT). No application compile was reached.
- **Cause:** commit `7ba45ffb681274c33c03ea5b232cf0dc980c4703`, parent `0239c14c597f840345b99c860277a2b4395ecb97`, truncated the project tree from 3,703 tracked entries to 11 docs/project-control entries. It removed package.json and app/, components/, public/, scripts/, supabase/ and wrangler.toml. This predates PR #3; PR #3 did not delete source files.
- **Repair:** recovery commit `858688166dc12d9c9418cc809422f5a920951f14` restored the intact parent tree and overlaid the latest project-control/evidence docs. Final tree: 3,708 entries, 209 app files, 40 component files; package.json, package-lock.json, next.config.ts and wrangler.toml are restored. Comparison from `0239c14c` to recovery shows only project-control/evidence paths changed.
- **Recovery check results:** Cloudflare Pages PASS at 2026-11-25 20:05:57Z. `python-readers` PASS. Three capture checks PASS.
- **Automated evidence commits triggered after recovery:** `31b756d697f177649cda2f92e04b21a0a748569d` (Bidhannagar Municipal Corporation source capture, run 45691273613); `2f77228c4f647cf16b56bfe9b9afc61a2b02763c` (four custom-host listing sources, run 45691273691); `c9ae801533360a35e7af7c514c67ab5137b71501` (WordPress host source captures, run 45691273663). They add evidence files and are not application source changes.
- **Current verification:** branch head `c9ae801533360a35e7af7c514c67ab5137b71501`; Cloudflare check on that latest head is IN_PROGRESS. Do not close PC-B-008 until it completes.
- **Supabase connection:** not needed for the build diagnosis. The repository's WP-M5.6 / CF-M5-15 records require a read-only deployed schema/migration inventory before Stage 1/Stage 2 persistence design. Supabase integration is available but not yet connected in ChatGPT. Owner should connect it before WP-M5.6; use least-privilege/read-only access if available. No DDL, migration, data write or policy change is authorised without separate approval.


**Post-report project-control sync — 2026-11-26:** After the automated capture commits `31b756d`, `2f77228` and `c9ae801`, the session report and control centre were synchronized in commits `557b8d70c61d059d982088e760301522544a7309` and follow-up current-head bookkeeping. Verify live `jobs/m5-primary-recovery` before further work; at the start of this final sync the branch HEAD was `557b8d70c61d059d982088e760301522544a7309`. Cloudflare on `c9ae801` was still IN_PROGRESS; a further documentation sync may trigger a new check on the resulting head.


**Final branch bookkeeping note — 2026-11-26:** The latest verified branch HEAD before this final control-record sync was `87921da8882603c0b4670a8bb69719b48ed970a3`; that commit retained the restored full project tree and the session-07 records. This sync updates only the four project-control records to point at that verified predecessor. The live development branch ref must be checked at the beginning of the next session; do not infer its final SHA from this note.

## 2026-11-26 — Senior Session 08: live state, audit and crosswalk recovery
- **Starting repository state:** jobs/m5-primary-recovery at 8943cfb4f375066f7242d681bbcf06dee228958b; main/M4 reference 39f0929b5b389dfee6036e9c20e69b67d5449327; audit branch 55924701ece555411c59841dba9770cd59bc0558; PR #1 OPEN / UNMERGED.
- **Project records recovered:** README, CURRENT_STATE, MASTER_ROADMAP, WORK_REGISTER, JUNIOR_TASKS, BLOCKERS, DECISIONS, EVIDENCE_INDEX, ACCEPTANCE_GATES, SESSION_LOG and session-reports README plus sessions 06 and 07.
- **Audit review:** independent dossier reports and both registers reviewed. Coverage register has 62 rows; findings register has 23 findings, all OPEN at audit snapshot. Distinct populations remain 268 identities / 145 P4 hosts / 62 reconstructed assignments.
- **B9/B10/B11:** these are final integration, owner-acceptance and M6 authorization entries; B0–B8 are nine unfinished upstream work packages. B9 depends on B3–B8 and cannot substitute for them.
- **B0:** original 214 parser/family crosswalk not recovered. Relevant remote trees, pre-truncation tree, main/M4 and selected branches inspected; historical workspace archive unavailable in this runtime and no original JSON/Git bundle surfaced in Library. B0 remains BLOCKED; no replacement inferred.
- **Cloudflare:** latest-head Pages check on 8943cfb4 passed and has commit/branch preview URLs. PC-B-008 closed for branch-preview verification only; production not verified.
- **New captures:** commits 31b756d, 2f77228 and c9ae801 and their manifests/selected HTML inspected. Evidence only: WBMSC page candidate improved; WBCSC pagination still partial; Siliguri/Anagraha remain robots-blocked; SHG capture is historical; BMC P4 route remains civic content; WordPress captures provide route/REST evidence but not end-to-end proof.
- **Junior:** J-SOURCE-001 remains accepted only for 53 department entries. J-SOURCE-002 is the next independent source-discovery slice: IGOD Boards/Undertakings plus WB Government Corporations/Boards cross-check and 268-row comparison.
- **Legacy directive:** began A–P carry-forward mapping to R2/R6/R7/R8/R9. No legacy requirement silently dropped; scope exceptions require owner approval.
- **Testing:** no app code changed; no M5 suite run on 8943cfb4; historical 211-test result remains on 5a63b1ec only.
- **Supabase:** no connection needed in this session; notify owner before B8 read-only deployed catalog/migration inspection.
- **Next:** junior executes J-SOURCE-002 within allowlist; senior continues B0 artifact recovery and independently reviews source evidence; B9 remains gated by B3–B8.


## 2026-11-26 — Senior Session 09: current-head Cloudflare and B0 recovery

- **Starting HEAD:** `9aadc4be55508d1cceb81b0e65bf730b6f68601d` on `jobs/m5-primary-recovery`.
- **Cloudflare:** exact-head check run `139765201979` / suite `123853667922` completed SUCCESS at 2026-11-26 07:45:20 UTC (“Deployed successfully”). Commit preview `https://6cfc81fa.apexiawb.pages.dev`; branch preview `https://jobs-m5-primary-recovery.apexiawb.pages.dev`. This is preview/build evidence only; production and route-level smoke checks are not established.
- **B0 recovery:** recursively inspected five complete Git trees (development, main/M4, pre-truncation, audit and M0 skeleton); no original 214-authority parser/family crosswalk was found. Current 268 catalogue and 62-row P4-derived reconstruction are not substitutes. Fresh Library continuation and mounted-runtime check found no original JSON, archive tar or Git bundle. B0 remains BLOCKED.
- **Owner action:** provide original `data/authorities.json` or sanitised original Git bundle/object archive, or separately approve a replacement-crosswalk plan.
- **Junior queue:** J-SOURCE-002 remains READY, independent of B0, on `work/junior-m5-J-SOURCE-002@8943cfb4f375066f7242d681bbcf06dee228958b`. The two commits between that base and current development HEAD affect only project-control/continuity records, not its allowlisted evidence outputs. Owner should issue the bounded prompt; junior submits only; senior independently reviews.
- **No implementation/tests/DB writes:** this session was read-only inspection plus project-control bookkeeping; no app tests or Supabase action. M5 NOT ACCEPTED; M6 CLOSED.
- **Next:** junior J-SOURCE-002 execution, then independent senior review; B0 recovery remains separately blocked.


## 2026-11-26 — Senior Session 10: independent J-SOURCE-002 review and integration

- **Starting development HEAD:** `59eb99052120d5fd9cf8aacbb11376bb45b88cb2` on `jobs/m5-primary-recovery`.
- **Junior submission:** PR #4, branch `work/junior-m5-J-SOURCE-002`, final head `ff782d6e5697e03a50f07d6ae75e19c516b416ee`; exact starting SHA `8943cfb4f375066f7242d681bbcf06dee228958b`.
- **Independent review:** 21-row/18-column CSV parsed; all 21 names matched the 21 extracted IGOD entries; retained route captures inspected; official sources independently checked for WBIDC/WBIIDC and WBTC. Junior-reported RFC4180/hash validator PASS retained as a junior result; senior did not rerun the full Python/hash validator in a local checkout.
- **Senior adjudication:** WBIDC and WBIIDC are distinct; the archived WB directory row labelled WBIIDC but linking to `www.wbidc.com` remains a conflicted directory record. WBIIDC is NO_MATCH against the current 268-row corpus; the junior CSV is preserved as the original submission snapshot and the senior overlay is controlling for future reconciliation. WBTC portal/corporation distinction remains; Sabooj Sathi remains outside the direct 21 denominator.
- **Route findings:** WBJEEB OSD (2025), WBKVIB retired-employee contractual selection (2026; PDF not opened), and WBSAPCS pCoE/ART MCH notice (2024) are historical; none proves a current open application.
- **Merge:** PR #4 merged into development branch at `ddfc33119c7bf4c5dc5d22316a4944a926067172`. PR #4 comment records senior review. Formal GitHub APPROVE was rejected because the connected identity is also the PR author; no separate approval is claimed.
- **Cloudflare:** branch preview for `ff782d6...` reported successful at https://work-junior-m5-j-source-002.apexiawb.pages.dev. No status check/workflow run was returned for merge commit `ddfc331...`; no production deployment is claimed.
- **Changes:** session review addendum and project-control records updated; no canonical authority/exam data, app code, reader/parser code, database, migration or production config changed.
- **M5:** B0 BLOCKED; B1 OPEN; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED. Legacy A–P directive remains a carry-forward obligation. M5 NOT ACCEPTED; M6 CLOSED.
- **Next:** continue bounded B1 source discovery; B0 can move only with the original crosswalk/sanitized Git bundle or explicit owner approval of a separately documented replacement plan. No J-SOURCE-002 junior rework required.


## 2026-11-26 — Senior Session 11: activate J-SOURCE-003

- **Development base verified before activation:** `6278e65f4ea61181cd89db4b814994b060aa8af4` on `jobs/m5-primary-recovery` (Session 10 senior review report commit).
- **Task branch created:** `work/junior-m5-J-SOURCE-003`, created directly from exact SHA `6278e65f4ea61181cd89db4b814994b060aa8af4`; branch head verified at the same SHA.
- **Task:** IGOD West Bengal Statutory / Autonomous Bodies category, source URL https://igod.gov.in/sg/WB/E051/organizations. The 18-result count is a discovery lead, not an assumed live denominator; junior must reproduce it.
- **Boundaries:** compare against the 268-row authority corpus, accepted J-SOURCE-001 (53 departments) and J-SOURCE-002 (21 Boards / Undertakings) only. No re-audit of those batches, no WB Government directory expansion, no canonical data, source-family, reader/parser, app, DB or deployment changes.
- **Control updates:** J-SOURCE-003 task packet added to `JUNIOR_TASKS.md` and `WORK_REGISTER.csv` as READY. Task packet commit `668ba986be37b852204d7d83931c75151fd85650`; work-register commit `ed0bf3d40a982ab3f89504e5fcf19e8a62176374`.
- **M5:** B0 remains BLOCKED; B1 remains OPEN / IN PROGRESS; B2–B8 statuses unchanged; B9 remains gated by B3–B8. No owner approval to replace the missing 214-row crosswalk is recorded.
- **Next:** owner supplies the self-contained J-SOURCE-003 prompt to the junior console. Junior executes only the task packet and returns SUBMITTED; senior independently reviews before acceptance.


## 2026-11-26 — Senior Session 12: independent J-SOURCE-003 review and merge

- **Starting development HEAD:** `758463b532968362398e862b6e4d6033641a2dd2` on `jobs/m5-primary-recovery`.
- **Owner direction:** senior assumes B0–B8; no further junior assignments/rework; short sequential sprints; project-control and session archive must remain current.
- **Context:** master protocol v84173 and session archive requirement; archive README; senior reports 10 and 11; junior J-SOURCE-003 report; current project-control; J-SOURCE-002 senior review; independent M5 audit dossier at `audit/m5-independent-dossier@55924701ece555411c59841dba9770cd59bc0558`.
- **PR #5:** junior head `ce08d9326e0c5654d41ce9b4e6109ac0bec96e70`, assigned start `6278e65f4ea61181cd89db4b814994b060aa8af4`; 12 allowlisted evidence/report paths only. PR #5 accepted with qualifications and merged at `56d85cd127a41dfea307d94be6c065db01cd7056`; live branch ref read back at the merge SHA.
- **Independent validation:** CSV 18×18, 18 unique labels; manifest 23 records/18 directory entries; all nine capture SHA-256 references match; match/role/evidence counts reconcile; all five referenced slugs exist in the 268-row authority corpus.
- **Senior follow-up:** independent browser/search evidence for Jalpaiguri, Barasat, Bidhannagar, Murshidabad, KMDA, West Bengal Police, Kolkata Police, Purba Medinipur, ADDA, IPGME&R, M. R. Bangur and NKDA. Bankura surfaced PDF belongs to District Judge/Recruitment Committee, not Police. Veterinary Council remains unlinked. Source URLs and limitations are in `SENIOR_REVIEW.md`.
- **Adjudications:** NKDA candidate is the same named authority despite spacing; no canonical host/family assignment. ADDA prior spam-like content not reproduced on fresh senior retrieval but retained as a time-bounded concern. Employer, publisher, exam authority and application host remain distinct.
- **Qualifications:** 12 original tool errors remain unresolved/non-negative; one no-link; exact capture time unavailable and 24/26 November date discrepancy remains; JSON captures are rendered text, not raw HTML. No canonical data, application, reader/parser, DB or migration changes.
- **Cloudflare:** PR bot reported success for junior head preview; no status checks returned for merge commit `56d85cd...`; no production claim.
- **M5:** B0 BLOCKED; B1 OPEN; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 gated by B3–B8; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next:** senior-only B0 recovery sprint; re-read detailed audit B0 findings and legacy A–P directive; search for original 214 crosswalk/Git bundle; no inferred replacement; keep B0 blocked if not recovered; continue B1 senior discovery and independent work where dependencies permit.


## 2026-11-26 — Senior Session 13: B0 original crosswalk recovery investigation

- **Starting development HEAD:** `65e85f341ff9f808dc6dc26e37f4f76798256495` on `jobs/m5-primary-recovery`.
- **Scope:** B0 recovery of historical `data/authorities.json` (214 records with parser/family provenance) and associated crosswalk, family reconciliation, adjudication, host-profile and watch-config artifacts.
- **Sources read:** current M5_BASELINE, M5_CARRY_FORWARD CF-M5-07, M5_DECISIONS AD-M5-02/05/12, NEXT_RUN, M5_FAMILY_ASSIGNMENTS.csv, P4_PARSE_READINESS, build_register.py, M5_ASSIGNMENT_OVERLAYS.json, Library M5_PROGRESS_REPORT.pdf, M5 final execution directive snippets, independent audit F-002/R-002/B0 roadmap.
- **GitHub recovery search:** 19 reachable branch refs enumerated; all 19 recursive trees fetched untruncated. No original `data/authorities.json`, crosswalk_v2, family_reconciliation, adjudication_register, db_watch_config, host_profiles, register_62_reconstructed, .bundle/.pack/.idx or `jobs/m5-readers` branch found. Path-history checks for six key missing paths on current development and five paths across five core refs returned zero commits.
- **Surviving current data:** 268-row authority JSON, no parser field; P4 historical 145-host snapshot; 62-row P4-derived assignment CSV, 23 columns, 62 unique IDs/slugs/hosts, all 62 slugs match current 268 corpus, no authority_id/corpus_id; family totals 25/7/14/14/2; all shared_host flags false. These counts do not prove population equivalence or family authority.
- **Historical local report:** Library M5_PROGRESS_REPORT.pdf describes local/unpushed `jobs/m5-readers@54ea50b` recovery chain and says original .git/bundles/reflogs absent. Its 62-row Option B reconstruction is not the missing 214 source and is not replacement approval.
- **Decision:** B0 remains BLOCKED. No replacement crosswalk, new IDs, family mapping or canonical data changes made. See `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md` and D-PC-021.
- **Dependencies:** B2 global 268/145/62 reconciliation remains open and cannot close while B0 is unresolved. B1 official-source discovery can proceed independently.
- **Next:** senior-only B1 source-universe discovery beyond the accepted IGOD E051 slice. Keep candidates in a separate evidence inventory and do not modify canonical records.


## 2026-11-26 — Senior Session 14: B1 WBSCHE State University source discovery

- **Starting development HEAD:** `7fdcb7c9b130ac23b3b74ed4c1308f1f9f3b9a1e` on `jobs/m5-primary-recovery`.
- **Owner direction:** senior-only B0–B8 execution; short sprints; no further junior assignments/rework.
- **Primary source:** WBSCHE official universities directory `https://wbsche.wb.gov.in/universities`, identifying 31 State Universities, 11 Private Universities, 1 Deemed-to-be University and 6 universities under departmental purview.
- **Corpus comparison:** current `public/data/jobs/authorities.json` contains 31 `state university` records; 28 have `source_url=null`, three already have source URLs (Alipurduar, Rabindra Bharati, Rani Rashmoni Green). All 31 retain `origin=named-no-URL` as historical provenance; this is not overwritten.
- **B1 output:** `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md` records all 31 WBSCHE-linked website candidates, existing URLs, recruitment route evidence, host discrepancies and unverified rows. No canonical URL/host/role changes.
- **Recruitment routes:** CBPBU `/recruitment.php` lists 2026 project staff/JRF notices; Hindi University `.ac.in/category/recruitment/` lists 2026 employment notices; RRGU `.ac.in` homepage exposes Career and 2025/2026 employment notices; Bankura official archive has 2026 recruitment entries; Jadavpur's `.in` recruitment archive has 2026 notices but domain mismatch remains; Darjeeling Hills `.edu.in/notices/` has 2026 recruitment/engagement notices but WBSCHE-listed `.dhuniv.in` relationship remains unresolved.
- **Source-integrity issue:** WBSCHE's RRGU `rrgu.org` link currently serves unrelated spam-like content. Existing `ranirashmonigreenuniversity.ac.in` site is the current first-party candidate; never use the `.org` link.
- **Other limitations:** Alipurduar homepage exposes Job Openings but detailed route could not be fetched; DDU homepage menu exposes Recruitment but listing not inspected; BSAEU reviewed homepage has no verified recruitment route; HGU returned 502; DHWU returned 403. These are not source-negative findings.
- **Population boundary:** 11 private, one deemed and six under-department universities remain separate. Next B1 batch is the six under-department universities.
- **Tests/changes:** no application tests; no canonical data or code changes; evidence and project-control documentation only.
- **M5:** B0 BLOCKED; B1 IN_PROGRESS; B2 OPEN; B3 OPEN; B4 PARTIAL; B5 OPEN; B6 PARTIAL; B7 OPEN; B8 BLOCKED; B9 gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED.


## 2026-11-26 — Senior Session 15: B1 departmental universities and B2 identity conflict

- **Starting development HEAD:** `80f72b1696f0e15dc5be214ce3255e75bb8814e5` on `jobs/m5-primary-recovery`.
- **WBSCHE source:** official directory lists six universities under departmental purview: BCKV, WBUAFS, WBNUJS, UBKV, WBUHS and Aliah University. None has a matching record in the current 268-row authority JSON.
- **First-party routes:** BCKV recruitment index (403 but official-domain indexed notices); WBUAFS employment routes on `wbuafscl.ac.in` and `wbuafs.ac.in`; NUJS Careers index (direct timeout); UBKV Recruitment page (direct); WBUHS current `.ac.in` notices (WBSCHE `.org` under construction); Aliah Recruitment page (direct). Details and current/cancelled/third-party distinctions are in B1 Batch 02 report.
- **B2 conflict:** `M5-FA-023` labels `msduniv.ac.in` as MAKAUT. An official PDF on that host identifies Murshidabad University; MAKAUT's first-party site is `makautwb.ac.in`. The 268 corpus has separate `makaut` and `murshidabad-university` records with no hosts/URLs, plus the MAKAUT-labelled `msduniv-ac-in` row. The 62-row assignment slug match is syntactic only. See `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`.
- **B0 correction:** appended a post-audit correction to `RECOVERY_AUDIT.md` to clarify that M5-FA-023 invalidates interpreting all 62 slug matches as verified identity matches.
- **Changes:** created B1 Batch 02 report and B2 Conflict 001 report; updated B0 audit addendum, B1/B2 work register rows, blockers, decisions (D-PC-023), evidence index, roadmap, current state and session log. No canonical data, app code, readers, database or migrations changed.
- **Tests:** no application tests run; evidence/documentation sprint only.
- **Next:** continue B1 source-universe discovery; maintain the six under-department institutions as a separate population; keep M5-FA-023 unresolved until B0/B2 row-level adjudication.


## 2026-11-26 — Senior Session 16: B0 recovery handoff access check

- **Starting development HEAD:** `ebd789039da8d156bdf23fa5004d9aef6dc35b05`.
- **Owner-reported new handoff:** `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/project-control/evidence/research-recovery-20261124/` and `research-recovery-20261124.zip`, described as containing a 214-row historical recovery, separate 54-row audit, AB0/BB0 review, original ZIPs, 25 candidate additions and syllabus research.
- **Access result:** exact folder/ZIP/prompt absent from this session's runtime, mounted `/var/tmp` and `/mnt/data`, conversation Files and accessible Library. No copy was found at the corresponding path in the current GitHub development tree.
- **Older archive distinguished:** Library `APEXIA_M5_RECONCILIATION_PACKAGE.zip` was inspected. It contains a 37,614-byte Git bundle with only the `jobs/m5-readers` ref at `1c7276b78b12c27570519dab64507440c9820939`, on top of M4 base `39f0929...`. GitHub confirms the head commit changes only `M5_DECISIONS.md`, `M5_PROGRESS.md` and `M6_FREE_TIER_FEASIBILITY.md`; exact historical 214-row and crosswalk file fetches at that ref return NOT_FOUND. It is not the new B0 package.
- **Decision:** B0 remains BLOCKED pending the actual new package and senior verification. This is an access limitation, not rejection of the reported recovery. The 214 rows, 54 audit, AB0/BB0, 25 additions and syllabus files must remain separate evidence sets. Three missing CAG files stay missing; no substitutes were created.
- **Repository changes:** added Session 16 report; updated CURRENT_STATE, WORK_REGISTER B0 row and BLOCKERS note. No canonical data, assignments, family, aliases, source URLs, roles, exam/syllabus data, application code, reader/parser, database or deployment changes.
- **M5:** B1 remains IN_PROGRESS; B2 OPEN; B0 BLOCKED; remaining B3–B8 statuses unchanged; B9 remains gated; B10 NOT_STARTED; B11 DEFERRED. M5 NOT ACCEPTED; M6 CLOSED.
- **Next:** owner attaches `research-recovery-20261124.zip` and prompt if separate. Senior first verifies exact archive SHA and inventory, then conducts row-level provenance and conflict review.


## 2026-11-26 — Senior Session 17: B0 external recovery link retrieval check

- **Starting development HEAD:** `6ee557a563fa951298172a3382d9b7dfa025c724`, confirmed from live branch ref `refs/heads/jobs/m5-primary-recovery`.
- **Owner input:** direct ZIP URL `https://8766-ibperpyuasgd8ztf6t0g6.e2b.app/research-recovery-20261124.zip`; owner-provided expected SHA-256 `0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7`. Claimed package populations: 214 historical rows, 54 audit rows, AB0/BB0, original ZIPs, 25 candidate additions and syllabus research.
- **Retrieval attempts:** `curl -fL --retry 2 --connect-timeout 20` failed with curl exit 6 / hostname resolution failure; direct container download failed; direct web open returned cache miss; exact-host web search returned no results; local destination directory remained empty. No ZIP bytes or senior prompt were received.
- **Integrity status:** owner-provided SHA-256 is recorded but **not verified**. ZIP integrity, inventory, nested archives and all contents are unreviewed. Owner's estimate that around 40 of 54 audit rows may be validated remains an unverified estimate; denominator and criteria have not been inspected.
- **Decision:** B0 remains BLOCKED due to inaccessible artifact and pending provenance review. This is not a negative finding about the junior's work. Three missing CAG files remain unresolved unless delivered inside the actual archive. Preserve 214, 54, 25 and syllabus sets separately from the existing 268/145/62 populations.
- **Changes:** Session 17 report and continuity records updated. No canonical data, source URL, host, family, role, alias, exam/syllabus, application, reader/parser, database, migration or deployment changes. No app tests. No junior task or rework issued.
- **Next:** owner attaches exact `research-recovery-20261124.zip` directly in chat; include `SENIOR_REVIEW_PROMPT.md` separately only if absent from the ZIP. Senior verifies hash, ZIP integrity and manifest before row-level review.


## 2026-11-27 — Senior Session 18: B0 historical baseline recovery acceptance and B1/B5 review

- **Development base:** `jobs/m5-primary-recovery@dc34a04ebebd4bb651974a77edcc022ad2509623`, verified from the live branch ref before creating `senior/m5-b0-recovered-baseline-review`.
- **Junior evidence submission:** `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`, based on the existing J-SOURCE-003 submission branch. The full recursive tree was available and untruncated. It added the 5.59 MB handoff ZIP and unpacked recovery folder; no application changes.
- **B0 result:** historical 214 parser register ACCEPTED WITH QUALIFICATIONS; B0's historic-source-recovery work item is completed. Recovered JSON 214 unique hosts/slugs; exact 214/214 match to the current `origin=corpus` cohort on host, slug, name, entry/source_url and lifecycle status. Fourteen core extracted files independently SHA-256 matched `recovery_source_manifest.json`.
- **Integrity qualifications:** source manifest cites a 443 MB workspace ZIP with its SHA-256 and successful CRC test, but the source archive was not included and those whole-archive claims were not independently recomputed. The generator replay was not rerun by senior. No current canonical data was updated.
- **Residuals:** CF-M5-07/B2 remains OPEN for 13 family +2 listing decisions; 19 literal historical parser/M5 family differences (separate denominator); seven historical public-label differences; M5-FA-023 identity conflict. G-02 remains FAIL; 62 P4 rows remain reconstructed; do not infer modern reader family for the other 152 historic authorities.
- **54 audit:** 54/54 exact non-corpus slug match. 31 named-no-URL and 19 UDMA-membership-only rows are not verified sites; 40 is not a validated-site count.
- **B1:** accepted 25 exact-host leads for discovery only (22 district judiciary, two special courts, one WBKVIB). City Civil is already in the 268 set; no canonical additions. Court sites are not automatically 25 recruiting authorities or 25 live vacancies.
- **B5:** accepted 21 syllabus-source rows as starter leads only; B5 OPEN.
- **AB0/BB0:** design/evidence only; no integration/deployment. AB0 conflicts with static-export/B8 security model; BB0 requires HTML/URL hardening, full integrity manifests and view-consistency testing before public exposure.
- **CAG files:** three files still absent; exact names not in the submitted handoff. No substitutes.
- **Files created:** B0 senior review, B1 judiciary/WBKVIB report, B5 syllabus starter report and this Session 18 report. Updated work register, blockers, current state, decisions and acceptance gates. No tests, no generator replay, no database, app, reader, migration, Cloudflare or production changes.
- **Next:** B1 continues senior-only with non-duplicative official-source populations; B2/B6 adjudicate identity/family/route data; B5 versions and extracts official syllabus sources. M5 remains NOT ACCEPTED; M6 CLOSED.


### Senior Session 18 post-merge verification

- PR #6 merged senior evidence review and control updates into `jobs/m5-primary-recovery` at `d566cc0e131516f15b9daa64260b0355e2167b5a`.
- A post-merge recursive tree audit found the outer 5,585,596-byte ZIP was a sibling of the unpacked folder and had not been copied in PR #6. PR #7 copied its exact original Git blob SHA `ece4e3319d260a6042824e47d23b0df22887d893` to `docs/project-control/evidence/research-recovery-20261124.zip` and merged at `e353c70107c4ac6c09a49a9698e434b992dad515`.
- Final development-tree check: all 120 unpacked recovery files (9,684,508 bytes) and the original outer ZIP are present; senior review and B1/B5 overlays are present; recursive tree not truncated.
- Combined status is empty and no PR-triggered workflow runs were returned for the merge commit. No Cloudflare build, preview, deployment or test pass is claimed.
- Final verified development HEAD before this log update: `e353c70107c4ac6c09a49a9698e434b992dad515`.


## 2026-11-27 — Senior Session 19: B0 recovery recheck and B1 transition

- **Verified starting development HEAD:** `e57f0e9febc27aba69b74f7e1823795984926ec0` on `jobs/m5-primary-recovery`.
- **Merge verification:** PR #6 merged at `d566cc0e131516f15b9daa64260b0355e2167b5a`; PR #7 merged at `e353c70107c4ac6c09a49a9698e434b992dad515`. The latter preserves the original 5,585,596-byte outer ZIP as Git blob `ece4e3319d260a6042824e47d23b0df22887d893`. The current tree contains the 120-file/9,684,508-byte unpacked recovery evidence and outer ZIP.
- **B0 independent verification:** recovered historical JSON contains 214 rows, 214 unique hosts/slugs and all parser fields populated (custom 101, NIC 91, S3WaaS 22). Compared to the 214 current `origin=corpus` rows by slug: 214/214 host, slug, name, historical entry vs current source_url, and lifecycle-status matches; zero mismatches. Historical CSV contains 214 rows × 28 columns.
- **Hashes:** recomputed SHA-256 for 14 core extracted files against `recovery_source_manifest.json`; all 14 match. The 443,860,271-byte original source workspace ZIP is not in the handoff; its whole-archive hash/CRC remains manifest-reported, not independently checked. The historical generator was not rerun by senior.
- **B0 decision:** CONFIRMED COMPLETED WITH QUALIFICATIONS for historical source recovery only. The earlier blocked-search reports remain preserved as historical; Session 19 adds a supersession note rather than rewriting them.
- **Residuals:** CF-M5-07 remains OPEN; 13 family + 2 listing adjudications, 19 literal historic-parser/M5-family differences, seven public-label differences and M5-FA-023 remain for B2/B6. B2 OPEN, B6 PARTIAL, G-02 FAIL.
- **Population guardrail:** current 268 = 214 corpus + 40 named-no-URL + 14 research-added. The 54-row audit is not 54 verified sites; the 25 B1 host candidates are separate evidence-only additions. The arithmetic total 293 must not be reported as 293 verified unique websites.
- **B1:** IN_PROGRESS and senior-owned. Consolidate accepted source batches and continue non-duplicative discovery with source-backed organisation/host deduplication. No junior tasks or rework issued.
- **No application/canonical/DB/deployment change:** this session involved read-only repository/file validation and documentation updates only. No application tests, generator replay, Supabase access or deployment is claimed.
- **M5/M6:** M5 remains NOT ACCEPTED; M6 remains CLOSED.


## 2026-11-27 — Senior Session 21: B1 source-universe development and final assessment

- **Development base:** `jobs/m5-primary-recovery@06eae4effcdafcb11f50de1636e66e7bb10bea91`.
- **Evidence branch:** `senior/m5-b1-source-universe`.
- **Stages:** B1.1 COMPLETE; B1.2 COMPLETE; B1.3 COMPLETE WITH INDEX-VISIBILITY QUALIFICATIONS; B1.4 COMPLETE WITH ROUTE QUALIFICATIONS; B1.5 COMPLETE FIRST-PASS; B1.6 COMPLETE.
- **Master ledger:** 495 source observations (154 prior accepted, 232 new official-index candidates, 105 secondary IGOD observations, four PEIR minority-share JVs). These are not unique employers/websites.
- **Crosswalk:** 232 candidates =31 exact matches,15 curated aliases,186 no exact/curated alias; 105 secondary observations =31 current catalogue matches,25 duplicate new candidates,5 duplicate prior evidence,44 no exact match.
- **Route verification:** shared routes for WBMSC/UDMA, P&RD/WBPRMS, WBPSC, WBPRB, WBSSC, WBCSC, WBBPE, WBHRB, WBIC and WBERC; separate 40-row PSU/SPSE matrix; six PEIR SPSEs under winding-up excluded from active recruiter count; four minority-share JVs separated.
- **B1/R1 status:** PARTIAL / OPEN; PC-B-001 remains OPEN (26 IGOD rows not individually exposed, P&RD lower-tier selectors, non-exhaustive PSU index, unresolved identities). PC-B-005 central-government scope remains owner decision. Do not claim exhaustive source coverage.
- **M5/M6:** B2/CF-M5-07 remains OPEN; M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.
- **Changes:** documentation/evidence-only on isolated senior branch. No canonical authority JSON, app code, parser/reader, database, migration, Cloudflare config, build or deployment changed. No tests or deployment claimed. No junior involvement.
- **Next:** owner review of PR; decide whether central-government institutions/jobs in West Bengal are in product scope. Do not merge without approval.


## 2026-11-27 — Senior Session 22: B1.3 completion and B1.4 independent route verification

- **Development base:** `jobs/m5-primary-recovery@06eae4effcdafcb11f50de1636e66e7bb10bea91`.
- **Session branch:** `senior/m5-b1-3-4-verification-2026-11-27`, created from the existing `senior/m5-b1-source-universe` evidence branch. After verification, the original evidence branch was fast-forwarded with an exact expected-head check to the Session 22 report commit, updating PR #9; no merge to development.
- **B1.3 validation:** primary candidate CSV 232×20; secondary IGOD triage 105×24; B1.6 master ledger 495×20; crosswalk 232×16; known-gap register 12×6. RFC4180-aware structural validation found consistent widths and no duplicate IDs across checked registers.
- **B1.4 validation:** shared-route map 15×12; PSU/SPSE route matrix 40×14. WBMSC application root returned 404; the WBMSC-branded Webel-hosted `/login.aspx` landing page was opened and the route map was corrected to that URL, with cached-content freshness caveat. The earlier `ApplicationDoc/02of2026.pdf` evidence URL also returned 404 and was replaced with readable Advertisement 09 of 2025 PDF; its application deadline (31-10-2025) is expired and is not represented as a current vacancy. P&RD homepage link to WBPRMS was confirmed; WBPRMS direct page still has no readable lines, so route remains PARTIALLY_VERIFIED.
- **Control CSV note:** normalized the B1 work-register row to the 11-column header after removing a duplicate trailing date. A separate pre-existing PC-001 row still has 12 values against the 11-column header and was left unchanged as outside B1 scope.
- **Other links:** WBPSC, WBPHIDCL, WBSIDCL, WBSEDCL, WBSETCL, Saraswaty Press and WBAIC historical recruitment sources were readable. UDMA recruitment page is search-indexed but direct fetch inconsistent; other timeouts/403/406/no-readable-lines are not classified as dead links.
- **Control updates:** corrected stale B1 evidence README and B1.3 next-stage handoff; updated B1.4 route map/report; updated CURRENT_STATE and B1 work register; added Session 22 report and index entry; updated PR #9 branch in place through fast-forward only, without merging to development.
- **Boundaries:** no canonical data, application code, reader/parser, database, migration, Cloudflare config, build or deployment changes. No application tests. B1.3 COMPLETE WITH INDEX-VISIBILITY QUALIFICATIONS; B1.4 COMPLETE WITH ROUTE QUALIFICATIONS; B1/R1 remains PARTIAL / OPEN; M5 NOT ACCEPTED; M6 CLOSED.
- **Stop point:** B1.4. No B1.5/B1.6 work was started in this session. Owner review/approval is required before merge.


## 2026-11-27 — Senior Session 23: B1 formal closeout and integrity audit

- **Owner instruction:** audit all B1.1–B1.6, correct remaining defects, formally seal B1 and stop before B2.
- **Disposition:** B1.1–B1.6 evidence phase SEALED as COMPLETE WITH QUALIFICATIONS. Global R1 source completeness remains PARTIAL / OPEN; PC-B-001 and PC-B-005 remain open and unwaived; G-01 remains NOT PASSED.
- **Counts:** 154 prior source observations +232 primary official-index candidates +105 secondary IGOD observations +4 minority-share JVs =495 source observations. Supporting registers: 15 shared routes; 40 PSU/SPSE route observations; 232 candidate crosswalk rows; 24 alias/shared-host/non-merge rows; 13 known gaps.
- **B1.1 integrity:** RFC4180 parse found one malformed 19-field row in the raw 53-row J-SOURCE-001 CSV. Raw file preserved; corrected 53×18 working copy added. The affected B1.1 and B1.6 issue/note fields corrected. All 495 master-ledger source-evidence pointers now reference their specific batch evidence files.
- **B1.2/B1.3 denominator audit:** UDMA's 121 municipality/NAA candidates are a cross-index union: 119 current English-page rows, 120 legacy English-route rows including Tamralipta, plus Old Malda on UDMA's Bengali directory. P&RD shows 20 static names, while PIB/eGramSwaraj reports 23 Zila Panchayat equivalents, 345 Block Panchayat equivalents and 3,339 Gram Panchayat equivalents. IGOD Academies page remains 33 declared /25 visible; Others remains 42 declared /24 visible; 26 rows remain unexposed.
- **B1.4:** 15 shared routes and 40 PSU/SPSE observations checked. WBMSC root and stale 02of2026.pdf references repaired to observed /login.aspx and readable historical 09of2025.pdf. Direct route checks confirmed UDMA, WBPSC, WBPRB, WBSSC, WBCSC, WBBPE, WBHRB, WBIC and Clinical Establishment pages; P&RD/WBPRMS and several hosts retain reader limitations, not dead-link conclusions.
- **B1.5:** 232-row crosswalk matches 232 candidate IDs: 31 exact, 15 curated aliases, 186 unmatched. Secondary triage: 31 exact catalogue matches, 25 duplicates of B1.3 candidates, five duplicates of earlier WBSCHE rows, 44 unmatched. Unmatched identities remain carry-forward, not canonical additions.
- **B1.6:** 495-row ledger structurally valid and unique; 13-row gap register retained. Corrected B1 work register status; normalized the pre-existing PC-001 row so WORK_REGISTER.csv now conforms to its 11-column header.
- **GitHub:** PR #9 merged into jobs/m5-primary-recovery at 01a1cc8ea54b5064a4029565c259e919faea8e07 after owner authorization and exact-head check against 874c0e6d0d4d897c3da769c9d2e791cc2dfa858b. Diff contained documentation/evidence and project-control paths only. GitHub rejected a formal APPROVE review from the PR author account (self-approval disallowed); no review threads existed. No canonical/application/database/deployment changes. No application tests/build claimed.
- **Stop point:** B2 remains OPEN / NOT STARTED. No B2 task or identity adjudication performed in Session 23. M5 remains IN_PROGRESS / NOT ACCEPTED; M6 remains CLOSED.

### Session 24 P4 denominator correction
After checking the recovered P4 readiness source directly, corrected the initial interim denominator: P4 has 145 hosts checked (62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER); only the 62 parseable hosts form the current assignment CSV. The 145-host population was recovered, not missing. README, Session 24 report, current state and work register corrected. Keep 145 readiness rows and 62 assignments distinct.

### Session 24 public-label source adjudication progress
Created `B2_PUBLIC_LABEL_ADJUDICATION.csv` with seven label-delta rows, official-source URLs, evidence status, recommended dispositions, confidence and reversal conditions. Verified WBPSC migration; WBBPE discontinued two legacy hosts; current WBMSC site is official (merger/successor semantics unresolved). Old WBSSC is exam-cycle-specific; HMC old/current host link is partially verified; `wbbeprimary.org` remains unverified because it is not named in the WBBPE discontinuation notice. No canonical label/status/host/source URL changes.

### Session 24 hostless 50-row crosswalk progress
Added `B2_HOSTLESS_50_RECONCILIATION.csv`. All 50 hostless canonical records are represented: 20 have exact-normalized-name B1.3 crosswalk links, 30 have no B1 crosswalk match. Candidate official directory/shared recruitment route evidence is retained, but no host or legal identity is promoted. Register added to the B2 README, evidence index, work register and draft PR #10.

### Session 24 official university host map and M5-FA-023 follow-up
Added `B2_HOSTLESS_28_UNIVERSITY_HOST_MAP.csv` from the official WBSCHE directory and integrated it into `B2_HOSTLESS_50_RECONCILIATION.csv`. Validation: 50 unique hostless rows, 28 university directory host candidates, 20 B1 candidate-name links, 2 unmatched (High Court/district judiciary route and WBPHIDCL). No canonical host/source URLs were populated. Conflict 001 addendum records the WBSCHE host distinction between MAKAUT `makautwb.ac.in` and Murshidabad University `murshidabaduniversity.ac.in`, plus MAKAUT career evidence; direct Murshidabad re-capture remains pending. Recommendation is reversible and canonical edits remain prohibited.

### Session 24 university recruitment routes
Added `B2_UNIVERSITY_RECRUITMENT_ROUTE_REGISTER.csv` for the 28 hostless university identities; corrected scope by removing Rabindra Bharati (already hosted) and adding Kanyashree University. 13 first-party recruitment/career/notice routes verified, 1 Burdwan employment route partially verified, 13 open. Route URLs integrated into host map and hostless crosswalk. Not exhaustive pagination/capture; no canonical host/route changes.

### Session 24 shared Municipal Service Commission route / acronym collision
Added `B2_SHARED_MUNICIPAL_ROUTE_22.csv` (all 21 UDMA-listed DAs + Chandannagore; 22 rows) and `CONFLICT-002-WBMSC-ACRONYM-COLLISION.md`. UDMA Order 127(Law) and Act §7 confirm shared statutory route for prescribed recruitment categories with §7(3) exceptions; 2026 Advertisement 02 names 13/21 DAs; eight are not named. Three distinct acronym/domain bodies: Municipal Service Commission (`mscwb.org` / advertised `www.mscwb.org`), Medical Services Corporation (`wbmsc.gov.in`) and Madrasah Service Commission (`wbmsc.com`). Municipal application portal `mscwbonline.applythrunet.co.in`; direct Municipal site/alias capture remains pending. Authority hosts not promoted.

### Session 24 shared route 13-of-19 coverage validation
Validated 20 shared-route rows: 19 DAs + Chandannagore. Official 2026 Advertisement #02 names 13/21 DAs; six are legal-scope-only in this pass (Asansol Durgapur, Birsingha, Digha Sankarpur, Midnapore Kharagpur, Newtown Kolkata, Siliguri Jalpaiguri). Commission domain guard and route conflict report updated. Direct main-site capture remains pending; no canonical edits.

### Session 24 shared route population correction
Expanded and renamed route register to `B2_SHARED_MUNICIPAL_ROUTE_22.csv`: 21 DAs from official UDMA directory + Chandannagore (22 rows). 13/21 in Ad #02; 8 not, including Haldia/KMDA (already hosted) and six hostless. Earlier 19-DA-only count superseded. Original 20-row file deleted.

### Session 24 non-corpus 54-row reconciliation
Created `B2_NONCORPUS_54_RECONCILIATION.csv` linking 54 canonical non-corpus rows to B0 audit: 40 named-no-URL + 14 research-added, 54/54 exact slug/name/origin/host/source_url structural comparison. 38 have candidate URL leads (unverified). Candidate URL field mapping bug was detected and fixed; current register revalidated. Added to README, evidence index and current state.

### Session 24 complete 145-host P4 structural crosswalk
Created `B2_P4_145_HOST_RECONCILIATION.csv`. Independent parsing: 145 unique P4 hosts, 145/145 exact single canonical-host and historical-host matches; 62 parseable/assignment hosts, 83 nonparseable states still structurally linked (46 no-answer, 21 list-not-found, 16 needs-browser). Host mapping is structural only; identity/route/reader evidence remains separate. Added to README, session report, current state and evidence index.

### Session 24 family taxonomy analysis
Added `B2_FAMILY_TAXONOMY_RECONCILIATION.md`: 145 P4 vs historical parser labels (17 exact, 82 nonblank differences, 46 P4-family missing); 62 assignments `family_p4` exact to P4 readiness; M5 reader vs historic 43 exact/19 differences; M5 reader vs P4 platform 25 exact/37 literal differences. Different taxonomy dimensions; not defect counts and no bulk mapping. README/index/current state updated.

### Session 24 canonical population structural accounting
Created `B2_CANONICAL_POPULATION_RECONCILIATION.md`: 268/268 records structurally accounted; 214 corpus exact to historical data on name/host/source URL/status (public-label 207 exact, 7 differences) and 54 non-corpus exact to B0 audit (40 named-no-URL +14 research-added). All 268 remain not independently adjudicated for legal identity. README/index/current state/report updated.

## Senior Session 25 — B2 continuation (2026-11-27)

- Recovered the correct existing B2 branch and draft PR #10 after initial branch-name mismatch; copied independent recheck artifacts into that branch. No second PR opened.
- Independently validated 268 unique slugs; 214 historic key-field matches; 54/54 non-corpus B0 row audit matches; 145/145 P4 host-to-canonical matches; 62/62 assignment slug/host/name matches.
- Reparsed 44 route-difference rows and corrected count: 36 normalized-different, one normalized-equivalent, seven no current route. Prior Session24 '43 normalized' summary superseded; independent statuses match the discrepancy register 44/44.
- B1 crosswalk analysis: 46 unique candidate IDs mapped to 51 canonical associations; five multi-match candidates. Four relationships have source-rechecked qualified dispositions; WBTDCL remains open. No canonical merges.
- Added 24-row alias review (19 high/4 medium/1 low) and supplementary crosswalk, 186-unresolved, duplicate-name, conflict, assignment, historical, P4, non-corpus and route recheck artifacts.
- Conflict 001 upgraded to high-confidence identity/host mismatch: current Murshidabad official notices and WBSCHE directory support; General-notice.aspx recruitment route candidate; MAKAUT official career page confirms makautwb.ac.in. No canonical or assignment edit.
- Public-label review reaffirmed seven row dispositions; HMC evidence strengthened with district link and 2025 recruitment PDF; formal hmcgov.in migration notice not found.
- Updated B2 README, independent conflict register, work register, current state, blockers, roadmap, evidence index, archive/session log and acceptance-gate documentation; PR #10 body updated.
- No junior tasks, no app tests/build/deployment, no canonical/app/reader/DB/migration changes. B2 still IN_PROGRESS; B3 not started; M6 closed.
### Session 25 follow-up — alias CSV repair and multi-match source details

- The first generated B2 alias review was found by shape validation to have inconsistent row widths and blank B1 confidence. It was rebuilt from the original B1.5 register: **24/24 rows, 16 columns, B1 confidence preserved (18/5/1), B2 confidence corrected to 19/4/1**. Earlier B2 18/5/1 count is superseded.
- Five multi-match candidate relationships were source-rechecked: WBSWC official main site links the service host; WBFDCL two sites identify the same corporation with distinct functions; WBMSCL portal linkage remains qualified; WBTDCL pages inaccessible; WBSSC old host is exam-specific. Evidence and reversal paths are in the row-level file.
- Revalidated all supplemental CSV shapes and counts: 268/214/62/186/24/1/20/5/44/54/145 rows, with no row-width errors.

## Senior Session 27 — B2 continuation and independent CSV audit (2026-11-27)
- Owner authorization to continue B2 received. Existing branch and PR #10 retained; no new PR or junior agents/tasks.
- Fresh tree inspection found the preserved historical B0 recovery package in the current B2 branch, including the 214-row parser register and B0 handoff. Prior package-unavailable statements are corrected for availability; recovered evidence does not itself resolve the separate 13 family + 2 listing dispute IDs/definitions.
- Independently quote-aware parsed ten B2 CSVs: rows 268/214/54/145/62/44/70/50/24/5; all tested keys unique. Field checks: historic host/name/normalized URL/status 214/214, public label 207/214; P4 host 145/145; assignment slug/host/name 62/62; route status 44/44. Route statuses 36 different/1 equivalent/7 missing; hostless partition 28 university candidate, 20 B1 associations, 2 unmapped.
- Audit report committed at `evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION27_INDEPENDENT_CSV_INTEGRITY_AUDIT.md`. Session-level audit only; no repository-local validator, app test, reader runtime, pagination, build, deployment or production check executed.
- Updated work register, current state and evidence index. B2 remains IN_PROGRESS; B3 not started; M6 closed.

### Session 27 WBBPE additional-host research
- Official migration notice and two extra lookalike/content-host observations documented in `B2_WBBPE_LOOKALIKE_HOST_RECHECK_SESSION27.md`; B1-ALIAS-001 updated with extra candidates, uncertainty, no-current-route warning and reversal evidence requirements. No canonical changes.


Session 27 source recheck: Howrah District official links and HMC-issued 2025 recruitment corrigendum support current `myhmc.in` host/recruitment route; old `hmcgov.in` lifecycle/redirect remains unverified. Qualified public-label row updated and evidence note committed.


Session 27 university route rechecks: Jadavpur recruitment archive, DHU notices and SRMUJ recruitment evidence verified; Sanskrit College first-party recruitment items partial; DDU direct route remains open. Updated 28-university route register now 16 direct verified (one host-qualified), 2 partial, 9 open, 1 integrity concern. SRMUJ `srcmuj.org` directory host versus first-party `srcmujhargram.ac.in` recruitment host remains alias unresolved. Source note committed.

## 2026-11-28 — Senior Session 29 (B2 only)

- Start: `73a4816da1ccc1292a04d53c3ace4d1adf69dbc6`; evidence commit: `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36`; branch `senior/m5-b2-identity-reconciliation-2026-11-27`; PR #10 open/draft/unmerged.
- Rechecked MAKAUT/Murshidabad and WBTDCL/WBCSC/WBMSC/WBSEC; updated B2 alias/residual/conflict evidence.
- No canonical/assignment/reader/app/database/security/deployment/production changes; no junior work.
- B2 IN_PROGRESS / NOT ACCEPTED; B3 not started; M6 closed.


## 2026-11-28 — Senior Session 29 ending checkpoint

- Branch `senior/m5-b2-identity-reconciliation-2026-11-27`; ending SHA `59dca746bdb1b1588f28ad8f9ed3b78ab79d46b9`; PR #10 open/draft/unmerged.
- Evidence commit `57b3bb96fd6f2442a45dc0694b0fa3baebf9ef36`; project-control/archive commit `a816ec055fc4503321784de80240a43f15cc49cb`; validation receipt commit `59dca746bdb1b1588f28ad8f9ed3b78ab79d46b9`.
- Fresh post-edit CSV audit: 20 files / 1,756 rows / zero failures at data SHA `a816ec055fc4503321784de80240a43f15cc49cb`. Later commits did not modify CSV registers.
- B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; B3 not started; M6 closed. No juniors, canonical changes or deployment/production changes.


## 2026-11-28 — Senior Session 29 final ending checkpoint

- Branch `senior/m5-b2-identity-reconciliation-2026-11-27`; ending SHA `08552e1e5c1ebc103fcbe488688516382c067967`; PR #10 open/draft/unmerged.
- Latest CSV audit: PASS at data SHA `e9c72a784c3cae8829d0afd47705a3e57cfa3d6e`; 20 registers / 1,756 rows / zero failures. Later commits changed only documentation.
- B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; B3 not started; M6 closed. No juniors or canonical changes.


## 2026-11-28 — Senior Session 30: historical 13+2 recovery and row-level adjudication

- Started at B2 branch `e143aa7a54286c3fdef0e3b916f9bbf69453b81e`; owner-approved B2-only continuation; PR #10 open/draft/unmerged.
- Recovered master prompt and re-read archive/current control/B0/B2 records. Inspected M5 carry-forward history and immutable audit/alternate B2 branch.
- Original 13 family + 2 listing IDs/definitions not found in inspected text evidence; B0 binary workbooks/ZIP packages remain unparsed recovery leads. No inferred replacement IDs.
- Created 19-row family and 44-row route adjudication registers; unique ID checks pass. 28/44 route rows remain unfetched; 11/19 family rows are P4-label-only.
- No canonical, assignment, reader, app, DB, migration, security, deployment or production changes; no juniors; no B3.
- B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN.


### Session 30 ending checkpoint

- Evidence commit: `9c4c13701a93c70cb1b8ea6bafe7de3a20115408`; residual/control commit: `2db9a50145c95879a6e460c991f763d9b1e6e519`; archive/report commit: `2948e52d49b377430e6bb481c17c7e1f9426d11a`; final ending SHA: `bc5ffe63c6126279e5b985e76c1c1b0419493fa0`.
- Row-level validation re-fetched from GitHub: 19/19 family rows unique and mapped to source family discrepancy rows; 44/44 route rows unique and mapped to source route discrepancy rows.
- Historical 13+2 remains unrecovered; binary workbook/ZIP leads remain unparsed. No canonical changes, no juniors, no B3.


## 2026-11-28 — Senior Session 31 (B2 only)

- Start: c1a346f182b6bd3bf3533a326240dd7c08bc47b5; final validation candidate SHA 3ce66a3a01296463946b324ea51fe101eccbf23d; validation receipt commit 06d89a4b09a04f0811d98683bd0fabf6dbe3e852. Branch senior/m5-b2-identity-reconciliation-2026-11-27; PR #10 open/draft/unmerged.
- Parsed four B0 Excel workbooks and three ZIP archives. WAVE_STATE recovers aggregate 13-family / 2-listing counts and decision statuses, but not original row-level registers. Updated B2-CONFLICT-010/011 and R-001/R-002; original 13+2 remain blocked.
- Added robots-first capture tooling and ran 28 exact P4 candidate checks: 9 route GET 200; 19 routes skipped under fail-closed robots policy. Added 28-row capture adjudication CSV and preserved response hashes/bodies.
- Updated identity finding: all 268 canonical rows remain NOT INDEPENDENTLY ADJUDICATED; 186 unmatched B1 primary candidates remain a separate population.
- GitHub Actions run 46060170354: both B2 CSV validators PASS (20 CSVs / 1,756 rows / zero failures), residual register 24/24 unique, WORK_REGISTER B2 IN_PROGRESS, 215 M5 offline tests PASS, 28-row capture integrity PASS, four latest-capture WordPress HTML profiles PASS (1/8/26/4 items), 15-row family/reader addendum PASS and 14-row non-corpus identity addendum PASS (40 remain).
- No canonical, assignment, reader/app, database/schema/migration, security, deployment or production changes; no juniors; B3 not started; M6 closed.
- B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN.



## 2026-11-28 — Senior Session 33: historical recovery and identity adjudication (B2 only)

- Started from verified B2 branch checkpoint 5bb1ef745c67ba6534d859cac9e3c77feaae16e8; continued existing PR #10 only.
- Original 13 family + 2 listing row-level records remain unrecovered. Aggregate WAVE_STATE counts only: 13 family (8 AGENT_DECISION, 5 OPEN), 2 listing (both AGENT_DECISION). No IDs or replacement mappings invented. Added a deeper read-only archive scan harness; no generated report/verified execution result was available at freeze, so it is not counted as recovery evidence.
- Added six source-first non-corpus identity rows: Harichand Guruchand University, Hindi University, Mahatma Gandhi University, Murshidabad University, Netaji Subhas Open University and Rabindra Bharati University. Cumulative 26/54 reviewed; 28 remain. Quote-aware parse: 14+6+6=26 unique IDs, zero overlap; 54-row crosswalk retained; all six Session 33 rows NONE for canonical/assignment changes.
- HGU: first-party .ac.in host live; WBHED-listed .com URL redirected off-domain to unrelated commercial/gambling content; no alias/recruitment-route acceptance.
- Hindi University: dedicated recruitment category and 2026 retired-officer/contractual notices verified; observed deadlines expired; 05-Nov withdrawal notice relation to July Registrar notice remains unresolved.
- MGU: first-party .ac.in identity/recruitment page; .org.in linked from .ac.in for Achievement content and listed by WBHED; no blanket alias/redirect claim.
- Murshidabad: first-party 19-Nov-2026 Registrar PDF confirms Murshidabad Maharaja Krishnanath University, msduniv.ac.in and Guest Teacher interviews 30-Nov/01-Dec/14-Dec; WBSCHE separately lists murshidabaduniversity.ac.in, alias relationship open. Conflict 001 and independent conflict register updated; M5-FA-023 correction remains owner-approval gated.
- NSOU: first-party wbnsou.ac.in identity and dedicated 2026 project-recruitment page; project appointments distinguished from substantive staff recruitment.
- RBU: first-party recruitment archive; 06-Nov-2026 cancellation releases for old teaching and non-teaching recruitment recorded separately from current temporary engagements.
- Updated R-003 and WORK_REGISTER to 26/54 reviewed, 28 open; added Session 33 report/evidence index and B2 evidence README updates.
- Structural validation only: 26 unique IDs, 13 columns for all Session 33 rows, no unterminated CSV quote, 54-row crosswalk retained, 28 remaining. No full test suite, app build, reader runtime, database, deployment or production checks run in Session 33.
- No canonical, assignment, reader, app, database, security, deployment or production changes; no juniors; B3 not started; M6 closed.
- B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED.


## 2026-11-28 — Senior Session 34: verified historical scan and UDMA identity adjudication (B2 only)

- The deep read-only archive scan completed successfully in GitHub Actions run 46063052170: three archive layers (B0 package, AB0.zip, BB0.zip), 33 candidate artifact/member paths, 403 matching lines, zero errors. Archive hashes and matching evidence are recorded in B2_SESSION33_HISTORICAL_DEEP_SCAN.md.
- The scan confirms the original family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json files are absent from the three scanned archives. WAVE_STATE preserves only the 13 family + 2 listing aggregate. Original row IDs, compared values and source pointers remain unrecovered.
- New B0 lead: AB0 HANDOFF.md lines 206-207 refer to wbssc-group-d.revisionNote. The referenced note file is absent from scanned archive members and was not found in exact-path checks across selected B0/B2 branches. The handoff places it under B0 registry/B1 preparation; it is not mapped to the 13 M5 family disagreements.
- Added six source-first identity rows for Asansol Durgapur Development Authority, Bakreswar DA, Birsingha DA, Burdwan DA, Chandannagore Municipal Corporation and Changra Bandha DA. Cumulative 32/54 reviewed; 22 remain. UDMA's current roster lists 21 DAs; its 2016 order authorizes MSC personnel selection for all DAs. Burdwan has a dedicated but dynamically loaded Recruitment route; ADDA has an expired 2025 Junior Assistant Planner notice and an off-topic casino/SEO content-integrity warning; Chandannagore's seven-post 2025 school-teacher notice is expired.
- Updated R-003 and WORK_REGISTER to 32/54 reviewed, 22 open; added Session 34 report and source evidence.
- Structural validation: Session 31=14 rows (legacy 15-column format); Sessions 32,33,34=6 rows each (13 columns each); 32 unique IDs across batches, zero overlap; 54-row crosswalk intact; 22 remaining.
- No canonical, assignment, host, alias, reader, app, database, security, deployment or production changes; no junior work; B3 not started; M6 closed.
- B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED.


## 2026-11-28 — Senior Session 35: B2 identity-key reconciliation and six university adjudications

- Continued existing B2 branch and PR #10; no new branch or PR. Repair commit `e74cf4fdc928d1c1f7f75da01e247d152c864c8b`.
- Repaired malformed context excerpt join in `scripts/b2_historical_deep_scan.py`. GitHub Actions run 46065625731 SUCCESS on exact SHA (Python 3.13; 3 archives; 33 candidate paths; 403 matching lines; 5 contexts; 0 errors). Original 13+2 dispute row IDs/definitions remain unrecovered; R-001/R-002 BLOCKED.
- Reconciled Session 32 key `kalyani-university` to canonical crosswalk key `university-of-kalyani` by exact display name/category plus first-party and WBSCHE evidence; prior CSV and canonical ID preserved.
- Added six source-first identity rows: University of Gour Banga, Vidyasagar, Raiganj, West Bengal State, Rani Rashmoni Green and Sidho-Kanho-Birsha. Cumulative 38/54 unique canonical-key reviews; 16 remain.
- Limitations retained: UGB direct fetch 403; Vidyasagar Oct-2026 employment notice expired; Raiganj/WBSU government-directory host conflicts; WBSU 86-page mixed archive not fully paginated; RRGU domains unresolved; SKBU recruitment route not established.
- Added quote-aware Session 35 structural receipt; 54/54 population keys match; Sessions 31–34 = 32 unique raw keys; Kalyani mapping yields 32 canonical keys; Session 35 adds six new; cumulative 38 reviewed / 16 open; all six canonical/assignment changes NONE.
- Updated control centre and B2 evidence records. No canonical/assignment/host/route/reader/app/database/security/deployment/production changes; no juniors.
- Disposition: B2 IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.


## Session 35 — extended validation result

GitHub Actions run 46066194768 completed SUCCESS on candidate SHA `4f93275ff153d2c2b1e0565698f4d3b0ca7fccdf`; evidence commit `d80c2a2ea69dc285e04d31cb49f67c14f66be996`. CSV integrity PASS (20 files/1,756 rows); final integrity PASS (20 files/1,756 rows); M5 offline unit suite PASS (215 tests); route capture PASS (28 rows, 9 fetched/19 robots-skipped); project-control PASS (24 residual rows, B2 IN_PROGRESS); four WordPress profiles PASS (1/8/26/4 items, complete pagination, zero row errors); 15-row family addendum PASS (4 HTML profiles, 11 P4-only); Sessions 31–35 identity continuity PASS (54/54 populations match, 38/54 reviewed, 16 remain, zero canonical/assignment changes). Overall workflow PASS is not M5 acceptance; original 13+2 historical dispute records remain unrecovered; B2 IN_PROGRESS / NOT ACCEPTED; B3 not started.
