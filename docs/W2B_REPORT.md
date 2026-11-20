# W2b-CLOSE checkpoint report (ADDENDUM 3, FX13–FX18)

Status: **OPEN — checkpoint, not complete.** FX13 is PASS. FX14–FX18 are OPEN. W2b is not closed and W3 has not started.

## 1. Six-line summary

1. FX13 done: the ledger of every change since W1 is generated from data (`docs/w2/ledger_changes.md`).
2. The nine authorities removed by FX10 were all named-no-URL duplicates. No watch row, contact row, authority link or register count was lost.
3. FX10 is re-graded PASS. Two merges are logged as AGENT DECISIONS with reversals (AD-FX13-1, AD-FX13-2).
4. Break-it for assert-perf passes → fails (exit 1) → restores with matching checksum.
5. HEAD `ee9a274` is live as deployment `3721468e` (success). Live counts match the database. No stale typed count on the Jobs pages.
6. Still OPEN: speed proof (FX14), R18 closure (FX15), exam-link audit (FX16), provenance unblock (FX17, FX9 currently BLOCKED), status hygiene (FX18).

## 2. Task | Verdict | Artefact | Commit

| Task | Verdict | Artefact | Commit |
|---|---|---|---|
| FX7 receipts | PARTIAL | `docs/W2_REPORT.md` (not re-rendered after FX13); FX7b explanations now in the ledger | 0f45b12 |
| FX8 zero-link enumeration | PARTIAL | `docs/w2/zero_link_posts.csv`; open items in FX16 | b5c3575 |
| FX9 post provenance | BLOCKED (R4, 24.4 % unverified) | `docs/w2/post_provenance.csv`; unblock in FX17 | 85e2a7e |
| FX10 register fix | PASS (AD-FX13-1, AD-FX13-2) | `docs/w2/ledger_changes.md` §2 | 183b22f |
| FX11 design route speed | PARTIAL (see FX14) | `docs/PERF_BASELINE.json` | 43499d7 |
| FX12 handover, budgets, errata | PARTIAL (see FX14) | `docs/BUDGETS.md`, `BLUEPRINT_V2_ERRATA.md` | 85e2a7e |
| FX13 ledger and receipts | PASS | `docs/w2/ledger_changes.md`, `docs/w2/assert_perf_breakit.txt` | 183b22f |
| FX14 speed proof | OPEN | — | — |
| FX15 R18 closure | OPEN | OI-FX13-1 | — |
| FX16 exam-link audit closure | OPEN | — | — |
| FX17 provenance unblock | OPEN | — | — |
| FX18 status hygiene | OPEN | — | — |

## 3. Evidence excerpts

**FX13a: the nine authorities (all origin named-no-URL, host null, contact fields empty before and after).**
```
pscwb     → psc-wb-gov-in        WebsitesTotalJobs__BestOne.txt:18
wbprb     → prb-wb-gov-in        1stSearch__WebsiteLists.txt:16
wbcssc    → westbengalssc-com    1stSearch__WebsiteLists.txt:25
wbbpe     → wbbpe-wb-gov-in      1stSearch__WebsiteLists.txt:24   (was cited as 17ff — corrected)
wbhrb     → hrb-wb-gov-in        1stSearch__WebsiteLists.txt:17   (line names wbhrb.in — AD-FX13-2)
madrasah-service-commission → wbmsc-com        1stSearch__WebsiteLists.txt:27
college-service-commission  → wbcsc-org-in    1stSearch__WebsiteLists.txt:26
wb-municipal-service-commission → mscwb-org    1stSearch__WebsiteLists.txt:18
prd-dlsc-wbprms → wbprms-in            Ecosystem__EcosystemA.pdf.txt:149-151
```
Counts: authority 277 → 268; named-no-URL 49 → 40; watch_config 218 → 218; authority_post 380 → 380; register_member 70 → 70.

**FX13c: assert-perf break-it.** Full output in `docs/w2/assert_perf_breakit.txt`. Summary: PASS (exit 0) → 5,000 random declarations appended → "M2 total 88408 B gz > 25600 B" (exit 1) → restored, sha256 `d145755e…` matches → PASS (exit 0).

**FX13d: R13 for HEAD.** Latest deployments: `3721468e` = `ee9a274` success; `589990eb` = `ac3f776` success. Live (alias `jobs-m0-skeleton.apexiawb.pages.dev`, identical bytes on `3721468e`):
- authorities.json 268 rows (109,517 B); posts.json 348 (59,953 B); search-index.json 658 (62,840 B); exams.json 35; notices.json 7; registers.json 4.
- CSV data rows: authorities 268, posts 348, exams 35, notices 7, registers 4.
- Stale strings ("352", "277", "671", "675", "263", "265", "99 posts") on `/jobs-skeleton`, `/jobs/design`, `/about`: 0 hits.
- `/` contains "5,893" (see OI-FX13-1).

## 4. AGENT DECISIONS

- **AD-FX13-1 (LD2 vs FX10).** LD2 says the ledger total is unchanged when a URL is found. FX10 (ADDENDUM 2) deleted nine named-no-URL duplicates, so the total fell 277 → 268. The bodies are now represented by canonical corpus rows. Reversal: restore the nine rows as origin named-no-URL and repoint the register members back to them.
- **AD-FX13-2 (canonical choice for WBHRB and WBBPE).** WBHRB was merged into `hrb-wb-gov-in` (host hrb.wb.gov.in). Its own corpus line (1stSearch:17) names `wbhrb.in`, which is already a separate corpus row `wbhrb-in`. WBBPE was merged into `wbbpe-wb-gov-in` (host wbbpe.wb.gov.in). Its corpus line (1stSearch:24) names `wbbpe.org`, which is already a corpus row `wbbpe-org`. Kept as merged because the names match exactly. Reversal: repoint those two register memberships to `wbhrb-in` and `wbbpe-org`.
- **AD-FX13-3 (evidence correction).** The FX10 script cited WBBPE at "17ff". The correct line is 1stSearch__WebsiteLists.txt:24. The ledger uses the correct line; the script is not edited (history preserved).

## 5. Open items

- **OI-FX13-1** `/` (site home, outside Jobs) contains "Kolkata Police's 5,893 posts…". This sentence is not in the corpus. R15 bars editing `/`. Lead decision needed; handled in FX15.
- **OI-FX13-2** `gen_numbers.py` overwrote the workspace mirror `apexia_synthesis/w1/NUMBERS.json`. The W1 baseline is kept at git `62bdb4a`.
- **OI-FX13-3** `assert-perf` reports `/jobs-skeleton` cold-landing JS as 0.0 KB, but the live measurement is 3,697 B gz. Resolved in FX14.
- **OI-FX14-1** `assert-perf` checks only the Jobs page chunk, not the cold-landing total (H3). Resolved in FX14b.
- **OI-FX16-1** Exam-link receipts: 116 W1-linked posts, plus 9 FX8 LINK-ADDED, plus 12 evidence-bearing links with no ledger record = 137 (`docs/w2/ledger_changes.md`). Resolved in FX16a.
- **OI-FX9-1** 85 of 348 posts (24.4 %) have no recorded source line. Unblock in FX17.

## 6. PERF line

| Route | Cold-landing JS gz | LCP | Source |
|---|---|---|---|
| `/jobs/design` | 225.4 KB (230,783 B) | 1,756 ms (local) | `docs/PERF_BASELINE.json`; waived to W3-SHELL |
| `/jobs-skeleton` | 3,697 B (live) | 524 ms (live, W2 measured 328 ms) | `apexia_synthesis/w2b/live_vitals.json`; not re-measured this checkpoint |
| `/` (outside Jobs) | 230,648 B (live) | 3,388 ms | measured only; not edited (R15) |

Delta vs baseline: not re-measured in this checkpoint. FX14 re-measures. Budgets are unchanged.

## 7. Phone links and RESOURCE REQUESTS

- Preview: https://jobs-m0-skeleton.apexiawb.pages.dev/jobs-skeleton
- Deployment: https://3721468e.apexiawb.pages.dev
- Ledger: https://github.com/eduapexia-hub/apexia/blob/183b22f/docs/w2/ledger_changes.md
- Break-it: https://github.com/eduapexia-hub/apexia/blob/183b22f/docs/w2/assert_perf_breakit.txt
- This report: https://github.com/eduapexia-hub/apexia/blob/183b22f/docs/W2B_REPORT.md

RESOURCE REQUESTS: none.
