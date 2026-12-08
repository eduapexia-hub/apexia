# Senior Session 328 — Adapter Provenance Hardening and Regression Test Expansion

**Date:** 2026-12-08  
**Branch:** `senior/b2g73-integrated-design-2026-12-07`  
**Session 327 starting implementation:** test-only adapter and Node suite  
**Scope:** continue only owner-approved isolated B2G-7.3 adapter/harness work

## Changes

Expanded `tests/b2g73/evaluate-b2g73-fixture.mjs` with:
- duplicate/missing entity-ID diagnostics;
- explicit SourceVersion → SourceArtifact, EvidenceSpan → SourceVersion, evidence-link → SourceVersion/Locator/Span and AuthorityRoleLink → SourceEvidenceLink reference checks;
- unresolved cross-version span links emit review diagnostics rather than transferring evidence;
- lineage cycle detection now supports fixture's actual `from`/`to` fields as well as `fromId`/`toId`;
- equal, valid 64-hex SHA-256 values on independently retained SourceVersions produce an artifact-identity reconciliation candidate while preserving both versions and locator records;
- source artifacts, versions, locators and spans are returned without collapsing their identities.

Expanded `tests/b2g73/evaluate-b2g73-fixture.test.mjs` with targeted A18, A27, A29 checks and a cross-version evidence-span negative test.

## Findings

### PASS (source/test design inspection only)
- A18 test explicitly checks two retained versions sharing a synthetic SHA-256, reconciliation candidate disposition, and preservation of version/locator counts; NOT_PROVEN negative pair remains DO_NOT_DEDUPLICATE.
- A27 test checks custody-only retained version has no locator/span of its own and that separate version's evidence stays linked to that other version.
- A29 test checks cyclic lineage rejection while preserving three version/locator/span records aligned by SourceVersion.
- Added evidence-span mismatch regression input expects a diagnostic instead of evidence transfer.
- Adapter remains source-level pure and test-scoped by inspection; no production output or external system actions.

### CONDITIONAL
- The tests and adapter were committed to GitHub but not executed in Node during this session.
- A18 artifact reconciliation is currently a candidate/reporting result; no canonical artifact merge is performed or approved.
- Source reference validation is partial and does not yet cover all 97 oracle assertions / 12 global invariants.
- Official hierarchy parentage, source-role/claim-scope restrictions, namespace qualified ID resolution, event identity evidence sufficiency and full denominator semantics need additional executable checks.
- H4 pinned legacy snapshots/parity, H5 failure injection/rollback, H6 disposable-root staging/hash/cleanup and OS-level network isolation remain incomplete.
- No workflow run exists for this commit; CI/runtime result NOT AVAILABLE.

### FAIL
- No observed test failure because no execution occurred. This is not a PASS.

### NOT VERIFIED
- Syntax/runtime behavior, all 30 fixture outcomes, semantic coverage of 97 assertions, global invariants, actual input immutability/determinism, parity, rollback, sandbox/network isolation and cleanup.

## Commit

- Session 328 regression/hardening commit: `0395e11066bf57bafd85645cbeade5619dd11281`
- Prior Session 327 report: `58c11f2f47752291128c860e3fa1286c860ab918`
- Current exact branch HEAD must be refreshed from PR #18 before a formal review; no merge attempted.

## Next work

1. Add executable checks for official hierarchy direct-parent validity, event evidence links, source role/claim scope and namespace-qualified identity isolation.
2. Translate oracle assertion requirements into testable predicates and bind A01–A30 each to a dedicated semantic assertion/test.
3. Find a permitted Node runtime to execute only `node --test tests/b2g73/evaluate-b2g73-fixture.test.mjs` with pinned synthetic fixture/oracle files; do not run `npm run build`, generators, DB, Supabase or production-output scripts.
4. Continue H4 parity baseline and H5/H6 disposable-root design without touching tracked/canonical outputs.
5. Obtain exact-HEAD implementation review and report actual PASS/CONDITIONAL/FAIL/NOT VERIFIED evidence.

## Disposition

**TEST-ONLY ADAPTER HARDENED; CONDITIONAL; EXECUTION NOT RUN; B2G-7.3 NOT SEALED.**
