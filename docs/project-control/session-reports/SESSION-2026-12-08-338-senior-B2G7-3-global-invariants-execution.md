# Senior Session 338 — B2G-7.3 global invariant execution (2026-12-08)

**Status:** 97/97 PER-CASE + 12/12 GLOBAL SEMANTIC ASSERTIONS PASS / MILESTONE NOT SEALED  
**Scope:** Isolated test-only adapter, synthetic fixtures and test harness. No production schema/data, consumers, DB/Supabase, generator/build, deployment, billing or merge.

## 1. Starting point and source recovery

- Branch: `senior/b2g73-integrated-design-2026-12-07`.
- Starting state: Session 337 had 97/97 per-case A01–A30 assertions passing.
- Recovered the exact twelve global assertions from Session 326 and the machine-readable oracle's `globalAssertions` array. Session 337's earlier discrepancy was an incomplete lookup: it checked the coverage matrix's empty `globalInvariants` field but had not inspected the oracle's separate `globalAssertions` field.
- Session 326 confirms these 12 definitions were derived from Session 320's semantic contract. The ten §8 validation targets in the hierarchy contract are a separate checklist, not a substitute.

## 2. Adapter hardening and global tests

- Added route authority/post/employer, event issuer, cycle source, locator, scheme version, stage, paper, subject, official-item, study-map, lesson-map, evidence target and lineage reference checks with explicit diagnostics for unresolved negative cases.
- Tightened verified-cycle denominator eligibility to require a resolvable route, a resolvable source artifact, VERIFIED identity and a resolvable optional event. Unresolved scope candidates remain excluded.
- Added `tests/b2g73/global-invariants.test.mjs` with all 12 canonical assertions:
  1. Input deep-equality before/after evaluation.
  2. Typed references resolve or have explicit negative diagnostics.
  3. No event merge/synthesis absent exact originating-ad evidence.
  4. Cycles remain route-specific with zero/one explicit event.
  5. Source role, claim scope and evidence spans do not leak.
  6. Namespace equality creates no implicit crosswalk.
  7. Official hierarchy requires explicit source-backed facts; editorial mappings create no official nodes.
  8. Variable-depth parentage is source-explicit only.
  9. Contradictory/unavailable source states remain distinct.
  10. Verified denominator contains only in-scope adjudicated source-backed cycles.
  11. Legacy Jobs projection remains unchanged.
  12. Fixed-option repeated evaluations produce byte-equivalent JSON.
- Matrix now contains all 12 global assertion definitions, test references, runtime status and exact evidence.

## 3. Exact runtime evidence

- Adapter hardening commit: `a17171fde2aff2e547eba12da9d0fdeaa9a974a7`.
- Global invariant suite commit and exact tested HEAD: `c9d7b004427a924a86e64daedf4ace819e6225fb`.
- GitHub Actions run: `48020178519`, run number 83.
- Job: Test-only adapter (no build / no production generators).
- Exact checkout, Node setup and test step completed; final job conclusion **SUCCESS**.
- Full Actions TAP summary: **61 tests, 61 passed, 0 failed**.
- Coverage-matrix update commit: `90602b3d3f71d5a36a1f901997ff001a357e964f`.

## 4. Semantic coverage disposition

- **PASS:** A01–A30, 97/97 per-case assertions.
- **PASS:** GLOBAL-01–GLOBAL-12, 12/12 global assertions.
- **PASS (test-only scope):** H3 namespace/provenance/hierarchy semantic assertions represented by the per-case and global fixture checks.
- These passes apply only to the pure synthetic reference adapter and fixtures. They do not establish production schema adoption, canonical-data correctness, consumer compatibility or milestone acceptance.

## 5. Remaining H0–H6 / acceptance work

- H0 pinned preflight and H1 fixture integrity: test workflow checks exact commit checkout and synthetic fixture/oracle structure; full source-hash/attestation checklist still needs independent confirmation.
- H2 pure semantic execution: PASS for the 97 per-case plus 12 global assertions on the exact test SHA.
- H3 namespace/provenance/hierarchy: PASS within the isolated synthetic semantic test scope; exact-HEAD human review remains required.
- H4 legacy projection parity against a pinned real legacy baseline: NOT VERIFIED. Fixture preservation is not proof of generated-output parity.
- H5 failure injection, staged atomic output and rollback: NOT IMPLEMENTED / NOT VERIFIED.
- H6 disposable-root containment, input/output hashes, cleanup attestation and hard network isolation: NOT VERIFIED. GitHub-hosted Actions success does not prove OS-level network isolation.
- Independent human review of exact current HEAD: OUTSTANDING. The implementing senior cannot self-certify.
- Owner acceptance and final 7.3 seal: OUTSTANDING.

## 6. Safety and project sequence

- No production schema, canonical dataset, consumer, DB/Supabase, secret, deployment, billing or paid service was touched.
- No PR merge/closure or primary-branch change occurred.
- B2-F G-11 remains DEFERRED; B2G-8 remains GATED; M5 remains NOT ACCEPTED.
- Session 337's initial global-invariant discrepancy section was corrected after locating the canonical definitions in Session 326.

## 7. Next action

Complete H4 using a pinned legacy snapshot and exact deterministic projection parity without running destructive production generators; design H5 failure injection/rollback inside a verified disposable root; and resolve H6 with an OS-level network-disabled sandbox or an explicitly accepted redesign that does not claim network isolation. Then obtain independent human review of the exact final HEAD, resolve all conditions and obtain owner acceptance. Do not seal B2G-7.3 or begin B2G-8 before these gates are satisfied.
