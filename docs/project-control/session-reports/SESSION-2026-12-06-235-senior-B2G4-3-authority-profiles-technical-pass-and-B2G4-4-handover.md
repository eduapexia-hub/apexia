# Senior Session 235 — B2G-4.3 Authority Profiles technical pass and B2G-4.4 handover

**Date:** 2026-12-06  
**Agent:** Senior developer relay  
**Milestone:** M5 → B2 → B2-G → B2G-4.3  
**Disposition:** **B2G-4.3 TECHNICAL EXIT GATE PASSED**; continue sequentially to B2G-4.4. This is not an overall B2G-4 seal or B2G-5 authorization.

## 1. Bootstrap and live repository verification

Read Library operating agreement `ApexjobmasterGPT.md`, then read Session 234:
`docs/project-control/session-reports/SESSION-2026-12-06-234-senior-B2G4-2-owner-accepted-qualified-closure.md`.

At bootstrap, PR #15 was confirmed OPEN / DRAFT / UNMERGED on:
- Repository: `eduapexia-hub/apexia`
- Head branch: `senior/b2g-1-data-foundation-2026-12-01`
- Base branch: `senior/b2g-0-blueprint-reconciliation-2026-12-01`
- Live head observed at bootstrap: `125fbd398e94e497f3fe8e83de6063902230bcf1`

B2G-4.2 was treated as **OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS**. No 4.2 rework was undertaken. Its existing fixtures were retained only as regression checks. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 2. Authority-profile baseline and findings

B2G-4.1 had already established 268 authority detail routes. The committed public snapshot contains:
- 268 authorities: 214 `corpus`, 40 `named-no-URL`, 14 `research-added`.
- 226 `source_url` values and 218 recorded hosts.
- Of the 14 research-added identities, 13 source URLs are historical Wayback snapshots; one is a separately recorded portal URL. Supporting `research_added_evidence` URLs are separate from the website/source URL.
- Contact-review rows: 72 PUBLISHED, 25 PAGE-READ-NONE-FOUND, 50 NAMED-NO-URL, 121 NOT-YET-READ; 268 rows, unique slugs.
- Relationship populations: 380 `authority_post`, 70 `register_member`, 59 legacy `exam_authority`; zero `exam_cycles` and zero `exam_cycle_authority` rows; seven vacancy/notice records.

Material defects in the existing profile presentation:
1. Historical Wayback URLs were displayed as “Open the official site”.
2. `named-no-URL` was presented as though it meant no URL exists, despite Alipurduar University having a separately recorded HTTPS URL.
3. NOT-YET-READ contact information was silently omitted.
4. Corpus role labels could be read as verified cycle/recruitment relationships.
5. Legacy and merger-pending statuses lacked explanatory warnings.

No canonical input data was changed.

## 3. Implementation

Added `app/jobs/_gen/authority-profile.mjs`:
- Keeps identity origin, corpus designation, website host, recorded URL and supporting evidence as separate dimensions.
- Labels Wayback URLs as historical archive snapshots; other URLs as recorded website/source references, not independently verified official sites.
- Rejects non-HTTP(S), malformed and credential-bearing external URLs; escapes rendered content.
- Explicitly renders all four contact-review states and links published contact data to its recorded source.
- Labels employer/notices/conducts/application/master values as corpus roles; corpus “conducts” is not cycle verification.
- Renders legacy domains as historical-reference records and merger-pending status without implying a completed successor/merger.

Integrated the helper in `app/jobs/_gen/build.mjs` for all 268 existing profiles. Authority directory archive links now say “Historical source snapshot”; ordinary links say “Recorded website/source”. Existing canonical slugs, route shape, explicit relationship edges, legacy compatibility labels and static/no-JS behavior are preserved.

Added `app/jobs/_tests/assert-b2g43-authority-profiles.mjs` and the normative contract `docs/b2g/B2G-4.3_AUTHORITY_PROFILE_CONTRACT.md`.

Updated the existing workflow `.github/workflows/b2g42-acceptance.yml` for the B2G-4.3 acceptance run while retaining its historical filename. Workflow display name is “B2G-4.3 authority-profile acceptance”; the B2G-4.2 fixture remains regression-only. Jobs generation still runs immediately before Life generation. The workflow commits generated output to this PR branch only after all gates pass.

## 4. Exact-candidate validation

Final successful GitHub Actions run:
- Workflow run: **47556941873 — SUCCESS**
- Job: 145787779166 — SUCCESS
- Source candidate tested: `6159ff6f85ddf1abf49a73e833bb6976b6877eb5`
- Generated-output commit: `938cfb432a37c0977dac341443a36e18d65904ad`
- Live PR #15 application/generated-output head at acceptance: `938cfb432a37c0977dac341443a36e18d65904ad`
- Artifact: `b2g43-authority-profile-acceptance`, ID `15948107816`, SHA-256 `f966dd1606b4ea13ed79f580b57a7dea4dfc737ab6044f9b72cfe18af2699252`, retained until 2026-12-19.

Environment: Node v22.23.5 / npm 10.9.9 / Python 3.12.16.

| Gate | Result |
|---|---|
| Syntax checks and locked install | PASS |
| B2G-2 design-token contract | PASS — 65 tokens, 10 status pairs, minimum contrast 8.45:1 |
| B2G-4.2 fixtures | PASS — 10 assertions (regression only; 4.2 remains sealed) |
| B2G-2 core/component tests | PASS — 12/12 |
| M2B composite assertions | PASS — 33/33 |
| B2G-2 shared layout | PASS — 6/6 |
| Life Engine unit tests | PASS — 58/58 |
| B2G-4.3 profile contract | PASS — **2,419 assertions across 268 routes** |
| Generated domain regressions | PASS — 8/8 |
| Accessibility/responsive contract tests | PASS — 9/9 (automated contract only) |
| Vacancy detail and feed tests | PASS — 8/8 and 23/23 |
| Total Node test count | PASS — 124/124 |
| Jobs generator | PASS — 688 pages |
| Life generator | PASS — 38 pages, 30 rules, 8 windows |
| Internal links | PASS — 13,843 checked, zero broken, zero missing fragments |
| Route/sitemap reconciliation | PASS — 688 expected = 688 generated = 688 sitemap routes; seven notice fragments |
| Frozen snapshot manifest | PASS — 10 committed artifacts match exact Git blob hashes before and after generation |
| Protected canonical inputs | unchanged |
| `git diff --check` | PASS |

The first profile run exposed a test expectation mismatch (“Identity origin” versus “Record origin”), which was corrected. A later run exposed wording mismatch in the new merger-status assertion; the helper wording was clarified. One intermediate run completed tests but its generated-output push raced a newer branch commit and was rejected. The final exact-candidate run expanded relationship/source coverage to 2,419 assertions and published successfully. These were corrected test/branch-timing issues, not waived failures.

The first-pass generated publication `d86de114...` updated the 268 authority profile routes and associated generated output. Follow-up generated publication `bb9178a...` updated seven legacy authority profiles, the merger-pending profile and build outputs. The final exact-candidate run `938cfb4...` regenerated and verified the complete tree; its final publication commit changed the three Life build-output files because Jobs output was already current. The final profile test additionally checks all 72 published contact sources, all 14 research-added identities, all legacy-associated authority profiles, all 380 authority-post edges, all 70 register memberships and all seven vacancy records.

## 5. Acceptance disposition and qualifications

**B2G-4.3: TECHNICAL EXIT GATE PASSED.** The plan's required distinction between identity existence, source-corpus designation, website/source reference, supporting evidence, corpus roles and verified cycle roles is enforced in the generated profiles. Legacy exam associations remain explicitly unverified; no cycle-scoped authority role is asserted because the committed cycle-authority relation is empty.

This technical pass does not close overall B2G-4 and does not authorize skipping 4.4 or 4.5. Continue in sequence to B2G-4.4.

Not run: physical Android/browser inspection, manual keyboard/screen-reader review, 200% zoom/reflow, live HTTP/unknown-route checks or Cloudflare preview/deployment. Carry forward Session 234's qualifications: snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. These are not claimed as passed.

PR #15 remains OPEN / DRAFT / UNMERGED. No merge, main-branch change, production deployment, Cloudflare setting, DB/schema/SQL/data/secrets change, billing/paid resource or repository visibility change occurred. The only generated-output writes were the approved Actions workflow commits on the existing PR branch.

## 6. Next authorized work — B2G-4.4

Proceed to **B2G-4.4 — Exam and post detail experience** under the delivery plan.

Before coding:
1. Inspect the exact current generated exam and post pages, generator sections, fixtures and relationship/source contracts.
2. Build a family-versus-cycle fact matrix for exams: identity, stages, subjects, syllabus mapping versus cycle-specific dates, eligibility, scheme, result, vacancy and conducting authority.
3. Audit post-detail fields and links; distinguish a post identity from cycle vacancy/recruitment availability.
4. Use explicit “Not mapped yet” / “Not published” states where data is absent.
5. Preserve the 59 legacy `exam_authority` associations as compatibility-only; never revive them as verified conducting roles.
6. Do not populate unsupported source URLs or claim unsupported syllabus mappings. B2G-7 owns deeper learning handoff.
7. Add source/relationship fixtures and generated-route checks; run the approved Jobs-then-Life Actions pipeline on the exact candidate.

B2G-4.4 exit gate: no family/cycle conflation and no unsupported authority, syllabus, stage, subject or eligibility assertions. Keep B2G-4.5 and 4.6 in sequence; only consider B2G-4 overall closure and B2G-5 after all gates and owner acceptance.

---
End of Session 235.
