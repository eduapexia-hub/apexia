# Senior Session 385 — B2G-8.6 exact-CI completion and qualified owner handoff (2026-12-09)

## Final exact candidate and CI
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g86-performance-regression-2026-12-09`
- Tested candidate: `7b0470bccd369ee39c94a87cedd1973391d5e787`
- Actions run: [48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428)
- Result: **SUCCESS**. All workflow steps 1–14 and post-job cleanup completed successfully.
- Latest PR #26 head at this checkpoint: `03671859525a04989a3e651bf22947d3d3e74c3b`, 11 commits ahead / 0 behind the tested candidate; compare confirms all intervening changes are project-control/session-report documentation only. No app, test, package or workflow source changed after the tested candidate.
- PR #26 remains OPEN / DRAFT / UNMERGED, based on B2G-8.5 branch. PR #25 remains OPEN / DRAFT / UNMERGED.

## Exact workflow results
All PASS on candidate `7b0470b`:
1. Set up job and exact revision checkout
2. Node setup
3. Locked dependency install
4. TypeScript validation
5. Production build and existing repository assertions
6. Exported route and question-bank integrity
7. Client bundle and practice HTML bounds
8. Static artifact audit accounting/missing-reference fixture regression
9. Exact static-export artifact audit
10. B2G-8.3 service-worker/cache-safety regression — 6/6
11. B2G-8.4 network UX regression — 28/28
12. B2G-8.4 AdminEditors safety regression — 16/16
13. B2G-8.5 installability/accessibility source regression — 10/10

Audit fixture regression: 2/2. Across the five explicit Node test suites above, 62/62 tests passed. No workflow step failed or was skipped on the final exact run.

## Static artifact audit v2 — exact export
- Generated HTML files/routes: **2,024**
- Next JS chunks: **67**
- CSS files: **1**
- Missing discovered local JS/CSS references: **0**
- Audit: PASS. Every generated HTML path is emitted in the audit JSON inventory. This is the exact observed generated-export denominator, not a one-to-one mapping to source route entries.
- Source route inventory remains 37/37 entries (historical Sessions 344/355); the named export smoke gate remains 13 paths. These three denominators are distinct.

Aggregate static export measurements. Compression is per resource, not a live HTTP transfer measurement. Gzip level 9; Brotli quality 5.

| Resource class | Raw bytes | Gzip bytes | Brotli bytes |
|---|---:|---:|---:|
| HTML | 63,122,800 | 14,094,242 | 12,415,470 |
| JS | 3,485,886 | 1,257,027 | 1,147,221 |
| CSS | 53,946 | 9,949 | 9,218 |

Largest route estimate: `admin.html` — HTML gzip 4,208 bytes, referenced JS gzip 1,007,641 bytes, CSS gzip 9,949 bytes; total referenced gzip sum 1,021,798 bytes.

Largest JS chunk: `_next/static/chunks/app/admin/page-8bf76daf80110930.js` — 1,911,989 raw / 773,993 gzip / 692,283 Brotli bytes. `check:bundle` passed but explicitly WARNed this admin bundle at 1,867 KB. Other top chunks were below the warning threshold. Practice HTML was 22,776 bytes and passed its bound. Retain the admin bundle as a known performance warning; this static audit is not browser performance proof.

## Audit correction and regression
- Audit v2 memoizes shared JS/CSS measurements, reports inline JS separately (already included in HTML), avoids double-counting inline JS in route totals, uses explicit Brotli quality 5/gzip level 9 and emits complete generated HTML inventory.
- Fixture tests prove inline-JS accounting and missing-local-asset failure behaviour (2/2).
- The first B2G-8.3 suite attempt on candidate e6ff51b exposed a stale test expectation for old offline copy. Updated the assertion to the actual truthful PwaSetup copy; final exact candidate run then passed all 6/6 B2G-8.3 tests. No runtime offline claim was weakened.

## Offline, freshness, privacy and service-worker disposition
- Current `public/sw.js` remains network-only: no fetch handler and no Cache Storage content reads/writes. Activation deletes only the exact known legacy namespace.
- Offline payload/asset cache is not implemented. Cache completeness is NOT APPLICABLE to the current worker, not a passed cache feature. No cache enablement was performed.
- Approved B2G-8.1 contract remains authoritative: network-required default; no personal/account/profile/progress/answer/history/notification/admin/owner/mutation or Supabase-published content cache eligibility; `checkedAt` and `publishedAt` are distinct freshness semantics.
- Browser online/offline events remain connectivity hints, not proof that endpoints succeeded or data refreshed.
- Source route inventory: 37/37 entries; exact generated HTML inventory: 2,024; smoke list: 13. No source-to-output one-to-one assertion is made.

## Remaining qualifications — NOT RUN
These were not part of the passing automated workflow and are not waived:
- No-JavaScript browser execution and rendered no-JS usability.
- Fresh browser Core Web Vitals/LCP/CLS, live HTTP request waterfall, actual third-party requests, image/font transfer, decoded-memory and device-storage measurements. Historical performance baselines remain dated 2026-11-20; `assert-perf.mjs` is not a fresh browser run.
- Physical Android/browser installability and standalone launch.
- Rendered accessibility/reflow/200% zoom, keyboard/focus and screen-reader checks, computed contrast.
- Offline/API retry and input preservation, storage behaviour, service-worker lifecycle/multi-tab transitions, push/deep-link runtime checks.
- B2G-8.5 remains SEALED WITH QUALIFICATIONS under D-B2G-029; those manual qualifications carry forward.

## Disposition
- **B2G-8.6 automated technical exit gates: COMPLETE / PASS on exact candidate.**
- **B2G-8.6 owner acceptance: PENDING.** This report recommends qualified technical completion; it does not create an owner acceptance decision or mark the submilestone sealed.
- B2G-8 overall remains NOT SEALED pending explicit owner decision and any required follow-up. M5 remains NOT ACCEPTED; M6 remains ineligible.
- B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- No production deployment, DB/schema/RLS/auth/secrets change, Cache Storage enablement, paid service/billing, PR merge, M5 acceptance or M6 kickoff.

## Next action
Present this evidence and residual-risk list for owner review. On explicit approval, record a qualified B2G-8.6 acceptance decision and update the B2G-8 overall disposition separately. Do not merge PR #26 or #25 without explicit merge authorization.

## Evidence links
- PR #26: https://github.com/eduapexia-hub/apexia/pull/26
- PR #25: https://github.com/eduapexia-hub/apexia/pull/25
- Exact successful Actions run: https://github.com/eduapexia-hub/apexia/actions/runs/48237461428
- Tested candidate: https://github.com/eduapexia-hub/apexia/commit/7b0470bccd369ee39c94a87cedd1973391d5e787
- Audit script: `scripts/b2g86-static-artifact-audit.mjs`
- Audit fixture: `tests/b2g86/static-artifact-audit.test.mjs`
