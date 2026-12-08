# Senior Session 337 — B2G-7.3 semantic oracle A25–A30 completion (2026-12-08)

**Status:** PER-CASE SEMANTIC ORACLE COMPLETE / MILESTONE NOT SEALED  
**Scope:** Isolated test-only adapter and synthetic fixtures. No production schema/data, consumers, DB/Supabase, generator/build, deployment, billing or merge.

## 1. Starting point

- Branch: `senior/b2g73-integrated-design-2026-12-07`.
- Session 336 had 76/97 per-case semantic predicates A01–A24 passed.
- This session implemented A25–A30 and then reconciled the coverage matrix. No production integration was authorized or performed.

## 2. Implementation

- Added route identity checks proving two employers sharing one post remain two separate routes (A25).
- Added scope-review projection and excluded unresolved scope candidates from the verified denominator (A26).
- Added explicit UNLOCATED claim projection for custody-only source versions with no version-specific locator or evidence span; no cross-version transfer (A27).
- Preserved source-verbatim original-script wording separately from editorial translation and classification (A28).
- Executed cyclic-lineage rejection with zero accepted/supersession edges (A29).
- Verified two cycles sharing the same route/year/source key remain distinct and UNRESOLVED rather than being collapsed by a legacy key (A30).
- Added `tests/b2g73/semantic-oracle-a25-a30.test.mjs` with one-to-one predicates for all 21 A25–A30 requirements and an assertion-ID completeness guard.
- Extended only the isolated test adapter output; no production consumers or canonical data changed.

## 3. Exact runtime evidence

- Adapter update commit: `5ab830d3b11289cd00dc5420a97f2522680fdcf4`.
- Semantic test commit and exact tested HEAD: `8c945f41022da0ad22ea70cdf356841a14386651`.
- GitHub Actions run: `48019192596`, run number 71.
- Job: Test-only adapter (no build / no production generators).
- Exact checkout, Node setup and isolated test step completed; final job conclusion **SUCCESS**.

## 4. Per-case oracle result

- **PASS:** A01–A30, all 97/97 per-case semantic assertions implemented and executed against the synthetic fixtures.
- The coverage matrix now marks each of the 97 assertion IDs PASS with test file and exact SHA/workflow evidence.
- This is per-case semantic predicate completion only. It is not a B2G-7.3 seal and does not establish H3–H6 or independent review.

## 5. Global-invariant source reconciliation (resolved in Session 338)

Session 337 initially inspected the coverage matrix's empty `globalInvariants` field but did not inspect the machine-readable oracle's separate `globalAssertions` field. Session 338 recovered Session 326, which explicitly defined 12 global assertions from Session 320's semantic contract. The canonical source is `docs/b2g/B2G-7.3_MACHINE_READABLE_EXPECTED_OUTPUT_ORACLE_SESSION325_2026-12-08.json`, property `globalAssertions`; the 12 definitions are now executed in `tests/b2g73/global-invariants.test.mjs` and recorded in the coverage matrix. The earlier discrepancy is resolved; see Session 338 report. The ten §8 validation targets remain a separate design-contract checklist and are not substituted for the 12 global assertions.

## 6. Remaining acceptance gates

- H3 namespace/provenance/hierarchy cross-case validation: PARTIAL / must reconcile to the governing validation requirements.
- H4 pinned legacy baseline and output parity: NOT VERIFIED.
- H5 failure injection and rollback: NOT IMPLEMENTED.
- H6 disposable-root containment, input/output hashes, cleanup and hard network isolation: NOT VERIFIED. Hosted Actions does not prove OS-level network isolation.
- Exact-current-HEAD independent human review: OUTSTANDING. AI review is not a substitute.
- PR #18 remains draft/unmerged; independent review endpoint evidence must be refreshed before final acceptance.
- Owner acceptance and final seal: OUTSTANDING.

## 7. Safety and project sequence

- No production schema, canonical dataset, consumer, DB/Supabase, secret, deployment, billing or paid service was touched.
- No PR merge/closure or primary-branch change occurred.
- B2-F G-11 remains DEFERRED; B2G-8 remains GATED; M5 remains NOT ACCEPTED.
- Coverage matrix update commit: `713c75a1ac4cbf63710bdfc982a662f759b3ec68`.

## 8. Next action

Resolve the claimed-12-global-invariant source discrepancy from prior repository session records. Then implement and execute every authoritative global validation requirement, complete H3–H6, run exact-current-HEAD tests, obtain independent human review and owner acceptance. Do not seal B2G-7.3 or begin B2G-8 before all required gates are satisfied.
