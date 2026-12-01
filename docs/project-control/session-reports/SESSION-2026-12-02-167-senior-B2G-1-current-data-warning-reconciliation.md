# Senior Session 167 — current B2G-1 data-warning reconciliation

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `83b12ee77b2e6be957282a993c81984a500bfe47`  
**Control-record sync checkpoint:** `7769acef6b88f9af3465bb1e580bf19dc65c509a` (13 documentation-only commits after the tested application SHA; no app/test/data paths changed).  
**PR #15:** OPEN / DRAFT / UNMERGED; base `senior/b2g-0-blueprint-reconciliation-2026-12-01`.  
**Scope:** Read-only reconciliation of current canonical JSON, validator rules, evidence ledgers and outstanding B2G-1 data gates after Session 166.

## 1. Recovery and method

Read the master operating prompt from the Library, the current project-control records, Session 166 report/index, Session 153 rollback/snapshot/consumer audit, Session 122 59-edge review and Session 136 six-record F03 disposition. Rechecked the live PR head and fetched the exact canonical files at `83b12ee77b2e6be957282a993c81984a500bfe47`. No source, canonical JSON/CSV, application, test, database, production, secret, billing, deployment, Actions or infrastructure writes were made.

This was a repository-source audit, **not** an execution of the Node validator or CSV/build tests. No runtime PASS is claimed.

## 2. Exact current snapshot findings

Directly parsed at `83b12ee77b2e6be957282a993c81984a500bfe47`:

| Population / field | Current value | Disposition |
|---|---:|---|
| Authorities | 268 | Population count confirmed |
| Exams | 35 | Population count confirmed |
| Posts | 348 | Population count confirmed |
| Exam family `source_url` HTTPS | 0/35 | OPEN; no family source can be invented from authority homepages or cycle-specific notices |
| Post `source_url` HTTPS | 12/348 | OPEN; 336 remain null |
| Post corpus lineage | 321 TRACED / 27 UNTRACED | Ledger population remains explicit |
| External source ledger for the 27 untraced posts | 21 rows: 12 VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY; 6 have no external-source row | OPEN; review statuses are not verified evidence |
| Legacy `exam_authority` | 59 | Compatibility-only; all 59 still carry legacy `conducting` role |
| `exam_cycles` / `exam_cycle_authority` | 0 / 0 | OPEN; no verified cycle-scoped role edges |
| Vacancies / `vacancy_post` | 7 / 0 | OPEN; no post links inferred |
| Departments / public `post_department` | DB counts 50 / 238; public arrays 0 / 0 | Intentionally withheld; do not publish without row-level reconciliation and owner approval |
| Notices / `notice_vacancy` | 7 / 7 | Structural population confirmed; all seven public states are compatible with the 2026-11-22 relation export date |
| WB-DA register | total 21, named 8, members 21 | 21/21 source-list names match the enumerated UDMA list; denominator/currentness qualification remains |
| Research-added evidence map | 14 rows; one null URL (`ceowestbengal-wb-gov-in`) | Separate evidence-map gap; not one of the 13 WB-DA research-added rows |

The WB-DA evidence subset is now **13/13** populated with the UDMA page pointer. The remaining warning is not a missing pointer: the page's enumerated 21-name list and its 2025-10-10 capture support identity/listing only, not a statewide denominator or current operational status. The one null row in the 14-row broader evidence map is `ceowestbengal-wb-gov-in`; do not conflate it with WB-DA.

The post external-source ledger has 12 exact-verified, 8 review-required and 1 candidate-only records. Its six unrepresented untraced posts remain unresolved. The validator's expected denominator is 27 internally untraced posts; the 336 null public post source fields are a different and much larger population, most of which have internal corpus lineage. Keep these denominators distinct.

## 3. Validator warning wording and prior dispositions

The validator still emits a six-record PSC content-review warning for `sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services` and `forest-service`. Session 136 already recorded a bounded evidence disposition for all six: five have specific identity/cycle correction proposals; MVI Technical 18/2024 remains a separate evidence-limited cycle with unsupported scheme fields null and one optional owner index check. Thus the warning's phrase “require ... review” is stale/incomplete as a description of the research status. However, the canonical exam rows were not changed, and the six content/identity issues are not accepted as remediated. Keep the semantic gate OPEN; do not suppress the warning or borrow unsupported schemes.

The validator's other explicit data warnings remain justified:
- WB-DA source qualification (not a missing 13-row evidence pointer);
- 59 legacy authority edges with zero verified cycle-scoped role edges;
- 35/35 exams without first-party family source URLs;
- 336/348 posts without public first-party source URLs;
- zero vacancy-to-post edges.

No current snapshot evidence supports inferring department or vacancy/post relationships.

## 4. Snapshot provenance and recovery

The exact current relation metadata says `exported_on=2026-11-22`; `docs/NUMBERS.json` says `generated_at=2026-11-21T06:45:56Z`, generator `apexia_kit/tools/gen_numbers.py`, source commit `f6844f1`, database `unknown`. No shared generation manifest/atomic snapshot ID binds these artifacts. A legacy relation exporter does exist at `docs/m4/evidence/reconciliation/f2_export_relations_all_posts.py`, but it imports `q.q` from the external, untracked workspace path `/home/user/apexia_kit/tools`, expects credentials/workspace outside the repository, and writes the JSON directly to its destination rather than staging an atomic snapshot. The referenced `apexia_kit/tools/gen_numbers.py` is not tracked in this repository, and the current `package.json` has no reproducible Jobs snapshot-generation command. Therefore a historical exporter script exists, but a self-contained, reproducible, manifest-bound relation + NUMBERS snapshot pipeline is not established. Count agreement/build checks do not establish atomicity.

Session 153's source review remains applicable: `build.mjs` deletes/recreates `public/jobs/`; feed generation and static CSV writes are sequential; CSV write mode is guarded but has not been exercised. No rollback/recovery rehearsal has been performed. Keep these gates OPEN and use only an isolated disposable checkout for any build/recovery exercise.

## 5. Exact-head and review state

PR #15 was fetched live: OPEN, DRAFT, UNMERGED; head `83b12ee77b2e6be957282a993c81984a500bfe47`. Session 166's Cloudflare log tested earlier application SHA `80208e30ccf74d3ba0f9bd66ac5bf0eacf9da19a`; the five commits through current head are recorded as project-control-only, so the tested application tree remains unchanged. That preview closes the Cloudflare/export runtime gate only, not data acceptance or production deployment.

No independent reviewer has been obtained. This session is the sole senior's own source audit and is not independent review. No junior task was assigned or performed.

## 6. Decisions and next actions

1. Preserve all current canonical values; no unsupported source, cycle, department or vacancy/post relationship is added.
2. Correct the control records so the successful Session 166 preview supersedes stale Session 155 “Cloudflare pending” wording, and so current counts/denominators are explicit.
3. Next technical priority: design a reproducible, manifest-bound snapshot generation/check workflow and a branch-only rollback rehearsal plan. First inspect the exact generator inputs and safe disposable-checkout procedure; do not write/regenerate canonical snapshots or run destructive build steps in the owner's ordinary checkout.
4. In parallel, prepare a small owner decision packet for the exact F03 canonical corrections and unresolved post-source review rows. No canonical mutation until the relevant exact before/after diff and owner approval are recorded.
5. Obtain genuine independent review of the complete data/provenance and consumer contract before any milestone acceptance recommendation.

**Verdict:** this audit reconciles the current data warning populations and supersedes stale counts/Cloudflare-pending wording. It closes no canonical data warning, snapshot, rollback, consumer, independent-review or owner-acceptance gate. **B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains BLOCKED.**


## 7. Snapshot generator source inspection addendum

After the initial data reconciliation, inspected the tracked legacy relation exporter and M4 post regeneration helpers. `f2_export_relations_all_posts.py` queries the jobs schema through the untracked external `q.py` helper, uses an external workspace path by default, and writes directly to the output file. It is not safe or reproducible from a clean repository checkout without external kit/dependencies and an approved database environment. `regen_public_posts.py` likewise reads an external secrets file and directly writes multiple files in write mode; it was not run. The relation exporter applies public withholding rules after recording DB counts, but does not stage/atomically publish the relation and NUMBERS artifacts as one versioned snapshot. No secrets were requested/read and no database query was run.

**Ending verified HEAD before this report finalization:** `c8882a376c9dec54dc82bf72bf002660ebca0128` (17 commits ahead of the Session 166 tested application SHA; GitHub compare showed all changed paths are project-control documents). The report-finalization commit itself is documentation-only.
