# Senior Session 41 — M5-FA-055 family evidence adjudication

- Date: 2026-11-28 (Asia/Kolkata)
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Starting checkpoint: Session 39 WBSETCL capture and reader candidate.
- Existing PR #10 remains open/draft/unmerged.
- Scope: B2 only; no canonical/assignment/production changes.

## 1. Original discrepancy

Session 30 row M5-FA-055 recorded historical parser family = custom, P4/M5 family label = nic, prior evidence path P4_PARSE_READINESS.md, profile unresolved, and decision P4_LABEL_ONLY_NO_DIRECT_CAPTURE. Session 39 supplied the first robots-first current page capture and an isolated table reader candidate.

## 2. Direct current evidence

The captured first-party career page at https://www.wbsetcl.in/career.php:
- identifies West Bengal State Electricity Transmission Company Limited as a Government of West Bengal Enterprise;
- displays CIN U40101WB2007SGC113474;
- uses first-party PHP routes such as index.php, career.php, tender.php, technical_information.php, annual_report.php and organisation_structure.php;
- uses Bootstrap 5.2.3 and a custom notice table (table#example; rows under td.marq2; p.event for notice reference/date; b for title; links for notice/application attachments);
- contains no observed WordPress wp-content/wp-json, Drupal/Joomla generator, S3WaaS signature, ASP.NET .aspx or JSP signature, and no NIC developer/hosting footer in the captured HTML.

This supports the current page-rendering family as custom PHP/HTML and aligns with the historical parser value custom. It does not establish the site's hosting provider or the original meaning of the P4 nic label. The P4 value is retained as historical metadata; no canonical family field or assignment was changed.

## 3. Reader evidence

The source-specific WBSETCL_CAREER_TABLE_V1 candidate was added and tested against an exact table#example fixture from the captured page. It preserves notice reference/title/publication date and separates detailed notification from the external application portal. It does not infer application windows from listing dates and does not fetch external DigiAlm.

Reader disposition remains candidate-only:
- no production dispatch or accepted reader assignment;
- pagination/terminal-page completeness not tested;
- application portal runtime not verified;
- no canonical host change (register wbsetcl.in vs observed www.wbsetcl.in).

## 4. Row-level disposition

Added B2_ROW_LEVEL_FAMILY_ADJUDICATION_SESSION41.csv with the single M5-FA-055 row. It supersedes the Session 30 "no direct capture" evidence state for this record but does not overwrite the Session 30 historical CSV. It records:
- current custom PHP/HTML page rendering supported;
- historical parser custom aligned;
- P4 nic label not supported as a current page-platform label by the captured source;
- hosting provider unknown;
- no canonical or assignment change.

## 5. Remaining action

The 19 historical-parser/P4 family differences remain a 19-row population; this is one evidence-adjudicated row, not a blanket taxonomy mapping. The exact meaning of P4 nic vs custom page-rendering family must be reconciled under the accepted taxonomy, and pagination evidence is still required before reader acceptance. B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 remain BLOCKED; R-003 OPEN; B3 NOT STARTED; M6 CLOSED.


## 6. Validation

GitHub Actions [B2 Session 31 validation run 46070109821](https://github.com/eduapexia-hub/apexia/actions/runs/46070109821) succeeded on candidate SHA `27c9203fdd692084e374b4bc92dfda3182c26c43`.

- Offline M5 suite: 221 tests PASS.
- B2 CSV integrity: 20 files / 1,756 rows PASS.
- Final integrity PASS.
- Route capture integrity PASS.
- Four WordPress HTML reader profiles PASS.
- Session 38 platform recheck: 11 rows, zero family promotions.
- Session 41 family evidence addendum: exactly one M5-FA-055 row; original custom/nic discrepancy preserved; current source evidence/hash checked; zero canonical/assignment changes.
- Session 39 WBSETCL capture integrity PASS.
- Non-corpus identity continuity PASS: 54/54, zero remaining, zero canonical/assignment changes.

This is bounded structural/regression validation only. It does not establish B2/M5 acceptance, reader pagination completeness, hosting provider, or full closure of the 19 family discrepancies.

Validation receipt commit: `d51bb7e4ca439387df93b69ef07b6a693b11992f`.
