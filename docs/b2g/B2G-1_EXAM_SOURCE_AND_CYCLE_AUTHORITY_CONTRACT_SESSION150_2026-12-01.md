# B2G-1 exam source and cycle-authority contract — Session 150

**Status:** Owner-approved additive implementation boundary; runtime validation pending.  
**Scope:** F03 exam-family source links and F07 cycle-scoped authority roles.  
**Canonical relationship migration:** None. All 59 legacy `exam_authority` edges and all 35 `exams.authority_slugs` values remain unchanged.

## 1. F03 — exam-family source semantics

- `exams.source_url` is a **family-level source pointer only**. It may be populated only when the official source supports the whole canonical exam-family identity/scope.
- A single advertisement, corrigendum, scheme, result or employer-specific notice is cycle-scoped evidence and must not be placed in this scalar field merely because it mentions one member of the family.
- Authority homepages are not exam-family sources.
- Null means no family-level source has been recorded; it does not mean no cycle-specific official evidence exists.
- The generated exam page renders an “Official examination source” link only for an HTTPS family-level URL. Otherwise it displays an explicit null disclosure and lists cycle-specific recruitment notices separately.
- Current canonical coverage remains **35/35 null**. No source URL was invented or filled in this implementation.

## 2. F07 — additive cycle-scoped model

Two optional arrays are added to `public/data/jobs/relations.json`:

### `exam_cycles[]`

Required fields:
- `cycle_id`: stable unique ID, not derived solely from mutable display text.
- `exam_slug`: existing family slug.
- `cycle_label`: human-readable label.
- `cycle_type`: explicit cycle class (e.g. recruitment, eligibility_test, historical_succession).
- `source_url`: HTTPS first-party cycle source or null.
- `evidence_grade`: `primary_exact | primary_framework | secondary_lead | unverified`.
- `scope_note`: what the evidence does and does not establish.
- `verification_status`: `verified | review_required | unverified | contradicted`.

Optional fields: `notice_key`, `advertisement_no`, `employer_scope`, `post_scope`, `published_on`, `valid_from`, `valid_to`.

### `exam_cycle_authority[]`

Required fields:
- `cycle_id`, `authority_slug`, `role`.
- `source_url`: HTTPS first-party evidence or null.
- `evidence_grade`, `verification_status`, `scope_note`.

Optional fields: `valid_from`, `valid_to`.

Controlled `role` values:
`exam_conducting_body`, `recruiting_authority`, `appointing_authority`, `employer`, `issuing_department`, `selection_committee`, `application_portal`, `oversight_regulator`, `successor_finalising_authority`, `notice_publisher`, `historical_authority`.

## 3. Public assertion threshold

A cycle or authority role is eligible for a public verified claim only when:
1. status is `verified`;
2. evidence grade is `primary_exact`;
3. source URL is HTTPS and first-party;
4. a non-empty scope note is recorded;
5. the authority edge resolves to a verified cycle and canonical authority.

A framework source, authority identity page, host/alias match, secondary lead or broad family label is not sufficient to assert an exact cycle role. The build and offline validator enforce the role vocabulary and evidence threshold. Only `exam_conducting_body` rows meeting this threshold contribute to the “Bodies that conduct exams” directory or exam index conductor counts.

## 4. Compatibility and migration

- Existing `exam_authority` and `exams.authority_slugs` are preserved exactly as legacy v1 compatibility fields. The existing exact-membership parity check remains in force.
- Legacy `role: conducting` values are **not** reinterpreted as verified conducting roles. They are shown only as legacy associations with an explicit “role not verified” disclosure.
- Existing `authorities.json.roles` remains a separate legacy corpus field; its `conducts` value is labelled “not cycle-verified” and does not qualify an authority for the verified conductor directory.
- New cycle records and role edges must be added only with exact source evidence and a reviewed row-level diff. No blanket conversion, alias duplication, inferred cycle ID, deletion or authority-slug crosswalk is authorised by this contract.
- The current additive collections are deliberately empty: `exam_cycles: []`, `exam_cycle_authority: []`. The 59 legacy edges and all parallel exam membership values are unchanged.

## 5. Validation and rollback

- The focused contract regression checks the role vocabulary, HTTPS-only evidence, exact-primary verification threshold and F03 null/source rendering.
- The full data-foundation validator checks cycle/authority endpoints, unique IDs/tuples, allowed role/status/evidence values, dates, exact-source threshold and continued legacy membership parity.
- The static site build checks cycle endpoints and refuses verified authority edges without exact first-party primary evidence.
- Rollback is a single revert of the implementation commit series; canonical legacy relations remain intact and can continue to be read by prior consumers.
- Exact candidate SHA must pass Node syntax checks, focused contract regression, freshness regression, static CSV parity, full validator and a static HTML build before this implementation can be accepted.

## 6. Current limitations

No exact cycle/authority rows are yet verified in the new model. Therefore the verified-conductor directory is intentionally empty, while the 59 historical links remain visible as explicitly unverified legacy associations. This is safer than continuing to present every legacy edge as a verified conducting claim. The 35 exam-family source fields also remain null until family-wide first-party evidence exists.

**Implementation status:** code and schema candidate committed to PR #15; owner-run exact-HEAD runtime validation and generated HTML inspection pending.  
**B2G-1:** IN PROGRESS / NOT ACCEPTED / NOT SEALED.


The existing `docs/NUMBERS.json` values `authorities.conducts` and `authorities.publishes_only` remain legacy aggregate counts from the prior corpus/edge interpretation. They are no longer used to promote authorities into the verified-conductor directory. This implementation does not rewrite those count snapshots; a future replacement count requires a separate evidence-backed snapshot update and validator review.


## Session 427 owner-approved additive alias crosswalk amendment — D-B2G-032 (2026-12-09)

The project owner approved the bounded 35-row F07 proposal. To represent source-host aliases without duplicating authority identities or breaking legacy parity, this implementation adds an optional `relations.authority_aliases[]` crosswalk:

Required fields:
- `alias_slug`: existing authority slug used by historical/source records.
- `canonical_authority_slug`: canonical authority slug to which the host alias resolves.
- `alias_host`: exact host name represented by the alias.
- `source_url`: HTTPS first-party evidence or explicit null.
- `evidence_grade`: one of the existing evidence grades.
- `verification_status`: one of the existing verification statuses.
- `scope_note`: explicit scope and limits of the alias evidence.

Rules:
1. Alias and canonical endpoints must both resolve to existing authority slugs and must differ.
2. A verified alias requires primary_exact evidence and an HTTPS first-party source. Otherwise it remains review_required/unverified.
3. An alias slug must never be used as an active `exam_cycle_authority.authority_slug`; cycle roles target the canonical authority only.
4. The crosswalk does not delete, rewrite or reinterpret the 59 legacy `exam_authority` rows or the 35 `exams.authority_slugs` values. Exact membership parity remains mandatory.
5. Alias evidence does not establish a recruitment cycle or role by itself. Cycle-specific roles still require the separate exact-source threshold in §3.

Current crosswalk rows:
- `wbpsc-gov-in` → `psc-wb-gov-in`: verified as a legacy PSC host under the Commission's official site-migration announcement.
- `old-westbengalssc-com` → `westbengalssc-com`: review_required; current Commission pages use the old host for some notices, but exact historical 2016 notice/identity continuity is not fully established.

This amendment is additive and limited to the approved F07 set. It does not authorize removal from legacy v1 arrays or any of the 24 held F07 rows.
