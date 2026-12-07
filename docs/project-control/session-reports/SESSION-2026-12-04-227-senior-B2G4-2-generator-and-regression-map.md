# Senior Session 227 — B2G-4.2 generator discovery and regression map (2026-12-04)

## Batch A — exact live candidate reconfirmed
Live PR #15 remains OPEN / DRAFT / UNMERGED at exact head `0892e2edc14ff0e03f178c19a706fef675dd90ed`. Repository recursive Git tree was fetched through GitHub API (4,305 entries, not truncated). This provided a complete path inventory at the pinned candidate, without changing branch state.

## Batch B — located the actual Life Engine generator and validated execution sequence
Exact source: `app/jobs/life/_gen/build-life.mjs`, blob `16ace1edb2aa0c69b8271c7f40e9853d4e08480c`.
- Its header explicitly says run AFTER `app/jobs/_gen/build.mjs`, which clears `public/jobs`.
- It writes `public/jobs/life/**` plus `public/jobs/assets/life*.{js,mjs,css}`, including catalogue, page HTML, service worker and build report.
- It does not itself clear the full `public/jobs` tree; it creates directories and writes its output. It still must follow Jobs generation to restore Life Engine output after Jobs' destructive reset.
- It performs its own data/rule/source validation and reports page/rule/window/calendar totals.

## Batch C — pinned tests and route/link tools
Exact candidate files:
- B2G-4.2 helper fixture: `app/jobs/_tests/assert-b2g42-vacancy-notice-details.mjs`, blob `bb1c57d1ad1e34a73d93f3d191ffac3218ce4ce8`; source states 10 assertions and expected PASS output.
- Generated vacancy-page M4 tests: `app/jobs/_tests/m4/vacancy_detail.test.mjs`, blob `b354d533f06a8649df20908f6c072121a9ad5429`. Requires Jobs generator first; tests seven detail pages, canonical/noindex structure, notice card links, home notice dates, panel/cancellation no-window-pill semantics, and break-it regressions for missing links/scripts/stale dates.
- Route reconciliation: `app/jobs/_tests/m4/route_reconcile.py`, blob `52f3bfcac8ffa3a097898a9ccc99e6b3f84edd9e`; expected routes plus generated index pages and sitemap, supports `--no-fetch` for local-only reconciliation; HTTP/unknown URL status remains a separate live test.
- Internal link checker: `app/jobs/_tests/m4/links_check.py`, blob `271ae012ce66f7d080d38da94573b41d506bf6f7`.
- Life Engine unit suite: `app/jobs/life/_tests/engine.test.mjs`, blob `590fb0c59f784c0471baf6697cc8a02955207090`.
- Package has B2G-2.2 token, B2G-2.3 components + M2B composites, B2G-2.4 layout, B2G-2.5 domain, B2G-2.6 accessibility/responsive scripts, but the standard build does not run Jobs/Life generators or these complete suites.

## Next 2–3 execution tasks
1. Owner-run/available runtime: get a clean disposable exact-head checkout with Node + Python, confirm HEAD and clean status, snapshot/hash frozen canonical data and `docs/NUMBERS.json` before running destructive Jobs generation.
2. Run syntax checks for Jobs generator, Life generator, helper and focused tests; run helper fixture, M4 vacancy-detail, Life Engine unit tests and relevant existing B2G-2/M2B regression groups.
3. Execute Jobs generator then immediately Life Engine generator. Run Jobs link checker, route reconciliation (`--no-fetch` first), sitemap/page parity and 7-vacancy rendered output review. Compare canonical hashes; capture exact outputs/exit codes and final diff/status.

## Runtime limitation and disposition
GitHub connector supplies exact source/tree but not a local filesystem checkout for Node/Python execution. Container git network previously failed DNS. No generator or full test was run in this session. Existing isolated helper PASS and previous reported archive results remain scoped/historical; not a full exact-head run. B2G-4.2 stays IN PROGRESS / NOT ACCEPTED / NOT SEALED. PR not merged, no Actions dispatch, deployment, canonical data, production, billing, DB, secrets or recovery archive mutation.
