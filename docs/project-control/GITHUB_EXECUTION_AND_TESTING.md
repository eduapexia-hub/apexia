# GitHub-first execution and test-runner procedure

**Status:** operating policy approved; executable CI workflow is NOT YET installed or run.  
**Repository:** private `eduapexia-hub/apexia`.

## 1. Intended operating model
- GitHub repository is the canonical source. Code edits, scripts, package manifests, test definitions, control docs and reports are committed to isolated branches.
- GitHub Actions standard hosted Linux runner is the preferred cloud execution environment for Node/npm/Python build and test commands, subject to private-repository included quota. It is an ephemeral runner: each job checks out a specific commit, installs dependencies, runs commands, captures logs/artifacts, and ends. It is not a persistent shell or interactive VM.
- ChatGPT/GitHub connector can inspect/edit/commit repository files and inspect workflow results where supported. It cannot be assumed to maintain a long-running terminal between turns.
- Termux is not the primary build/test environment. Use it only for optional owner-side verification, backup/mirror and evidence collection. Do not revive Ubuntu-in-Termux.

## 2. Current repository facts inspected for this plan
Inspected on branch `senior/b2g-1-data-foundation-2026-12-01`, SHA `0b37e1875dae3db7f472d18a196b7264a9e73fdd`:
- `package.json` and `package-lock.json` exist; lockfileVersion 3.
- Project uses Next.js 15.5.29, React 19.0.1, TypeScript 5.7 range, Node scripts and Python tests.
- No root `bot.js` was found in the repository tree at this SHA. Do not invent a bot.js command or assume that a local-only bot file is committed. If a later task references `bot.js`, first locate its actual tracked path and inspect its README/package entrypoint before running it.
- Existing `npm run build` is a multi-stage and mutation-capable pipeline:
  1. `npm run check:b2g1-snapshot`
  2. `node app/jobs/_tests/assert-numbers.mjs`
  3. `node app/jobs/_tests/assert-perf.mjs`
  4. `node scripts/assert-learning-topic-index.mjs`
  5. `node scripts/gen-syllabus-map.mjs`
  6. `node scripts/gen-bank-json.mjs`
  7. `node scripts/render-jobs-skeleton.mjs`
  8. `next build`
  9. `node scripts/assert-r18.mjs`
  10. `node scripts/assert-editable-reasoning-export.mjs`
  11. `npm run check:b2g1-snapshot` again.
- Do not treat `npm run build` as read-only. Generators can rewrite generated data/pages and snapshot checks protect frozen artifacts. Run only on an isolated checkout/runner with explicit output preservation and verify the resulting diff.
- Existing npm scripts include `check:bundle`, `check:routes`, `test:b2g1-source-bundle`, `check:b2g1-snapshot`, `check:b2g2-tokens`, `test:b2g2-components`, `test:b2g2-layout`, `test:b2g2-domain`, `test:b2g2-accessibility`.
- `test:b2g2-components` runs Node's test runner for core components plus the M2b composites script. Other B2G2 scripts use `node --test`.
- Existing workflow `.github/workflows/apexia-probe.yml` is a historical disabled probe, not a CI workflow. It has `workflow_dispatch`, job-level `if: false`, `contents: write`, a 45-minute job and a git push step. Never re-enable or repurpose it for CI.

## 3. Required execution pattern for each future task
1. Resolve exact branch and commit SHA; confirm the task's source files and scripts exist at that SHA.
2. Inspect relevant `package.json`, lockfile, Node/Python version constraints, script side effects, environment variables, network access and generated outputs.
3. Prefer `npm ci` (not `npm install`) for reproducible lockfile-based dependency installation. Do not update the lockfile unless the task explicitly requires dependency changes and review.
4. Use explicit commands, e.g. `node path/to/script.mjs`, `npm run <existing-script>`, `node --test <existing-test-files>`, and `python -m pytest <specific-tests>` only after verifying the project uses pytest for those tests. Do not invent npm script names.
5. Run targeted checks first, then the smallest relevant regression suite, then build if needed. Do not run the entire mutation-capable build on the primary/shared worktree.
6. Capture exit code, full relevant logs, runner OS, Node/npm/Python versions, exact SHA, command, duration and generated-file diff. Preserve logs as CI artifacts or session evidence; do not commit transient outputs unless intended.
7. Review generated changes. Unexpected modifications to protected snapshots, frozen lessons, canonical data, sitemap or generated page trees are a failure requiring diagnosis—not automatic acceptance.
8. Independently review the test evidence and update the session report, evidence index and acceptance records. Never infer production success from CI success.

## 4. Planned CI architecture (not installed yet)
After B2G-4.1 or earlier only if required and approved, design a separate workflow such as `.github/workflows/ci.yml` with:
- Triggers: `pull_request` and manual `workflow_dispatch`; no `push` to main, no schedule, no deploy trigger.
- Standard `ubuntu-latest` hosted runner only; bounded timeout and concurrency with cancellation.
- Minimal permissions, normally `contents: read`; no write token, no deploy secrets, no Cloudflare token, no Supabase production credentials.
- Checkout exact PR commit; setup compatible Node version based on repository evidence; `npm ci`.
- Start with non-mutating syntax/contract/targeted test commands. Add full build only after generator side effects and protected outputs are controlled.
- Separate jobs or stages for targeted Node tests, Python tests and static build only where parallelism saves time without quota waste.
- Upload concise logs/reports only when needed, with short retention. Avoid large artifacts/caches and unnecessary matrix runs.
- No automatic commit/push of generated output. CI reports pass/fail; a human reviews changes.
- Do not run until workflow design, command inventory, quota implications and Cloudflare preview implications are reviewed. A workflow file itself is inert until triggered, but branch pushes may still trigger Cloudflare preview builds under current provider settings.

## 5. Zero-cost and deployment guardrails
- Keep repo PRIVATE. Standard GitHub-hosted runner only. Private Actions allowance is finite; no billing activation/payment method/larger runner. Stop before quota exhaustion rather than incur charges.
- A failed/no-payment quota lock may block Actions; do not attempt paid recovery.
- GitHub Actions and Cloudflare Pages are separate systems. Cloudflare production remains on `main` per owner report; attempted preview setting change did not take effect. Before any branch push, verify Cloudflare preview behavior or pause publication. No merge/deploy without explicit owner approval.
- No CI workflow may deploy, publish Pages, modify production, access production DB, write schemas/RLS/auth, or expose secrets.
- Test command failures are evidence to investigate; never bypass or weaken gates merely to make CI green.

## 6. Current status and next decision
This procedure is documented, but no CI workflow was created, enabled, or executed in Session 221. Next senior should reconcile local/remote histories first, then inventory the full Node/Python test commands and script side effects. Implement a dedicated minimal non-deploying CI workflow only after that review and cost/preview safeguards. Until then, use connector-based code review and owner-side/previously collected exact-SHA validation evidence; do not claim GitHub cloud execution is already operational.
