# M3 Life Engine — exit report (status as of 2026-11-19 build)

**M3 acceptance: OPEN. Not accepted.** The engine, profile, dashboard, journey, calendar, offline support and accessibility/performance gates are built and pass. Source coverage is incomplete, so criterion 3 is OPEN and M3 cannot close.

## 1. Exit criteria
The M3 exit criteria are not in any located file. The list below is derived from the owner's M3 scope order (2026-11-21) and the handover exit condition (`M3_START_HANDOVER.md` line 6). It is an agent derivation, not a quoted owner list.

| # | Criterion (derived) | Status | Evidence |
|---|---|---|---|
| 1 | Local profile; no account, login or server PII | PASS | Profile in `localStorage` only (`apexia.life.profile.v1`); browser test: no request leaves origin; no auth code in `life.js` |
| 2 | Exportable and importable JSON with schema versioning | PASS | `browser_test.py` export, valid round trip, rejects invalid JSON / wrong schema / future DOB |
| 3 | Structured eligibility rules with source attribution for every canonical exam and applicable post | **OPEN** | 9 rule records; 3 exams RULE-BACKED (misc-services, set, slst; slst XI–XII criterion still CANNOT BE DETERMINED); 6 DIRECTORY PATTERN ONLY; 17 CANNOT BE DETERMINED (incl. upper-primary-tet, reclassified from RULE-BACKED); 7 NOT ACCESSIBLE; 2 NOT PUBLISHED (`docs/m3/rules/coverage.json`) |
| 4 | Three-way result with source-backed explanations | PASS (mechanism) / OPEN (coverage) | `engine.test.mjs` 38/38; undetermined is never shown as eligible or ineligible; coverage gap in criterion 3 |
| 5 | Ranked "apply today": eligible AND open window only | PASS | Browser: closed exam not listed; `apply-today` empty state explains why; 38 engine checks |
| 6 | Seven-stage journey per exam | PASS | All 35 exam pages contain Discover → Next step (grep, all pages) |
| 7 | 12-month calendar from published dates only, India time | PASS (mechanism) | `calendar/` renders published windows (Asia/Kolkata); browser test. Only 5 published windows exist, so the calendar is sparse by design |
| 8 | Syllabus and preparation hooks on the exam record | PASS (placeholder) | Hook on each exam page; data shows 0 topics for every exam (`topics_status = MISSING`). No topics invented. No Syllabus pillar work |
| 9 | Offline-first | PASS | `offline_test.py`: after one online visit, dashboard, profile, calendar and an exam page render with network off. Service worker `apexia-life-a2e759dbd10b` |
| 10 | Accessibility | PASS (automated) / limitation | axe-core, WCAG 2.2 AA tags, 38 pages, 0 violations. Manual screen-reader and keyboard-only testing NOT performed |
| 11 | Performance budgets | PASS | Life JS+CSS 12,605 B gzip vs 90 KB Jobs budget. T12-Life p95 1.18 ms (16 ms threshold), latest run; single-task max 96 ms observed (not gated by p95). Runs vary by 0.2 ms at p95 between runs |
| 12 | Zero third-party requests | PASS | No third-party host in any Life page or asset; browser sessions issued no off-origin request. The PDFs are plain anchor links to official hosts |

## 2. Tests run and actual results
- `node --test app/jobs/life/_tests/` → 38 pass, 0 fail
- `browser_test.py` (Chromium, 27 checks) → 27/27 pass
- `offline_test.py` → OFFLINE PASS (4 pages)
- `a11y_perf_test.py` → axe: 0 violations on 38 pages; harness control 30 ms task measured ≥ 30 ms; T12-Life pooled over 5 traces (latest run): n=6618, p50 0.10 ms, p95 1.18 ms, max 96.21 ms → PASS
- `build-life.mjs` → validation passed (38 pages, 9 rules, 5 windows)
- `sha256sum -c docs/m3/notices/SHA256SUMS.txt` → both OK
- Deployment: **OPEN.** The branch preview `jobs-m0-skeleton.apexiawb.pages.dev` serves `apexia-life-6a8000dea713` (commit `81c37e9`). Final commit `4172d56` builds `apexia-life-a2e759dbd10b`. Checked at about 0 and 2 minutes after push; the preview had not updated. It is NOT verified as matching `4172d56`.

## 3. Source coverage and gaps
- Rule-backed (official notification): misc-services, set, slst. upper-primary-tet has a retained recruitment prerequisite only, reclassified to CANNOT BE DETERMINED. See `docs/m3/rules/rules.json`.
- Directory-pattern only (not a notification): 6 exams. Used only as a pattern, never as an eligibility verdict.
- No eligibility source: 29 exams. Shown as CANNOT BE DETERMINED or NOT ACCESSIBLE.
- Blocked official hosts (HTTP 500 / timeout): prb.wb.gov.in, wbpolice.gov.in, calcuttahighcourt.gov.in, wbpsc.gov.in, wbbpe.wb.gov.in, hrb.wb.gov.in, wbhrb.in. These cover jail-warder, excise, fire-operator, HC group D/clerical/LDC/stenographer and others. Not retried in this session beyond the PRB PDF.
- Third-party sites were never used as evidence.

## 4. Technical limitations
- Accessibility was tested automatically only. No manual screen-reader pass.
- The T12 adaptation measures main-thread task durations from a DevTools trace on the Life pages. This is not the M2 `/jobs/posts/` workload, so it is not directly comparable to the M2 T12 figure.
- The sandbox clock reads 2026-11-21; the build uses the session date 2026-11-19. Browsers recompute dates from the visitor's own clock.
- Composite break-it tests and R13 per-batch review (standing directives) are NOT complete.
- Physical Android testing was not performed (inherited M2 limitation, owner-accepted, never PASS).

## 5. Remaining work
1. Criterion 3: source the remaining exams from official notifications, or record each as CANNOT BE DETERMINED with the reason. Retry blocked hosts once each by a materially different method, then stop.
2. Composite break-it tests and R13 batch review.
3. Manual accessibility pass.
4. Deployment: re-check the preview until it serves `apexia-life-a2e759dbd10b`, then record it. Until then, deployment is OPEN.
