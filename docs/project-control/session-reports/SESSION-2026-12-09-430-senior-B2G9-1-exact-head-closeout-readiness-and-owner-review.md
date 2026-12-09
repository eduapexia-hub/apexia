# Senior Session 430 — B2G-9.1 exact-head closeout readiness and owner-review packet (2026-12-09)

## Scope and governing decisions

Continued B2G-9.1 from Session 429 on the existing senior branch. Re-read `ApexJobMasterGPT.md` v2.0, the current branch control records, Session 429 source-recovery report, the Session 428 independent-review packet, the F07 owner-decision packet and the notice-vacancy lineage artifact.

The owner-approved D-B2G-032 scope remains exactly 35 `OWNER_DECISION_READY` F07 rows. The other 24 rows remain held and excluded. The seven source-recovered rows in Session 429 are a subset of those 24 held rows and were not added to canonical data. This session does not expand the approved set.

No PR merge/closure, production deployment, database/schema/auth/RLS/secrets change, live data write, billing or paid service was performed or authorized. B2-F G-11 remains DEFERRED; M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE; B2G-9.2 remains unreleased.

## Repository and exact-head reconciliation

- Repository: `eduapexia-hub/apexia`.
- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`.
- PR: #28, previously recorded OPEN / DRAFT / UNMERGED; no merge or closure action taken.
- Current branch ref resolved through GitHub to HEAD `524d310dc349da1c8b9a035061283729aa43393c`.
- Latest tested PR source revision: `9af5298033739fd747d5eaca9ea9bc96f89e4732`.
- GitHub compare from tested revision to current branch HEAD: 4 commits ahead, 0 behind; only `docs/project-control/CURRENT_STATE.md` and the Session 429 report changed (19 insertions, 0 deletions). Application, canonical data, validator, test and workflow source are unchanged from the tested revision.
- Latest PR workflow run: [48267282430](https://github.com/eduapexia-hub/apexia/actions/runs/48267282430), SUCCESS. It checked out merge ref `de8174a1dcbcc1efae665313a800e5324c1329ce`, combining tested PR revision `9af5298033739fd747d5eaca9ea9bc96f89e4732` with base `0529297383bcdf57df3cb69b9b611064ce6ae9f7`.
- Job `exact-snapshot-integrity` completed all steps successfully.

## Exact automated evidence

The successful run executed:

1. `node app/jobs/_tests/assert-b2g1-exam-cycle-contract.mjs` — PASS.
2. `node app/jobs/_tests/assert-b2g1-data-foundation.mjs` — 24 checks PASS, 6 warnings, 0 failures.
3. `node scripts/assert-b2g91-reconciliation.mjs` — PASS. Scope is read-only repository snapshot and audit-artifact integrity, not semantic source acceptance.
4. `node app/jobs/_gen/build.mjs` — PASS; 688 generated pages, 732 sitemap URLs, no dangling relation slugs.

The six retained B2G-1 warnings concern UDMA register denominator/currentness qualification; six PSC-linked exam-content semantic reviews (`sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, `forest-service`); legacy `exam_authority` rows remaining compatibility-only; missing first-party source URLs for all 35 exams; missing public first-party source URLs for 336/348 posts; and the intentionally empty vacancy-post relation population.

## Canonical migration and compatibility result

Under D-B2G-032, the additive migration contains:
- 27 distinct `exam_cycles`;
- 27 `exam_cycle_authority` edges;
- 2 authority alias crosswalks;
- 20 verified role edges and 7 `review_required` edges.

Compatibility invariants remain exact against the Session 425 baseline:
- all 59 legacy `exam_authority` rows unchanged;
- all 35 `exams.authority_slugs` values unchanged;
- legacy conducting associations are not promoted to verified cycle-scoped roles;
- `vacancy_post` remains empty (0); no vacancy-post relationship was inferred.

The 525-row structural inventory remains 525/525 with resolvable endpoints and unique pairs. The semantic ledger remains 525 rows. All 147 LOW-confidence rows and all 95 lexical-only exam-post rows have review/disposition coverage, but coverage is not equivalent to acceptance: partial, unresolved and lexical-only dispositions remain.

## F07 cycle-gap disposition and held-row boundary

The historical F07 exact-cycle/notice-unbound denominator remains 37/59. Session 429's validated disposition is:
- 16/37 have cycle records/role edges;
- 3/37 are contradicted and have no positive role (#5, #40, #42);
- 6/37 are source-ready but remain held pending a separate owner decision (#1, #15, #17, #19, #21, #50);
- 12/37 remain evidence-open.
- F07 #41 is an additional source-ready held edge outside the 37-row denominator.

Session 429 recovered first-party source candidates for seven held edges (#1, #15, #17, #19, #21, #41, #50). The recovery artifact contains 16 candidate rows. It is research only: no cycles, roles, aliases or authority entities from those rows were added to canonical JSON. The missing Bankura and Murshidabad Judgeship authority identities must not be substituted with the High Court or district administration.

The 24 held rows remain excluded exactly as the owner directed. No approval for these additional seven source-ready rows is inferred.

## Notice-vacancy lineage and PDF custody

The seven existing `notice_vacancy` relationships continue to pass the row-level metadata reconciliation: notice keys, distinct notice records, vacancy slugs, titles, source URLs, start dates and memo values match. The Purulia CMOH slug collision is safely disambiguated by distinct notice keys. Four recruitment notices map to application-window vacancy listings under the existing build contract; cancellation and panel mappings remain distinct. `vacancy_post` remains 0.

The seven original PDF bodies and SHA-256 hashes are still NOT VERIFIED. This session attempted retrieval through the web retrieval layer and direct runtime access; the PDF URLs were inaccessible to the retrieval layer and the runtime DNS lookup failed. No PDF bytes were obtained and no hashes are claimed. The lineage artifact and official listing metadata are not substitutes for PDF-body custody.

## Independent review and exit assessment

The owner previously volunteered to perform the second review. The review packet is updated and ready for that review; no independent review outcome is recorded in this session. Do not mark that gate complete until the owner has inspected the packet and records a review disposition.

| Gate | Session 430 disposition |
|---|---|
| D-B2G-032 approved 35-row implementation | PASS — bounded scope applied |
| Additive cycles/roles/aliases | PASS — 27 / 27 / 2 |
| Legacy v1 compatibility | PASS — 59/59 and 35/35 exact parity |
| Exact automated source/build validation | PASS — run 48267282430 |
| 525-row structural mapping | PASS — 525/525 |
| LOW / lexical-only review coverage | PASS — 147/147 and 95/95 reviewed; not all accepted |
| F07 exact-cycle binding | PARTIAL — 16 applied, 3 contradicted/no-positive-role, 6 source-ready held, 12 evidence-open |
| Additional seven held source candidates | DOCUMENTED ONLY — no new owner approval; excluded |
| Seven PDF bodies and hashes | OPEN — retrieval unavailable; no bytes/hash |
| Residual semantic warnings | OPEN — six PSC exam-family reviews and broader provenance limitations retained |
| Independent owner review | PENDING — packet prepared; no review outcome yet |
| Overall B2G-9.1 | IN PROGRESS / NOT SEALED |

## Next actions

1. Owner performs the second review using the updated Session 428/430 review packet; record corrections and disposition without treating review as automatic acceptance.
2. Preserve the 24 held rows and the seven newly source-recovered candidates as excluded unless a separate bounded owner decision is recorded.
3. Obtain the seven original PDF bodies from a working official source/archive or retained owner-supplied source files, then compute and record SHA-256; until then keep custody OPEN.
4. Resolve or explicitly retain the 12 evidence-open cycle gaps and six PSC-linked semantic warnings without inventing roles or weakening evidence thresholds.
5. Only after the owner review and explicit acceptance of any remaining qualifications may the milestone be recorded as SEALED WITH QUALIFICATIONS. This report does not declare B2G-9.1 sealed.

## Final non-actions

No canonical mutation beyond the already approved D-B2G-032 migration; no new authority identity; no role/cycle/alias addition for held rows; no vacancy-post join; no DB/schema/live write; no merge, deploy, billing or paid service. All unresolved evidence and excluded denominators remain visible for the next senior.
