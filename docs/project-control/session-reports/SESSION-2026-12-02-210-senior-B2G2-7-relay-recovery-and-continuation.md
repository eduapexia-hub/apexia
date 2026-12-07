# Senior Session 210 — B2G-2.7 relay recovery and exact continuation checkpoint (2026-12-02)

## Session identity
- Role: Sole Senior Project Controller / Architect / Integrator / Reviewer.
- Governing operating agreement: Library `ApexJobMasterGPT.md`, version 2.0 consolidated; read in full (136 lines).
- Repository: `eduapexia-hub/apexia`.
- Branch: `senior/b2g-1-data-foundation-2026-12-01`.
- PR #15: OPEN / DRAFT / UNMERGED.
- Live PR head observed during this session: `9deb96770c73536c5f1a4e1b50d55ff3cdb09d1b`.
- Prior Session 209 report originally recorded final relay head `3c666026230df08e13f98c5b5db3d167e0d4ed9b`; subsequent documentation-only commits `fd5d6034b3d7a8da1b70a465f463dfbc0ec79969` and `9deb96770c73536c5f1a4e1b50d55ff3cdb09d1b` reconcile the Session 209 report/session log. Inspected commit diffs: report and SESSION_LOG documentation only; no application or canonical-data changes.
- Sandbox base SHA remains `e821b999efd825ac90ac65908fd5cf27367e3012`; local sandbox state was not accessible to this session and is carried forward from the owner-supplied Session 209 transcript, not newly verified.
- No application code, generated output, canonical data, database, production, secrets, deployment, Actions, billing, merge or PR state changed in this session.

## Instructions and records recovered
Read:
- Library `ApexJobMasterGPT.md` in full.
- Session 209 report: `docs/project-control/session-reports/SESSION-2026-12-02-209-senior-B2G2-7-controlled-generator-investigation-and-handover.md`.
- Current `CURRENT_STATE.md`, `BLOCKERS.md`, `MASTER_ROADMAP.md`, `SESSION_LOG.md`, and session archive `README.md`.
- Current branch/PR metadata and relevant Session 209 documentation commits.

Operating requirements reaffirmed: evidence before claims; verify live branch/HEAD and preserve unexplained work; session reports are mandatory and separately indexed; do not claim tests or local state that were not observed; no paid services or production changes; owner approval remains required for consequential actions.

## Current milestone state
- M5 parent: NOT ACCEPTED.
- B2G-1: SEALED WITH QUALIFICATIONS under D-B2G-006 / Session 201. The independent-review waiver is B2G-1-only; do not claim independent GitHub review.
- B2G-2: IN PROGRESS.
- B2G-2.1: COMPLETE.
- B2G-2.2–2.6: COMPLETE WITH RECORDED VALIDATION QUALIFICATIONS.
- B2G-2.7: IN PROGRESS / NOT ACCEPTED. Combined Jobs + Life generation and acceptance evidence remain outstanding.
- B2G-2.8: exact-candidate-SHA validation remains pending.
- B2G-2.9: final control records and explicit owner acceptance/seal remain pending.
- B2F G-11: DEFERRED / OPEN / NOT SEALED.
- PR #15: OPEN / DRAFT / UNMERGED.

## Session 209 investigation — preserved findings
The owner-supplied Termux transcript reviewed in Session 209 reports:
- Disposable detached sandbox: `$HOME/apexia-b2g2-7-sandbox`, based on `e821b999efd825ac90ac65908fd5cf27367e3012`.
- Main checkout: `$HOME/apexia-b2g1-work`, reported clean and untouched.
- Jobs generator `node app/jobs/_gen/build.mjs` completed with exit code 0; 688 pages; no dangling relation slugs; counts matched `docs/NUMBERS.json`.
- Canonical `public/data/jobs/**` and `docs/NUMBERS.json` were reported unchanged.
- Jobs generator clears the entire `public/jobs/` tree. It consequently removed 80 generated Life Engine routes/assets in this intermediate Jobs-only output.
- Source `app/jobs/life/_gen/build-life.mjs` explicitly documents that it must run immediately after the Jobs generator and rebuilds `public/jobs/life/**` plus Life assets. Therefore the Life deletion is an expected intermediate state, not retirement. Do not redesign either generator merely to address it.
- Initial Jobs output had `git diff --check` trailing-whitespace warnings at line 34 in 28 generated authority pages; cause remains unestablished. Do not hand-edit generated HTML.
- The ten protected B2G-1 manifest files are listed in Session 209. Run `npm run check:b2g1-snapshot` after combined generation and inspect all ten individually where practical.

This session independently fetched `app/jobs/life/_gen/build-life.mjs` at the live PR head and confirmed:
- It reads committed Jobs JSON, M3 rules/coverage/windows/directory-pattern data and syllabus CSV.
- It validates exam coverage, rule identity/verification/source, retained-file SHA-256, windows and patterns; validation failure exits nonzero before writing.
- It writes Life landing/profile/calendar/exam pages, catalogue data, Life engine/client/CSS assets, service worker and build report.
- It makes no network request.
- `BUILD_AT` is current UTC build time; `TODAY` defaults to India date via `E.istDate(new Date())`, unless `APEXIA_TODAY` is supplied. Do not pin an arbitrary date. For this session date, normal India-local default is appropriate; record actual build time/date from output.
- The script logs page/rule/window counts and validation result.
- `package.json` confirms `check:b2g1-snapshot` invokes `scripts/assert-b2g1-snapshot-manifest.mjs`; B2G-2.8 commands remain as previously recorded.

## Exact current continuation point
The Life generator has NOT been run in the evidence available to this session. The combined output, snapshot validator, manifest hashes, feeds/sitemap, route inventory, cross-links, shared assets, whitespace diagnosis and two-pass review remain pending.

The owner must execute the following in their existing Termux environment because this session has no access to the owner's local Termux filesystem. Preserve the sandbox and do not run the generator in the main checkout. First confirm the sandbox is still detached at the exact base SHA; stop if the check fails:

```sh
SANDBOX="$HOME/apexia-b2g2-7-sandbox"
EXPECTED="e821b999efd825ac90ac65908fd5cf27367e3012"
test -d "$SANDBOX" || { echo "STOP: preserved sandbox missing"; exit 1; }
test "$(git -C "$SANDBOX" rev-parse HEAD)" = "$EXPECTED" || { echo "STOP: sandbox HEAD differs from expected base"; exit 1; }
test -z "$(git -C "$SANDBOX" branch --show-current)" || { echo "STOP: sandbox is not detached"; exit 1; }
git -C "$SANDBOX" status --short
node --version
( cd "$SANDBOX" && node app/jobs/life/_gen/build-life.mjs )
```

Return the complete output, including the Life generator summary. If any precondition fails, do not attempt to repair/reset/clean the sandbox; report the output. After a successful Life generation, the next controlled sequence is:
1. `cd "$SANDBOX"` and run `npm run check:b2g1-snapshot`.
2. Individually compare all ten manifest-pinned files against their expected Git blob SHA / HEAD bytes.
3. Review the complete Jobs + Life generated diff and route inventory; confirm Life pages/assets have been restored and Jobs pages remain present.
4. Check all Jobs/Life cross-links, shared assets, feeds (`public/data/jobs/vacancies.csv`, `public/jobs/rss.xml`) and `public/sitemap.xml`; confirm no unexpected route/asset removals or orphaned assets.
5. Inspect representative Jobs routes (sites, notices, categories, registers, posts, authorities, vacancies, search) and Life routes (landing, profile, calendar, exam).
6. Investigate the 28 whitespace warnings at source. Only make a narrow source-template correction if the defect is proven and material; regenerate the complete Jobs + Life output and rerun relevant checks. Otherwise record a bounded non-functional qualification. Never edit generated HTML directly.
7. Check whether Life generation rewrites shared `public/jobs/assets/jobs.css`; verify Jobs and Life assets coexist.
8. Perform two bounded reviews: primary integration review, then focused acceptance review. Correct reproducible material defects only and rerun relevant integrity/route checks. Do not expand into B2G-3/B2G-4.
9. Report PASS / PASS WITH QUALIFICATIONS / REWORK REQUIRED with explicit evidence. B2G-2.7 remains unaccepted until this is done.

## Later gates
After B2G-2.7:
- B2G-2.8: validate one exact candidate SHA with `npm run check:b2g2-tokens`, `npm run test:b2g2-components`, `npm run test:b2g2-layout`, `npm run test:b2g2-domain`, `npm run test:b2g2-accessibility`, plus relevant syntax/lint/type/build/route checks without network installs. Complete browser/device/keyboard/landmark/Android/screen-reader/200% zoom checks where available; record unavailable checks honestly. One substantive review plus one focused correction/recheck.
- B2G-2.9: synchronize acceptance plan and all project-control records, prepare owner-facing acceptance summary, obtain explicit owner acceptance before marking B2G-2 SEALED.
- No merge, deployment, PR closure or public release without separate explicit approval.

## Hard boundaries and qualifications
- Strict zero budget: no paid services, subscriptions, billing activation, payment method, paid API or cloud charge.
- No Termux-Ubuntu workflow; use the existing supported Termux workflow only as needed.
- No live DB reads/writes, schema/migration, secret access, Actions, Cloudflare setting changes, deployment, merge or PR close.
- Preserve B2G-1's ten pinned artifacts and frozen-snapshot qualifications.
- Preserve the direct `posts.department_slug` policy; departments and post_department remain withheld.
- Preserve B2F G-11 as deferred/open/not sealed.
- Keep unknown or unverified source/data fields null/unverified; do not promote compatibility-only relations into verified facts.

## Session close
- Starting remote PR head observed: `9deb96770c73536c5f1a4e1b50d55ff3cdb09d1b`.
- Session end application/data state: unchanged; documentation-only relay recovery.
- Local main/sandbox worktree status: NOT independently verified in this session; Session 209 owner-supplied state carried forward with explicit qualification.
- Tests/generators run by this session: none.
- Outcome: continuity recovery PASS; B2G-2.7 remains IN PROGRESS / NOT ACCEPTED.
- Next required input: owner-run safe Life generator command output from the preserved detached sandbox.
