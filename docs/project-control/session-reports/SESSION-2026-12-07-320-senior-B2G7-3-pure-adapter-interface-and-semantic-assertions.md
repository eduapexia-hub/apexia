# Senior Session 320 — B2G-7.3 pure adapter interface and semantic assertions

**Date:** 2026-12-07  
**Role:** Sole Senior / project controller  
**Workstream:** M5 → B2 → B2G-7.3  
**Pinned starting revision:** `b263e59debc79ce73aab2fe6a74a36951968db6e`  
**Branch:** `senior/b2g73-integrated-design-2026-12-07`  
**Scope:** Design a provisional pure test interface and detailed A01–A30 semantic oracle. No code implementation or execution.

## 1. Fixture input baseline

Re-read the latest structured fixture JSON (blob `5885a761a16c947f66e53a9ce36b3663d7f3d4ac`) and original approved vector file (blob `b70add6f14976e66707c86d77db13a26b46dae44`). The structured draft preserves all 30 original IDs, titles, descriptions, expected dispositions and invariant arrays. An extended reference audit found zero unintended route/cycle/event/source/role/hierarchy/lesson/lineage reference defects. A18 includes a hash-identical two-locator positive case and a separate unverified no-byte-identity pair that must not be deduplicated.

## 2. Work completed

Published a provisional pure adapter interface and machine-readable semantic assertion oracle:
- proposed pure function input/options/output boundary;
- no I/O, network, database, filesystem, clock, randomness, global state or ID minting;
- deterministic output and immutable input;
- explicit diagnostics and namespace crosswalk defaults;
- case-by-case output assertions for all A01–A30;
- 12 global assertions including legacy projection preservation and denominator eligibility;
- explicit H2 readiness checklist.

## 3. Limitations

This is a test interface proposal, not an implementation, production schema or schema freeze. No adapter/reference function exists or was executed. The 30 structured fixtures remain synthetic and NOT EXECUTED. No real recruitment candidate has been adjudicated.

## 4. Disposition and next action

**B2G-7.3 remains IN PROGRESS / NOT SEALED.** Next: obtain independent review of the structured fixture semantics and provisional interface; only then request a separate owner implementation decision for a pure offline adapter/test harness. Keep schema/DB/runtime/consumer changes outside the current approval. B2-F G-11 remains deferred; B2G-8 gated; M5 not accepted.
