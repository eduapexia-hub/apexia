# Senior Session 426 — B2G-9.1 exact-head integrity and closure plan (2026-12-09)

## Bootstrap and repository state

- Continued on the existing isolated branch `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09` and preserved PR #28.
- Re-fetched PR #28 from GitHub: OPEN / DRAFT / UNMERGED; base `senior/b2g90-product-surface-inventory-2026-12-09`; observed head at session start `49a4040ef8fa548edf14d7ef820f2c9b670d15da`.
- B2G-9.0 remains owner-accepted SEALED WITH QUALIFICATIONS (D-B2G-031). B2G-9.1 remains IN PROGRESS / NOT SEALED. B2G-9.2 remains unreleased.
- Read the Session 425 report, 59-row canonical role proposal, owner approval packet, current state, work register and session-report index.

## Exact-head automated integrity result

- GitHub Actions workflow `B2G-9.1 reconciliation integrity`, run **48262509904**, completed with conclusion **SUCCESS** for exact PR head `49a4040ef8fa548edf14d7ef820f2c9b670d15da`.
- The workflow executes `scripts/assert-b2g91-reconciliation.mjs`.
- Its declared scope is read-only source snapshot and audit-artifact integrity. It pins the authority/post/exam/relation/notice source blobs; checks populations and legacy relation denominators; validates all 525 structural and semantic row mappings, 59 F07 edges, 37 cycle-gap candidates, 59 role proposals, 35/24 readiness split, and seven notice-vacancy metadata rows.
- This is a repository integrity PASS only. It does not establish source truth for every row, prove all semantic relations accepted, verify original PDF bodies/hashes, or authorize canonical mutation.
- Combined commit status returned no status entries; the completed workflow run above is the positive CI evidence for this exact SHA.

## Session 425 proposal state independently rechecked

- Semantic legacy relation ledger: 525 rows / 28 columns.
- LOW-confidence semantic review/disposition: 147/147; this is review coverage, not acceptance of all rows.
- Lexical-only exam/post review/disposition: 95/95; descriptive text match is not primary-source proof.
- F07 ledger: 59 rows / 132 columns; 41/59 uniquely annotated across Sessions 424–425.
- Exact-cycle/notice-unbound F07 denominator remains 37/59; all 37 have a one-to-one candidate disposition ledger.
- Canonical F07 role proposal: 59 rows / 18 columns with exact zero-based JSON pointers; 35 OWNER_DECISION_READY and 24 HOLD_SOURCE_OR_IDENTITY_GAP. Every row remains PROPOSED_NOT_APPLIED.
- The owner packet asks for a bounded decision on the 35 ready rows only. The 24 held rows are explicitly excluded.
- Canonical `exam_authority` remains unchanged; `exam_cycles[]` and `exam_cycle_authority[]` remain empty. `vacancy_post[]` remains empty.
- Seven notice-vacancy metadata relationships reconcile, but source PDF bodies and cryptographic hashes remain unverified.

## Review and authorization boundaries

- Owner's general instruction to continue development permits continued non-destructive evidence preparation and test work; it does not replace the separately requested decision on the exact 35-row canonical change set.
- No canonical JSON, authority identity, role, alias, edge or cycle mutation was made in this session.
- The owner has volunteered to act as independent second reviewer. That review is an acceptance step and does not block continued technical preparation. Prepare a concise reviewer packet once the exact implementation diff and consumer impact are fully enumerated.
- No PR merge/closure, production deployment, database/schema/auth/RLS/secrets changes, paid services or billing.

## Remaining closure work

1. Convert the 35-row ready proposal into a concrete before/after JSON diff with explicit cycle IDs, exact role vocabulary, alias/history handling, and row-level source references. Do not invent cycle IDs or silently collapse history.
2. Trace every proposed relation to consumers and tests; confirm the proposed role vocabulary is accepted by schema/build/runtime consumers.
3. Obtain explicit owner approval for the exact diff before applying canonical changes; keep all 24 held rows untouched.
4. Recover original WEBCSC/WBMSC notices and seven vacancy PDF bodies/hashes where first-party sources permit; otherwise record durable, source-specific unavailable dispositions.
5. Run exact-head CI and all affected consumer tests after any approved change; then provide the independent reviewer packet and a complete qualified exit-gate matrix.

## Exit-gate decision

**B2G-9.1 remains IN PROGRESS / NOT SEALED.** Exact-head integrity CI is now PASS, but canonical remediation is unapplied, 37 cycle gaps remain, some semantic dispositions remain partial/unresolved, seven PDF bodies/hashes are unverified, and independent review has not yet occurred. Do not release B2G-9.2 or reopen the accepted B2G-9.0 milestone.

## Carry-forward invariants

- Preserve PR #28 and the existing senior branch.
- B2-F G-11 remains DEFERRED.
- M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.
- No unsupported identity merges, cycle bindings, authority roles or vacancy-post joins.
