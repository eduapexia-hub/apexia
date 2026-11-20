# FX14 record — Jobs cold landing, LCP, third-party (commit 0d8316f, live 9f5a01f2)

Status: **PARTIAL**
- Reason 1: `/jobs/design` breaches LD15 cold-landing (225.4 KiB gz vs 90 KB) and cannot be measured for LCP live (no LCP element; 3 of 3 runs null). Both are covered only by the single LD17 waiver (`docs/PERF_WAIVERS.json`, expires W3-SHELL). No other Jobs route breaches.
- Reason 2: K1 (owner reading 524 ms for live `/jobs-skeleton`) is not reproduced and not explained by a cause in the code. See K1 below.

## Fix (FX14a) — what changed
- Before: `/jobs-skeleton` fired 6 Supabase REST GETs on load (live `7032e207`, `fx14_requests.py`).
- After (`0d8316f`, live `9f5a01f2`): 1 request on load, 0 third-party on load; the same 6 requests fire on first pointerdown/keydown/focusin/touchstart (`activate()`).
- JS-off visible text unchanged: `/jobs-skeleton` 309 words (browser innerText, `js_off_0d8316f.json`).

## Perf line, `/jobs-skeleton` and `/jobs/design` (transfer bytes, `perf_line_0d8316f.json`)
| route | HTML raw/gz/br | JS raw/gz/br (files) | CSS raw/gz/br | cold-landing JS gz |
|---|---|---|---|---|
| /jobs-skeleton | 20,920 / 6,897 / 6,928 | 0 (inline 11,828 raw / 3,933 gz) | 0 (inline) | 3,933 B local gz (baseline 3,697 B; +236 B = activation code) |
| /jobs/design | 16,792 / 4,059 / 4,051 | 772,287 / 230,934 / 232,128 (11 files) | 60,821 / 12,358 / 12,507 (2 files) | 230,934 B (225.4 KiB) — WAIVED |
| / (outside Jobs, measure only) | 115,671 / 19,485 / 16,098 | 772,287 / 230,934 / 232,224 (11) | 50,816 / 9,159 / 9,222 (1) | 230,934 B — not gated (R15) |
Data (live, same deployment): authorities.json 109,517 / 11,639 / 12,026; posts.json 59,953 / 6,857 / 7,245; search-index.json 62,840 / 12,227 / 12,423 (raw/gz/br).
Brotli is the live server's `br` transfer (curl `Accept-Encoding: br`), not a local encoder.

## LCP / CLS / TBT, mobile 390×844, 4× CPU, 1.6 Mbps / 150 ms RTT, Chromium
| target | runs | LCP median | CLS | TBT median | delta vs PERF_BASELINE `/jobs-skeleton` LCP 328 |
|---|---|---|---|---|---|
| live `9f5a01f2` (0d8316f) /jobs-skeleton | 5 | 320 (304,332,320,368,300) | 0 | 0 | −8 |
| live `9f5a01f2` (0d8316f) /jobs-skeleton | 5 (repeat) | 340 (352,340,328,376,300) | 0 | 16 | +12 |
| live `9f5a01f2` /jobs/design | 3 | null (no LCP element) | 0 | 136 | not measurable |
| live `3721468e` (ee9a274) /jobs-skeleton | 5 | 400 | 0 | 26 | +72 (prior reading) |
| live `7032e207` (55ba668) | 2×5 | 370 | — | — | prior |
| live `bbd1fe94` (d4b1fc1) | 2×5 | 346 | — | — | prior |
| live `09ebe04a` (6119aea) | 2×5 | 376 | — | — | prior |
Local A/B (static, same machine): W2-era 268/292 medians; HEAD 274/284 — within noise.

## K1 — owner reading 524 ms (updated for final deployment 4ff6b482 = 1e15593)
- Source of 524: `docs/PERF_BASELINE.json` "live" block, `/jobs-skeleton.html`, runs [556, 524, 452], median 524, deployment bbd1fe94 @ d4b1fc1. The W2 figure 328 is the "routes" block of the same file (and BUDGETS.md line 61).
- Same deployment re-measured later (fx14_lcp, 2×5 runs): medians 346 and 346. Not reproduced.
- Final deployment 4ff6b482 (= 1e15593, final HEAD): /jobs-skeleton runs [372, 328, 364, 364, 352], median 364; TBT median 17; CLS 0.
- Home `/` (outside Jobs, measure only, R15): LCP runs [3444, 3388, 3360], median 3388.

- Owner reported live `/jobs-skeleton` LCP 524 ms against W2 baseline 328 ms.
- Measured live at 6119aea (W2-era), 55ba668, d4b1fc1, ee9a274 and 0d8316f: medians 346–400 ms; pooled run range 300–476 ms across 30+ runs.
- 524 ms is not reproduced. The W2 baseline 328 ms sits inside the observed run range. The code path that differs between these deployments (the third-party fetch) is removed in 0d8316f and does not change the LCP median on the live page.
- K1 status: **OPEN** until the owner re-measures the 0d8316f deployment. The lead decides closure. Reason: the 524 ms reading has no run file in the workspace.

## AGENT DECISION AD-FX14-1 — live `/jobs/design` export
- Production returns a null design body unless `APEXIA_INCLUDE_DESIGN=1`, but the heavy chunks still ship on that route (225.4 KiB gz), so the route is a visitor-facing Jobs page in the heavy shell. LD17 allows exactly this one route, until W3-SHELL.
- Decision: keep the current export. Do not remove the route. Reason: LD17 names this route and its breach; removing the route would change the page the lead waived.
- Reversal: if the lead rules the live route must not ship the heavy shell before W3-SHELL, remove `/jobs/design` from the production export (rebuild with the flag unset and delete the route's chunks from that path).

## Remaining for FX14 close
- None that the lead must resolve, except K1 re-measurement by the owner (above). FX14 stays PARTIAL until the lead rules on K1 and on AD-FX14-1.
