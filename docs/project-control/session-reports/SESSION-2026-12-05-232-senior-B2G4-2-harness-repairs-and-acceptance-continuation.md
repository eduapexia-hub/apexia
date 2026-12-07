# Senior Session 232 — B2G-4.2 harness repairs and acceptance continuation

**Date:** 2026-12-05  
**Role:** Sole Senior / project controller  
**Repository:** `eduapexia-hub/apexia`  
**PR:** #15, OPEN / DRAFT / UNMERGED  
**Starting candidate:** `ca038a735c568f1c9b8def82eacb0336b9e9ca34`  
**Ending candidate:** `2f21224f3e1131088af5ec56a6e38a389cca61c4`  
**B2G-4.2:** IN PROGRESS / NOT TECHNICALLY ACCEPTED / NOT SEALED  
**B2F G-11:** DEFERRED / OPEN / NOT SEALED  
**M5:** NOT ACCEPTED

## Instruction and recovery
Owner directed seamless continuation of B2G-4.2 through its acceptance gate, then B2G-5 in roadmap order. Re-read the Library master operating manual `ApexJobMasterGPT.md` (Version 2.0). Its controlling loop requires live repo/control-record recovery, evidence-led implementation, exact test claims, per-session new report and archive index, and no milestone seal or M6 without owner acceptance. Current PR metadata and exact source at candidate SHA were used; no unexplained local worktree could be inspected or overwritten.

## Verified live state
- PR #15 head at end: `2f21224f3e1131088af5ec56a6e38a389cca61c4`, OPEN/DRAFT/UNMERGED.
- PR aggregate history reports 1,780 commits and 263 changed files; this is accumulated PR history, not a B2G-4.2-only diff.
- Prior candidate `ca038a735c568f1c9b8def82eacb0336b9e9ca34` was the starting point for this session.
- No main/production deployment, PR merge/closure, Actions dispatch, canonical data/DB/secrets change, billing/paid-service action or archive-worktree mutation was performed.
- GitHub source connector enables file/PR inspection and branch writes but not execution of the full repository in a Node runtime. Prior project records report container git DNS failure. Therefore exact-head full checkout and generator/test execution remain owner-Termux acceptance work.

## Defects repaired
1. `scripts/assert-b2g2-design-tokens.mjs`: removed the literal escaped newline embedded between JavaScript statements, replaced it with a real line break, and removed duplicate `ink-on-gold` / `ink-inverse` assertions. Updated source blob: `f61f60aa384a03a7bc830f526f425a023dbd6f13`.
2. `app/jobs/_tests/m2b/composites.mjs`: replaced hard-coded `/tmp/m2b-comp` with an OS-managed unique temp directory via Node `mkdtempSync(join(tmpdir(), "apexia-m2b-comp-"))`; added `rmSync(..., recursive:true, force:true)` after the result summary to clean the temporary workspace. Updated source blob: `54d72c53a44d76a9abd6dd6e2ea50f5cecc72cf5`.

These are source repairs, not runtime PASS. They preserve the actual mutation assertions and do not relax acceptance criteria.

## Checks actually performed
- Retrieved both updated source files from exact ending SHA and confirmed their blob SHAs and repaired anchors.
- Re-fetched PR metadata; it reports exact ending head above and remains OPEN/DRAFT/UNMERGED.
- Inspected package scripts: standard `npm run build` does not invoke standalone Jobs generator then Life Engine generator nor the complete B2G-2.2–2.6 regression set.
- Confirmed acceptance must run Jobs generator `app/jobs/_gen/build.mjs` then immediately Life Engine generator `app/jobs/life/_gen/build-life.mjs`; Jobs generator recursively clears `public/jobs`, so this is permitted only in a clean disposable exact-head checkout.
- No Node syntax/test, generator, build, browser, device or deployment check was run by this session. Do not report those as PASS.

## Remaining acceptance gates
1. Owner-run disposable exact-SHA checkout of `2f21224f3e1131088af5ec56a6e38a389cca61c4`; preflight clean status and confirm no valuable generated/user files are at risk.
2. Freeze SHA-256 for canonical JSON/CSV and `docs/NUMBERS.json` before generation.
3. Run syntax checks for changed test scripts and focused B2G-4.2 vacancy/notice tests, then prior M4 vacancy-detail, Life Engine, B2G-2 core, accessibility, layout, domain and M2B break-it suites.
4. Run Jobs generator immediately followed by Life Engine generator in same disposable checkout.
5. Verify route inventory, sitemap, local internal links, vacancy/notice detail pages, source-link semantics, stale/build-date status, generated CSS/layout, Jobs/Life pages/assets and build reports.
6. Prove frozen canonical JSON/CSV/NUMBERS bytes unchanged; inspect complete generated diff, `git diff --check`, and final clean/expected worktree.
7. Record browser/Android/keyboard/screen-reader/200% zoom/live HTTP/Cloudflare preview as PASS only with actual evidence; otherwise explicit qualifications.
8. Reconcile current state, blockers, acceptance gates, roadmap/register/session log and archive; present owner-facing qualified gate summary. Obtain explicit owner acceptance before sealing 4.2 and beginning G5.

## Snapshot atomicity
Snapshot atomicity remains NOT PROVEN. The two test-harness repairs do not establish coherent same-transaction source capture, deterministic staging, atomic publication/rollback or database restore rehearsal. No snapshot refresh, production DB or canonical-data operation was attempted.

## Next session handoff
Start at exact PR head `2f21224f3e1131088af5ec56a6e38a389cca61c4`. First obtain/verify the owner's actual disposable Termux checkout and run the exact-head acceptance batch above. Capture complete logs in a Downloads text report; wait for real output before marking PASS. If runtime fails, isolate and narrowly repair only in candidate, repeat affected and regression tests, and update this report/control records. Do not seal B2G-4.2 yet. After qualified technical closure and explicit owner acceptance, proceed to B2G-5 in roadmap order, keeping B2F G-11 deferred and all zero-cost/production/DB/secret/Actions/deploy/merge boundaries intact.
