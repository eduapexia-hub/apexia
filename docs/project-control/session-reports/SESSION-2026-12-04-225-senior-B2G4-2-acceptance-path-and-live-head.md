# Session 225 — B2G-4.2 acceptance-path and live PR-head reconciliation

**Date:** 2026-12-04  
**Status:** IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED  
**Workstream:** B2G-4.2 vacancy/notice detail-route content  
**PR:** #15 OPEN / DRAFT / UNMERGED

## Objective
Continue closing the remaining acceptance gates; reconcile current live PR metadata and determine what standard package scripts do and do not validate.

## Live GitHub state
Fetched PR #15 metadata using the GitHub connector:
- PR head branch: `senior/b2g-1-data-foundation-2026-12-01`
- Exact current PR head: `c49623ac62904566b8f89c4ab64c516147b5cd5a`
- Base: `senior/b2g-0-blueprint-reconciliation-2026-12-01`
- OPEN, DRAFT, UNMERGED; mergeable reported true, but no merge requested.
- Aggregate PR history: 1,738 commits, 256 changed files, 24,968 additions, 371 deletions. This is accumulated PR history, not B2G-4.2-only change size.
- Commit workflow-run query for latest documentation head `c49623ac...` returned an empty list. No workflow dispatched.
- Session 224's implementation candidate `79be8ac...` remains the source SHA used for isolated helper/test syntax and fixture validation. Current `c49623ac...` advances the same PR head through documentation/report updates; it is not a new full-repository runtime test candidate.

## Package acceptance-path audit
Fetched `package.json` and exact `app/jobs/_gen/build.mjs` source at `c49623ac...`.

Package `build` script runs:
1. `npm run check:b2g1-snapshot`
2. Jobs assertions for NUMBERS and performance
3. learning topic index and syllabus/bank generation
4. `scripts/render-jobs-skeleton.mjs`
5. `next build`
6. R18 and editable-reasoning export checks
7. final B2G-1 snapshot manifest check

**Important:** the standard `npm run build` script does not invoke `app/jobs/_gen/build.mjs` and does not explicitly invoke the Life Engine generator. Therefore it is not sufficient by itself to prove the B2G-4.2 static Jobs detail routes or the required Jobs→Life Engine generated-output sequence. The two standalone generators must be run deliberately in a disposable exact candidate worktree, with Life Engine immediately after Jobs because the Jobs generator clears/rebuilds `public/jobs`.

The package also has separate scripts for bundle/routes, B2G-1 source bundle, B2G-2.2 token validation, B2G-2.3 component tests, B2G-2.4 layout tests, B2G-2.5 domain tests and B2G-2.6 accessibility/responsive tests. These have not been run on the full exact candidate in this session.

## Acceptance interpretation
- The isolated Node v22.16.0 helper/test result from Session 224 is PASS for those exact files only; 10 fixture assertions.
- Source inspection confirms current template calls shared escaped link renderer for validated HTTPS helper output and separately renders recorded notice state vs derived window status.
- Current live canonical 7/7 joins and source coverage remain confirmed from Session 223; PDFs themselves are not independently inspected.
- No full checkout or full runtime/generator output is available in this tool environment; do not translate source/API inspection into build PASS.

## Next required execution
1. Prepare disposable exact candidate checkout at `c49623ac...` or pin the relevant implementation files to their recorded exact SHAs; verify clean status and preserve all user/archive work.
2. Discover/confirm Life Engine generator's actual path from that checkout and inspect its destructive behavior before running.
3. Run syntax checks for helper, focused test, Jobs generator and Life Engine generator.
4. Run focused 10 assertions plus all relevant existing Jobs regression scripts and package-level Jobs tests.
5. Run Jobs generator, immediately followed by Life Engine generator; capture stdout/stderr and exit codes.
6. Verify route count, all vacancy detail routes, seven notice fragment aliases, metadata/sitemap/internal and external links, page output and generated-tree changes.
7. Hash frozen canonical JSON/CSV and `docs/NUMBERS.json` before/after. Confirm generator changed no canonical files.
8. Inspect generated vacancy pages for escaping, one deduped link per current pair, recorded state, date-derived application status and non-live snapshot disclosure.
9. Record exact candidate SHA, clean worktree, actual command results and unresolved browser/Android/accessibility/Cloudflare qualification. No seal until acceptance requirements are met.

## Safety
No PR merge/closure, main/production mutation, Actions dispatch, deployment, paid service, billing, database/schema/auth/secrets, canonical data edit or recovery archive mutation occurred.

**Verdict: B2G-4.2 continues IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED.**


## Documentation publication addendum
Session 225 report commit: `324a166c0cff30a84ce85d2cce890b2f7a224098`; index commit: `9d2a12837332498c21328b800cdcc8e2eaaf175f`; CURRENT_STATE: `35528072a9cb864098a4d79d2ed09c946484d5db`; SESSION_LOG: `e269b19249db0dd718ac9173c544e88de26a8cde`; EVIDENCE_INDEX: `eed4856eebd69c26d7249bc3a589682d92967997`; BLOCKERS: `0b5da89e9f08119b806482645adaf6488933106c`. Latest documentation HEAD at this checkpoint: `0b5da89e9f08119b806482645adaf6488933106c`. All commits are project-control/report updates only.
