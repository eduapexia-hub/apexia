# M4 closure gate, build 9 (tree = 66fe80a + evidence only)

| Item | Command / artefact | Result |
|---|---|---|
| Full build | `npm run build` → `build9_npm_build.log` | exit 0; assert-numbers PASS (138 numbers, 11 identities, 6 files); assert-perf PASS; gallery-gate PASS; assert-r18 PASS |
| Number identities | `app/jobs/_tests/assert-numbers.mjs` | PASS: posts 348, search 658 |
| Post provenance leak | grep `provenance_state|UNTRACED|TRACED|untraced|FX17` over out/ | 0 hits. (`"provenance"` appears 1× in Life catalogue: the M3 case-law field already live; not post provenance) |
| Posts JSON/CSV | out/data/jobs/posts.json, posts.csv | 348 / 348 rows |
| Visual + focus + reduced motion | `visual_local_v9/`, `visual_local_v9.stdout.txt` | 20 screenshots; 0 overflow; 6/6 keyboard focus visible, outline solid 3px; reduced motion durations 0s |
| Bengali (T8 automated) | `T8-BENGALI-rerun-build9.stdout.txt`, `T8_build9_screenshots/` | PASS 360/390/768/1280, lang=bn preserved, face Noto Sans Bengali, overflow 0; break-it caught. Run on port 8795 (8791 held by another process) |
| List render profile | `docs/m4/evidence/profile/list_render_profile_build9.json` | PROFILE only, 3 runs; see note below |
| Live vs build | production 1bfe6ca1 vs out/ | 754/754 Jobs, Life, data and sitemap files byte-identical |
| Life validation | out/jobs/life/build-report.json | validation: passed; 38 pages |
| Preview / prod routes, golden, no-JS, tap, long-name | PREVIEW_eef9f150_*, PRODUCTION_1bfe6ca1_*, PREVIEW_eef9f150_tap44.json, PREVIEW_eef9f150_nojs_688.json | as recorded in R9-8 |

## List-render profile (not a T12 campaign; no threshold applied)
Median of 3 runs, 390x844, 4x CPU throttle:
- Network and navigation: TTFB 10.6 ms; response end 19.1 ms; DOMContentLoaded 128.5 ms; load 131 ms; FCP ~143 ms. jobs.css 23.9 KB transfer; jobs.js 2.9 KB.
- Startup main thread (load): task 152.5 ms (layout 51.8, style 34.0, script 11.8). Startup is the largest cost. All 348 rows are in the HTML for no-JS reading; JS then hides the 288 rows past the first page.
- List render (load-more steps 1–5): click-to-DOM median 74.1 ms in total; steps 2–5 about 5–16 ms each. First step includes the first reveal and profiler setup.
- CPU profile hot functions: `query`/`querySelectorAll` (jobs.js hidden-row lookup per click, 4.2 ms self), GC 8.6 ms. No single application function dominates.

FINDING (not fixed): the startup layout and style cost of laying out 288 rows that JS hides afterwards. A JS-gated CSS hide would remove that cost. It was NOT shipped because it changes the render path measured by the accepted T12 scroll window, and the three-campaign T12 budget is spent, so the final candidate would have no valid T12 result. It is recorded as OPEN (performance follow-up), not as a waiver of T12.
