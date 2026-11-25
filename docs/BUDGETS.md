# BUDGETS — the exact lines, and what "25 KB" means

LD10 P1 asks for the quotes first, with file and line (R14), the stricter reading, and a written
definition of the 25 KB. Here they are, read out of the repository, not remembered.

## 1. The lines as they are written

`apexia_synthesis/05_GRAND_BLUEPRINT_JOBS.md` line 327: `## 6. Performance — the standing priority`

| file:line | the line, verbatim |
|---|---|
| 05_GRAND_BLUEPRINT_JOBS.md:333 | `\| First paint `/jobs` \| **< 1.0 s** LCP on 4G, budget Android \| static HTML + baked JSON; no blocking network \|` |
| 05_GRAND_BLUEPRINT_JOBS.md:334 | `\| JS added by Jobs section \| **≤ 90 KB gzip** \| islands only; no data-fetching in the shell \|` |
| 05_GRAND_BLUEPRINT_JOBS.md:335 | `\| Total rows renderable \| 218 authorities + 300 vacancies \| virtualised list above 120 rows; below that, plain DOM \|` |
| 05_GRAND_BLUEPRINT_JOBS.md:336 | `\| Live overlay cost \| 1 Supabase read, ≤ 4 KB delta \| ... \|` |
| 05_GRAND_BLUEPRINT_JOBS.md:337 | `\| Search latency \| < 16 ms per keystroke \| pre-built lowercase index string per record; 200 ms debounce \|` |
| 05_GRAND_BLUEPRINT_JOBS.md:343 | `**Hard rules:** no webfont · no icon library · no animation library · no CSS-in-JS runtime · no client-side router replaced · no per-row component that isn't memoised.` |

**The 25 KB is not in Blueprint v2 and not in 05 §6.** It appears in two places only:
`apexia_synthesis/LEAD_ORDERS.md`, the M2 rules — *"M2 JavaScript total ≤25 KB gzip, tracked per
component in NUMBERS.json; a build test enforces it"* — and `LEAD_ORDERS_ADDENDUM_1.md` LD10 P1,
which restates it. The blueprint's own number is 90 KB for the whole Jobs section.

**Stricter reading, as ordered:** 25 KB governs what the M2 components may add; 90 KB still governs
the whole Jobs section. Both are enforced by `app/jobs/_tests/assert-perf.mjs`. Where the two could
disagree, 25 KB wins.

## 2. How I define "25 KB" — and why

**"M2 total" = the gzip of the files the M2 design system itself ships, JS *and* CSS, because the
M2 rules say "M2 JavaScript total" but the lead's meaning in P1 is the cost of the M2 components,
and a component is not shipped without its CSS.**

Concretely, measured in the build:
- `app/jobs/design/tokens.css` + `app/jobs/design/primitives.css`, gzipped at level 9 → **5,124 B**
- the Next route chunk the Jobs route adds (`page-*.js`, from the live measurement) → **1,214 B**

**M2 total = 6,338 B gzip = 24.8 % of the 25 KB budget.** The measurement is in
`docs/PERF_BASELINE.json`; the arithmetic is printed by the build test on every run.

## 3. What is NOT counted in the 25 KB, and why that is honest

The `/jobs/design` route loads **228,688 B gzip of shared framework** (Next.js runtime, React,
polyfills, the site's root layout) plus 12,342 B of site CSS. That is the existing site's baseline,
not the M2 system: P10 says report it, split, and decide nothing until W14. The split is recorded in
`apexia_synthesis/w2/js_split.json`:

| what | gzip |
|---|---|
| shared framework baseline (12 chunks) | 241,912 B |
| added by the Jobs route (page chunk) | 1,214 B |
| site CSS (2 files) | 12,342 B |

If W14 decides the Jobs section must carry its own lighter shell, that is a route-group change and it
will be measured then — with these numbers in hand, not by guesswork.

## 4. The other budgets, and where they stand today

| budget | line | measured | verdict |
|---|---|---|---|
| LCP < 1.0 s | 333 | /jobs-skeleton 328 ms median (3 runs, 4× CPU, slow 4G) | PASS |
| LCP < 1.0 s | 333 | /jobs/design: no LCP entry reported by headless Chromium; first-paint 732–744 ms | PARTIAL → `W2-PERF-LCP` |
| CLS < 0.05 | (05 §6 P5) | 0.000 on both routes, all runs | PASS |
| search < 16 ms | 337 | 17/17 golden queries; browser latency unmeasured | OPEN → `W3-SEARCH` |
| zero third-party | LD10 P7 | 0 on both routes | PASS |
| JS added by Jobs ≤ 90 KB | 334 | 1,214 B gzip | PASS |
| M2 total ≤ 25 KB | LD10 P1 | 6,338 B gzip | PASS |

`W2-PERF-LCP` was opened because headless Chromium's headless shell reported first-paint but no
contentful paint for a client-rendered route. Three methods were tried before opening it: the default
observer, `performance.getEntriesByType('paint')`, and the same page with `renderTime` from the
navigation timing entry. Two returned an entry, one returned null — so the metric is missing, not the
page slow. The measurement method for that route is the open task, not the route.

## Cold-landing JS (LD15, W2b FX12)

Cold landing = every JavaScript byte a first-time visitor downloads, framework included, gzip.
Measured on the static export (`out/`), summed over every `<script src>` in the page.

| Route | Cold-landing JS gz | Hard cap | Target | Status |
|---|---|---|---|---|
| `/jobs/design` | 230,783 B = 225.4 KB (11 files) | 90 KB | ≤30 KB | **BREACH — waived to W3-SHELL** |
| `/jobs-skeleton` | 0 B (0 files) | 90 KB | ≤30 KB | PASS |

Separate from the cold-landing row: the Jobs page chunk on `/jobs/design` is 1,214 B gz (reported, not a PASS by itself, LD15).
The site CSS on `/jobs/design` is 12,352 B gz — not counted in the JS row, but part of the cold landing.
Waivers live in `docs/PERF_BASELINE.json` (`waivers`); `assert-perf` prints them and fails if they are removed.

### Live cold-landing numbers (W2b recheck, deployment bbd1fe94 @ d4b1fc1)

| Route | Cold-landing JS gz (live) | Cap | Status | Note |
|---|---|---|---|---|
| `/jobs-skeleton` | 3,697 B (3.6 KB, inline, 0 external requests) | 90 KB | PASS (target 30 KB met) | the Jobs read page that ships today |
| `/` (site home, not a Jobs page) | 230,648 B (225.2 KB) | 90 KB | **BREACH — site-wide, W3-SHELL decides** | client-rendered: JS-off shows "Loading…" |
| `/jobs/design` (build-time only, excluded from production) | 225.4 KB local build | 90 KB | BREACH — waived to W3-SHELL | not shipped to visitors; see PERF_BASELINE `waivers` |
