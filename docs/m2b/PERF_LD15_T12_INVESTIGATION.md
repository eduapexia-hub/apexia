# LD15 × T12 performance investigation (2026-11-21)

Owner order: LD15 (`content-visibility:auto` on the long-list elements, LEAD_ORDERS line 479 and ADDENDUM_1 P4) and
T12 (p95 main-thread frame work ≤ 16 ms) must pass on the same source. Neither was relaxed. Budget: two optimisation iterations.

## 1. What was wrong

The earlier build applied `content-visibility:auto` to every row (`.jb-list > li.jb-row`), so `/jobs/posts/` had
321 auto elements. Chromium implements `content-visibility:auto` with an internal IntersectionObserver per element.

Single trace, `/jobs/posts/`, 390 px, 4× CPU, all rows revealed, 4 s scroll in 120 px steps (T12 workload):
raw trace `/var/tmp/apexia_offload/traces/cv_1.json` (second run `cv_2.json`, same profile).

| Self time (CrRendererMain) | ms |
|---|---|
| IntersectionObserverController::computeIntersections | 524.8 |
| PaintArtifactCompositor::Update | 252.0 |
| LocalFrameView::performLayout | 250.6 |
| Paint | 221.0 |
| Blink.PrePaint.UpdateTime | 199.4 |
| CullRectUpdate | 124.3 |
| HitTest | 95.6 |
| Document::recalcStyle | 91.6 |
| Blink.CompositingInputs.UpdateTime | 87.6 |

Root cause: the per-row auto elements. The observer work scales with the number of auto elements, and it ran every frame.

## 2. Change (iteration 1): the list is the content-visibility element

`app/jobs/pages/jobs.css`: `.jb-list { content-visibility: auto; contain-intrinsic-size: auto 56px; }`.
Rows carry no `content-visibility`. Each long list is now one element, which is the boundary LEAD_ORDERS names.

Same trace method, `cvlist_1.json` (`/var/tmp/apexia_offload/traces/`): the observer is no longer in the top 12.

| Self time | ms |
|---|---|
| Paint | 236.0 |
| Blink.CompositingInputs.UpdateTime | 103.3 |
| PaintArtifactCompositor::Update | 85.0 |
| Document::recalcStyle | 57.8 |
| Blink.PrePaint.UpdateTime | 38.5 |

Single-trace figures are diagnostic only. The authoritative numbers are the five-trace T12 protocol below.

## 3. Side effect found by T6 and corrected (not a T12 change)

With one 56 px placeholder for a whole list, skipped lists collapsed to 56 px and then grew to their real height on
first render (measured rendered heights: `/jobs/posts/` 834 px for 12 rows; `/jobs/sites/` 294 px for 2 rows). T6 measured
CLS max 0.1273 on one page.

Correction (`app/jobs/_gen/build.mjs`, `sizeLists`): each list gets an inline
`contain-intrinsic-size: auto <first-page rows × row height>px`. Row heights were measured at 390 px:
69 px compact rows (name only), 144 px rows with metadata. Rows past the first page (`jb-extra`, hidden by JS) are not counted.
Result: `/jobs/posts/` 828 px placeholder for 12 rows against 834 px measured. T6 CLS max 0.

## 4. Final verified results (final source, full suite run 2026-11-21 08:57 UTC)

Source: working tree at the commit that contains this file; built with `node app/jobs/_gen/build.mjs` (654 pages).

**T12 (authoritative protocol, five traces, first 2 frames excluded, 16 ms) — PASS:**
- Pooled p95 **9.71 ms**. p50 4.38 ms. max 19.08 ms. 1,193 frames.
- Individual run p95: 9.73, 10.21, 9.48, 9.95, 8.61 ms. All five included; none discarded.
- Per-frame work values and cadence: `docs/m2b/T12-WORK.json` (`runs[].work_ms_all`, `runs[].cadence`).
- Host: Linux sandbox; Chromium (Playwright 1.49.1); 390×844; 4× CPU throttle; static serve on 127.0.0.1.

**Run-to-run variance on this host (same protocol, same workload, same host, disclosed):**
the immediately preceding full-suite run on the same list-level build gave pooled p95 14.46 ms (runs 14.31, 14.65, 14.35, 15.23, 13.70).
Between those two runs the only source changes were the home-page "Recent notices" block and the hover colour derivation,
neither of which is on the posts workload. Both results are above the threshold-relevant band for this host's noise, and both pass 16 ms.
The final reported result is the final run, not the best of runs.

**LD15 (`app/jobs/_tests/m2b/ld15.mjs`, evidence `docs/m2b/LD15_EVIDENCE.json`) — PASS.**
- `content-visibility:auto` rule present on `/jobs/`, `/jobs/sites/`, `/jobs/posts/`, `/jobs/notices/`.
- LCP medians (local emulation, final run): `/jobs/` 516 ms, `/jobs/sites/` 746 ms, `/jobs/posts/` 515 ms, `/jobs/notices/` 541 ms; CLS max 0; 0 third-party requests; 0 font requests.
- Cold-landing JS 1,088 B gz; CSS 5,341 B gz; JS-off reading OK.

**T6 CLS:** max 0 on 7 pages at 390 px (after the placeholder correction).

## 5. Earlier intermediate T12 readings on this code (disclosed, not cherry-picked)

| Build | T12 pooled p95 | Note |
|---|---|---|
| list-level rule, no placeholder sizing, single run | 15.88 ms | runs 12.11, 16.57, 15.93, 16.13, 11.94 |
| list-level rule, no placeholder sizing, full suite | 13.07 ms | runs 13.24, 15.39, 10.86, 12.74, 13.23; T6 failed (CLS) |
| list-level + placeholder, full suite (earlier candidate) | 14.46 ms | runs 14.31, 14.65, 14.35, 15.23, 13.70 |
| **final (list-level + placeholder + home notices + colour derivation)** | **9.71 ms** | **reported result**; runs 9.73, 10.21, 9.48, 9.95, 8.61 |

The placeholder change adds inline style only; the posts workload is unchanged by the home-page and colour changes.

## 6. Iterations

- Iteration 1 (performance): list-level `content-visibility` (the fix above).
- Iteration 2 (correctness, not performance): placeholder sizing, required by T6/P5 (layout shift).
The list-level rule was not changed again after iteration 1.
No further CSS experiments were run. The removed row-level rule and the sticky switcher stay removed (owner decisions).
