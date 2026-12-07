# Senior Session 209 — B2G-2.7 controlled generator investigation and relay (2026-12-02)

## Session identity
- Role: Sole Senior Project Controller / Architect / Integrator / Reviewer.
- Governing operating agreement: Library file ApexJobMasterGPT.md, version 2.0 consolidated, read during this session. Owner remains final decision-maker; senior owns routine engineering decisions and minimises owner intervention.
- Repository: eduapexia-hub/apexia
- Branch: senior/b2g-1-data-foundation-2026-12-01
- Verified branch HEAD at start and end: e821b999efd825ac90ac65908fd5cf27367e3012
- HEAD message: docs(project-control): index Session 208 relay report
- PR #15: OPEN / DRAFT / UNMERGED.
- Scope: inspect owner-supplied 1,618-line Termux generator transcript; inspect generator ownership, Life Engine source/build, and B2G-1 manifest; determine safe next action.
- No application code, canonical data, database, deployment, PR, Actions, secrets, billing, infrastructure or Git history changed in this session.

## Current milestone status
- B2G-1: SEALED WITH QUALIFICATIONS under owner decision D-B2G-006 / Session 201. Independent-review waiver applies only to B2G-1; do not claim independent GitHub review occurred.
- B2G-2: IN PROGRESS. 2.1 complete; 2.2–2.6 complete with recorded validation qualifications; 2.7 IN PROGRESS / NOT ACCEPTED; 2.8 exact-SHA validation and bounded correction next; 2.9 documentation and owner acceptance/seal after 2.8.
- B2F G-11: DEFERRED / OPEN / NOT SEALED. B2F and M5: NOT ACCEPTED.
- PR #15 stays OPEN / DRAFT / UNMERGED.
- Zero budget remains absolute: no paid resources, payment methods, paid APIs, subscriptions or cloud charges.

## Recovery and exact repository state
Read the governing Library operating agreement and repository project-control checkpoint, roadmap, blockers, acceptance gates, evidence index, session log, work register and session archive index. Latest canonical prior checkpoint is Session 208. Historical entries inside large control files contain older contradictory statuses; follow latest Session 208 and D-B2G-006, not superseded Session 200 or earlier entries.
GitHub branch API independently returned HEAD e821b999efd825ac90ac65908fd5cf27367e3012. This matches the owner-supplied Termux fast-forward result. Main local checkout was reported clean at this SHA before sandbox creation. No remote commit was made in this session.

## Owner-supplied controlled Jobs generator run
Source: owner-supplied 1,618-line Markdown terminal transcript, conversation file reference turn59file0.

Command sequence in transcript:
- MAIN=$HOME/apexia-b2g1-work
- SANDBOX=$HOME/apexia-b2g2-7-sandbox
- EXPECTED=e821b999efd825ac90ac65908fd5cf27367e3012
- Verify main HEAD exactly EXPECTED, main worktree clean, sandbox path absent.
- Create detached worktree at EXPECTED; cd into sandbox.
- Run node app/jobs/_gen/build.mjs.
- Compare protected data paths; inspect generated diff, status and git diff --check.

Transcript findings:
- Safety precheck passed; main checkout clean at exact expected SHA.
- Detached sandbox worktree created at $HOME/apexia-b2g2-7-sandbox.
- Jobs generator exit code 0.
- Generator reported 688 pages, no dangling relation slugs, and counts matching docs/NUMBERS.json.
- public/data/jobs/** and docs/NUMBERS.json remained unchanged.
- Diff summary: 734 files changed, 3,427 insertions, 6,724 deletions, mostly generated Jobs output.
- git diff --check identified trailing whitespace at line 34 in 28 generated authority pages.
- Jobs-only run deleted 80 tracked files under public/jobs/life/** and Life assets under public/jobs/assets/.
- No commit, push, deploy or publication. Main checkout untouched. Sandbox intentionally preserved dirty.

The transcript checked all public/data/jobs/** plus docs/NUMBERS.json collectively; it did not separately print each manifest hash comparison. Exact manifest paths are listed below. Run the exact manifest validator after the complete combined generation.

## Independent Life Engine investigation — key resolution
Inspected app/jobs/_gen/build.mjs, app/jobs/life/_gen/build-life.mjs, Life client/engine sources, tests and recursive repository tree.

Confirmed:
1. Jobs generator line 89 removes the entire public/jobs directory recursively. It does not restrict deletion to files owned by the Jobs generator.
2. Life Engine is a separate maintained feature with its own generator, engine, client, CSS and tests:
   - app/jobs/life/_gen/build-life.mjs
   - app/jobs/life/_engine/engine.mjs
   - app/jobs/life/_client/life.js
   - app/jobs/life/_client/life.css
   - app/jobs/life/_tests/**, including Node, browser, accessibility, offline, profile and calendar tests.
   - 80 tracked generated files under public/jobs/life/**, including landing, profile, calendar, catalogue, service worker and exam eligibility routes.
   - Life assets copied to public/jobs/assets/life*.{js,mjs,css}.
3. Life build source explicitly documents that it must run AFTER app/jobs/_gen/build.mjs. Documented sequence: node app/jobs/_gen/build.mjs && node app/jobs/life/_gen/build-life.mjs. It writes public/jobs/life/** and Life assets.
4. Jobs pages include links into /jobs/life/exam/<slug>/. Deleting Life output without rebuilding it would break user-facing journeys.
5. Therefore Life deletion in the first transcript is an expected intermediate effect of running only the first half of a documented two-generator sequence. It is not evidence of retirement. Do not redesign either generator merely to fix this expected intermediate deletion.
6. Correct next operation is to run the Life generator immediately after the Jobs generator in the SAME preserved disposable worktree, then review the complete combined output.

This conclusion is supported by source-code inspection, not a successful combined build. Life generator has NOT yet been run in the sandbox.

## Exact B2G-1 protected manifest set
Inspected docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json. Manifest ID apexia-b2g1-snapshot-2026-12-02; snapshot consistency remains NOT_PROVEN_NON_ATOMIC. Ten pinned paths:
1. public/data/jobs/authorities.json
2. public/data/jobs/authorities.csv
3. public/data/jobs/exams.json
4. public/data/jobs/exams.csv
5. public/data/jobs/posts.json
6. public/data/jobs/posts.csv
7. public/data/jobs/notices.json
8. public/data/jobs/registers.json
9. public/data/jobs/relations.json
10. docs/NUMBERS.json

The first run's whole-directory diff check proves these paths did not change in that run, according to the transcript. After both generators run npm run check:b2g1-snapshot and verify all ten exact hashes. Do not alter the manifest or canonical data. Existing frozen-snapshot qualifications remain.

## Trailing whitespace issue
The first Jobs output produced git diff --check warnings on line 34 in 28 generated authority pages. Cause is NOT YET ESTABLISHED. Do not hand-edit generated HTML. In sandbox:
- identify the exact template/composite responsible;
- determine whether whitespace is deterministic and material;
- if it is a source-template formatting defect, make only a narrow source correction in a controlled candidate;
- regenerate the complete Jobs + Life output and repeat git diff --check;
- if no safe narrow correction is justified, document a bounded non-functional warning rather than perform a broad formatting rewrite.

## Sandbox and working-tree safety
- Main checkout: $HOME/apexia-b2g1-work.
- Disposable detached worktree: $HOME/apexia-b2g2-7-sandbox.
- Expected base SHA: e821b999efd825ac90ac65908fd5cf27367e3012.
- Sandbox is intentionally dirty after Jobs-only generation and contains the first-run diff. Preserve it.
- Do not delete, prune, reset, clean, switch, commit or repurpose the sandbox.
- Main checkout was reported clean and untouched. Before next command, verify both paths and sandbox HEAD; stop if anything differs.
- Never run generator in main checkout. Do not assume Node version; inspect node --version and npm --version. No network installs and no npm install.

## Immediate next-session plan — continue B2G-2.7
A. Safety recovery
- Read this report, Session 208 report, archive README and current project-control records.
- Verify current branch HEAD is still e821b999efd825ac90ac65908fd5cf27367e3012 unless a later documented commit exists.
- In Termux verify main checkout clean and sandbox exists at expected base SHA and remains detached. Preserve all sandbox changes.

B. Complete the combined generation in the existing sandbox
- Run node app/jobs/life/_gen/build-life.mjs in $HOME/apexia-b2g2-7-sandbox, immediately after the successful Jobs generator run.
- Capture complete output; confirm Life page count, rules/windows/calendar validation and assets.
- Run npm run check:b2g1-snapshot.
- Verify public/data/jobs/** and docs/NUMBERS.json remain byte-identical to HEAD; individually compare all ten manifest hashes if practical.
- Verify Jobs feeds: public/data/jobs/vacancies.csv, public/jobs/rss.xml and public/sitemap.xml. app/jobs/_gen/feeds.mjs writes these three files and removes retired public/jobs/sitemap.xml if present.
- Check whether Life generator rewrites shared public/jobs/assets/jobs.css or other shared assets; review exact diff and confirm Jobs/Life assets coexist.
- Run git diff --check; investigate the 28 whitespace warnings at source.
- Compare complete route/file inventory. Ensure all /jobs/life/** routes and assets exist; no dangling Life links, unexpected removals or orphan routes.
- Inspect representative Jobs routes: sites, notices, categories, registers, posts, authorities, vacancies and search; inspect Life landing, profile, calendar and exam routes.
- Review current date semantics. Life generator records BUILD_AT and TODAY; use APEXIA_TODAY=2026-12-02 only if supported and needed for reproducibility. Do not inject arbitrary machine/time values. Record timestamp provenance and any nondeterministic build report/service-worker differences.
- Never hand-edit generated HTML.

C. Bounded output review and acceptance
Review full combined diff (initial 734-file diff plus restored Life output) by route inventory and categories. Check route/path continuity; counts and deadline status (especially sites and notices); shared tokens/components/layout/nav and 44px targets; Jobs/Life links and assets; search/no-JS/empty/error/populated states; frozen JSON/CSV/relations/NUMBERS; feeds and sitemap; no unapproved dependencies, DB/API/schema/secret/production changes.
Run focused checks only; do not broaden scope.

D. Two deliberate verification passes
Owner preference: two checks for everything, but avoid endless reviews. Pass 1 is primary integration review; Pass 2 is focused independent acceptance review. Correct only reproducible material defects, then repeat smallest relevant checks plus full integrity/route checks. Outcome PASS / PASS WITH QUALIFICATIONS / REWORK REQUIRED. Do not accept B2G-2.7 while unexplained route/asset deletions, broken links, canonical changes or material regressions remain.

E. After B2G-2.7
B2G-2.8 must validate one exact candidate SHA:
- npm run check:b2g2-tokens
- npm run test:b2g2-components
- npm run test:b2g2-layout
- npm run test:b2g2-domain
- npm run test:b2g2-accessibility
- relevant syntax/lint/type/build/route checks and production build where feasible, without network installs.
- Browser/device/keyboard/landmark/Android/screen-reader/200% zoom checks where available; state what was not run.
- Historical M4 baselines are historical only, not current runtime proof.
- One substantive review plus one focused correction/recheck.
B2G-2.9 updates contracts/docs and all project-control records, prepares owner-facing acceptance summary and seeks explicit owner acceptance before B2G-2 is marked SEALED. No merge/deploy/PR close/public release without separate approval.

## B2G-2.7 scope and exit criteria
Scope: controlled integration of approved design tokens, reusable components, domain components, layout/navigation and accessibility/responsive foundation into existing Jobs surfaces. Do not expand into B2G-3 hub/search or B2G-4 detail-route feature scope without explicit approval.
Preserve routes, query semantics, canonical data contracts, public JSON/CSV bytes and production behaviour. No incidental business logic, data model, DB schema, API, secret or infrastructure changes.
Exit requires complete Jobs and Life generated output; no unexpected route/asset deletion or broken cross-link; generated pages reflect current source/data and B2G-2.2–2.6 foundation; no canonical or ten manifest artifact changes; feeds/sitemap/search/no-JS/status/deadline semantics verified; relevant checks and full diff reviewed twice; all qualifications recorded.

## Existing qualifications and hard boundaries
- B2G-2.8 must address Node/browser/device runtime qualifications from B2G-2.2–2.6.
- B2G-1 remains frozen and sealed with qualifications. Preserve its ten artifacts and all recorded limitations.
- Historical data caveats remain: 336/348 post source URLs null; 35/35 exams no first-party family URL; 59 legacy exam-authority edges compatibility-only; cycle arrays empty pending exact-primary evidence; departments and 238 post_department edges withheld; vacancy_post snapshot zero; PSC unknowns null/unverified; two unreadable attachments; WB-DA identity/listing only. Never promote unknowns.
- Future B2G-1 snapshot refresh/replacement remains blocked pending reproducible clean-checkout JSON/CSV + NUMBERS generation, coherent same-transaction relations + NUMBERS capture, deterministic staged whole-set validation/atomic publication/rollback, and database-level restore rehearsal.
- No live DB reads/writes or schema changes in this sub-milestone.
- Zero cost; no Termux-Ubuntu workflow. User prefers minimal Android/Termux intervention.

## Owner communication and precise continuation point
Owner delegated routine engineering judgment to the senior, while remaining ultimate decision-maker. Proceed with safe, bounded, reversible sandbox work without asking the owner to repeat prior work. Ask only for a genuine access/approval decision.
Precise next command: in the existing $HOME/apexia-b2g2-7-sandbox, run node app/jobs/life/_gen/build-life.mjs. The Jobs generator has already completed there. Preserve sandbox and its diff. Then run manifest validator and combined-output review. B2G-2.7 remains IN PROGRESS / NOT ACCEPTED.

## Session close
- Start SHA: e821b999efd825ac90ac65908fd5cf27367e3012.
- Sandbox base SHA: e821b999efd825ac90ac65908fd5cf27367e3012 (detached; preserve).
- Final remote branch HEAD after documentation-only relay commits: 3c666026230df08e13f98c5b5db3d167e0d4ed9b.
- Documentation commits: 34c869c3eb455b6e52d050a35bbc04d26094e4b7 (Session 209 report); 90eba72659d9d2b7451fb8d11705897f0b94f45a (archive index); 766997a663864867307af55afaaa197bb491c2ee (CURRENT_STATE); 8565e44adbc8e14a785342e46f3d04dee0492f70 (BLOCKERS); 4adc0f381201bcd8b7b47e693e27acc977de7a21 (EVIDENCE_INDEX); 2510397006639e8654c222ff67e88ea7ab3e1e09 (SESSION_LOG); 36d7348e989caf8bf0b25aec716bdc2135c7c647 (MASTER_ROADMAP); 875e15a7ef1c1d9a7da4445a024ccad5db3c0386 (WORK_REGISTER); 3c666026230df08e13f98c5b5db3d167e0d4ed9b (project-control README).
- Branch: senior/b2g-1-data-foundation-2026-12-01.
- Sandbox: $HOME/apexia-b2g2-7-sandbox, detached at expected SHA, dirty from first Jobs-only generation; preserve.
- Main checkout: $HOME/apexia-b2g1-work, reported clean and untouched.
- Tests run in this session: none. Prior owner-run Jobs generator result recorded above; Life generator and combined validation pending. Documentation-only project-control updates are committed; no application or canonical-data changes.
- Outcome: investigation PASS; B2G-2.7 acceptance NOT YET DETERMINED.
