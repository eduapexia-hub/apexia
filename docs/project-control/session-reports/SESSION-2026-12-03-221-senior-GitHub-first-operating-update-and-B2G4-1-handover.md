# Senior Session 221 — GitHub-first operating update and B2G-4.1 handover

**Date:** 2026-12-03 · **Role:** Sole Senior / project controller

## Owner decisions
- Repository stays **PRIVATE**. No public visibility change is planned; reconsider only if explicitly requested later.
- Owner reports Cloudflare production remains on `main`; attempted preview-branch setting change did not take effect. This is owner-reported, not independently verified provider evidence.
- GitHub-first development/recordkeeping; Actions only as optional zero-cost ephemeral test runner; Termux backup/mirror and optional validation only. Do not revive Ubuntu-in-Termux.
- Strict zero-budget/no payment method. No paid services, billing activation, potentially chargeable Actions, production/database changes, merge or deployment without separate approval.

## GitHub state verified
- Repository metadata confirms PRIVATE; default branch `main`.
- `main` HEAD: `c212bc10180ee01ed427044681122bd5b5ba28fa`.
- Existing B2G branch `senior/b2g-1-data-foundation-2026-12-01` HEAD: `0b37e1875dae3db7f472d18a196b7264a9e73fdd`.
- PR #15 OPEN / DRAFT / UNMERGED; base `senior/b2g-0-blueprint-reconciliation-2026-12-01`; head B2G branch above.
- Control docs and archive on GitHub currently end at Session 214. Sessions 219/220 are absent from this branch.
- Only workflow found on main: `.github/workflows/apexia-probe.yml`; historical disabled workflow_dispatch probe, job gated by `if: false`, contents:write. Do not re-enable/repurpose. No Actions run started.

## Reconciliation gap — critical
Owner-provided handover reports local B2G-3.6 candidate around `beb2ccece9317144f545821bbe1872333f8aabe2` with Session 219/220 records. GitHub branch remains `0b37e187...`. Treat these as separate histories. Do not assume local app commits are remote, and do not reset, clean, force-push or blind-sync. Obtain exact local branch/worktree status, ancestry and a minimal manifest/diff; preserve dirty worktrees and backups.

## B2G-3/4 carry-forward (owner-provided, not independently re-run)
- B2G-3.5 sealed with qualifications (Session 218).
- B2G-3.6 technical QA passed with qualifications (Session 219).
- Session 220 formal qualified seal; **B2G-3 overall SEALED WITH QUALIFICATIONS**.
- **B2G-4.1 AUTHORIZED TO BEGIN. B2G-4.2+ NOT YET AUTHORIZED.**
- Session 220 report expected locally: `docs/project-control/session-reports/SESSION-2026-12-03-220-senior-B2G3-qualified-seal-and-B2G4-1-authorization.md`.
- Retain qualifications: browser/Android, keyboard/screen reader, 200% reflow, offline, axe/performance not run; snapshot atomicity `NOT_PROVEN_NON_ATOMIC`. Do not claim WCAG/performance/offline compliance.
- Owner-reported B2G-3.6 checks: Jobs generator 688 pages; Life generator 38 pages, 30 rules, 8 windows, 2 calendar events; combined Jobs/Life index 726 pages; Next static build 1300/1300 pages and export 2/2; snapshot 10/10; R18 typed count 60; whole-site scan 3322 files/1570 typed counts; targeted tests 38/38; M5 composite break-its 33/33; design tokens 65, 10 status pairs, min contrast 8.45:1; reasoning export 88/88; 11 required outputs nonempty; diff check passed. These figures are transcribed from owner handover, not rerun in Session 221.
- Residuals include one notice-slug collision, memo-based vacancy→notice join note, source-level edge nuances and unknown roles correctly labelled. Retrieve Session 219/220 reports for full evidence before changing anything.
- B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## Published docs-only branch
Created `senior/session-2026-12-03-221-github-first-continuity` from remote B2G SHA `0b37e187...`. Ten existing control/plan files were updated: CURRENT_STATE, project-control README, SESSION_LOG, BLOCKERS, ACCEPTANCE_GATES, MASTER_ROADMAP, DECISIONS, EVIDENCE_INDEX, B2G-3-to-B2G-4 plan, session archive README. This branch is documentation-only; no application changes or deployment actions. The operating addendum and this report are added separately in the same branch. Verify final branch SHA and every file before treating this update as published.

## B2G-4.1 — next task
1. Recover exact local B2G-3.6 candidate, worktree, backups and Session 219/220 reports. Do not reset/clean/delete/overwrite.
2. Compare local and GitHub branch graphs/trees and establish whether local candidate is ahead/divergent/different base. Keep local app commits local-only until approved integration.
3. Read Session 220 report, complete B2G-3/B2G-4 plan, relevant route audits/contracts and current source.
4. Read-only inventory of vacancy/notice, authority, exam and post detail routes: templates, canonical hrefs, static generation, IDs, source/provenance, exact relationships, related links, navigation, empty/not-found/conflict states, search entry points and tests.
5. Produce route inventory, route/data contract, reuse map, compatibility/risk list and acceptance matrix. Family-level exam identity must remain distinct from cycle-specific facts; no unsupported authority edges.
6. Two bounded reviews: contract/source correctness; then cross-route consistency, regression, accessibility/no-JS and data integrity.
7. Only after 4.1 exit criteria are met, request/await authorization for 4.2.

## Later sequence — planned, not yet authorized
4.2 vacancy/notice details; 4.3 authority profiles; 4.4 exam/post details; 4.5 shared empty/conflict/not-found/saved-state policy (no false persistence/offline claims); 4.6 cross-route integration, exact-SHA validation and qualified seal. B2G-4 overall requires explicit owner acceptance.

## Safety
No Actions run, paid resources, payment method, Cloudflare setting change, production deployment, merge, DB/schema/auth/RLS/production data change, secret action, force-push, reset or branch deletion. Verify preview controls before future non-main pushes where possible; no production/main changes without separate approval.

**Next senior:** read Library `ApexjobmasterGPT.md`, this operating addendum, archive README and Session 220 report; verify GitHub/local state and PR #15; reconcile histories non-destructively; then begin B2G-4.1 read-only route inventory. Do not reopen B2G-3 or begin 4.2 absent a concrete defect/trigger or owner authorization.

## GitHub execution/testing clarification — added after owner follow-up
The operating policy initially established GitHub-first direction but did not provide the full execution procedure. Added `docs/project-control/GITHUB_EXECUTION_AND_TESTING.md` and linked its status in CURRENT_STATE/EVIDENCE_INDEX. Inspected package.json/lockfile at B2G branch SHA `0b37e187...`: lockfile v3; Next 15.5.29; `npm run build` invokes several validators and generators and is mutation-capable; available npm scripts include bundle/routes/snapshot/B2G2 tests. No root `bot.js` exists in that inspected tree. Existing `apexia-probe.yml` remains disabled and unsafe to repurpose (contents:write, 45-minute job, git push). No new CI workflow was created or run. A dedicated least-privilege, non-deploying `ci.yml` remains a planned next engineering task after full command/side-effect audit, history reconciliation and Cloudflare preview safeguards. Thus GitHub-first policy is documented; automated GitHub cloud testing is not yet operational.
