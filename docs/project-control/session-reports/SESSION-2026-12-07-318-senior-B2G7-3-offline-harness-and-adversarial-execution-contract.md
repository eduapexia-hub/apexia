# Senior Session 318 — B2G-7.3 offline harness and adversarial execution contract

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-7.3  
**Pinned PR #18 starting revision:** `fbfe2cc7248d9b3c883ae9443d21df4ccdb35578`  
**Branch:** `senior/b2g73-integrated-design-2026-12-07`  
**Scope:** Design-only specification of a safe offline fixture/compatibility harness. No harness code, adapter, runtime execution or schema freeze.

## 1. Inputs recovered

Read the exact A01–A30 fixture JSON (blob `b70add6f14976e66707c86d77db13a26b46dae44`), Session 314 owner-approved contract (blob `8d6beabba806d336e7450825d6efb7d46dc9a6d8`), and current canonical hierarchy draft (blob `bdb443a4aa9ec8384c277b52790599fe391a04ba`). The fixture file still says `DESIGN_TEST_VECTORS_NOT_EXECUTED`; 30 cases cover identity/event grouping, provenance roles, namespace separation, variable-depth hierarchy, source custody, coverage and lineage.

## 2. Work completed

Published a detailed test/harness contract defining:
- H0–H6: pinned preflight, fixture integrity, pure semantic execution, namespace/provenance assertions, legacy projection parity, failure injection/rollback, and cleanup/attestation.
- temporary-root-only writes, resolved-path containment, symlink/traversal rejection, input hash preservation, deterministic double-run, staged atomic output and sentinel-guarded cleanup;
- Jobs generator staging via its existing `APEXIA_BUILD_ROOT` hook, Life Engine staging via a disposable repository-shaped copy because its root is module-relative, and later read-only static CSV `--check`;
- explicit prohibition of package build, Supabase generator/editor, existing candidate-tests script, Actions and production generators;
- a complete A01–A30 semantic coverage map, legacy parity contract and failure-injection matrix.

## 3. Key design conclusion

No executable semantic adapter/reference implementation exists yet. Therefore H2 cannot honestly be implemented or run now. Structural validation from Session 316 is not semantic fixture execution. The harness contract is design-only and does not freeze a schema or authorize code/database/runtime changes.

## 4. Existing hazards carried forward

- Jobs generator recursively deletes `public/jobs`; only a fully staged disposable root can contain that operation.
- Life generator is module-location-rooted and must be copied into a disposable repo-shaped tree.
- `npm run build` invokes a Supabase-fetching and file-writing syllabus generator; it is not an offline test command.
- Existing candidate test script writes to `/home/user/` and imports a case-sensitive uppercase validator path absent from the pinned tree.
- Static CSV `--check` is read-only by design, but was not run because no local pinned checkout was created.
- No dedicated B2G-7.3 CI workflow exists in the inspected tree.

## 5. Disposition and next action

**B2G-7.3 remains IN PROGRESS / NOT SEALED.** No code, schema, candidate registry, canonical data, generated output, database, workflow, deployment or PR lifecycle mutation was made. No tests or generators were executed.

Next: prepare a safe staging manifest and pure semantic adapter interface proposal for owner/independent review. Do not implement schema/adapter or switch consumers without separate owner implementation approval. Obtain independent review; 7.2 exception is not applicable. B2-F G-11 remains deferred; B2G-8 gated; M5 not accepted.
