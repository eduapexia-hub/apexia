# F07 59-edge cycle/evidence ledger — Session 144

**Snapshot:** branch `senior/b2g-1-data-foundation-2026-12-01`; initial matrix/canonical snapshot reconciled at `d599c576f3fd8c68e4d5f44a7e95db3189beff56`.  
**Purpose:** machine-readable tracking overlay for the 59 existing `exam_authority` edges. This is not canonical data and is not owner-approved for migration.

## Reconciliation
- 59 rows in the source matrix; 59 canonical `exam_authority` rows; one-to-one match verified by `(exam_slug, authority_slug, role)`.
- 35 exam families and 17 distinct authority identities; all 59 current roles remain `conducting`.
- Five legacy rows now carry bounded cycle/alias dispositions; four have exact first-party source URLs and one is alias-only:
  - Edges 13–14: P&RD 6,652 Panchayat-vacancy / DLSC 2024 scope; primary evidence supports a contradiction of the current DLSA/WBSLSA assignments, not a direct relationship to those legal-services authorities.
  - Edge 30: KPS 2016; PSC's official final result supports PSC as successor/finalising authority, not the original conductor.
  - Edge 31: KPS 2016 PSC legacy-domain row is marked alias-only, not a separate authority relationship.
  - Edge 41: WBSEDCL MPP/2025/04 Junior Engineer (Electrical) Grade-II; exact employer/recruiting scope is supported within the overbroad power-je family.
- The remaining 54 rows are still UNBOUND to an exact cycle/notice in this ledger. The five bounded rows are not all accepted relationship assignments: two are contradiction evidence, one is a successor/finalisation relationship, one is alias-only, and one is a partial employer/recruiter scope within a composite family.
- `cycle_id` values are evidence-tracking identifiers, not approved canonical IDs. The ledger's candidate roles and next actions are review guidance only.
- The exact-source URL column is blank where no URL directly supports the specific relation/role. Generic homepages and secondary-hosted copies are not promoted to first-party evidence.

## Field rules
- `edge_key` is a working crosswalk key only; do not treat it as a permanent public ID.
- `evidence_artifact_pointer` points to the focused evidence note/session report for the exam family. The 59-edge matrix remains the master disposition narrative.
- Do not remove an edge or update `exams.authority_slugs` from this ledger without exact owner approval and a role-aware consumer migration.
- Preserve contradictory, unresolved and domain-alias cases; never infer cycle IDs from broad exam labels.

## Acceptance use
F07 cycle-binding progress is measured only when exact `cycle_id`, exact notice/advertisement, first-party source URL, supported role and scope note are all recorded for that edge/cycle. A source URL alone is not enough. The 59-edge denominator must be reconciled after any future cycle splits; one old edge may legitimately map to multiple cycle-scoped relations.
