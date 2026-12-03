# Apexia GitHub-first and zero-cost operating policy

**Effective 2026-12-03.** Supplements the Library master prompt `ApexjobmasterGPT.md`; every senior/junior agent must read both.

## Canonical workflow
- GitHub is canonical for source, project-control records, task packets, session reports and reviewable history.
- Work in isolated branches; use focused commits and draft PRs. Verify exact branch/HEAD and working tree before edits.
- GitHub Actions may be used only as an ephemeral, bounded, non-deploying test runner after reviewing package scripts, lockfile and current workflows. It is not a persistent VM.
- Termux is backup/mirror and optional owner-side verification only. Never revive the abandoned Ubuntu-in-Termux development route.
- Never assume local and remote histories match. Preserve dirty worktrees/backups; reconcile exact SHAs, ancestry and file diffs. No reset, clean, force-push, overwrite or branch deletion to resolve divergence.
- If local files cannot be inspected, request a minimal manifest/diff or targeted files, not a full repository archive.

## Privacy and cost
- Owner decision: repository remains PRIVATE. No public switch without a new explicit owner instruction and security review.
- Strict zero budget: no paid tools, trials requiring payment details, payment methods, billing activation, larger runners or potentially chargeable resources.
- Private GitHub Free Actions allowance is finite. Standard hosted Linux only; monitor included usage. If allowance is exhausted and no valid payment method is present, runs may be blocked. Do not assume unlimited compute.
- Public visibility is only a future owner option; it exposes code, history, docs and workflow logs and permits forks.
- Existing `.github/workflows/apexia-probe.yml` is a historical disabled probe (`workflow_dispatch`, job-level `if: false`, `contents: write`). Do not re-enable or repurpose.
- Any future CI must be non-deploying, no deploy secrets, least privilege, short timeout, bounded concurrency/cancel-in-progress, no schedule unless separately approved.

## Cloudflare
- Owner reports production remains on `main`; attempted preview-branch setting change did not take effect. This is owner-reported context, not independently verified provider evidence.
- Do not merge/push main, change Cloudflare settings or deploy without separate approval.
- A non-main push can still trigger a preview depending on current settings. Verify preview controls before branch pushes where possible; if not verifiable, pause publication or obtain owner confirmation. Production remaining on main does not prove previews are disabled.

## Approvals and validation
- Branch commits and documentation updates are allowed within approved development scope. Merge, production deployment, visibility changes, paid services, DB/schema/auth/RLS/production writes, secret/credential actions and destructive Git operations require separate explicit approval.
- No claim of tested/merged/deployed/accepted/published without exact evidence.
- Use two bounded review passes: contract/source correctness; then regression, security, accessibility, data integrity and acceptance.
- Validate exact candidate SHA. Distinguish static/source review, runtime tests, browser/device checks and deployment evidence.

## Session relay
Every meaningful session creates a new dated report and updates archive README plus relevant current-state/log/blocker/decision/roadmap/gate/evidence records. Include exact start/end SHAs, branch, files, commits, tests/results, limitations, owner decisions and next action. Verify GitHub visibility. If publication is blocked, state the blocker and provide complete proposed content.
