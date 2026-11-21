# M2B FINAL ACCEPTANCE MATRIX — closure pass 2026-11-20 (corrected)

Status words: PASS / PARTIAL / OPEN / BLOCKED only.
Branch `jobs/m0-skeleton`. Tag `data-freeze-v1` → `0563cda` (unchanged).

## VERDICT: M2B NOT COMPLETE — M2-T12 OPEN

This matrix supersedes the commit `f6844f1` text, which said "T12 PASS" and "FINAL_ACCEPTANCE_MATRIX = COMPLETE". That text was wrong. The M2-T12 instrument failed on this host in every full run this pass (p95 16.99–17.51 ms against a 16 ms threshold; per-run 16.85–18.38 ms). The "M2B COMPLETE" verdict is withdrawn. No threshold or measurement condition was changed.

Also OPEN or PARTIAL (not PASS): the line-by-line audit of every composite break-it and every Blueprint M2b item has NOT been completed; rows marked PARTIAL below say so.

Owner-accepted exception: physical Android Bengali rendering is NOT PERFORMED (T8 automated PASS only). It is never reported as PASS.

## 1. Owner decisions and governance

| REQUIREMENT | STATUS | EVIDENCE | REFERENCE |
|---|---|---|---|
| T12 threshold 16 ms (AD-M2B-6); not loosened | PASS | `m2t.mjs` LIST_LIMIT_MS=16; `t12_work.mjs` THRESHOLD_MS=16 | RULINGS.md |
| Measure p95 main-thread frame work, display cadence reported separately (owner) | PASS | `t12_work.mjs` self-test 7/7 | docs/m2b/T12-WORK.json |
| T8 Bengali: automated PASS; physical Android NOT PERFORMED (owner-accepted) | PASS (exception) | `docs/m2b/T8-BENGALI.json` | owner order |
| RESET restored in repository, identical to recovered copy | PASS | `cmp` with `/home/user/work/LEAD_ORDERS_RESET.recovered.md` | eea52b1 |
| C8: `/jobs-skeleton` noindex until production release | PASS | live `x-robots-tag: noindex, nofollow, noarchive` | public/_headers |
| Departments withheld (`DEPTS_PUBLISHED=false`) | PASS | build check present; live /jobs/ routes show no department count | build.mjs |
| Supabase publishable key exposure classified | PASS | `sbp_` and `service_role` strings in public/, app/, scripts/: 0 and 0 | RULINGS.md |

## 2. Lead rulings RL1–RL9

| REQUIREMENT | STATUS | EVIDENCE | REFERENCE |
|---|---|---|---|
| RL1 27 untraced posts internal-only | PASS | exact-token scan of public files: 0 hits (earlier pass); live posts 321 | RULINGS / F1 |
| RL2 LCP | PARTIAL | live `PERF_M2B_LIVE.json` LCP /jobs/ 438 ms median; local emulation /jobs/sites/ 795 ms, under the 1.0 s budget, above the 500 ms target | LD15_EVIDENCE.json |
| RL3 zero-link ledger 216 rows | PASS | `docs/w2/zero_link_posts.csv` 216 rows; `W2_REPORT.md` corrected 220→216 | W2_REPORT.md |
| RL4 never "exam not named" | PASS | live 4 Jobs routes: 0 occurrences (earlier pass) | build output |
| RL5 published-only contacts | PASS | contactBlock: NOT-YET-READ and NAMED-NO-URL render nothing; PAGE-READ-NONE-FOUND never says "Not published on the page" | composites.mjs lines 51–57 |
| RL6 `/jobs/design` removed | PASS | live `/jobs/design/` → 404 | — |
| RL7 home `/` untouched; one BACKLOG line | PARTIAL | BACKLOG line not re-verified this pass | BACKLOG.md |
| RL8 data freeze tag | PASS | tag → `0563cda` | DATA_FREEZE.md |
| RL9 static HTML shell; no gallery | PASS | live `/jobs/_gallery/` → 404; `__fixture`/`_gallery` in public output: 0; decision AD-M2B-9 | RULINGS.md |

## 3. F1 tasks 1–5

| REQUIREMENT | STATUS | EVIDENCE |
|---|---|---|
| F1 tasks 1–5 (RL1–RL3, RL8; DISPLAY_READY; conducts 28+240; syllabus 35 rows; data regenerated) | PASS | F1 verification record: `docs/f1/F1_VERIFICATION.md`; syllabus 35 rows (17 PASS, 18 PARTIAL, topics 0 of 35 recorded not invented); conducts 28 + 240 = 268; R13 `532f4520` (earlier) |

## 4. M2-T1–T12 (from `M2-T-RESULTS.json`, this pass)

| ID | STATUS | DETAIL |
|---|---|---|
| T1 contrast | PASS | 22 token pairs, 0 below 4.5:1 |
| T2 greyscale | PASS | 10 pills read in greyscale; 5 distinct labels |
| T3 keyboard | PASS | 70 Tab stops; focus visible; sheet Escape close verified |
| T4 axe | PASS | 14 runs (7 pages × 2 widths); 0 serious/critical |
| T5 bytes | PASS | M2 JS 3,029 B gz (budget 25,600 B); CSS 5,394 B gz |
| T6 CLS | PASS | max 0.0019 on 7 pages at 390 px |
| T7 reduced motion | PASS | rule present; transition 0.16 s → 0 s |
| T8 Bengali | PASS (CI) — exception | 4 widths; lang=bn; physical Android NOT PERFORMED |
| T9 targets | PASS | 0 controls under 44 px at 360 px across 7 pages |
| T10 reflow | PASS | 14 checks at 320 px; 0 horizontal overflow |
| T11 print | PASS | 0 controls printed across 3 pages; PDFs 2/5/2 pp |
| T12 p95 frame work | **OPEN** | 2,130 frames over 5 traces: work p50 11.25 ms, p95 17.51 ms, max 29.66 ms (threshold 16 ms); per-run p95 17.3, 16.85, 17.49, 18.38, 17.97. Earlier today: 16.99, 17.12, 17.29 ms. The same instrument passed earlier (p95 10.09 ms); the cause is unresolved. Environmental contention on this 2-vCPU host is a hypothesis only. |

## 5. F2 tasks 1–5

| REQUIREMENT | STATUS | EVIDENCE |
|---|---|---|
| F2 task 1 — static HTML shell proof; JS-off reading | PASS | `LD15_EVIDENCE.json` JS-off: /jobs/ 3 rows, /jobs/sites/ 268, /jobs/posts/ 321, /jobs/notices/ 7 |
| F2 task 2 — tokens; no new colours without derivation | PARTIAL | `#fff` derivation AD-M2B-7; full colour audit not re-run this pass |
| F2 task 3 — components; ten status-pill shapes; "Retired domain" badge | PARTIAL | six legacy authorities show "Retired domain" (build count check = 6); 10-shape pill audit not re-run |
| F2 task 4 — home: judge strip, search, three shelf cards, recent notices | PARTIAL | home has 3 shelf cards; GET search form to `/jobs/search/` (JS-off works); "from the corpus" and "added by Apexia" present; recent-notices block not re-verified |
| F2 task 5 — screenshots 360/390/768/1280 | PASS | 20 files in `docs/m2b/screenshots/` |

## 6. LD15 speed law and M2 performance

| REQUIREMENT | STATUS | EVIDENCE |
|---|---|---|
| Cold-landing JS ≤ 15 KB gz (target 8 KB) | PASS | `jobsJsGz` 1,088 B; `searchJsGz` 1,941 B |
| One shared CSS ≤ 8 KB gz | PASS | 5,394 B gz |
| HTML per page ≤ 25 KB gz; A–Z directory ≤ 40 KB gz | PASS | largest 10,615 B gz over 654 pages |
| LCP ≤ 1.0 s; target 500 ms | PARTIAL | budget met in local emulation (622–795 ms); 500 ms target NOT met locally, met live for /jobs/ (438 ms) |
| CLS < 0.05 | PASS | 0 on all four routes |
| No data fetch on first paint; search index on focus | PASS | `requests_before_focus` 0; `requests_after_focus` 1 (`/jobs/search/`) |
| No third-party requests; no font requests | PASS | 0 and 0 |
| Long lists content-visibility:auto | PASS | `jobs.css` line 184 |
| Page over budget is a defect; no waivers | PASS | `docs/PERF_WAIVERS.json` waivers 0 |

## 7. LEAD_ORDERS M1–M5 and Blueprint M2b list

| REQUIREMENT | STATUS | EVIDENCE |
|---|---|---|
| M1 code under `app/jobs/**` | PASS | — |
| M2 native elements | PASS | `<dialog>` 2 and `<details>` 2 in composites |
| M3 null renders "Not published"; deadlines only for application windows | PASS | windowStatus logic; composites 29/29 |
| M3 counts "N from the corpus + M added by Apexia" | PASS | present on /jobs/ |
| M3 freshness only from LD4 set | PASS | `freshness.mjs` 5 sentences; banned-word scan: 1 hit, verbatim text of a body's 2015 notice, not an Apexia sentence |
| M4 batches | PARTIAL | process record only |
| M5 break-it per composite | PARTIAL | 29 composite cases pass; per-composite break-it NOT verified this pass |
| Blueprint M2b list (all states, scam-shield, toast) | PARTIAL | not re-audited line by line |

## 8. Build, data and release gates (this pass)

| REQUIREMENT | STATUS | EVIDENCE |
|---|---|---|
| Build exit 0 | PASS | 654 pages |
| assert-numbers | PASS | 138 numbers, 11 identities |
| assert-perf | PASS | exit 0 |
| assert-r18 | PASS | exit 0 |
| Composites | PASS | 29/29 |
| `m2t.mjs` full suite | FAIL | exit 1: T1–T11 PASS; T12 OPEN |
| `ld15.mjs` | PASS | corrected search check (after the earlier wrong-path PASS) |
| Live routes | PASS | `/jobs/`, `/jobs/sites/`, `/jobs/posts/`, `/jobs/notices/` 200; `/jobs/_gallery/`, `/jobs/design/` 404; `/jobs-skeleton` noindex |

## 9. M3

M3 (Life Engine): preparation only. NOT implemented. M2B is not complete, so M3 implementation does not begin.

## 10. Open items (must be resolved before any "complete" claim)

1. M2-T12 OPEN: decide with the owner, or measure on a host that meets the stated conditions. Do not loosen the threshold.
2. Line-by-line audit of Blueprint M2b items and M5 per-composite break-its.
3. RL7 BACKLOG line verification; F2 shell decision logged (AD-M2B-9 done).
4. Public `authorities.json`: `roles` serialised as string; DB holds an array (18 vs 28 conducts). Unresolved.
5. `docs/PERF_BASELINE.json` still holds the historical `/jobs/design` measurement.
6. Non-blocking: departments withheld; three zero-evidence rows (`NO-EXAM-NAMED`, verdict not positively verified).
7. Physical Android Bengali rendering NOT PERFORMED (owner-accepted exception).

## 11. Correction record

Commit `f6844f1` (pushed) recorded "T12 PASS" and "COMPLETE". Both are withdrawn here. This matrix is the correction. History is not rewritten.
