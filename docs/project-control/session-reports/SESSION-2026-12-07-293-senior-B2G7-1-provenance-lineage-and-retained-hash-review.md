# Senior Session 293 — B2G-7.1 provenance, lineage and retained-byte review

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Scope:** Bounded repository-only role/provenance/custody reconciliation, candidate-to-overlay/family lineage crosswalk, and exact retained-PDF checksum verification.

## 1. Governing scope

Continued from Sessions 291–292 under D-B2G-022. B2G-7.0 remains CLOSED WITH QUALIFICATIONS; B2G-7.1 remains active and limited to source-register/evidence-custody reconciliation. B2F G-11 remains DEFERRED. No 7.2 extraction, denominator freeze, canonical data/schema change, DB write, external source acquisition, Actions/runtime, deployment, billing, paid resource, PR lifecycle or production action occurred.

## 2. Role and provenance reconciliation

Re-fetched the source ledger and compared all 51 source observations with the normalized register:
- The 50 structurally valid source-ledger rows align with the normalized role, locator, date, host, inspection, raw-byte, hash and finding fields.
- The single malformed P&RD Gazette row is the documented exception: the original CSV has an unquoted comma in the title, shifting its columns. The derived register restores the intended title and subsequent field alignment; original source remains unchanged.
- Official issuer/high-court/government host classes map to `ISSUER_DOMAIN_RECORDED`.
- Third-party host classes and the unverified Azure Blob host map to `THIRD_PARTY`; none is promoted to primary evidence.
- Custody-attempt roles map to `CUSTODY_ATTEMPT_NO_BYTES`; third-party/discovery roles map to `THIRD_PARTY_DISCOVERY_ONLY`; other issuer-source observations retain `ISSUER_SOURCE_OBSERVATION`.

The role/provenance/custody-state consistency check returned zero mismatches across all 51 source observations.

## 3. Custody partition review

The 88-row manifest partitions the package as follows:

| Custody state | Records |
|---|---:|
| NOT_RETAINED | 34 |
| ATTEMPTED_NOT_RETAINED | 7 |
| NOT_RETAINED_DISCOVERY_ONLY | 10 |
| INDEX_OBSERVATION_NO_DOCUMENT_BYTES | 35 |
| REPO_BYTES_PRESENT_HASH_RECORDED_NOT_REHASHED (before this session) | 2 |

All seven failed binary custody attempts remain unsuccessful and carry an explicit retry/limitation state. No source bytes were inferred from an inspected URL or extracted text. The 35 family-index observations are not document custody. Third-party discoveries remain discovery-only.

## 4. Candidate, adjudication and family lineage

Published:
`docs/b2g/B2G-7.1_CANDIDATE_OVERLAY_AND_FAMILY_LINEAGE_RECONCILIATION_2026-12-07.csv`

The crosswalk contains 146 candidate-to-observation links across all 69 existing B4C candidate IDs. Each link records:
- normalized observation ID and original evidence/index record identity;
- candidate ID and existing family slug;
- role, evidence grade, provenance and custody state;
- exact append-only overlay row ordinal(s), adjudication(s), denominator treatment and related IDs where present;
- exact 35-family review ID, disposition and denominator effect;
- explicit `NO_OVERLAY_ROW_FOR_CANDIDATE` when no append-only overlay entry exists.

Checks: 146 links; 69 unique candidate IDs; zero unmapped candidate IDs; zero candidate/family mismatches; all 35 family slugs represented in the family review. Seven candidate IDs have no overlay entry; these are explicitly left without an inferred adjudication. The family review dispositions remain 21 REVIEWED_MATCHES_FOUND, 9 REVIEWED_PARTIAL and 5 BLOCKED_ISSUER_INDEX. The matrix is a traceability crosswalk, not a new cycle denominator or completeness claim.

## 5. Exact retained-PDF byte verification

Fetched the exact repository blobs in base64, decoded the bytes, verified Git blob SHA-1 against the GitHub-reported blob SHA, and independently computed SHA-256. Both byte counts and SHA-256 values match the existing `docs/m3/notices/SHA256SUMS.txt` manifest.

| Retained asset | Bytes | SHA-256 | Result |
|---|---:|---|---|
| `docs/m3/notices/set-27-advt-2025.pdf` | 2,830,930 | `fcfe2c4afcac8e3011e5a91dc1de41ea27ab7fa6a608b6c3da53b639c42e35f7` | PASS — exact size and digest match |
| `docs/m3/notices/wbssc-rules-2025-appointment.pdf` | 287,147 | `93c4c0b3fdd72081b56e9fd7b827bef038f995d9d667e1d78be877517b188eee` | PASS — exact size and digest match |

Git blob SHA-1 values also matched GitHub:
- SET-27 PDF: `6a8eb50b3949b0ffce0b39e72a82dd6e96efc444`
- WBSSC rules PDF: `24607c46887662e7b1dc25d7b06556db166c3d8b`

Updated the corresponding hash-status and custody-method fields in both 7.1 CSVs to record Session 293 verification. The PDFs and original checksum manifest were not changed. This verifies byte identity against the repository manifest, not current issuer freshness or suitability as a direct-recruitment syllabus source.

## 6. Updated artifact state

- Normalized register: 88 rows, 25 columns, 88 unique IDs; current blob SHA `cc2e3c6ba9654fe45a229a16033f10b0d840c4e6`.
- Custody manifest: 88 rows, 17 columns, 88 unique IDs, exact key parity; current blob SHA `53fa7ad1f49076ed5eee513ec45e6379540b75da`.
- Candidate/overlay/family lineage crosswalk: 146 rows, 69 unique candidates.
- Original source ledger, candidate inventory, adjudication overlay and family review matrix remain unchanged.

## 7. Remaining acceptance work

1. Complete final residual review of all 146 lineage links and seven no-overlay candidate IDs; do not invent missing adjudications.
2. Review any version/supersession relationships not represented in the overlay and preserve unknown lineage explicitly.
3. Prepare one consolidated discrepancy/residual and 7.1 acceptance-gate report.
4. Obtain independent review; none was available/performed in this session.
5. Present the qualified 7.1 closure recommendation for owner acceptance before starting 7.2.

A separate exact duplicate `B2G7-0-SOURCE-281` work-register row remains a project-control cleanup item and was not modified.

## 8. Final status

**B2G-7.0:** CLOSED WITH QUALIFICATIONS under D-B2G-022.  
**B2G-7.1:** IN PROGRESS — role/provenance and custody mapping reconciled; 146-row lineage crosswalk published; two retained asset hashes independently verified; final residual/acceptance review and independent review remain open. NOT SEALED.  
**B2G-7.2–7.7:** NOT STARTED.  
**B2F G-11:** DEFERRED / OPEN / NOT SEALED.  
**M5:** NOT ACCEPTED. M6 remains gated by explicit M5 owner acceptance.

No application tests/builds or runtime were run. Next action: complete the consolidated residual review and 7.1 gate recommendation; do not start 7.2 extraction or broaden source acquisition.
