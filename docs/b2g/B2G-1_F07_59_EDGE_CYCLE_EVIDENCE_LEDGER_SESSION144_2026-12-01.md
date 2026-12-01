# F07 59-edge cycle/evidence ledger — Session 144

**Snapshot:** branch `senior/b2g-1-data-foundation-2026-12-01`; ledger crosswalk began from the Session 122 matrix and canonical relation population.  
**Purpose:** machine-readable tracking overlay for the 59 existing `exam_authority` edges. This is not canonical data and is not owner-approved for migration.

## Reconciliation
- 59 rows in the source matrix; 59 canonical `exam_authority` rows; one-to-one match verified by `(exam_slug, authority_slug, role)`.
- 35 exam families and 17 distinct authority identities; all 59 current roles remain `conducting`.
- **22 rows now have bounded identity/cycle/alias evidence dispositions**, but these are not 22 approved relationship assignments:
  - PSC legacy-domain edges 2, 4, 8, 10, 12, 26, 29, 31, 33, 39, 49 and 56: PSC Important Announcement 122/2024 confirms the official site migrated to psc.wb.gov.in and wbpsc.gov.in is legacy-domain provenance, not a second Commission. These are alias dispositions, not cycle-bound conducting roles.
  - Edges 13–14: P&RD 6,652 Panchayat vacancy / DLSC 2024 scope; official source supports contradiction of current DLSA/WBSLSA edges.
  - Edge 30: KPS 2016; PSC official result supports PSC as successor/finalising authority, not original conductor.
  - Edge 31 remains included in the PSC alias set above; KPS cycle provenance is preserved in its source note but not a separate PSC relationship.
  - Edge 41: WBSEDCL MPP/2025/04 JE Electrical Grade-II; exact employer/recruiting scope is supported within the composite power-je family.
  - Edge 51: old WBSSC site is confirmed as an official notice host for 2nd SLST(AT) 2025; it is not a second Commission/conductor.
  - Edges 53 and 58: official old WBSSC host identity is confirmed, but exact notice/cycle binding remains open.
  - Edges 52, 54 and 59: current Central Commission website identity is confirmed, but exact cycle and role remain unbound; Upper Primary TET additionally needs eligibility-vs-recruitment separation.
- **37 rows remain fully unbound** to exact cycle/notice in this ledger. Of the 22 bounded rows, 12 are PSC alias dispositions, two are Panchayat contradiction evidence, one KPS successor/finalisation, one WBSEDCL partial cycle scope, one exact WBSSC legacy notice-host cycle, two other old-host identity-only, and three current Commission identity-only.
- Four rows have exact first-party URLs from the earlier exact cycle evidence (P&RD, PSC KPS result, WBSEDCL); 18 additional PSC/WBSSC rows now carry first-party domain/host identity sources. These URLs do not all prove a specific exam role.
- `cycle_id` values are evidence-tracking candidates only, not approved canonical IDs. Candidate role notes are review guidance only.

## Field rules
- `edge_key` is a working crosswalk key only; do not treat it as a permanent public ID.
- `evidence_artifact_pointer` points to the focused evidence note/session report for the exam family. The 59-edge matrix remains the master disposition narrative.
- Do not remove an edge or update `exams.authority_slugs` from this ledger without exact owner approval and a role-aware consumer migration.
- Preserve contradictory, unresolved and domain-alias cases; never infer cycle IDs from broad exam labels.

## Acceptance use
F07 cycle-binding progress is measured only when exact `cycle_id`, exact notice/advertisement, first-party source URL, supported role and scope note are all recorded for that edge/cycle. A source URL alone is not enough. The 59-edge denominator must be reconciled after any future cycle splits; one old edge may legitimately map to multiple cycle-scoped relations.
