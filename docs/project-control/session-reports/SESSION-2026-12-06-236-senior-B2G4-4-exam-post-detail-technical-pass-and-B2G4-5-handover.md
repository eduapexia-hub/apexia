# Senior Session 236 — B2G-4.4 Exam/Post Detail technical pass and B2G-4.5 handover

**Date:** 2026-12-06  
**Agent:** Senior developer relay  
**Milestone:** M5 → B2 → B2-G → B2G-4.4  
**Disposition:** **B2G-4.4 TECHNICAL EXIT GATE PASSED**; continue sequentially to B2G-4.5. Overall B2G-4 remains open.

## 1. Continuity and live branch verification

Continued from Session 235 without reopening prior gates. B2G-4.3 remains TECHNICAL PASS. B2G-4.2 remains OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

Repository: `eduapexia-hub/apexia`  
PR #15: OPEN / DRAFT / UNMERGED  
Head branch: `senior/b2g-1-data-foundation-2026-12-01`  
Source candidate tested: `aaef783f772295e2b1c301867fae5015756ab8f8`  
Final generated-output head at acceptance: `f82d3c9d31e7b40f01bf2435ed69bb0a3dea144f`

## 2. Data and contract audit

Reviewed the B2G-3/B2G-4 delivery plan, current exam/post generator, exam contract helpers, canonical Jobs JSON, relationship export, Life Engine coverage/rules/windows and syllabus completeness register.

Snapshot findings:
- 35 exam-family records; zero family-level source URLs.
- 348 post records; 12 HTTPS source references, 336 with no source URL.
- Group distribution: A 15, B 15, C 83, D 1, not stated 234. Existing renderer omitted Group D and misclassified the sole D post as “not stated”.
- 145 explicit `exam_post` edges; 380 explicit `authority_post` edges; 59 legacy `exam_authority` compatibility edges.
- `exam_cycles` and `exam_cycle_authority`: zero rows.
- `vacancy_post`: zero rows; all seven vacancy records have empty post lists.
- Public `post_department`: zero rows; database count 238 withheld; 215 post rows contain department hints, but `DEPTS_PUBLISHED=false`.
- Life Engine coverage: 35 exam rows; 27 have empty `rule_ids` (with different coverage states), eight have rule IDs; 30 rule records and eight windows. The 30 rules comprise 25 examination, four post and one recruitment scope; only three are fully VERIFIED, with partial/conflicting/cannot-determine states retained.
- Syllabus completeness register: 35 exams, zero topic-level syllabus entries. The Jobs exam-family page must not imply a complete topic syllabus.

A correction was made during testing: the Life Engine coverage file has **27** rows with empty `rule_ids`, not ten. This does not mean the other coverage states disappear; the Life Engine still distinguishes CANNOT BE DETERMINED, NOT ACCESSIBLE, DIRECTORY PATTERN ONLY and NOT PUBLISHED. The contract and tests now reflect the exact coverage register.

## 3. Implementation

Updated `app/jobs/_gen/build.mjs`:
- Exam detail pages now identify stages, subjects and post coverage as exam-family facts from the corpus, not facts about a particular recruitment cycle.
- Removed the blanket “Check your eligibility” / “current recruitment cycle” promise. The Life Engine link now opens recorded cycle-specific coverage and source/verification status; explanatory text warns that rules may be absent, partial or conflicting.
- Explicitly states that topic-level syllabus mapping is not published in the Jobs family record; no syllabus-topic link is fabricated. B2G-7 retains the deeper learning handoff.
- Preserved the safe WBCS fallback: stage/subject/post rows with different counts are shown as recorded and are not paired.
- Preserved the 59 legacy exam-authority associations as “role not verified”; no conducting authority or current-cycle facts are inferred.
- Exam notice/application-window states remain relation-derived. With zero `vacancy_post` edges, no unsupported exam notice is attached.

Post detail pages:
- Added Group D to the canonical group map and index order; the one D post now appears in “Group D (1)” and its own detail page.
- Shows 12 HTTPS source URLs as neutral “Recorded source reference” links; the other 336 explicitly say no source URL is recorded.
- Shows department mapping as “Not published — department/post relationships remain withheld pending reconciliation”; no department slug or withheld relation is exposed.
- Keeps “Listing, not a vacancy” and no-linked-window disclosure.
- Renames “Bodies” to “Authorities linked in the database” and “Examinations” to “Examinations linked in the database”, with explicit statements that these relations do not prove current recruiting responsibility or a current cycle.

Added `app/jobs/_tests/assert-b2g44-exam-post-details.mjs` and `docs/b2g/B2G-4.4_EXAM_POST_DETAIL_CONTRACT.md`. Updated the approved Actions workflow to B2G-4.4 acceptance while retaining B2G-4.3 and B2G-4.2 tests as regression-only guards.

No canonical data, rule, syllabus, database or schema input was changed.

## 4. Exact-candidate acceptance

Final successful workflow:
- GitHub Actions run **47559031311 — SUCCESS** (run number 31)
- Job 145795756869 — SUCCESS
- Source candidate: `aaef783f772295e2b1c301867fae5015756ab8f8`
- Generated-output commit / PR head at acceptance: `f82d3c9d31e7b40f01bf2435ed69bb0a3dea144f`
- Artifact: `b2g44-exam-post-detail-acceptance`, ID `15948774199`, SHA-256 `206e2a5b526f3279e44fa4548ea854dcc589b2e30a05fda998459a327fbd4afb`, retained until 2026-12-19.

| Gate | Result |
|---|---|
| Syntax and locked install | PASS |
| B2G-2 token contract | PASS — 65 tokens, 10 status pairs, minimum contrast 8.45:1 |
| B2G-4.2 fixtures | PASS — 10 assertions, regression only |
| B2G-4.3 profile regression | PASS — 2,419 assertions across 268 routes |
| B2G-4.4 exam/post detail contract | PASS — **6,531 assertions across 35 exams and 348 posts** |
| B2G-2 core/component tests | PASS — 12/12 |
| M2B composite assertions | PASS — 33/33 |
| B2G-2 shared layout | PASS — 6/6 |
| Life Engine unit tests | PASS — 58/58 |
| Domain regressions | PASS — 8/8 |
| Accessibility/responsive contract tests | PASS — 9/9 (automated only) |
| Vacancy detail and feeds | PASS — 8/8 and 23/23 |
| Total Node tests | PASS — 124/124 |
| Jobs then Life generation | PASS — 688 Jobs pages; 38 Life pages, 30 rules, 8 windows |
| Internal links | PASS — 13,843 checked, zero broken, zero missing fragments |
| Route/sitemap reconciliation | PASS — 688 expected = 688 generated = 688 sitemap routes; seven notice fragments |
| Frozen snapshot manifest | PASS — ten committed artifacts match exact Git blob hashes before and after generation |
| Protected canonical inputs | unchanged |
| `git diff --check` | PASS |

The first two test runs failed on the incorrect ten-ruleless-exam assumption. The coverage register was inspected and the test/contract corrected to 27 empty rule-ID rows. A later run passed all 6,531 exam/post assertions and all regressions but its generated-output push raced a documentation commit and was rejected. Run 31 was launched on the latest candidate with no concurrent branch edits and completed successfully, publishing the generated output. No failure was waived.

## 5. Acceptance disposition and qualifications

**B2G-4.4: TECHNICAL EXIT GATE PASSED.** The detail pages now separate exam-family data from cycle-specific evidence, preserve source/relationship boundaries, avoid false eligibility/syllabus/vacancy claims, and correctly classify Group D. All 145 exam-post and 380 authority-post edges are checked.

Not run: physical Android/browser inspection, manual keyboard/screen-reader review, 200% zoom/reflow, live HTTP/unknown-route checks or Cloudflare preview/deployment. Carry forward Session 234's qualifications; snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`.

PR #15 remains OPEN / DRAFT / UNMERGED. No merge, main-branch change, production deployment, Cloudflare setting, DB/schema/SQL/data/secrets change, billing/paid resource or repository visibility change occurred. Only approved Actions-generated output was committed to the PR branch.

## 6. Next authorized work — B2G-4.5

Proceed to **B2G-4.5 — Shared detail states, policy, saved and not-found behavior**.

Audit and then implement:
1. Reuse the existing shared policy/disclosure components and route shell; do not create a parallel state system.
2. Define a cross-route state matrix for empty, missing, unavailable, retired, conflict, stale-source and not-found.
3. Ensure each state is understandable, sourced and keyboard accessible.
4. Audit saved-item affordances. Expose persistence only if an existing supported persistence mechanism is verified; otherwise document/defer, never simulate persistence.
5. Make no offline/PWA claim; B2G-8 owns actual offline verification.
6. Preserve breadcrumbs, related links, return paths, no-JS behavior and existing route identities.
7. Add reusable shared components, route-state fixtures and interaction tests; run the full approved Jobs-then-Life workflow.

B2G-4.5 exit gate: no fake persistence/offline claim; every state is understandable and keyboard accessible. B2G-4.6 cross-route integration, exact-SHA validation and explicit owner acceptance remain mandatory before overall B2G-4 closure and B2G-5.

---
End of Session 236.
