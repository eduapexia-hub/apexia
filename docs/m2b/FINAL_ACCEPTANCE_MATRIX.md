# M2B FINAL ACCEPTANCE MATRIX — 2026-11-21 (final source; supersedes 2026-11-20 matrix)

Status words: PASS / PASS WITH OWNER-ACCEPTED LIMITATION / SUPERSEDED / OPEN / FAIL / BLOCKED.
Branch `jobs/m0-skeleton`. Tag `data-freeze-v1` → `0563cda` (unchanged). Source revision: the commit that contains this file
(see section 9 for the commit and the deployment record).

## VERDICT

**Technical gates: all PASS on one source revision** (LD15, T1–T12, 31 break-its, roles 6/6, build, numbers, perf, R18).
**M2B is not declared COMPLETE yet.** One mandatory requirement is OPEN: M4 batch record (section 7). It needs an owner decision.
The physical Android Bengali check is an owner-accepted limitation and is never reported as PASS.

## 1. Governance and owner decisions

| Requirement | Status | Evidence |
|---|---|---|
| Owner: LD15 and T12 both mandatory; no relaxation | PASS | `docs/m2b/PERF_LD15_T12_INVESTIGATION.md` sections 2–4 |
| T12 threshold 16 ms (AD-M2B-6), unchanged | PASS | `app/jobs/_tests/m2b/t12_work.mjs` THRESHOLD_MS = 16; `m2t.mjs` LIST_LIMIT_MS = 16 |
| T12 measure: non-overlapping main-thread work per frame; idle and display wait excluded; display cadence reported separately | PASS | `t12_work.mjs` self-test 8/8 (incl. `other_process_beginframe_ignored`, `idle_excluded`, `nested_tasks_not_double_counted`); `docs/m2b/T12-WORK.json` `runs[].cadence` |
| Sticky shelf-switcher removed (owner decision, final) | PASS | `jobs.css` `.jb-switch` normal flow; T10 PASS |
| Physical Android Bengali rendering | PASS WITH OWNER-ACCEPTED LIMITATION | T8 automated fixture PASS (4 widths); physical device NOT PERFORMED (owner accepted narrow limitation) |
| Credentials: values never printed; uploaded files and restored `.git` only | PASS | Cloudflare, GitHub and Supabase checks by status code only (earlier pass); no value in any file |
| Departments withheld from every public page and PR file (`DEPTS_PUBLISHED=false`) | PASS | build check; DB 50 / category 46 / handover 47 unreconciled; no count published |
| Supabase publishable-key exposure | PASS | RULINGS closure pass; no rotation required (owner) |

## 2. Lead rulings RL1–RL9 (RESET, authoritative text in `apexia_synthesis/LEAD_ORDERS_RESET.md`)

| Ruling | Status | Evidence (re-checked 2026-11-21) |
|---|---|---|
| RL1 27 untraced posts internal-only | PASS | 27 slugs (`docs/w2/untraced_posts.csv`); token-boundary scan of 681 files under `public/`: 0 hits; `posts.json` 321 rows |
| RL2 K1 live LCP under 1.0 s budget | PASS | RESET line 63 ("CLOSED, live LCP 346–364 ms"); live `docs/m2b/PERF_M2B_LIVE.json` `/jobs/` median 438 ms, `/jobs/sites/` 479–490 ms; local LD15 medians (final run) `/jobs/` 516, `/jobs/sites/` 746, `/jobs/posts/` 515, `/jobs/notices/` 541 ms |
| RL3 zero-link ledger 216 rows | PASS | `docs/w2/zero_link_posts.csv` 216 data rows = `posts.without_exam_link` 216 in `docs/NUMBERS.json` |
| RL4 never "exam not named" | PASS | `grep -ril 'exam not named' public` → 0 files |
| RL5 published-only contacts | PASS | composites `contactBlock` four states; break-it; "Not published on the page" retired |
| RL6 `/jobs/design` removed from production | PASS | `public/jobs/design/` absent; live `/jobs/design/` 404 (section 8) |
| RL7 home `/` not edited; one BACKLOG line | PASS | `git diff 0563cda HEAD -- public/index.html` 0 lines; working tree 0 lines; `apexia_synthesis/BACKLOG.md` RL7 line matches `docs/f1/PERF_F1.json` `/` (JS 230,934 B gz in 11 scripts; LCP 1,595 ms; TBT 795 ms; 3 third-party requests) |
| RL8 data freeze | PASS | tag `data-freeze-v1` → `0563cda`; `docs/DATA_FREEZE.md` |
| RL9 static HTML shell, no gallery (AD-M2B-9) | PASS | `/jobs/_gallery/` 404; `_gallery` and `__fixture` in `public/`: 0 |

## 3. F1 (`docs/f1/F1_VERIFICATION.md`, checked 2026-11-20 at `0563cda`)

| Requirement | Status | Evidence |
|---|---|---|
| F1 tasks 1–5 (RL1–RL3, RL8; display ready; conducts 28 + 240 = 268; syllabus 35 rows; data regenerated) | PASS | `F1_VERIFICATION.md` 1a–5; re-checked 2026-11-21: `docs/NUMBERS.json` 138 numbers, 11 identities (was 136 / 10 at verification; regeneration added 2 identities, verified by `assert-numbers` PASS) |
| Syllabus topics | PASS (recorded as missing) | 0 of 35 exams have a topic field; recorded, not invented (`docs/f1/syllabus_completeness.csv`) |
| M3 (Life Engine) | NOT STARTED | preparation handover only; see section 10 |

## 4. F2 (light shell, composites, RL6)

| Requirement | Status | Evidence |
|---|---|---|
| F2 task 1 — static HTML shell; JS-off reading | PASS | `LD15_EVIDENCE.json` `js_off`: `/jobs/` 3 rows, `/jobs/sites/` 268, `/jobs/posts/` 321, `/jobs/notices/` 7 |
| F2 task 2 — tokens; no new colours without derivation | PASS | Colour audit of `jobs.css` and `primitives.css`: every literal is either a token (`tokens.css`), derived (`rgba(146,64,14,·)` = `--amber800` #92400E at alpha; hover/active `color-mix()` of `--gold`, AD-M2B-12), or a documented derivation (`#fff`, AD-M2B-7), or neutral black at alpha for shadows/scrim. T1: 22 token pairs, 0 below 4.5:1. |
| F2 task 3 — components; ten status-pill shapes; "Retired domain" badge | PASS | T2: 10 pills, 5 distinct labels, none without label or border; build count of "Retired domain" = 6 |
| F2 task 4 — home: judge strip, search, three shelf cards, recent notices | PASS | judge strip from NUMBERS; GET search form to `/jobs/search/` (works JS-off); three shelf cards (`shelfCard`: conducting bodies, A–Z bodies, exams); "Recent notices" block of all 7 notices (AD-M2B-12); "from the corpus + 14 added by Apexia" on `/jobs/`; 360 px layout via T9/T10 |
| F2 task 5 — screenshots 360/390/768/1280 | PASS | 20 files in `docs/m2b/screenshots/` (home, notices, posts, sites, T8 Bengali × 4 widths) |

## 5. M2-T1…T12 (`docs/m2b/M2-T-RESULTS.json`, generated 2026-11-21T08:57:23Z, final source)

| ID | Status | Detail | Break-it |
|---|---|---|---|
| T1 contrast | PASS | 22 token pairs, 0 below 4.5:1 | caught (3 below) |
| T2 greyscale | PASS | 10 pills; 5 distinct labels | caught |
| T3 keyboard | PASS | 70 Tab stops; focus visible; folder aria-expanded; sheet Escape; focus return | caught |
| T4 axe | PASS | 14 runs (7 pages × 360, 1280 px); 0 serious or critical | caught |
| T5 bytes | PASS | M2 JS 3,029 B gz (budget 25,600 B); CSS 5,341 B gz | caught |
| T6 CLS | PASS | max 0 on 7 pages at 390 px; 0 at or above 0.05 | caught |
| T7 reduced motion | PASS | rule present; transition 0.16 s → 0 s | caught |
| T8 Bengali | PASS WITH OWNER-ACCEPTED LIMITATION | 4 widths; lang=bn; Bengali face; overflow 0; physical Android NOT PERFORMED | caught |
| T9 targets | PASS | 0 controls under 44 px at 360 px across 7 pages | caught |
| T10 reflow | PASS | 14 checks at 320 px; 0 horizontal overflow | caught |
| T11 print | PASS | 0 controls printed on 3 pages; PDFs 2 / 5 / 2 pp | caught |
| T12 p95 main-thread work per frame ≤ 16 ms | PASS | pooled p95 9.71 ms; see section 6 | caught |

## 6. T12 and LD15 (same source; details in `PERF_LD15_T12_INVESTIGATION.md`)

- **T12 pooled p95 9.71 ms (PASS).** p50 4.38 ms; max 19.08 ms; 1,193 frames over 5 traces.
- Individual run p95: 9.73, 10.21, 9.48, 9.95, 8.61 ms. All five included. Previous full-suite run on the same workload: 14.46 ms (host variance disclosed in PERF_LD15_T12_INVESTIGATION.md section 4).
- Raw per-frame work and cadence: `docs/m2b/T12-WORK.json`.
- Host: Linux sandbox; Chromium (Playwright 1.49.1); 390×844; 4× CPU; static serve on 127.0.0.1.
- **LD15 PASS:** `content-visibility:auto` on `.jb-list` (the long-list element, LEAD_ORDERS line 479, ADDENDUM_1 P4); `contain-intrinsic-size` sized to first-page rows; CLS max 0; LCP medians (final run) 516 / 746 / 515 / 541 ms, all under the 1.0 s budget (local emulation); 0 third-party; JS 1,088 B gz cold landing.
- Diagnostic: the row-level rule created one IntersectionObserver per row (`computeIntersections` 524.8 ms in one trace). Moving the rule to the list removed it from the profile.

## 7. M4, M5 and the Blueprint M2b list

| Requirement | Status | Evidence |
|---|---|---|
| M5 break-it per composite | PASS | 25 composite functions in `app/jobs/_gen/composites.mjs` each have ≥ 1 break-it; `composites.mjs` 31/31 cases caught. (The earlier "29" was a case count at that time, not a composite count.) |
| M1–M3 composite rules (null → "Not published"; deadlines only for application windows; N from corpus + M added by Apexia) | PASS | `windowStatus`, `countLine`, `judgeStrip` tests; `/jobs/` "from the corpus + 14 added by Apexia" |
| Blueprint M2b list (judge strip … load more) | PASS | `docs/m2b/BLUEPRINT_M2B_AUDIT.md` (item by item; sticky switcher and gallery SUPERSEDED with reasons) |
| **M4 batch record (W8, W9, W10: per-batch commits, screenshots, preview deploy, R13, wave report)** | **OPEN** | `docs/m2b/M4_BATCH_RECORD.md`: composites and screenshots exist; per-batch commits and per-batch wave reports do not. Owner decision needed. |

## 8. Build, data, live and release gates (final source, run 2026-11-21 08:4x–08:50 UTC)

| Gate | Result |
|---|---|
| `app/jobs/_gen/build.mjs` | PASS (exit 0; 654 pages; largest gz 10,763 B) |
| `app/jobs/_tests/assert-numbers.mjs` | PASS (138 numbers, 11 identities) |
| `app/jobs/_tests/assert-perf.mjs` | PASS |
| `scripts/assert-r18.mjs` | PASS |
| `app/jobs/_tests/m2b/composites.mjs` | PASS (31/31 break-its) |
| `app/jobs/_tests/m2b/roles_regression.mjs` | PASS (6/6) |
| `app/jobs/_tests/m2b/m2t.mjs` (T1–T12 with break-its) | PASS (ALL) |
| `app/jobs/_tests/m2b/ld15.mjs` | PASS |
| Live routes on the production alias (deployment `a0e21e5c` = `e553fc3`) | PASS | `/jobs/`, `/jobs/sites/`, `/jobs/posts/`, `/jobs/notices/`, `/jobs/exams/`, `/jobs/search/` 200; `/jobs/_gallery/`, `/jobs/design/` 404; `/jobs-skeleton` noindex, nofollow, noarchive; counts 268 / 321 / 35 / 7; four HTML routes and `posts.json` and `jobs.css` byte-identical to the local build of `e553fc3`; `docs/m2b/DEPLOY_EVIDENCE.json` |
| Live T12 (same instrument, live alias) | PASS | pooled p95 12.6 ms; runs 12.69, 12.86, 11.58, 13.46, 11.03 ms (`docs/m2b/T12-LIVE-E553FC3.json`) |
| Live LD15-type vitals (3 runs per route) | PASS | LCP medians 465 / 574 / 501 / 502 ms; CLS 0; 0 third-party requests (`docs/m2b/PERF_LIVE_E553FC3.json`) |

Roles: the public `authorities.json` `roles` field is the database array joined with ", " (268 rows, 0 mismatches). 18 rows carry the `conducts` token; 28 is the union with exam-linked authorities (the conducts split). Regression: `roles_regression.mjs` against `docs/m2b/roles_db_snapshot.json`.

## 9. Release

- Code commit `e553fc3` on `jobs/m0-skeleton`, pushed (`aa05213..e553fc3`).
- Cloudflare Pages deployment `a0e21e5c` for `e553fc3`: status success (API). Previous deployment `10712e79` = `aa05213`.
- Record: `docs/m2b/DEPLOY_EVIDENCE.json`. Live checks in section 8.
- This evidence file is committed after `e553fc3`; its own deployment is verified separately.

## 10. M3

M3 (Life Engine) is NOT implemented. Starting handover: `docs/m3/M3_START_HANDOVER.md` (preparation only).

## 11. Open items

1. **M4 batch record** (section 7): owner decision required (accept the consolidated delivery as a process limitation, or require a retrospective wave report).
2. Physical Android Bengali check: owner-accepted limitation (never PASS).
3. `docs/PERF_BASELINE.json` still holds the historical `/jobs/design` reference used by `assert-perf` (non-blocking; passes).
4. `fx13_ledger.py` comment cites 211 zero-link posts; the database, NUMBERS and CSV all agree on 216 (comment only).
5. Known non-blocking: `/favicon.ico` 404 (no favicon on the site; one console message on first load). Not a Jobs requirement; not changed.
6. Governance: RESET governs (owner). The handover text "never a lead order" is superseded; not yet copied into RULINGS as a separate ruling.
