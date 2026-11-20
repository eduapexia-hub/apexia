# W2b-CLOSE report (ADDENDUM 3, FX7–FX18)

Branch `jobs/m0-skeleton`. Final commit `1e15593`, live on Cloudflare deployment `4ff6b482` (success). Date 2026-11-20.

Verdict: **W2b is NOT complete.** FX9 and FX18 are BLOCKED-2. FX7, FX8, FX11, FX12, FX14 and FX16 are PARTIAL. No "WAVE W2b COMPLETE" line is issued (R20 is not met). W3 has not started.

---

## 1. Status by item (R1 words only)

| Item | Status | Evidence |
|---|---|---|
| FX7 receipts | PARTIAL | `docs/W2_REPORT.md` is not re-rendered after FX13 (still shows 137/211 wave-era numbers). |
| FX8 zero-link enumeration | PARTIAL | `docs/w2/zero_link_posts.csv` has 220 rows; live zero-link posts = 216 (`posts.zero_link`). 4-row gap not reconciled. |
| FX9 post provenance | BLOCKED-2 | 27 / 348 = 7.8 % UNTRACED (`provenance.unverified`, `provenance.unverified_pct`); bar 5 % (LD18). `docs/w2/untraced_posts.csv`. |
| FX10 register fix | PASS | 268 authorities = `authorities.total` = live `/data/jobs/authorities.json` (268). Ledger in repo (`183b22f`, regenerated). AD-FX13-1/2. |
| FX11 design route speed | PARTIAL | `/jobs/design` waived to W3-SHELL (LD17). Live LCP null (no LCP element). |
| FX12 handover, budgets, errata | PARTIAL | Waits on the FX14 K1 decision. |
| FX13 ledger and receipts | PASS | `docs/w2/ledger_changes.md` regenerated; `reason()` corrected for exam-link rows (150 rows = 129 + 21 at the time) and the zero-link CSV note (commit `7a65e15`). |
| FX14 speed proof | PARTIAL | Third-party fix live (0 on load, `9f5a01f2`). LCP, TBT, CLS and sizes measured (section 3). K1 open. `docs/w2/fx14/FX14_RECORD.md`. |
| FX15 R18 closure (K7) | PASS | `scripts/assert-r18.mjs` scans `out/**` and `public/*.html`. Jobs surface 12 typed counts, all NUMBERS values. Outside-Jobs hits reported, not failed. |
| FX16 exam-link audit (K3, seeded, UNRESOLVED) | PARTIAL | K3 gap closed (21 → 16, rule applied). UNRESOLVED 26 → 0 (AD-FX16-4). Recall test 22/25 before corrections. `docs/w2/fx16/FX16_RECORD.md`. |
| FX17 provenance trace (LD18) | PASS | 85 posts traced by three methods: 58 traced, 27 untraced. `docs/w2/fx17/FX17_18_RECORD.md`. |
| FX18 untraced ≤ 5 % or BLOCKED-2 | BLOCKED-2 | 7.8 % > 5 %. Breakdown in `docs/w2/untraced_posts.csv` (27 rows; every token present in corpus, wording differs). Reported to lead. |

Owner findings (ADDENDUM 3):

| K | Status | Note |
|---|---|---|
| K1 live LCP 524 ms | OPEN | Not reproduced at the same deployment (346 ms, 10 runs). The 524 reading is in `PERF_BASELINE.json` "live" block (3 runs, bbd1fe94). Lead decision. |
| K2 owner waivers invalid | PASS | Sole waiver source `docs/PERF_WAIVERS.json`; one LD17 waiver (two rule entries). Break-it: `docs/w2/fx14/waiver_breakit.txt`. |
| K3 9 vs 21 evidence links; zero-link CSV | PARTIAL | Evidence gap closed (16 rows, all rule COUNTS). CSV 220 vs live 216 still open. |
| K4 seeded 22/25, 20 UNRESOLVED | PARTIAL | UNRESOLVED resolved (0). Seeded table corrected (`seeded_quotes_fx16.csv`). Recall 22/25 before corrections; sample is 25 rows. |
| K5 authorities 277 → 268 | PASS | FX10 re-graded PASS (ledger in repo, checked against live). |
| K6 HEAD vs Cloudflare | PASS | `ac3f776` = deployment `589990eb` (success). Final `1e15593` = `4ff6b482` (success). |
| K7 typed counts in `out/` | PASS | FX15 scan extended. |
| K8 status words | PASS | This report and the status file use R1 words only. |
| K9 85 / 348 posts without source line | BLOCKED-2 | Now 27 untraced (FX18). |
| K10 wrong gate | PASS | R20 applied: no COMPLETE line. |

## 2. What changed in this wave

- `0d8316f` FX14a: skeleton makes no data request on first paint (6 Supabase GETs moved to first interaction). `docs/PERF_WAIVERS.json` (LD17). `assert-perf` reads only the waiver file; fails on stale or expired waivers; Jobs routes only. Break-it: `docs/w2/fx14/waiver_breakit.txt` (5 steps, sha256 restored).
- `052b155` FX14 record (perf line, K1, AD-FX14-1).
- `7a65e15` FX13 `reason()` corrected; ledger and `docs/NUMBERS.json` regenerated.
- `6f91399` FX15 / FX16: typed-count scan extended; K3 rule applied (AD-FX16-1..3); UNRESOLVED resolved (AD-FX16-4); seeded table corrected; recall test.
- `1e15593` FX17 / FX18: 85 posts traced (three methods); `provenance_state` added to `docs/w2/post_provenance.csv` (internal); `docs/w2/untraced_posts.csv`; FX9 BLOCKED-2.
- Live: `9f5a01f2` (0d8316f), `4ff6b482` (1e15593) deployed and measured.

## 3. Perf line (every wave)

Live deployment `4ff6b482` (commit `1e15593`). Transfer bytes as served (raw / gzip / brotli). Source: `docs/w2/fx14/perf_line_1e15593.json`, `cold_deploy_1e15593.json`.

- **/jobs-skeleton** HTML 20,920 / 6,897 / 6,928 B. JS 0 external (inline 11,828 raw / 3,933 gz). CSS inline. Cold-landing JS 3,933 B gz. Delta vs baseline 3,697 B gz: **+236 B** (first-interaction activation code). LCP median of 3 (runs 372, 328, 364) = **364 ms** (5-run median 364). CLS 0. TBT median 17 ms. Requests on load 1; third-party on load **0** (baseline live: 6).
- **/jobs/design** (WAIVED, LD17, expires W3-SHELL). HTML 16,792 / 4,062 / 4,052 B. JS 772,287 / 230,966 / 232,189 B (11 files). CSS 60,821 / 12,358 / 12,533 B (2 files). Cold-landing JS **230,966 B gz = 225.5 KiB** vs LD15 budget 90 KB (waived). Delta vs PERF_BASELINE cold JS gz 230,783: +183 B. LCP: null in 3 of 3 runs (no LCP element on the live page; TBT median 146 ms). CLS 0.
- **/ (site home, outside Jobs, measure only, R15)** HTML 115,671 / 19,484 / 16,099 B. JS 772,287 / 230,934 / 232,267 B (11). CSS 50,816 / 9,229 / 9,222 B. LCP median 3,388 ms (3 runs). Not edited.
- **Data**: `authorities.json` 109,517 / 11,639 / 12,026 B; `posts.json` 59,953 / 6,857 / 7,245 B; `search-index.json` 62,840 / 12,227 / 12,453 B.
- **Aggregate Jobs gate** (`assert-perf`): M2 6,338 B gz (budget 25,600), jobs chunk 1,214 B gz, third-party 0. PASS, with one WAIVED entry (`/jobs/design`).

Delta vs PERF_BASELINE `/jobs-skeleton` LCP: 328 → 364 ms (+36 ms, within the observed live range 300–476 ms). K1 is open for the 524 reading.

## 4. Receipts (commands and outputs)

- `npm run build` (full chain, including assert-numbers, assert-perf, render, `next build`, assert-r18): exit 0 (`/tmp/wt/npmbuild.log`, before FX15–18 data changes).
- `node app/jobs/_tests/assert-numbers.mjs` → `PASS — 136 numbers, 10 identities, 6 files agree (commit 6f91399)`.
- `node scripts/assert-r18.mjs` → `PASS — 12 typed counts in 3 Jobs pages, all NUMBERS values`; site scan `1509 typed counts, 822 not NUMBERS values outside Jobs (reported)`.
- `node app/jobs/_tests/assert-perf.mjs` → `PASS` (one WAIVED).
- DB (`apexia_kit/tools/q.py`): `posts.total` 348 · `posts.with_exam_link` 132 · `posts.without_exam_link` 216 · `exam_post` rows 145 · evidence rows 16 · `exam_link_state`: LINKED 132 / NO-EXAM-NAMED 216 / UNRESOLVED 0.
- Provenance (`docs/w2/post_provenance.csv`): TRACED 321 / UNTRACED 27 (`provenance.unverified` 27; 7.8 %).
- Live counts on `4ff6b482` (curl + JSON parse): `/data/jobs/authorities.json` 268, `/data/jobs/posts.json` 348. Third-party on load 0 (`fx14_requests.py` on `9f5a01f2`).
- Break-it (`docs/w2/fx14/waiver_breakit.txt`): waivers emptied → breach fails; waiver moved → breach fails and moved waiver reported stale; `expiry_status` DONE → fails; restored sha256 matches.

## 5. AGENT DECISIONS (each with reversal)

- **AD-FX13-1** Nine named-no-URL authorities removed (277 → 268). Reversal: restore nine rows; repoint register members.
- **AD-FX13-2** WBHRB merged to `hrb-wb-gov-in` and WBBPE to `wbbpe-wb-gov-in` while their lines name `wbhrb.in` and `wbbpe.org`. Reversal: repoint to `wbhrb-in` and `wbbpe-org`.
- **AD-FX13-3** FX10 script cited WBBPE at "17ff"; correct line is 1stSearch:24. Script not edited.
- **AD-FX14-1** `/jobs/design` production export kept (route waived, LD17). Reversal: remove the route from production before W3-SHELL if the lead rules so.
- **AD-FX16-1** Demoted four links that fail the rule on their cited line: clerk-2, staff-nurse, west-bengal-audit-service-officers, west-bengal-civil-service-executive-group-a. Rows: `docs/w2/fx16/demoted_links_rows_before.jsonl`. Reversal: re-insert rows, set LINKED.
- **AD-FX16-2** Demoted inspector-backward-classes-welfare (line reads "Inspector of Backward Classes Welfare") and miscellaneous-services (line names the exam, not a designation). Rows: `demoted_links_rows_before_2.jsonl`. Reversal: restore rows, set LINKED.
- **AD-FX16-3** Linked junior to sae-psc (`1stSearch__CSV.pdf.txt:20`). Reversal: delete row, set NO-EXAM-NAMED.
- **AD-FX16-4** Resolved all 26 UNRESOLVED rows to NO-EXAM-NAMED (no candidate line both ties the designation to a named exam). Candidates: `unresolved_by_rule.json`. Reversal: set those rows back to UNRESOLVED.
- **AD-FX17-1** Traced rows take `source_file`/`source_line` from the first hit (M1 → M2 → M3). Reversal: restore `post_provenance.csv` from `6f91399`.

The written rule (`apexia_kit/tools/fx16_rule.py`): a hit counts only if (1) the quote is verbatim on the cited line, (2) the post's name (parenthetical removed) is whole-word on that line, (3) a named exam title (not a commission acronym, not the designation itself) is whole-word on the same line.

## 6. Open items and blockers

- **BLOCKED-2 FX9 / FX18**: 27 posts (7.8 %) untraced after three methods. Every token of each name is in the corpus, but no single line carries the stored wording. Lead decision needed (accept a connector-level match, or accept the 27 as UNTRACED under LD18 with the 5 % bar waived).
- **K1**: 524 ms live LCP unexplained. Re-measure requested from owner on `4ff6b482`.
- **FX8 / K3 CSV gap**: `zero_link_posts.csv` 220 rows vs live 216. Four rows not reconciled.
- **FX7**: `docs/W2_REPORT.md` not re-rendered.
- **Seeded recall**: 22/25 before corrections; corrections in `seeded_quotes_fx16.csv`. Sample of 25 only.
- **Home `/` text**: "Kolkata Police's 5,893 posts" on `/`, `/notifications`, `index.txt`. Not a NUMBERS key. R15: not edited. Lead decision (OI-FX13-1).
- **Home `/` LCP**: 3,388 ms median (outside Jobs; measure only).
- **Design route**: 225.5 KiB gz cold JS and null LCP, waived to W3-SHELL (LD17). The heavy shell ships to a visitor-facing page until W3.
- **Post-level data**: 216 zero-link posts and 132 linked posts are in the DB; the public data JSON has no exam-link fields, so the public site did not change with FX16.

## 7. Next steps (lead)

1. Rule on FX9/FX18 (BLOCKED-2): the breakdown is in `docs/w2/untraced_posts.csv`.
2. Rule on K1 and on AD-FX14-1; owner re-measure of `4ff6b482` for K1 if wanted.
3. Reconcile `zero_link_posts.csv` (220) with live (216) to close FX8.
4. Re-render `docs/W2_REPORT.md` (FX7).
5. Decide the OI-FX13-1 text on `/` (R15 prevents an edit without lead order).
6. W3 has not started. R20: "WAVE W2b COMPLETE — send CONTINUE" will be issued only when every FX7–FX18 item is PASS or BLOCKED with R4 evidence.
