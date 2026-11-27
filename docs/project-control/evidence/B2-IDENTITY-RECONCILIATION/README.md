# B2 Identity Reconciliation — Baseline Population & Structural Audit

**Status:** IN PROGRESS — baseline assembled; no canonical adjudication or edits made.
**Date:** 2026-11-27 (Asia/Kolkata)
**Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
**Base development HEAD:** `271595d05963fc1414fd3edf3afd3d057475b30e`
**Role:** Senior-only identity, authority/host/source-route reconciliation

## Purpose and boundary
This package starts B2 by establishing a reproducible row-level baseline across the current canonical authority dataset, the recovered historical 214-row parser register, and the later 62-row reconstructed P4/M5 assignment register. A structural match (including slug equality) is not proof of legal identity, website ownership, recruitment responsibility, or source-route correctness. B2 is evidence and adjudication only; no canonical/application/database changes are permitted by this package.

## Source populations and provenance
- Canonical authority dataset: 268 rows; source blob SHA `49b08381ec2af26409c3714860d9a094c4295b2d`.
- Recovered historical parser register: 214 rows; source blob SHA `5057047797c99ea94deb96b181477a06933c9a9f`.
- Reconstructed P4/M5 family assignment register: 62 rows; source blob SHA `6ffaa3996fdaaef6b1bf226bd21db36b4a3d81f1`.
- B1 candidate identity crosswalk: 232 rows; discovery evidence only.
- Separate B0 non-corpus audit: 54 rows; not a verified-sites count.

## Automated structural comparison
```json
{
  "canonicalTotal": 268,
  "historical214": 214,
  "matchedHistoricBySlug": 214,
  "hostExact": 214,
  "hostDifferent": 0,
  "nameExact": 214,
  "nameDifferent": 0,
  "entryExact": 214,
  "entryDifferent": 0,
  "statusExact": 214,
  "statusDifferent": 0,
  "assignmentCount": 62,
  "assignmentSlugMatches": 62,
  "assignmentHostExact": 62,
  "assignmentHostDifferent": 0,
  "missingHosts": 50,
  "missingSourceURLs": 42,
  "nonCorpus": 54,
  "candidateRows": 232,
  "audit54Rows": 54
}
```
The 214-row historical file is compared to canonical records by slug. Host/name/source-entry/lifecycle comparisons are reported separately. Assignment rows are linked by authority_slug and independently compare the assignment host with the current canonical host. The register retains both historical and current values; it does not overwrite either.

## Interpretation
- Historical parser register: recovered source baseline only; parser enum is legacy metadata, not proof of operational reader completion.
- P4/M5 assignment: reconstructed from P4 and its evidence; profile/family/route states remain independently qualified.
- 268 canonical authorities: exact identity, lifecycle, host and source URL are not treated as adjudicated merely because fields match.
- The B1 candidate crosswalk and 54-row non-corpus audit remain separate evidence populations; counts must not be summed as websites or authorities.
- Missing hosts/source URLs are gaps to classify, not automatically invalid records.

## B2 adjudication criteria
Each identity/host/route conflict must have: record IDs; both source values; primary-source evidence and URL; observed date; source owner/relationship; confidence; competing hypotheses; disposition; effect on catalogue/reader/route; reversal path; and reviewer. Where evidence is insufficient, disposition remains OPEN/UNVERIFIED/BLOCKED.

## Initial high-priority conflict
M5-FA-023 (`msduniv.ac.in`) remains a high-priority identity/host conflict between the MAKAUT label and first-party Murshidabad University evidence. Preserve current canonical and assignment values until independently adjudicated. A B2 conflict register is being expanded rather than resolved by slug.

## Non-changes
No `public/data/jobs/authorities.json`, `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`, application code, source-family configuration, reader/parser, DB/schema/migration, security, Cloudflare or production changes. No junior task or junior involvement. No B3 work.

## Next senior actions
1. Reconcile exact historical parser vs canonical values and preserve row-level deltas.
2. Reconcile 62 assignment rows against canonical and historic host/name identity.
3. Recover the 145-row P4 host readiness population and match by host/route without assuming identity.
4. Inspect the 13 family/2 listing disputed cases, 19 taxonomy differences and 7 public-label differences as separate denominators; avoid conflation.
5. Investigate unresolved official identity/host/route conflicts, prioritize high impact and complete a disposition register.
6. Run independent structural checks on all outputs and update control/session documentation as B2 advances.

**B2 remains OPEN.** This baseline is not B2 completion, M5 acceptance or authorization for B3.
