# M4 checkpoint (canonical)

**Status: IMPLEMENTATION COMPLETE, NOT CLOSED.** Full record: `docs/m4/M4_EXIT_REPORT.md`.

## Blockers to closure
1. **No git history in this sandbox.** `/home/user/work/apexia` has no `.git`. The M4 work is uncommitted here. Last recorded commit `aa8e05d` cannot be verified. Re-establishing the repo would use `clone.sh`, which deletes the working tree first. Needs owner approval (back up first).
2. **Deployment verification not run** (baseline P8, completion condition 6). Needs one check after the final commit is pushed. Not polled.

## Package state (baseline numbering)
- P1 vacancy cards and detail: complete, accepted, not rebuilt.
- P2 vacancies CSV: complete.
- P3 RSS: complete.
- P4 sitemap: complete. Corrected this run: one `public/sitemap.xml` (app entries minus robots-disallowed paths, plus 661 Jobs pages, 794 total). Separate `/jobs/sitemap.xml` retired.
- P5 A–Z for posts: DEFERRED BY OWNER (CF-12). The directive's "P5/P6" wording refers to the no-JS audit, which is P6 here.
- P6 no-JavaScript audit: complete. 661/661 pages; content 28/28; links 13,111, 0 broken; resources 200.
- P7 search fallback: complete. Defect fixed: the dead form is hidden without scripts.
- P8 closure regression: run, except deployment verification (blocked, see above).

## Defect records
- Home "Recent notices" date defect: NOT reproduced; no code change; regression tests in place.
- `/admin` was listed in the sitemap although robots.txt disallows it. Removed.
- robots.txt: already declares one absolute Sitemap line (`https://apexiawb.pages.dev/sitemap.xml`). Unchanged. Earlier note that it lacked one was wrong.

## Verification this run (details in exit report)
Feeds 22/22 · P1 7/7 · nojs 661/661 · nojs content 28/28 · search fallback PASS · links 0 broken · axe 22/22 zero serious/critical · numbers PASS · perf PASS · M2B composites 31/31 · M2B roles 6/6 · Life unit 88/88 · Life browser 31/31 · Life offline PASS · Life a11y tree PASS.

NOT RUN (unavailable environment): m2b gallery-gate, ld15, m2t, t8_bengali, t12_work.
NOT TESTED: screen reader; physical Android.

## Owner decisions still needed
1. Eligibility of app sitemap entries (`/login`, `/dashboard`, `/notifications`, `/onboarding`, `/daily`, `/learn/*/coming-soon` etc.). Not changed.
2. Blueprint "Jobs section" vs LEAD_ORDERS W8–W10 conflict, still unresolved in writing.
3. Permission to re-establish the git repository (see blocker 1).

## Restore rule
`build.mjs` deletes and rewrites `public/jobs`, including the Life tree. After any build: restore `public/jobs/life` and `public/jobs/assets/{life.js,life.css,life-engine.mjs}` from a copy taken before the build (git restore is unavailable while `.git` is absent).

## Sandbox tooling (test-only, not project dependencies)
Playwright (Python) and Chromium system libraries were installed; axe-core installed under /tmp/a11y. `package.json` is unchanged.
