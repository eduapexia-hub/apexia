# Senior Session 291 — B2G-7.1 source-register normalization pass 1

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `4904531bd0d2bd362890099b20c2fcc250c299f7`  
**Scope:** repository-only source-register normalization and custody reconciliation; no external acquisition.

## 1. Instructions and context recovered

Read Library `ApexJobMasterGPT.md` (v2.0), Session 290, current project-control records, B2G-7-to-9/M5R0 blueprint, and the exact 7.0 evidence inputs. Session 290 / D-B2G-022 governs: B2G-7.0 remains CLOSED WITH QUALIFICATIONS; B2G-7.1 is limited to source-register and evidence-custody normalization. B2F G-11 remains DEFERRED. No denominator freeze, bulk syllabus extraction, canonical schema/data mutation, database write, external acquisition beyond existing scope, Actions/runtime, deployment, billing, paid resource, merge or PR closure.

Live PR #15 was re-fetched at session start: OPEN / DRAFT / UNMERGED; branch head `4904531bd0d2bd362890099b20c2fcc250c299f7`. No PR lifecycle action was taken.

## 2. Inputs inspected

- `docs/b2g/B2G-7.0_SESSION277_PRIMARY_SOURCE_EVIDENCE_LEDGER_2026-12-06.csv`
- `docs/b2g/B2G-7.0_35_FAMILY_OFFICIAL_INDEX_COMPLETENESS_REVIEW_2026-12-07.csv`
- `docs/b2g/B2G-7.0_CYCLE_CANDIDATE_INVENTORY_SESSIONS100-120_2026-12-06.csv` (69 candidate rows)
- `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv`
- `docs/b2g/B2G-7.0_EXISTING_SYLLABUS_EVIDENCE_INVENTORY_2026-12-06.md`
- `docs/m3/notices/SHA256SUMS.txt` and the two referenced retained PDF paths.

No external URL was opened or downloaded.

## 3. Structural findings

| Input | Structural result |
|---|---|
| Existing source evidence ledger | 51 nonblank rows: 50 match the 14-column header; one P&RD Gazette row has an unquoted comma in its title and shifts the remaining fields; six blank lines are present |
| 35-family official-index matrix | 35 rows; all 35 match the 12-column header |
| B4C candidate inventory | 69 rows; used only to annotate candidate IDs to existing family slugs |
| Existing repository source assets | Two issuer documents identified in the syllabus inventory and checksum manifest |

The malformed P&RD row is `S277-PNRD-001`. Its title is split around the comma after “Rules”; the normalized projection recombines the adjacent title fragments and realigns the remaining fields to the existing 14-column header. This repair is documented in the normalized row. The original evidence ledger is unchanged. Blank lines are not evidence records and were not carried into the normalized package.

All candidate IDs referenced by the 51 source observations and 35 index observations mapped to the existing family-slug inventory. The two retained repository assets are not candidate-cycle records and intentionally have no candidate/family mapping.

## 4. Deliverables published

1. `docs/b2g/B2G-7.1_NORMALIZED_SOURCE_REGISTER_2026-12-07.csv` — 88 records:
   - 51 source-ledger observations;
   - 35 family-index observations;
   - two repository-retained issuer-document assets.
2. `docs/b2g/B2G-7.1_SOURCE_CUSTODY_MANIFEST_2026-12-07.csv` — 88 corresponding custody records.

The register keeps index observations distinct from cycle-specific source documents and distinguishes official-domain observations, third-party discovery, unverified-host discovery, custody attempts, and retained repository assets. Missing retrieval dates, byte sizes, page locators, hashes and version lineage remain explicitly unrecorded rather than inferred.

Custody states in the published manifest:
- 34 `NOT_RETAINED`;
- 7 `ATTEMPTED_NOT_RETAINED`;
- 10 `NOT_RETAINED_DISCOVERY_ONLY`;
- 35 `INDEX_OBSERVATION_NO_DOCUMENT_BYTES`;
- 2 `REPO_BYTES_PRESENT_HASH_RECORDED_NOT_REHASHED`.

The two retained repository PDFs are `docs/m3/notices/set-27-advt-2025.pdf` and `docs/m3/notices/wbssc-rules-2025-appointment.pdf`. Their SHA-256 strings were copied from the existing `docs/m3/notices/SHA256SUMS.txt`; no independent byte re-hash was performed in this session. Their scope remains separately qualified (eligibility-test notice and statutory appointment framework, not automatically direct-recruitment syllabus cycles).

## 5. Verification performed

- Re-fetched both newly published CSVs from the development branch.
- Normalized source register: 88 data rows; every row has exactly 25 columns.
- Custody manifest: 88 data rows; every row has exactly 17 columns.
- Record-kind counts: 51 source-ledger observations, 35 family-index observations, two retained source assets.
- Candidate/family join: no referenced candidate ID was unmapped; two non-candidate retained assets intentionally have blank family fields.
- No original input file was overwritten or edited.

No application tests, build, generator, Actions workflow, runtime, database or deployment was run; this was a repository-only data transformation and structural fetch-back verification. No claim of external-source freshness or source-byte authenticity is made.

## 6. Control-centre updates

Updated:
- `docs/project-control/CURRENT_STATE.md`
- `docs/project-control/SESSION_LOG.md`
- `docs/project-control/EVIDENCE_INDEX.md`
- `docs/project-control/BLOCKERS.md`
- `docs/project-control/README.md`
- `docs/project-control/MASTER_ROADMAP.md`
- `docs/project-control/ACCEPTANCE_GATES.md`
- `docs/project-control/WORK_REGISTER.csv`

The B2G-7.1 work item remains IN PROGRESS; first-pass normalized artifacts are published, structural/provenance/lineage reconciliation remains pending.

## 7. Outstanding work and exact next action

Perform one bounded structural reconciliation of the 88-row package:
1. verify each source record's stable ID, original evidence-ledger row and candidate/family join;
2. validate role and provenance classification against the original evidence text and append-only candidate adjudication overlay;
3. reconcile custody attempts and no-byte states without upgrading any source;
4. identify exact known version/supersession links and leave unknown links explicit;
5. confirm retained repository asset paths and checksum-manifest references, with any actual re-hash deferred to an approved byte-level step;
6. publish one discrepancy/residual table and a 7.1 acceptance recommendation.

Do not begin B2G-7.2 extraction, canonical hierarchy/schema, denominator freeze, learning-engine integration, broad search or external source acquisition. Do not reopen B2G-7.0 for ordinary residual leads. Independent review remains outstanding.

## 8. Final status

**B2G-7.0:** CLOSED WITH QUALIFICATIONS under D-B2G-022.  
**B2G-7.1:** IN PROGRESS — first-pass register and custody manifest published; structural reconciliation pending; NOT SEALED.  
**B2G-7.2–7.7:** NOT STARTED.  
**B4/R4:** PARTIAL. **B5/R5:** OPEN. Recruitment-cycle and stage/paper/component/subject/topic denominators remain NOT FROZEN.  
**B2F G-11:** DEFERRED / OPEN / NOT SEALED. **M5:** NOT ACCEPTED. Separate M6 remains CLOSED / NOT ELIGIBLE.  
**PR #15:** OPEN / DRAFT / UNMERGED. No merge, close, deployment, production or billing action.

