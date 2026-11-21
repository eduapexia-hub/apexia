# M4 checkpoint (canonical, final)

**Status: IMPLEMENTATION COMPLETE. Recommended for owner acceptance with disclosed limitations. NOT DECLARED CLOSED.** Full record: `docs/m4/M4_EXIT_REPORT.md` (final). Carry-forward register: `docs/m4/M4_CARRY_FORWARD.md`. Superseded report: `docs/m4/history/M4_EXIT_REPORT_pre-final_f663738.md`.

Repository: `/home/user/work/apexia_repo`, branch `jobs/m0-skeleton`, origin `https://github.com/eduapexia-hub/apexia.git` (token-free). Pushed HEAD: see the final commit line below.

## Remaining items (none is a demonstrated software defect)
1. **Rendered HTML check of the 44 included app routes: BLOCKED BY ENVIRONMENT.** Only `/` was rendered (HTTP 200, one `<h1>`). The dev server died under memory pressure. Inclusions rest on source review. Next: run the rendered check on a machine with more memory, using `docs/m4/sitemap_audit/render_check.py` against a running server, and record results.
2. **Production build: BLOCKED BY ENVIRONMENT** (memory limit, SIGKILL). No production output exists. Next: `next build` on a larger machine only. Do not run `npm run build`.
3. **Deployment: MISMATCH.** After commit `69c59b1`, the live sitemap returned 134 entries (pre-M4), expected 705. Cause not investigated. No further polling. Recheck only when a new completion signal appears.
4. **Full M2B/Life/M4 regression at closure:** the targeted suites passed at `f663738` (feeds 23/23; P1 7/7; Life unit 88/88; sitemap integrity 13/13). The earlier-run suites (no-JS, links, axe, search fallback, Life browser and offline, composites, roles) were not rerun because their inputs have not changed. Rerun once if any Jobs HTML or Life code changes.
5. **Owner acceptance of M4** (see the recommendation in the exit report §18).

## Settled decisions (do not reopen)
- **Scope:** the current M4 Blueprint ("The Jobs section, built", line 140) governs. LEAD_ORDERS W8–W10 is M2B historical process documentation. Its missing batch commits and wave reports are a named historical gap. No retrospective records are fabricated. Closed.
- **CF-10:** M2B M4 batch record, closed with named gap. Not an M4 blocker.
- **CF-11** offline Jobs: deferred by owner. **CF-12** A–Z for posts (P5): deferred by owner. **CF-13** Pillars 2 and 3: separate future roadmap workstreams.
- **Sitemap route policy (owner-binding):** 44 app routes INCLUDE, 89 EXCLUDE, each with a reason in `docs/m4/sitemap_audit/route_classification.json` (133 entries, each once). `/practice`, `/daily-quiz` and `/contact` remain excluded until verified real content or a real contact destination exists. `child-development-basics` retained after content review; flagged as a content candidate.
- **Final sitemap:** 705 URLs (661 Jobs + 44 app). The 794 figure is superseded. The sitemap is generated from `app/jobs/_gen/app_sitemap_allowlist.json`, and integrity is checked by `docs/m4/sitemap_audit/sitemap_integrity.py` (13/13).
- **robots.txt:** unchanged. Single Sitemap line `https://apexiawb.pages.dev/sitemap.xml`.
- **Old directory `/home/user/work/apexia`:** CLOSED as an obsolete pre-policy snapshot (no unique M4 work). Not to be revisited. Not to be copied.
- **P1–P4:** complete; not restarted. **P6** no-JS audit (661/661, earlier run) and **P7** search fallback (PASS, earlier run): implemented; not restarted without a relevant regression.

## Verification (this run, at the final commit)
- Feeds 23/23 · P1 vacancy detail 7/7 · Life unit 88/88 · sitemap integrity 13/13.

## Verification (earlier run, inputs unchanged)
- No-JS 661/661 · content 28/28 · search fallback PASS · links 13,111, 0 broken · axe 22 checks, 0 serious/critical · numbers PASS · performance PASS · M2B composites 31/31 · M2B roles 6/6 · Life browser 31/31 · Life offline PASS · Life a11y tree PASS.

## NOT RUN / NOT TESTED
- NOT RUN (unavailable environment): M2B `gallery-gate`, `ld15`, `m2t`, `t8_bengali`, `t12_work`.
- NOT TESTED: screen-reader testing; physical Android.

## Changes in this run
- Classified child-development content (retained); added exactly-once and reason assertions to `classify.py` (classification unchanged: 44/89).
- Added `sitemap_integrity.py` (13/13) and `render_check.py` (tool; not completed).
- Preserved interrupted render output as `render_check_PARTIAL_interrupted.json` (not a verification result).
- Restored `next-env.d.ts` (auto-modified by the dev server; file-specific checkout).
- Appended the LEAD_ORDERS decision and environment-blocked items to `M4_CARRY_FORWARD.md`.
- Rewrote `M4_EXIT_REPORT.md` (final, 18 sections, acceptance matrix). Preserved the pre-final version under `docs/m4/history/`.
- Rewrote this checkpoint and `M4_CLOSURE.md`.

## Not to stage
`bank-integrity.generated.json` (absent; never create or stage it). `.next/`, `node_modules/` and other build artefacts.

## Restore rule
`build.mjs` deletes and rewrites `public/jobs`, including the Life tree. After any build, restore `public/jobs/life` and `public/jobs/assets/{life.js,life.css,life-engine.mjs}` from a copy taken before the build. Do not run `/home/user/work/clone.sh` (it deletes the working tree).

## Final commit
Recorded in the commit message and `git log`; see `docs/m4/M4_EXIT_REPORT.md` §13.
