# Senior Session 237 — B2G-4.5 shared detail states technical pass and B2G-4.6 handover

**Date:** 2026-12-06  
**Disposition:** **B2G-4.5 TECHNICAL PASS WITH MANUAL ACCESSIBILITY / HTTP QUALIFICATIONS**; B2G-4.6 is next. Overall B2G-4 remains open.

## Repository and continuity

Read the master operating agreement, current control records, archive index, Session 236 and the B2G-3/B2G-4 delivery plan.

Repository: `eduapexia-hub/apexia`  
PR #15: OPEN / DRAFT / UNMERGED  
Branch: `senior/b2g-1-data-foundation-2026-12-01`  
Starting SHA: `d98afcfb28a9c69e1b6ef668e4be1f59530884eb`  
Source candidate: `5db72a31ae19b700d1a991e4f90c381f154a909f`  
Generated-output head: `b68e6161f9a5644575e17182abc6cb6795d1f6ca`

B2G-4.2 remains owner-accepted/sealed with qualifications; B2G-4.3 and 4.4 remain technical pass. B2F G-11 remains deferred.

## Implementation

- Added `app/jobs/_gen/detail-state.mjs`, a reusable renderer for empty, missing, unavailable, retired, conflict, stale-source/freshness-unverified and not-found states. Unknown states fail closed; caller-provided text is escaped.
- Integrated the shared freshness disclosure into all authority, exam, post and vacancy detail routes. Relations export date, NUMBERS generation timestamp and site build date remain separate. Wording does not claim the source is stale or live-monitored.
- Preserved existing route-specific state copy; no status is inferred from missing data.
- Added a Jobs home link to the existing site not-found surface.
- Added the B2G-4.5 test and contract; updated the approved Actions workflow.
- No canonical Jobs data, Life rules, syllabus, NUMBERS, database, schema, secrets or production configuration changed.

Audit confirmed no supported saved-item persistence in the generated Jobs experience. No save control, localStorage/sessionStorage simulation or offline/PWA claim was introduced. Saved state and actual offline behavior remain for B2G-8.

## Exact-candidate acceptance

GitHub Actions run **47560950846 — run #32 — SUCCESS**.  
Artifact: `b2g45-shared-detail-state-acceptance`, ID `15948604932`, 1,489,758 bytes.

| Gate | Result |
|---|---|
| Syntax and locked install | PASS |
| Design-token contract | PASS — 65 tokens, 10 status pairs, minimum contrast 8.45:1 |
| B2G-4.2 fixtures | PASS — 10 |
| B2G-2 core / M2B / shared layout | PASS — 12/12, 33/33, 6/6 |
| Life Engine | PASS — 58/58 |
| B2G-4.3 / B2G-4.4 | PASS — 2,419 / 6,531 assertions |
| B2G-4.5 | PASS — **4,640 assertions across 658 detail routes** |
| Domain / accessibility source contract | PASS — 8/8, 9/9 |
| Vacancy / feeds | PASS — 8/8, 23/23 |
| Total Node tests | PASS — 124/124 |
| Jobs then Life generation | PASS — 688 Jobs pages; 38 Life pages / 30 rules / 8 windows |
| Internal links | PASS — 13,843; zero broken/missing |
| Route/sitemap | PASS — 688 expected/generated/sitemap; seven notice fragments |
| Frozen snapshot | PASS — ten manifest hashes before and after |
| Protected canonical inputs | unchanged |
| Diff check | PASS |

The B2G-4.5 contract verifies all 658 detail routes have the freshness disclosure, labelled breadcrumbs and correct return shelf; it also checks no unsupported save/offline affordance. All seven helper states, escaping and unknown-state rejection are fixture-tested.

## Qualifications

Not run: physical Android/browser inspection, manual keyboard-only/screen-reader review, 200% zoom/reflow, live HTTP/unknown-route status and Cloudflare preview/deployment. Automated focus/tap-target source checks are not represented as manual browser accessibility evidence. Snapshot atomicity remains `NOT_PROVEN_NON_ATOMIC`. Carry these qualifications into 4.6.

## Next: B2G-4.6

Test every canonical hub result type through to detail and back; reconcile route identity, canonical hrefs, metadata, sitemap inclusion/exclusion and relation targets; run all B2G-3/Jobs regressions on exact SHA; run Jobs then Life generation; preserve frozen inputs; verify no-JS and keyboard/responsive source contracts; inspect full diff; then obtain explicit owner acceptance before sealing overall B2G-4 and starting B2G-5.

B2G-4.6 has not started. B2F G-11 remains deferred. No merge, main change, production deployment, DB/schema/SQL/data/secrets, billing/paid resource, Cloudflare setting or repository visibility change.

---
End of Session 237.
