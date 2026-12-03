# Senior Session 221 — B2G-4.1 Qualified Closure and B2G-4.2 Continuation

**Date:** 2026-12-04  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Remote PR #15:** OPEN / DRAFT / UNMERGED  
**Remote head observed at bootstrap:** `0b37e1875dae3db7f472d18a196b7264a9e73fdd`  
**Disposition:** B2G-4.1 QUALIFIED CLOSURE OWNER-ACCEPTED; B2G-4.2 START AUTHORIZED BY OWNER IN CURRENT CONVERSATION. This report records the decision and its limits; it does not claim the archive's dirty worktree was integrated or that all application implementation is present on this remote head.

## 1. Owner decision and sequencing
The owner accepted B2G-4.1 Route Inventory and Contract Review for qualified closure and explicitly directed the senior to proceed with B2G-4.2 and onwards after properly closing 4.1. This latest authorization supersedes the older handover instruction to wait before coding 4.2. Continue in the planned order: 4.2 vacancy/notice detail experience, then 4.3 authority profiles, 4.4 exam/post details, 4.5 shared detail states/policy, and 4.6 integration/validation/qualified seal. Do not skip gates or infer acceptance for later stages.

## 2. Session 221 route contract findings
- 268 authority detail routes
- 35 exam detail routes
- 348 post detail routes
- 7 vacancy detail routes
- 658 total detail routes
- 7 notice-fragment aliases targeting corresponding vacancy detail pages

Preserved identity and relationship rules:
- Notice records use stable `notice_key`; two records share a truncated slug and must not be deduplicated or joined by slug alone.
- Vacancy-to-notice pairing remains memo-based with exact title fallback only when memo is absent and exactly one notice matches. The current seven pairs are unique and consistent with canonical relationship records; this is not a robust general identity guarantee.
- Do not manufacture vacancy-to-post links; current `vacancy_post` count is zero.
- Do not manufacture verified exam-cycle authority edges.
- Post detail routes represent post listings/identity, not a specific vacancy.
- Existing detail-page metadata `noindex, nofollow, noarchive` is recorded behavior; no SEO policy change is implied.
- Unsupported post slugs are filtered by the shelf projection. Preserve canonical routes and aliases unless separately evidenced and approved.

## 3. Reported validation evidence (archive/candidate evidence; not newly rerun in this session)
- Focused regression suite: 59/59 PASS
- Jobs generator: 688 pages PASS
- Life Engine generator: 38 pages PASS
- Jobs internal links: 14,637 checked, zero broken
- Life Engine targets: 478 checked, zero missing
- Route reconciliation: 688 expected = generated = sitemap
- Notice fragment aliases: 7/7 PASS
- Canonical data and `docs/NUMBERS.json` unchanged
- `git diff --check` PASS

Generator safety: `app/jobs/_gen/build.mjs` clears/rebuilds `public/jobs`; run Life Engine generation immediately afterward to restore its pages/assets. Only run in a clean/disposable checkout after verifying no user-owned content can be erased. Do not hand-edit generated HTML.

## 4. Qualifications and deferred evidence
Not completed in the reported Session 221 evidence:
- Browser/Playwright, screenshot/visual review, Android/device validation
- Keyboard, screen-reader, 200% zoom/reflow and formal accessibility checks
- Live Cloudflare deployment validation
- Live HTTP behavior and unknown-route 404 assertions; route reconciliation used `--no-fetch`
- Snapshot atomicity proof

Known retained limitations:
- Notice slug collision; `notice_key` remains identity.
- Memo-based vacancy/notice join is fragile and requires unique-match validation.
- Shelf projection filters unsupported post slugs.
- `buildDate` validates date shape only.
- Search category counts are capped at 80.
- Editable reasoning export still does not resolve frozen production baseline `/learn/reasoning.html`.

These are accepted qualifications, not silently waived verification claims. Reopen only for a concrete defect, regression, changed scope or relevant new evidence.

## 5. Recovery archive preservation
Archive SHA-256: `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`  
Embedded repository branch: `senior/b2g-1-data-foundation-2026-12-01`  
Embedded HEAD: `beb2ccece9317144f545821bbe1872333f8aabe2`

Archive worktree is dirty, includes tracked changes, untracked candidate files and backups, and is three commits ahead of origin per handover. Preserve it as an evidence/recovery source; classify every candidate before selective integration. No reset/clean/overwrite or wholesale archive replacement.

The previous private Actions asset retrieval returned 403 and browser download 404. Do not broaden permissions, make the repository public, or trigger Actions as a workaround.

## 6. Live GitHub reconciliation at this session
- Repository `eduapexia-hub/apexia` is private; default branch `main`; connected GitHub tool reports admin/push permissions.
- PR #15 remains open, draft and unmerged. Current PR head returned by live metadata: `0b37e1875dae3db7f472d18a196b7264a9e73fdd`.
- Existing remote project-control files were fetched and reviewed. They still report B2G-3.2 contract defined/implementation pending and B2G-4 not started, while Session 221 handover describes later route-inventory work. This is a **record chronology/reconciliation gap**; do not silently rewrite old historical reports or claim the archived implementation is on the remote branch.
- This report is the first durable GitHub project-control reconciliation of Session 221's accepted B2G-4.1 closure in the remote record. It does not claim the dirty archive candidate has been pushed or integrated.
- No application source change, PR merge, main update, production deployment, database/schema/auth/RLS/secrets/billing/Actions setting change occurred in this session.

## 7. B2G-4.2 scope and execution guard
Canonical multi-session plan: `docs/b2g/B2G-3_TO_B2G-4_MULTI_SESSION_DELIVERY_PLAN.md`, section B2G-4.2.

Goal: trustworthy vacancy/notice details with sourced title, authority/employer only when supported, dates/deadline/status only when sourced, post/eligibility/fee only if approved data contains it, source links and disclosure. Distinguish missing, unpublished, not applicable, expired, closed, unknown and conflicting states. Never infer eligibility/deadlines from page age. Related links must use explicit validated relationships only.

Before editing, inspect exact current generator/templates, route map, source records, data contracts, tests and Session 221 route map. Keep changes within 4.2 allowlist; add representative malformed/missing/conflicting fixtures; verify generated route identity, canonical hrefs and source language. Preserve frozen B2G-1 data and `NUMBERS`. Avoid unsupported claims and don't change schema, database, production, paid services, Actions, deployment, merge or branch refs.

## 8. Next session actions
1. Reconcile B2G-3 current status vs Session 221/remote control docs, without erasing history; identify exact application source candidate and branch/worktree.
2. Inspect vacancy/notice detail template, data contracts, joins, source rendering, route aliases and existing tests.
3. Implement only approved B2G-4.2 experience in a safe candidate/worktree; tests first/alongside.
4. Run focused tests and safe generator/output checks, then diff review and exact-SHA report.
5. Update CURRENT_STATE, MASTER_ROADMAP, ACCEPTANCE_GATES, BLOCKERS, EVIDENCE_INDEX, SESSION_LOG, README and WORK_REGISTER; record next handover.
6. B2G-4.2 is not sealed until its technical exit evidence and owner acceptance are recorded.

## Safety boundary
Zero-budget; no paid services/payment method/billing activation/future charges. No production, database, schema, API/auth/RLS, secrets, GitHub Actions, Cloudflare configuration, deployment, PR merge/closure, main update or branch-ref rewrite without separate explicit authorization. Do not revive abandoned Termux-Ubuntu development. Preserve all dirty recovery work.


## Reconciliation note — original Session 221 archive report

The original Library report `SESSION-2026-12-04-221-senior-B2G4-1-route-inventory-recovery-and-date-regression-fix.md` additionally records a local archive correction to render linked notice start/end dates in the three-shelf open-window/archive metadata and to update stale M4 test expectations. It was explicitly not committed/pushed from the archive checkout. During this session, the live remote `app/jobs/_gen/build.mjs` was independently inspected and already contains the shelf `Starts:`/`Ends:` display from its linked notice, so the rendering behavior is present in remote source at current branch; however the dirty archive's exact test/candidate diff has not been compared or selectively integrated. Preserve the original report and do not claim all archive edits were published.
