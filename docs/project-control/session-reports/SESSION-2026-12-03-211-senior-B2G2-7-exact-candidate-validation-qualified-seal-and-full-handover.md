# Senior Session 211 — B2G-2 exact-candidate validation, qualified seal and complete relay handover

**Date:** 2026-12-03  
**Role:** Sole Senior Developer — Apexia  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Remote branch head before documentation publication:** `92eda0e043daac9a286b38313cccb19229172495`  
**Owner-validated application candidate (local-only):** `ca55c2920b526ee00169d4dfcadb90a8950bc311`  
**Status:** B2G-2.7, B2G-2.8 and B2G-2.9 owner-accepted; B2G-2 SEALED WITH QUALIFICATIONS.

---

## 1. Executive handover — exact continuation point

The owner explicitly approved qualified acceptance and sealing of B2G-2.7, B2G-2.8 and B2G-2.9. B2G-2 is complete and sealed with qualifications. Do not reopen it merely to repeat completed checks. Carry its limitations as explicit follow-up work and reopen only for new first-party evidence, a reproducible regression, material security/data-integrity concern, changed scope/requirements, or scheduled independent audit.

The B2G-2.7 integration candidate is local commit `ca55c2920b526ee00169d4dfcadb90a8950bc311`, created on the owner's Termux checkout after explicit approval. It contains 696 files changed (3,727 insertions / 3,436 deletions), authored as `Apexia <edu.apexia@gmail.com>`. The owner ran exact-commit validation against this SHA and supplied complete terminal output. The local working tree was clean and local branch one commit ahead of origin. **This application commit has not been pushed.**

The remote senior branch was still at `92eda0e043daac9a286b38313cccb19229172495` immediately before this handover. The owner separately authorized documentation-only updates and publication to that branch. Therefore the documentation commit is based on the remote head and must not include the local application commit. After publication, local and remote histories are intentionally divergent: local contains the app commit; remote contains the docs-only handover. Do not force-push, merge, or silently reconcile these histories. The next senior must inspect both graphs and handle the divergence deliberately.

**Immediate next project work:** B2G-3 Jobs hub and search is the next planned workstream after the B2G-2 seal. Begin with the master operating agreement, Grand Blueprint, roadmap and a bounded audit of existing hub/search implementation. Do not jump straight into a greenfield redesign.

## 2. Owner decisions and milestone disposition

### B2G-2.7 — controlled Jobs + Life integration

**OWNER ACCEPTED / SEALED WITH QUALIFICATIONS.**

The combined build was run in the required order:
1. `node app/jobs/_gen/build.mjs`
2. `node app/jobs/life/_gen/build-life.mjs` immediately afterwards.

This order is mandatory: the Jobs generator clears/recreates `public/jobs/**`; the separate Life generator restores Life routes and assets. Do not run Jobs alone and mistake the temporary removal of Life output for a defect. Do not hand-edit generated HTML.

Owner-supplied combined-build results on the updated main checkout:
- Jobs: 688 pages; counts matched `docs/NUMBERS.json`; no dangling relation slugs.
- Seven vacancy rows in CSV/RSS feeds; sitemap: 732 URLs.
- Jobs CSS: 24,692 bytes raw / 5,481 bytes gzipped.
- Search JS: 2,374 bytes gzipped; search JSON: 12,094 bytes gzipped.
- Largest generated page: 10,767 bytes gzipped.
- Life: 38 pages, 30 rules, eight windows; service-worker cache hash `af0e9528c19e`; 43 precached URLs; validation passed for build date 2026-12-02.
- All 38 Life pages reference Life CSS/JS; all 688 non-Life Jobs pages reference Jobs CSS (owner-supplied verification).
- Frozen canonical data files and `docs/NUMBERS.json` were reported unchanged.
- Sitemap intentionally lists Jobs routes and excludes Life, gallery and assets under the existing feed/sitemap policy/tests. Do not treat that intentional exclusion as a missing Life route without new evidence.

The source correction in `app/jobs/_gen/build.mjs` moves indentation inside optional Website / Conducts-exams template fragments. This avoids whitespace-only output lines while preserving rendered indentation. The earlier 28 generated authority-page trailing-whitespace warnings were resolved; `git diff --check` passed. The obsolete generator backup was removed; no untracked files remained at commit time.

### B2G-2.8 — exact-candidate validation

**PASS / SEALED WITH QUALIFICATIONS.**

Exact candidate:
`ca55c2920b526ee00169d4dfcadb90a8950bc311`

Owner ran these checks after committing:
- `git rev-parse HEAD` matched the exact candidate SHA.
- `git status --porcelain` was empty.
- `git diff HEAD^ HEAD --check` passed.
- `npm run check:b2g1-snapshot` passed: all ten protected artifacts matched exact committed Git blob hashes.
- Snapshot validator explicitly retained `NOT_PROVEN_NON_ATOMIC`: matching hashes prove artifact integrity, not a coherent atomic-generation transaction.
- `node --test app/jobs/_tests/m4/feeds.test.mjs`: 23/23 passed, zero failed/skipped/cancelled.
- `node --test app/jobs/life/_tests/*.test.mjs`: 189/189 passed, zero failed/skipped/cancelled.
- Total: **212 passed, 0 failed**.
- Final candidate SHA remained `ca55c2920b526ee00169d4dfcadb90a8950bc311`; final local worktree clean and branch ahead of origin by one commit.

The Jobs suite covered CSV header/row parity, quoting/escaping (commas, quotes, CR/LF, Unicode, edge spaces), deterministic output, download discoverability, RSS XML/link/date/order, sitemap XML/canonical origin/no duplicates/robots/policy includes/excludes, and break-it/regression cases.

The Life suite covered IST date boundaries, calendar horizons, profile validation/migration, eligibility safety, unknown/conflicting criteria, official-source links, cycle/window logic, Apply Today restrictions, syllabus integration, journey stages, no invented dates/URLs, and data integrity. It protects against unsupported rules creating false eligible/ineligible verdicts.

### B2G-2.9 — owner acceptance and seal

**OWNER APPROVED. B2G-2 SEALED WITH QUALIFICATIONS.**

The owner explicitly approved the qualified acceptance/sealing recommendation. The owner separately approved documentation-only handover publication to the existing senior branch. This does not authorize pushing the application commit, merging PR #15, deployment, production changes, database writes, paid services, billing changes, secrets, Actions or any other previously gated operation.

## 3. Exact candidate history, branch and PR boundary

### Local application commit
- SHA: `ca55c2920b526ee00169d4dfcadb90a8950bc311`
- Message: `feat(b2g): integrate controlled Jobs and Life generators`
- Author: `Apexia <edu.apexia@gmail.com>`
- 696 files changed; 3,727 insertions; 3,436 deletions.
- Created locally on Termux after explicit owner approval.
- Local worktree clean at last owner report; local branch one commit ahead of origin.
- Not pushed.

### Remote branch and documentation publication
- Branch: `senior/b2g-1-data-foundation-2026-12-01`.
- Remote HEAD before documentation publication: `92eda0e043daac9a286b38313cccb19229172495`.
- The 15 commits from the earlier shared base to that head were docs/control-record changes only; the application candidate was added only to the owner's local checkout.
- The authorized handover operation must update project-control Markdown/report files only, based on the remote head. Do not include `ca55c292...` in the remote documentation commit.
- After publication, local and remote refs diverge. Next senior must fetch and inspect the graph before any merge/cherry-pick/rebase/push.

### PR #15
- https://github.com/eduapexia-hub/apexia/pull/15
- Metadata verified: **OPEN / DRAFT / UNMERGED**.
- Head branch: `senior/b2g-1-data-foundation-2026-12-01`; base branch: `senior/b2g-0-blueprint-reconciliation-2026-12-01`.
- PR-wide metadata at check: 1,659 commits, 243 changed files, 23,078 additions and 366 deletions. These are not Session 211 change counts; use fresh metadata if needed.
- Do not merge, close, convert draft, or alter PR state.
- No independent GitHub review is claimed. D-B2G-006's independent-review waiver applies to B2G-1 only; do not generalize it to future milestones.

## 4. Test evidence and explicit unrun checks

### Executed and passed on exact local candidate

| Check | Result |
|---|---:|
| Exact candidate SHA | PASS |
| Clean working tree | PASS |
| Commit diff whitespace check | PASS |
| B2G-1 ten-artifact snapshot manifest | 10/10 exact blob hashes |
| Jobs feed/sitemap tests | 23/23 PASS |
| Life tests | 189/189 PASS |
| Total executed unit tests | **212 PASS / 0 FAIL** |

### Browser/device checks NOT RUN

Do not claim these passed:
1. `app/jobs/life/_tests/a11y_tree_check.py` — Playwright + Chromium + local server.
2. `manual_keyboard_test.py` — Playwright + Chromium + local server.
3. `responsive_overflow_test.py` — Playwright + Chromium; six Life pages at widths 360/390/768/1280.
4. `offline_test.py` — Playwright + Chromium; runtime service-worker/offline verification.
5. `a11y_perf_test.py` — Playwright + Chromium + local axe-core + DevTools tracing; WCAG 2.2 AA scan and T12 performance p95.

Owner checked Playwright and received `ModuleNotFoundError: No module named 'playwright'`. No browser tooling was installed because the project has a strict zero budget.

Physical Android, real screen-reader and 200% zoom checks remain outstanding. Generated service-worker assets/cache exist, but runtime offline behavior is not proven. Do not claim WCAG 2.2 AA conformance or performance p95.

## 5. Generator and integration details

- Jobs generator: `app/jobs/_gen/build.mjs`.
- Life generator: `app/jobs/life/_gen/build-life.mjs`.
- Jobs tests: `app/jobs/_tests/m4/feeds.test.mjs`.
- Life tests: `app/jobs/life/_tests/*.test.mjs`.
- Snapshot guard: `npm run check:b2g1-snapshot`, backed by `scripts/assert-b2g1-snapshot-manifest.mjs` and `docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json`.
- Output: `public/jobs/**`, `public/data/jobs/**`, `public/sitemap.xml`; Life routes under `public/jobs/life/**` and assets under `public/jobs/assets/`.
- Jobs clears `public/jobs/**`; always run Life immediately after Jobs.
- Pre-commit candidate diff fingerprint: SHA-256 `47e04c33e071915391ffdcb72858e93d62f357d2dc45dd8c92350c327db00438`, relative to base `92eda0e...`. This is a working-tree diff fingerprint, not a commit SHA.
- Do not rerun generators just to recreate evidence; generated outputs can be date-dependent. If regeneration is necessary, inspect the exact tree first and preserve the snapshot guard.

## 6. Preserved data and product constraints

- Preserve direct `posts.department_slug`; do not synthesize it from withheld `departments` or `post_department`.
- `departments` and `post_department` remain withheld/unreconciled. Do not reintroduce those relations without a separately approved evidence-backed migration.
- Keep 59 legacy `exam_authority` edges compatibility-only; do not promote them to verified cycle-scoped conducting relationships.
- Unsupported exam/post source URLs, unverified cycle facts and unresolved source fields remain null/unverified. Never invent official dates, URLs, criteria or eligibility verdicts.
- Snapshot manifest consistency is proven; atomic generation is not. Future refresh is prohibited until complete generator, coherent same-transaction capture, deterministic staging/atomic publication/rollback and database-level restore rehearsal are complete and approved.
- Jobs/Life integration does not change the B2G-1 frozen-data acceptance boundary.

## 7. Current milestone map

| Workstream | Status | Notes |
|---|---|---|
| B2G-1 | SEALED WITH QUALIFICATIONS | D-B2G-006; independent-review waiver B2G-1-only; no independent review claimed |
| B2G-2.1 | COMPLETE | Existing Jobs UI/repository audit |
| B2G-2.2 | COMPLETE WITH QUALIFICATION | Design tokens/source validation |
| B2G-2.3 | COMPLETE WITH QUALIFICATION | Core reusable components; preserve recorded runtime qualification |
| B2G-2.4 | COMPLETE WITH QUALIFICATION | Shared layout/navigation; browser/device qualification |
| B2G-2.5 | COMPLETE WITH QUALIFICATION | Domain components; preserve original per-gate evidence distinctions |
| B2G-2.6 | COMPLETE WITH QUALIFICATION | Source accessibility/responsive hardening; runtime checks outstanding |
| B2G-2.7 | OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS | Controlled combined Jobs + Life output integration |
| B2G-2.8 | PASS / SEALED WITH QUALIFICATIONS | Exact candidate SHA and 212 tests + snapshot check |
| B2G-2.9 | OWNER-APPROVED | Owner acceptance; B2G-2 overall sealed with qualifications |
| B2F G-11 | DEFERRED / OPEN / NOT SEALED | No criteria waived |
| B2F / M5 | NOT ACCEPTED | Do not infer acceptance from B2G |
| PR #15 | OPEN / DRAFT / UNMERGED | Preserve unchanged |

## 8. Mandatory bootstrap sequence for next senior

1. Read Library `ApexjobmasterGPT.md` in full and follow its relay, decision, evidence, review and safety protocols.
2. Read this Session 211 report in full.
3. Read `CURRENT_STATE.md`, `BLOCKERS.md`, `EVIDENCE_INDEX.md`, `SESSION_LOG.md`, `MASTER_ROADMAP.md`, `DECISIONS.md`, `ACCEPTANCE_GATES.md`, project-control README and the B2G-2 acceptance plan.
4. Verify Session 211 documentation commit SHA and current PR #15 metadata.
5. Reconcile local and remote branch histories without modifying them first:
```bash
cd "$HOME/apexia-b2g1-work" &&
git status -sb &&
git rev-parse HEAD &&
git log --oneline --decorate -5 &&
git fetch origin senior/b2g-1-data-foundation-2026-12-01 &&
git log --oneline --left-right --graph HEAD...origin/senior/b2g-1-data-foundation-2026-12-01
```
This is inspection/fetch only. Do not merge, cherry-pick, reset, rebase, push or force-push until both histories are understood. The local app commit and remote docs commit are intentionally separate.
6. Preserve the zero-cost boundary. Do not install Playwright/Chromium or other dependencies if there is cost risk. Do not reopen the abandoned Termux-Ubuntu route.
7. Do not reopen B2G-2 absent a defined trigger. Keep browser/device accessibility and performance limitations as explicit follow-up debt.

## 9. Forward plan after B2G-2

The B2G-2 acceptance plan identifies **B2G-3 Jobs hub and search** as the next planned workstream. The next senior should:
- Read the Grand Blueprint / Jobs product north star and current B2G roadmap.
- Verify exact B2G-3 scope, acceptance criteria, routes and existing implementation before coding.
- Start with a bounded repository audit and owner-value priority order, not a greenfield rewrite.
- Preserve existing Jobs routes, static generation, progressive enhancement, no-JS behavior, semantic HTML, accessible search states and B2G-2 design/component contracts.
- Reuse existing search/filter primitives; avoid duplicate components and unnecessary dependencies.
- Keep search deterministic and grounded in committed data; never infer unsupported exam/vacancy facts.
- Define focused Node tests and exact-SHA validation before integration; use browser/device checks only when tooling is already available at zero cost.
- Preserve Jobs-then-Life generator order and snapshot guard in build workflow.
- Use one substantive review plus one focused correction/recheck by default; avoid repeated broad reviews without a concrete trigger.

Do not assume B2G-3's full implementation plan has already been authored merely because it is next in sequence. Read the canonical blueprint/roadmap and make the smallest defensible plan before implementation.

## 10. Safety, governance and owner intervention

- Strict zero budget: no payment method, billing activation, paid cloud services, paid APIs, paid CI, or dependency install that risks cost.
- Do not use the abandoned Termux-Ubuntu development route. The owner uses Termux on Android.
- No production writes, database migrations/schema changes, Supabase changes, secrets, GitHub Actions, Cloudflare settings, deployment, merge, PR closure, or application-commit push without separate explicit owner approval.
- Current explicit permission is limited to documentation-only handover publication to the existing senior branch. It does not authorize application code push.
- Keep PR #15 OPEN / DRAFT / UNMERGED.
- B2F G-11 stays DEFERRED / OPEN / NOT SEALED; B2F and M5 remain NOT ACCEPTED.
- Do not claim a test, build, browser check, external review, documentation update or publication unless actual execution/success evidence exists.
- Keep owner-facing explanations simple; ask only one essential question at a time.
- If a tool/environment is unavailable, state the boundary and give one exact safe command rather than guessing.

## 11. Session 211 actions and non-actions

PR #15 metadata and remote branch head were verified before preparing this report. The assistant cannot access the owner's local Termux filesystem; build/test evidence is attributed to the owner's supplied terminal transcript. The separately approved documentation publication must be guarded against branch-head drift and include project-control Markdown/report files only.

No application code, generated public output, canonical data, DB, production, secrets, billing, Actions, Cloudflare settings, deployment, PR state or merge operation is changed by the handover commit. The local application candidate remains unpushed.

**Final status:** B2G-2.7 accepted/sealed with qualifications; B2G-2.8 passed/sealed with qualifications; B2G-2.9 owner-approved; B2G-2 overall SEALED WITH QUALIFICATIONS. Next planned workstream: B2G-3 Jobs hub and search.
