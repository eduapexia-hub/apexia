# Senior Session 332 — B2G-7.3 runtime failure correction and first green CI (2026-12-08)

**Scope:** isolated test-only B2G-7.3 adapter and harness; synthetic fixtures only. No production build, generator, database, Supabase, canonical data, consumer switch, deployment, billing or merge.

## Starting state and exact evidence
- Starting branch: `senior/b2g73-integrated-design-2026-12-07`.
- Starting HEAD: `9839db3a3ccd3821f0d94231672af28bf6da18ed`.
- The repository contains `.github/workflows/b2g73-synthetic-tests.yml`; it runs only `node --test tests/b2g73/evaluate-b2g73-fixture.test.mjs` on Node 22, with `contents: read`, no npm install/build/generator.
- The workflow did execute. Run `47996196869` on the initial inspected HEAD failed: 9 passed / 3 failed.
- Runtime failures: (1) absent `legacyRelations` compared against normalized empty array; (2) A29 fixture uses `from`/`to` lineage edge keys, not only `fromId`/`toId`; (3) link's evidence span existed but belonged to another SourceVersion, and the adapter only checked existence rather than version alignment.

## Corrections committed
1. `f6cfeb12261891b4b7ee2012bd175e1bfbc523ba` — added source-evidence span and locator SourceVersion alignment checks and explicit accepted-lineage-edge output. Also made cyclic lineage force REJECTED.
2. `667dbac7eb4ae7524e6e765bf8c56692b78373d0` — updated regression expectations for absent legacy relations and cross-version span mismatch.
3. `c171d43266f1bc982dfba429c73e0e3c71e31ef0` — corrected lineage detector to accept the fixture's actual `from`/`to` edge format as well as `fromId`/`toId`.

## Runtime verification
- GitHub Actions push run: `47998336224`.
- Exact tested commit: `c171d43266f1bc982dfba429c73e0e3c71e31ef0`.
- Result: **PASS — 12 tests, 12 passed, 0 failed**, Node v22.23.5, duration approximately 87 ms.
- The test run covers 30-case fixture structural integrity, repeated deterministic evaluation/input immutability, preserved identities and legacy projection, namespace crosswalk opt-in, unresolved route/cycle exclusion, invalid input/policy rejection, targeted A18/A27/A29 regressions, cross-version evidence rejection and oracle ID inventory.

## Findings and limits
### PASS
- Exact isolated Actions test run passed 12/12 on the SHA above.
- A29's fixture edge format is now parsed; cyclic lineage is rejected and acceptedLineageEdges is empty.
- Cross-version EvidenceSpan and SourceLocator association is rejected with ERROR diagnostics.
- The fixture-preservation check correctly treats an absent optional legacyRelations array as the normalized empty projection while retaining equality for supplied relations.

### CONDITIONAL
- These 12 tests do **not** implement the 97 case-specific oracle requirements. The Session 330 matrix previously recorded 0 fully implemented semantic assertions; this remains the governing coverage status until a new full predicate map and runtime evidence exist.
- A01–A30 are not yet semantically evaluated against every expected count/relation/disposition. The test that confirms 97 unique assertion IDs is inventory integrity, not assertion execution.
- The adapter remains a test-only reference; it is not a production schema or migration.

### NOT IMPLEMENTED / NOT VERIFIED
- Full executable semantic predicates for all 97 oracle assertions and 12 global invariants.
- Complete H3 namespace/provenance/hierarchy semantic matrix beyond current targeted checks.
- H4 pinned legacy baseline and parity.
- H5 failure injection and rollback.
- H6 disposable-root containment, input/output hash attestation, cleanup and hard network isolation. GitHub-hosted Actions runner is not evidence of OS-level no-network isolation.
- Exact-HEAD independent human review. The prior AI design review is not a human independent review and does not satisfy that gate.
- Separate acceptance decision for 7.3 seal.

## Current disposition
**B2G-7.3 IN PROGRESS / NOT SEALED.** This session closes the first runtime red-to-green loop only. Do not promote the milestone or claim semantic completeness from 12/12 harness tests. Continue by implementing and running the 97 oracle predicates case-by-case, then H3–H6 with evidence, exact-HEAD independent human review, corrective closure and owner acceptance.

B2-F G-11 remains DEFERRED. B2G-8 remains GATED. M5 remains NOT ACCEPTED. No production or paid action occurred.
