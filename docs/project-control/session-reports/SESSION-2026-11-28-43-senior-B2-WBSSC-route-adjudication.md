# Senior Session 43 — WBSSC recruitment route and cycle adjudication

- Date: 2026-11-28 (Asia/Kolkata)
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Existing PR #10 remains open/draft/unmerged.
- Scope: B2 only; robots-first GET capture; no external application, canonical or assignment change.

## 1. Route question

Session 30 recorded M5-FA-062 with historical entry route `https://www.westbengalssc.com/` and P4 listing route `https://www.westbengalssc.com/otr/recruitment/`. These are different page roles, not aliases: the former is the general entry; the latter is the direct teacher/non-teacher recruitment landing page. The P4 route is retained as the recruitment listing route.

## 2. Robots-first capture

Final capture run [46071108560](https://github.com/eduapexia-hub/apexia/actions/runs/46071108560) succeeded. It fetched:
- `https://www.westbengalssc.com/robots.txt`: HTTP 200, 2,676 bytes, SHA-256 `3073d1e371afb3271c7666148766fedc5145f7d8440f7114062db79b7bd58add`.
- P4 recruitment route: HTTP 200, 81,233 bytes, SHA-256 `cf8de7cc76b6d838ce84801b6cba8ab50b53c44c226348482489a594cfb70323`.
- 21-Jan-2026 provisional panel/waiting list PDF: HTTP 200, 45,586 bytes, SHA-256 `fbfa465682fbdf8058fcd4e6d637a2aadedc1a19758e248137534375d7256f6c`.
- 17-Feb-2026 Scribe Form PDF: HTTP 200, 61,186 bytes, SHA-256 `db8402ce6b03e8d00b7472903c08bb7bc5ef95d2919f86a4f964d7fddccde8d6`.
- 12-Oct-2026 revised preliminary list PDF: HTTP 200, application/pdf, 4,997,376 bytes; the existing 2 MiB safety cap prevented saving the body. This is recorded as TOO_LARGE_NOT_SAVED, not a successful content capture.

All four routes were robots-checked and remained same-origin. No WordPress probes. The external `old.westbengalssc.com` and `wbsschelpdesk.com` hosts were not fetched; no application submission.

The initial Session 43 attempts 46070918749 and 46071004920 contained path-resolution 404s for two PDFs; paths were corrected using the page-relative `../downloads/notice/` resolution. The final run is the authoritative capture for this session. The 2 MiB cap was not raised.

## 3. Recruitment-cycle distinction

The captured page title is "WBSSC Teacher and Non-Teacher Recruitment" and it contains notices for two distinct 2025 cycles:
- 2nd SLST(AT) 2025 — teacher recruitment; Class IX-X and XI-XII.
- 1st SLST(NTS) 2025 — non-teaching recruitment; Clerk and Group-D.

The 21-Jan-2026 PDF is a provisional panel/waiting-list notice for 2nd SLST(AT) 2025, Class XI-XII. The 17-Feb-2026 PDF is a Scribe Form notice for 1st SLST(NTS) 2025 and specifies Clerk and Group-D examination logistics. The page also lists a 12-Oct-2026 revised preliminary list for 2nd SLST(AT) 2025 Class IX-X, but its 4.997 MB PDF body exceeded the capture cap.

These are recruitment-cycle and post-application selection/examination notices. They do not establish a currently open application window. No deadline is inferred from a notice publication date.

## 4. Page and route structure

- The P4 path is the official recruitment landing page and contains 73 links in the captured HTML.
- No pagination control or AJAX configuration was observed in the page source; archive completeness is not established.
- The root entry route and recruitment path are retained separately by role.
- Old-site and helpdesk links remain separate origins, not canonical aliases. They require their own robots check and identity/route review before capture.

## 5. Row-level disposition

Added `B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION43.csv` for M5-FA-062. It supersedes the Session 30 "route-role not yet adjudicated" evidence state without rewriting the Session 30 CSV. Disposition: P4 route confirmed as the recruitment landing page; historical root route retained as general entry; role split, not alias. No canonical or assignment change.

## 6. Remaining work

1. Inspect the remaining same-origin notice, result and corrigendum chains; do not treat historical process notices as live vacancies.
2. If the Oct-2026 PDF must be content-reviewed, obtain approval for a bounded capture cap exception or another compliant evidence path; the cap was not raised.
3. Verify robots policy for old.westbengalssc.com and wbsschelpdesk.com separately before any capture.
4. Keep teacher and non-teacher cycle identifiers distinct and continue the 44-route adjudication register.

B2 remains IN_PROGRESS / NOT ACCEPTED; R-001/R-002 remain BLOCKED; R-003 OPEN; M5 NOT ACCEPTED; B3 NOT STARTED; M6 CLOSED.


## 7. Exact-SHA validation

GitHub Actions [B2 Session 31 validation run 46071343383](https://github.com/eduapexia-hub/apexia/actions/runs/46071343383) passed on candidate SHA `b369747d0f1821f7efb8bc6f74659928fc0940f5`.

- M5 offline suite: 225 tests PASS.
- B2 CSV integrity: 20 files / 1,756 rows PASS.
- Final integrity PASS.
- 28-row route capture integrity PASS.
- Four WordPress HTML reader profiles PASS.
- Session 38 platform recheck: 11 rows, zero promotions.
- Session 41 family evidence: one M5-FA-055 row, zero assignment changes.
- Session 39 WBSETCL capture integrity PASS.
- Session 42 WBSETCL reader census/hash/pagination integrity PASS.
- Session 43 WBSSC route capture integrity PASS: robots 200; four routes robots-checked HTTP 200; listing 81,233 bytes/73 links; two PDFs fully captured; one 4,997,376-byte PDF explicitly not saved under 2 MiB cap; zero external hosts fetched.
- Non-corpus continuity: 54/54, zero remaining, zero canonical/assignment changes.

This is bounded structural/regression/capture validation only. It does not establish archive completeness, old-site/helpdesk identity, production reader acceptance or B2/M5 acceptance.

Validation receipt commit: `4dc276e3635fb66f188d54fda267ca585701852f`.
