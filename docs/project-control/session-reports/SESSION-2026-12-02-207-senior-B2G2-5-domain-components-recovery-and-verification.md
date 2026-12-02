# Senior Session 207 — B2G-2.5 domain components recovery and verification

**Date:** 2026-12-02  
**Role:** Sole Senior Developer / Project Controller  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Task:** Recover interrupted B2G-2.5 work, perform bounded two-pass verification, reconcile durable project records and select the next safe action.

## 1. Bootstrap and continuity

- Re-read the complete Library `ApexJobMasterGPT.md` v2.0 and verified its evidence, bounded-review, project-control and session-archive requirements.
- Reconciled Session 201 / D-B2G-006: B2G-1 is **SEALED WITH QUALIFICATIONS**; the independent-review waiver applies only to B2G-1. No independent GitHub review occurred and none is claimed.
- Reconciled Session 202 and the owner-approved `B2G-2_DESIGN_SYSTEM_ACCEPTANCE_PLAN.md`: B2G-2 is released and governed by the nine sub-milestones, zero-cost rules, frozen-data boundary and one substantive review plus one focused correction/recheck.
- Verified Sessions 203–206 and their contracts. B2G-2.1 is complete; 2.2, 2.3 and 2.4 are complete with validation qualifications.
- Recovered the existing B2G-2.5 contract and domain test from the live branch. The prior handover was behind repository progress: 2.4 had already completed and 2.5 had been implemented/documented, but the session archive/control centre had not yet indexed 2.5.
- Branch comparison: current branch is 21 commits ahead of the Session 206 contract/report anchor `66e92fedf1ba2be3d1ed0573af74212afaabca1f). The domain-test introduction commit is `3526cf6595d40a5b3de015e94749142644365421`; the branch has eight descendants after that commit. The GitHub read connector did not expose the resolved tip SHA, so no tip SHA is invented. Exact local `git rev-parse HEAD` remains part of the next exact-checkout validation.
- No local checkout or local worktree status was available. PR #15 remains OPEN / DRAFT / UNMERGED.

## 2. B2G-2.5 implementation recovered

Canonical contract: `docs/b2g/B2G-2.5_DOMAIN_COMPONENTS_CONTRACT.md` (blob `feb52caa5233639fcb0e202db7bd49c75b8501dd`).  
Focused test: `app/jobs/_tests/b2g2/domain-components.test.mjs` (blob `d784d599c9e824f3656929590cde059263b5386f`).  
Runner: `npm run test:b2g2-domain` in `package.json`.

The work is reuse-first. Existing pure HTML factories and static page mechanisms are sufficient; no new framework, schema, package or service is justified. The recovered test contains eight Node built-in cases covering:

1. Authority source-link presence only when a committed `source_url` exists.
2. Explicit verified cycle-conductor wording for examination counts.
3. Posts remain corpus listings, not vacancy or source-verification claims.
4. One-to-one vacancy/notice matching by normalized memo/reference, with title fallback only when memo is empty; no truncated-slug join.
5. Build-date-derived status and application-window-only deadlines.
6. Accepted X7 contact-state vocabulary.
7. Qualified official/source wording and safe new-tab attributes.
8. Existing shelves, A–Z rails, counts, ranking, lazy static search and load-more contracts.

The test command is opt-in and does not change the production build. No dependency was added.

## 3. Two-pass verification performed

### Pass 1 — source/contract review

Inspected the actual current branch sources, not just the handover:

- `app/jobs/_gen/composites.mjs`: authority, exam, post, vacancy, notice and contact factories.
- `app/jobs/_gen/build.mjs`: official-link helper, cycle-scoped role wording, static generation and load-more wiring.
- `app/jobs/pages/search.js`: static local search ordering and result limit.
- `package.json`: `test:b2g2-domain` registration.
- The frozen committed JSON relations and existing generated pages used by the focused test.

Confirmed the component contracts preserve missing/null values, keep the 59 legacy exam-authority edges separate from verified cycle roles, do not imply a post is an open vacancy, and suppress deadlines for panels/cancellations. The current authority source URL population is 226/268; all 226 populated URLs use HTTP or HTTPS (212 HTTPS, 14 HTTP), while 42 remain absent. This is a snapshot observation, not a future completeness claim.

### Pass 2 — independent fixture/data cross-check

Executed 17 separate source/data assertions in the tool runtime against the fetched exact branch files and parsed frozen fixtures. **17 PASS / 0 FAIL.** The checks independently confirmed:

- About-page and posts-page wording matches the actual committed copy.
- Legacy role and cycle-scoped role disclosures exist in the generator.
- Official-link helper includes `target="_blank"`, `rel="noopener noreferrer"` and a screen-reader new-tab notice.
- All seven vacancy records resolve to exactly one notice; every matched notice URL equals the vacancy source URL; all seven notice keys are unique.
- Fixed 2026-12-02 fixture-clock status distribution is 2 Panel published, 2 Closing soon, 1 Cancelled and 2 Closed.
- An expired window with stored `public_state="open"` is still derived as Closed.
- Panel/cancellation deadlines are suppressed.
- Notice index counts agree with the frozen fixture: four application windows, two panels, one cancellation.
- All four X7 contact states are represented in the 268-row authority_contact relation.
- All 35 exams retain null exam-level source URLs; exam_cycles and exam_cycle_authority remain empty, and legacy links are not promoted.
- Search page retains search semantics, polite result announcements and a no-JavaScript fallback; static search uses the committed JSON/search-term assets and limit 80.
- Existing A–Z/shelf/load-more/count mechanisms are present.

These are source/data checks executed in the tool runtime, **not** a claim that Node's test runner executed the eight tests.

## 4. Acceptance disposition

**B2G-2.5 COMPLETE WITH VALIDATION QUALIFICATION.**

Rationale: the existing domain components already satisfy the required reuse-first scope; the contract and eight focused tests are committed; the two-pass source/fixture review passes. The Node command remains unexecuted in a local checkout and is carried to B2G-2.8 exact-SHA validation. No unsupported data was added and no new UI abstraction was introduced.

## 5. Important integration finding — preserve for B2G-2.7

The committed generated `public/jobs/**` output is stale relative to the current frozen data and generator source:

- The generated sites page still says 28 bodies conduct exams / 240 publish jobs, while the current frozen relations contain zero exam cycles and zero verified cycle-authority edges; the 59 legacy edges remain unverified.
- The generated notices page still says it was built on 2026-11-23 and displays an expired 2026-11-26 window as Closing soon; the current fixed 2026-12-02 derivation is Closed.
- Generated pages still contain the prior shell with footer nested inside main; the corrected 2.4 source template is not reflected yet.

This is an explicit **B2G-2.7 integration blocker**, not a reason to hand-edit generated HTML now. The generator removes/recreates `public/jobs`; it must only be run in a clean/disposable checkout after exact worktree verification. Then compare all routes, counts, statuses, links, sitemap/RSS/search/static assets and no-JS output, and prove every frozen JSON/CSV/NUMBERS artifact remains byte-identical.

## 6. Risks, limitations and prohibited actions preserved

- Node test runner not executed; no browser, physical Android, keyboard, zoom, screen-reader or actual overflow test is claimed.
- Generated public output is intentionally not updated before 2.7.
- No canonical JSON/CSV/NUMBERS, database, schema, secrets, Cloudflare, Actions, billing, deployment, production, PR merge/close or paid-resource action occurred.
- B2F G-11 remains DEFERRED / OPEN / NOT SEALED.
- B2G-1 remains SEALED WITH QUALIFICATIONS; its waiver is not extended to later milestones.
- B2G-2 remains IN PROGRESS; M5 remains NOT ACCEPTED.

## 7. Next exact action

Proceed to **B2G-2.6 — accessibility and responsive hardening**. Define and run bounded source-level checks for semantic landmarks, heading hierarchy, labels, focus, keyboard semantics, touch targets, contrast, reduced motion and responsive layout; retain actual browser/Android/zoom/screen-reader validation for the available environment and B2G-2.8. Do not regenerate public output until 2.7. At 2.8, run all opt-in B2G-2 tests on one exact clean-checkout SHA, including tokens, components, layout and domain tests, then perform the single focused correction/recheck round if needed.

## 8. Session boundary and durable record reconciliation

- No application source, tests, generated output or canonical data were changed in this recovery session.
- Created this report and synchronized `README.md`, `CURRENT_STATE.md`, `MASTER_ROADMAP.md`, `WORK_REGISTER.csv`, `ACCEPTANCE_GATES.md`, `BLOCKERS.md`, `EVIDENCE_INDEX.md`, `SESSION_LOG.md` and the session archive README.
- An existing `B2G2-5-207` work-register row was found during read-back. The new duplicate was removed and the existing row was reconciled in place; exactly one row with that ID remains.
- The project-control reconciliation checkpoint before final report/log indexing is commit `70186dc182023cd486f04b53a86bd783baa1b87d`.
- At session bootstrap, the GitHub read connector did not expose the resolved branch-tip SHA; branch comparison showed 21 commits beyond the Session 206 anchor and eight descendants after the domain-test introduction commit. The known exact anchors are recorded above; no unknown SHA is invented.
- No database, schema, secrets, Cloudflare, Actions, billing, deployment, production, PR merge/close or paid-resource action occurred.
