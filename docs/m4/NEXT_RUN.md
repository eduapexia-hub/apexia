# M4 checkpoint (canonical)

**Status: NOT CLOSED.** Implementation complete for P1–P7; sitemap route policy applied and pushed as `69c59b1`. Full record: `docs/m4/M4_EXIT_REPORT.md`. Carry-forward register: `docs/m4/M4_CARRY_FORWARD.md`.

Repository: `/home/user/work/apexia_repo`, branch `jobs/m0-skeleton`. Pushed HEAD `69c59b1` (in sync with `origin/jobs/m0-skeleton`).

## Blockers to closure
1. **Deployment verification: MISMATCH (one check, not polled).** Pushed commit `69c59b1` (705 URLs). `https://apexiawb.pages.dev/sitemap.xml` returned HTTP 200 with 134 `<loc>` entries, the original pre-M4 root sitemap. It matches neither 705 nor the earlier 794. Cause not investigated (build lag or deployment not picking up the branch are both possible). Do not describe the deployment as successful. Next run: re-check once the preview build is confirmed, then reclassify.
2. **Rendered-HTML route check not obtained.** `next build` was killed by the sandbox memory limit (SIGKILL, twice). The sitemap classification therefore rests on source-level evidence. Retry on a machine with more memory, then confirm the 44 INCLUDE routes render with substantive content and that no EXCLUDE route is needed.
3. **Confirm the RC-level sitemap decisions** (see owner decisions).
4. **Full M2B/Life/M4 regression at closure** is not run yet. Run once, after the commit above.

## Route policy (owner-binding) — applied this run
- Source: `docs/m4/sitemap_audit/classify.py`. Output: `docs/m4/sitemap_audit/route_classification.json` (all 133 pre-policy app entries, decision and reason per route). Allowlist: `app/jobs/_gen/app_sitemap_allowlist.json`.
- Result: **44 app routes INCLUDE, 89 EXCLUDE.** `public/sitemap.xml` = 44 app + 661 Jobs = **705 URLs** (superseded: 794).
- INCLUDE: `/`, `/about`, `/privacy`, `/terms`, `/disclaimer`, `/refund`, `/exams`, `/exams/wb-police-constable`, `/exams/wbpsc-clerkship`, 12 subject hubs under `/learn` that hold at least one authored lesson, 16 authored lessons, 3 free mock tests (`/tests/wb-police-free-mock-1`, `-2`, `/tests/clerkship-free-mock-1`), `/formulas`, `/interview`, `/eligibility`, `/resources`.
- EXCLUDE (summary): login/dashboard/notifications/onboarding/admin; all `coming-soon` lessons; `/learn/economy`; 41 generated exam stubs; `/exams/live`; `/current-affairs` (format samples only); `/pyq`; `/calendar`; `/contact` (visible placeholder); `/daily`, `/daily-quiz`, `/practice` (question-bank runtime fetch, not verified); `/tests`, `/tests/live`, `/tests/auto`, `/tests/exam`, `/tests/series`.
- Test: `node --test app/jobs/_tests/m4/feeds.test.mjs` → **23/23** (22 before, plus a new P4 policy test that compares sitemap app entries with the classification INCLUDE set and checks excluded routes are absent).
- `public/robots.txt`: unchanged. Single Sitemap line `https://apexiawb.pages.dev/sitemap.xml`. `vacancies.csv` and `rss.xml` unchanged.

## Package state (baseline numbering)
- P1 vacancy cards and detail: complete, accepted, not rebuilt.
- P2 vacancies CSV: complete.
- P3 RSS: complete.
- P4 sitemap: complete; route policy applied (705 URLs). Separate `/jobs/sitemap.xml` retired.
- P5 A–Z for posts: DEFERRED BY OWNER (CF-12).
- P6 no-JavaScript audit: complete (661/661 at the earlier run; not restarted, no relevant regression).
- P7 search fallback: complete.
- P8 closure regression: pending (see blockers 1, 4).

## Judgement calls for owner review (made from source, not rendered)
- `/daily-quiz` and `/practice` excluded: they fetch the question bank at runtime and could not be verified as substantive. Include them if a render shows substantive public content.
- `/contact` excluded: visible placeholder for the official email. Include once a real channel exists.
- `/resources`, `/eligibility`, `/formulas`, `/interview` included as static content.
- `child-development-basics` included although it has only 3 sections and 8 practice items. It is the thinnest included lesson.
- `/refund` included: policy page; states that no payments are collected today.

## Defect records
- Home "Recent notices" date defect: NOT reproduced; no code change; regression tests in place.
- `/admin` was listed in the earlier sitemap although robots.txt disallows it. Removed in the earlier run; also excluded by policy.
- robots.txt: already declares one absolute Sitemap line. Unchanged. Earlier note that it lacked one was wrong.

## Verification
- Earlier run (before the route-policy change): feeds 22/22 · P1 7/7 · nojs 661/661 · nojs content 28/28 · search fallback PASS · links 13,111, 0 broken · axe 22 checks, 0 serious or critical · numbers PASS · perf PASS · M2B composites 31/31 · M2B roles 6/6 · Life unit 88/88 · Life browser 31/31 · Life offline PASS · Life a11y tree PASS.
- This run: feeds 23/23 (targeted, for the changed package). The other suites are not rerun; the route policy changes only sitemap entries, not Jobs HTML.

NOT RUN (unavailable environment): m2b gallery-gate, ld15, m2t, t8_bengali, t12_work.
NOT TESTED: screen reader; physical Android.

## Changes in this run (committed `69c59b1`, pushed)
- Modified: `app/jobs/_gen/feeds.mjs`, `app/jobs/_tests/m4/feeds.test.mjs`, `public/sitemap.xml`, `docs/m4/M4_EXIT_REPORT.md`, `docs/m4/NEXT_RUN.md`.
- New: `app/jobs/_gen/app_sitemap_allowlist.json`, `app/jobs/_tests/m4/app_route_inventory.py`, `docs/m4/sitemap_audit/` (inventory, classification, pre-policy URL list, classify.py).
- Not staged: `bank-integrity.generated.json` (absent; never create or stage it). `node_modules` and `.next` are build artefacts.

## Owner decisions still needed
1. Confirm the judgement calls above (especially `/daily-quiz`, `/practice`, `/contact`).
2. Blueprint "Jobs section" vs LEAD_ORDERS W8–W10 conflict, still unresolved in writing (recorded under CF-10).

## Restore rule
`build.mjs` deletes and rewrites `public/jobs`, including the Life tree. After any build, restore `public/jobs/life` and `public/jobs/assets/{life.js,life.css,life-engine.mjs}` from a copy taken before the build. Do not run `npm run build` (it regenerates `bank-integrity.generated.json`); use `next build` only, with enough memory. Do not run `/home/user/work/clone.sh` (it deletes the working tree).

## Sandbox tooling (test-only, not project dependencies)
Playwright (Python) and Chromium system libraries installed; axe-core installed under /tmp/a11y. `package.json` unchanged.
