# Senior Session 292 — B2G-7.1 duplicate source-ID reconciliation

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Scope:** Repository-only structural reconciliation of the Session 291 normalized register and custody manifest.

## 1. Context and governing scope

Read the complete Library `ApexJobMasterGPT.md`, Session 291 report, and live project-control records and source artifacts. D-B2G-022 remains controlling: B2G-7.0 is CLOSED WITH QUALIFICATIONS; B2G-7.1 is the active source-register/evidence-custody workstream. B2F G-11 remains DEFERRED. No 7.2 extraction, cycle or topic denominator freeze, canonical schema/data mutation, DB change, external source acquisition, Actions/runtime, deployment, billing, paid resource, PR merge/closure or production change was performed.

## 2. Independent structural review

Re-fetched the 51-row source evidence ledger, 35-family official-index review matrix, 69-row B4C candidate inventory, append-only adjudication overlay, normalized source register and custody manifest from the development branch.

Confirmed:
- 51 nonblank source-ledger observations are represented in the normalized register.
- 35 family-index observations are represented separately from cycle-specific documents.
- Two retained repository assets are represented separately from candidate/cycle observations.
- All referenced candidate IDs map to the existing B4C inventory and their family slugs; no candidate or denominator was added.
- The P&RD Gazette row remains repaired only in the derived projection; the original source ledger is unchanged.
- The 35 family-index records remain index observations, not source-document custody or cycle-completeness proof.

## 3. Inherited duplicate evidence IDs discovered

The original source evidence ledger contains three IDs twice, with identical row contents in each pair:
- `S281-WBMSC-040-SECONDARY-001`
- `S281-WBMSC-047-SECONDARY-001`
- `S281-WBMSC-048-SECONDARY-001`

These are three duplicated observation identities, not six independent evidence items. The original ledger was not edited and neither occurrence was discarded.

### Derived-register correction

For each pair:
- The first occurrence retains the original ID and is explicitly marked as occurrence 1.
- The second occurrence receives the derived unique key `<original-id>-DUPLICATE-02`.
- The original evidence ID is retained in the normalization note and linked to the unchanged source ledger.
- The custody manifest uses the exact same derived occurrence keys and records the duplicate provenance in its access limitation field.

This is a register-key correction only. It does not upgrade third-party evidence, alter candidate adjudication, create new source evidence or deduplicate the source observations.

## 4. Fetch-back verification after correction

| Check | Result |
|---|---:|
| Normalized register data rows | 88 |
| Normalized register columns | 25 |
| Unique normalized record IDs | 88/88 |
| Custody manifest data rows | 88 |
| Custody manifest columns | 17 |
| Unique custody record IDs | 88/88 |
| Register/manifest record-key parity | 88/88 |
| Referenced candidate IDs unmapped | 0 |
| Candidate-to-family mismatches | 0 |
| Source evidence IDs missing from source ledger | 0, after resolving duplicate occurrence keys |

The corrected files were fetched back from GitHub after publication. Their current blob SHAs:
- Normalized register: `0cf30ca03cd37dfb1b2247af6bfd87cab78ddb6e`
- Custody manifest: `4ec83db556a21a860a6b0f506b40a10f64628d4d`

The original evidence ledger, family-index matrix, B4C inventory, adjudication overlay, retained PDFs and checksum manifest were not modified.

## 5. Remaining reconciliation work

This pass resolves the duplicate-key defect and confirms structural joins. It does **not** complete the full 7.1 review. Still required:
1. Finish source-role and provenance adjudication against the original evidence text and append-only overlay, preserving issuer, third-party and unverified-host distinctions.
2. Review all custody-attempt and no-byte records for accurate attempt/result/next-action states.
3. Reconcile exact known version, supersession, correction and companion-document relationships; retain explicit unknowns.
4. Verify the two retained asset paths and checksum-manifest entries; independently re-hash exact bytes before any future extraction/claim.
5. Produce a consolidated discrepancy/residual report and assess all 7.1 acceptance gates.
6. Obtain independent review where required; do not self-label it complete.

A separate pre-existing exact duplicate work-register entry for `B2G7-0-SOURCE-281` was observed during control-centre inspection. It is outside this source-register correction and remains a project-control cleanup item; no row was removed in this session.

## 6. Verification limits and safety

No external source URL was opened or downloaded. No PDF bytes were re-hashed. No application tests, build, generator, workflow, runtime, DB, deployment or browser validation was run. This was repository-only structural analysis plus GitHub fetch-back verification. No independent reviewer participated.

## 7. Final status and next action

**B2G-7.0:** CLOSED WITH QUALIFICATIONS under D-B2G-022; not reopened.  
**B2G-7.1:** IN PROGRESS — first-pass package published; duplicate occurrence keys corrected; remaining provenance/custody/lineage reconciliation pending; NOT SEALED.  
**B2G-7.2–7.7:** NOT STARTED.  
**B2F G-11:** DEFERRED / OPEN / NOT SEALED.  
**M5:** NOT ACCEPTED.  
**M6:** remains gated by explicit M5 owner acceptance.

Next session: complete the remaining bounded source-role/provenance, custody and version-lineage checks on the corrected 88-row package, publish one residual matrix, and evaluate 7.1 gates. Do not begin bulk syllabus extraction or broaden source acquisition.
