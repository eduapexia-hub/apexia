# Senior Session 228 — B2G-4.2 exact-head script audit and runtime blocker (2026-12-04)

## Batch A — current live candidate and automation
PR #15 head is `25af0145f838c28f423bd7672011087214d0d027`, branch `senior/b2g-1-data-foundation-2026-12-01`, base `senior/b2g-0-blueprint-reconciliation-2026-12-01`. Exact-head GitHub Actions pull_request runs: 0; combined commit statuses: 0. No Actions workflow was dispatched. This is missing automation evidence, not a passing CI result.

## Batch B — exact package and generated-output gate
At the pinned head, `package.json` blob `549ae989f5a4dedbfe0bc80155a7325069570c7a` standard `npm run build` invokes snapshot, NUMBERS/performance, learning index, syllabus, question-bank, skeleton, Next build and R18/reasoning export checks. It does NOT explicitly invoke either standalone Jobs generator or Life Engine generator, nor the existing B2G-2.2–2.6 suites. Therefore the standard build alone cannot establish B2G-4.2 static Jobs acceptance.

Exact generator source:
- Jobs `app/jobs/_gen/build.mjs`, blob `3ead5444134b02409d079ceb8cddb323a0bcd0e1`, recursively removes/recreates `public/jobs`; source warns to run only in a clean/disposable worktree.
- Life `app/jobs/life/_gen/build-life.mjs`, blob `16ace1edb2aa0c69b8271c7f40e9853d4e08480c`, must immediately follow Jobs; restores `public/jobs/life/**` and Life assets. It does not make the prior Jobs output safe to preserve.

## Batch C — tests and acceptance tools re-pinned
- B2G-4.2 helper fixture `app/jobs/_tests/assert-b2g42-vacancy-notice-details.mjs`, blob `bb1c57d1ad1e34a73d93f3d191ffac3218ce4ce8`: 10 assertions.
- M4 vacancy output tests `app/jobs/_tests/m4/vacancy_detail.test.mjs`, blob `b354d533f06a8649df20908f6c072121a9ad5429`: seven detail routes, canonical/noindex, notice links, dates, panel/cancellation no status pill, break-it checks.
- Route reconciliation `app/jobs/_tests/m4/route_reconcile.py`, blob `52f3bfcac8ffa3a097898a9ccc99e6b3f84edd9e`: expected/generated/sitemap parity; `--no-fetch` is local-only.
- Internal links `app/jobs/_tests/m4/links_check.py`, blob `271ae012ce66f7d080d38da94573b41d506bf6f7`.
- Life Engine unit tests `app/jobs/life/_tests/engine.test.mjs`, blob `590fb0c59f784c0471baf6697cc8a02955207090`.

## Runtime attempt and limitation
Attempted a fresh `git ls-remote` for the exact repository branch from the available container; it failed because the container cannot resolve `github.com` (DNS). GitHub connector can fetch exact source files/tree, but cannot materialize a full repository checkout into a Node/Python execution environment. No full repo generator/test run was performed. Previously recorded isolated helper PASS (Node v22.16.0, 10 assertions) remains narrowly scoped and is not upgraded into full candidate acceptance.

## Required next gate
Obtain a clean disposable checkout at exact SHA `25af0145f838c28f423bd7672011087214d0d027` in a runtime environment, verify HEAD and clean status, hash frozen authorities/exams/posts/registers/notices/vacancies/relations JSON+CSV and `docs/NUMBERS.json`, then:
1. syntax-check Jobs/Life/helper/test files and run focused 10-assertion fixture plus M4 vacancy, Life Engine and relevant B2G-2/M2B suites;
2. run Jobs generator then immediately Life Engine generator; capture exact logs/exit codes;
3. run internal-link checker, route reconciliation `--no-fetch`, sitemap/route parity, seven vacancy page checks and Life Engine output review;
4. prove canonical data and NUMBERS hashes unchanged, inspect complete diff, and confirm clean status.

Live HTTP/unknown-route tests, browser/Playwright, Android, accessibility and Cloudflare preview remain separate qualifications. B2G-4.2 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. No merge, deployment, main/production, DB/schema/auth/RLS/secrets/settings, paid service, Actions dispatch or recovery archive mutation.
