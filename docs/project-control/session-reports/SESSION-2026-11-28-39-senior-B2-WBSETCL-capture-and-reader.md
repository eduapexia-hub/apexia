# Senior Session 39 — WBSETCL first-party capture and source-specific reader candidate

- Date: 2026-11-28 (Asia/Kolkata)
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Existing PR #10 remains open/draft/unmerged; base jobs/m5-primary-recovery.
- Scope: B2 only. No B3, M6, juniors, canonical changes, production deployment or application submission.

## 1. Source capture

Added isolated robots-first capture runner, tests and workflow:
- app/jobs/_watch/b2_session39_wbsetcl_capture.py
- app/jobs/_tests/m5/test_b2_session39_wbsetcl_capture.py
- .github/workflows/b2-session39-wbsetcl-capture.yml

GitHub Actions [capture run 46069277159](https://github.com/eduapexia-hub/apexia/actions/runs/46069277159) succeeded. Capture artifacts were committed in 705ba14ee491cfcf05f8a4269f0ede5a879ab171 under:
docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/route-captures/session39-wbsetcl/run-46069277159/

### Robots-first result

- Requested robots URL: https://www.wbsetcl.in/robots.txt
- HTTP 404; existing CaptureRunner policy explicitly treats 404/410 as ROBOTS_NOT_FOUND_NO_RULES. This is not a robots bypass.
- No 401/403 denial, no unknown robots state, no cross-origin redirect.
- No WordPress API probes, cookies, authentication, form submission, TLS bypass, proxy, retries or third-party DigiAlm fetch.
- Only the first-party WBSETCL career page and first-party PDF were requested.

### Captured route evidence

| Route | Status | Bytes | SHA-256 |
|---|---:|---:|---|
| https://www.wbsetcl.in/career.php | 200 | 66,006 | 5463af70abe922dfbf01a242d054dade254cf16322e773cff690c7e3d6f1f25b |
| https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf | 200 | 632,086 | 148cdc4dd163c5cd87c31125803916ff64827e0baf1de99381c494e624e581c8 |

- PDF Content-Type: application/pdf; body capture complete; 14 pages.
- Career body hash matches the earlier Session 31 capture for the same page.
- The canonical register host is wbsetcl.in while the observed first-party page uses www.wbsetcl.in. This difference remains recorded; no alias or canonical host change was made.
- The external DigiAlm application portal was intentionally excluded from capture. A separate text fetch returned 403; form runtime is not verified.

## 2. Recruitment notice facts from captured first-party source

REC/2026/04 dated 25-Nov-2026:
- Special Technical Assistant — 40
- Junior Engineer (Electrical) Grade-II — 100
- Junior Surveyor — 2
- Office Executive — 20
- Linesman — 40
- Total: 202 vacancies
- Online registration: 25-Nov-2026 11:00 a.m. through 15-Dec-2026 11:55 p.m.

The 14-page official notification is the authority for eligibility and application terms. The career page's publication date is not treated as the application deadline; the reader leaves application_window unset until notice-document evidence is separately parsed.

## 3. Source-specific reader candidate

Added:
- app/jobs/_watch/wbsetcl_reader.py
- app/jobs/_tests/m5/test_wbsetcl_reader.py
- app/jobs/_tests/m5/fixtures/wbsetcl_career_session39.html
- app/jobs/_tests/m5/fixtures/wbsetcl_career_session39.meta.txt

The fixture is the exact table#example subtree extracted from the captured career body; provenance records the source URL, run, commit and body hash.

Observed contract:
- table#example
- direct tr rows
- p.event contains Employment Notification reference and published date
- b contains notice title
- ul/a links contain detailed notification, online application and supporting-document links

The candidate reader preserves raw event text, notice reference, title, publication date and attachment labels; distinguishes detail PDF from application portal; records but does not fetch the external application URL; and never infers application-window dates from the listing publication date. Unknown pages remain UNRECOGNISED, not EMPTY.

This is a tested source-specific reader candidate only. No production dispatch, M5 assignment, accepted reader profile or canonical route was changed. Pagination remains NOT_TESTED.

## 4. Exact-SHA validation

GitHub Actions [B2 Session 31 validation run 46069481201](https://github.com/eduapexia-hub/apexia/actions/runs/46069481201) succeeded on candidate SHA d8c6d54df0d1e475951cfa03ebfd401181e527b9.

- B2 CSV integrity: PASS (20 files / 1,756 rows).
- Final integrity: PASS.
- M5 offline suite: PASS, 221 tests (includes six new Session 39 capture/reader tests).
- 28-row route capture integrity: PASS (9 fetched / 19 robots-policy skips).
- Four WordPress HTML reader profiles: PASS.
- 15-row family/reader addendum + Session 38 platform recheck: PASS (11 rows, zero platform promotions).
- Session 31–37 non-corpus continuity: PASS (54/54, zero remaining, zero canonical/assignment changes).
- Session 39 WBSETCL capture integrity: PASS (robots 404 policy recorded; two first-party routes fetched completely; body hashes and PDF type/size verified; no external application fetch).

Overall: PASS for bounded structural/regression/capture integrity only. This does not establish B2/M5 acceptance, live DigiAlm form operation, pagination completeness, legal identity for all 268 authorities or all 44 route/family disputes.

Validation receipt commit: 59eb2b04a391e052ead3d44c98555bf75ad4a402.

## 5. Remaining B2 blockers

- Original 13 family + 2 listing historical row-level dispute IDs/values/source pointers remain unrecovered; R-001/R-002 BLOCKED.
- R-003 remains OPEN / NOT ADJUDICATED.
- 19 parser-family differences and 44 route differences remain separate populations.
- Eleven P4-only family/platform cases remain unpromoted; Session 39 candidate parser does not close family or pagination acceptance.
- Hostless 50, source-URL-less 42, alias groups 24, public-label differences 7, unmatched B1 primary 186 / secondary 44, multi-match 5 and high-severity conflicts remain separate/overlapping control populations.
- GBDA domain/content-integrity, MAKAUT/Murshidabad owner approval and WBMSC acronym collision remain open.
- B2 IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## 6. Next actions

1. Review WBSETCL source-specific parser output over every row and classify non-recruitment/contract notices without guessing.
2. Capture and parse the supporting domicile and scribe PDFs only through same-origin robots-first workflow.
3. Verify external DigiAlm robots policy before any attempt; never submit a form.
4. Test page pagination and archive completeness; keep reader candidate unaccepted until terminal-page evidence.
5. Continue historical 13+2 recovery and remaining family/route/conflict adjudications.
