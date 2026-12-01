# F07 59-edge cycle/evidence ledger — Session 144

**Snapshot:** branch `senior/b2g-1-data-foundation-2026-12-01` at `d599c576f3fd8c68e4d5f44a7e95db3189beff56`.  
**Purpose:** machine-readable tracking overlay for the 59 existing `exam_authority` edges. This is not a canonical data file and is not owner-approved for migration.

## Reconciliation
- 59 rows in the source matrix; 59 canonical `exam_authority` rows; one-to-one match verified by `(exam_slug, authority_slug, role)`.
- 35 exam families and 17 distinct authority identities.
- All 59 current roles remain `conducting`.
- The ledger deliberately leaves `cycle_id`, `notice_or_advertisement_id` and `first_party_source_url` blank. The source artifacts contain findings and some cycle-level URLs, but those are not yet bound to each specific legacy relation row. Filling them requires exact cycle/notice adjudication, not copying generic homepages.
- `cycle_binding_status=UNBOUND_TO_EXACT_CYCLE_OR_NOTICE` on all 59 rows. This is an explicit gap, not a claim that no evidence exists.
- `candidate_role_note` and `next_action` are review guidance only; they are not approved role assignments or canonical changes.

## Field rules
- `edge_key` is a working crosswalk key only; do not treat it as a permanent public ID.
- `evidence_artifact_pointer` points to the focused evidence note/session report for the exam family. The 59-edge matrix remains the master disposition narrative.
- Do not remove an edge or update `exams.authority_slugs` from this ledger without exact owner approval and a role-aware consumer migration.
- Preserve contradictory, unresolved and domain-alias cases; never infer cycle IDs from broad exam labels.

## Acceptance use
F07 cycle-binding progress is measured only when exact `cycle_id`, exact notice/advertisement, first-party source URL, supported role and scope note are all recorded for that edge/cycle. A source URL alone is not enough. The 59-edge denominator must be reconciled after any future cycle splits; one old edge may legitimately map to multiple cycle-scoped relations.
