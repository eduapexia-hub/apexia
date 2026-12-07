# Senior Session 201 — B2G-1 qualified seal and B2G-2 release

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `eb3a59ce9414d8019956cc7c679e74b9109d5c71`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Decision:** B2G-1 SEALED WITH QUALIFICATIONS under owner-approved, milestone-specific waiver D-B2G-006.

## 1. Owner decision and review-balance policy

The owner explicitly directed that B2G-1 be sealed for this bounded frozen-snapshot scope, judged that prior reviews and corrections were sufficient, and authorized proceeding without another review cycle. This is recorded as a narrowly scoped waiver of the independent-review gate for B2G-1 only.

The waiver does **not** assert that an independent reviewer reviewed PR #15. GitHub reported zero submitted PR reviews at the Session 201 check. The project has accumulated many bounded review/validation sessions, including F03/F07 implementation and consumer checks, exact-head runtime validation, snapshot-integrity checks and source-capture security review. Those sessions provide substantial evidence, but they must not be represented as multiple independently identified reviewers. The remaining assurance gap is therefore disclosed, not hidden.

Owner-approved operating balance for future work:
- Each bounded milestone gets a defined review plan and a finite review window (normally one substantive implementation review plus one focused correction/recheck round).
- Once those rounds pass, close the gate and move forward; do not restart broad investigation or repeat the same checks without cause.
- Reopen only for new first-party evidence, a reproducible regression, a material security/data-integrity issue, a changed scope, or a scheduled independent audit.
- Preserve unresolved facts as null/unverified and list them as qualifications; never promote them to verified to make a gate pass.
- A later independent audit remains planned and is separate from routine implementation review.

## 2. B2G-1 frozen-snapshot acceptance

B2G-1 scope is the existing integrity-pinned static Jobs snapshot, its public artifact compatibility and validated static consumers. No live refresh, regeneration, canonical mutation or production database write is part of this sealed scope.

Evidence carried into the seal:
- Session 200 compared all ten manifest-listed artifact Git blob SHAs against the committed branch: **10/10 PASS**.
- Session 195 owner-run exact-head offline validation: **22 PASS / 6 WARN / 0 FAIL**, five static CSV projections byte-identical, freshness regression PASS, vacancy projection parity PASS, clean worktree.
- F03/F07 contract, runtime and consumer gate closed in Sessions 150/151/169/195/199. Do not reopen absent new first-party evidence or concrete regression.
- Session 169 Cloudflare preview evidence applies to the unchanged application tree; later commits in the acceptance closeout are documentation/project-control only. No new Cloudflare run is claimed for the documentation-only final HEAD.
- Session 170 clean-checkout artifact tamper detection and file restoration passed. This is file-integrity recovery, not a database restore.
- Session 197 one-time restricted 15-table read-only capture, row parity and cleanup passed. Temporary roles, grants, policies and function were removed. This does not prove reusable generation or atomic publication.
- PR #15 remains open/draft/unmerged. No merge or deployment was authorized.

## 3. Explicit qualifications retained

1. Independent review of PR #15 was waived for this sub-milestone; no independent GitHub review is recorded.
2. Six Session 195 validator warnings remain visible and unwaived as data/evidence limitations; they do not invalidate the frozen snapshot integrity checks.
3. Historical snapshot capture is not proven atomic/reproducible; manifest consistency is not a claim of atomic generation.
4. Direct external consumers cannot be exhaustively enumerated. Public artifact paths/bytes and compatibility contracts remain unchanged; external-consumer absence is not claimed.
5. Data gaps remain explicit: 336/348 post source_url values null; 35/35 exam family source_url values null; 59 legacy exam_authority links remain compatibility-only rather than verified conducting roles; cycle-role arrays remain empty; departments and 238 post_department edges remain withheld; vacancy_post snapshot is zero; two attachments remain unreadable; WB-DA evidence establishes identity/listing, not a statewide denominator/current-operation claim; PSC unknowns remain null/unverified.
6. The 2026-11-22 snapshot and Session 197 capture are time-bounded evidence, not a live freshness guarantee.

No unsupported data was promoted, no canonical dataset was expanded for this seal, and no known security defect was waived. The waiver concerns only the additional independent reviewer sign-off, not any known failing technical check.

## 4. B2G-2 release and hard boundaries

**B2G-2 is now UNBLOCKED / READY TO START** under its own acceptance plan. Begin the B2G-2 design-system workstream; do not treat this release as acceptance of later B2G stages or M5.

Before any future refresh/replacement of the frozen Jobs snapshot, B2G-2 (or a separately tracked mandatory pipeline package) must complete and verify:
1. A complete clean-checkout generator for public Jobs JSON/CSV and `docs/NUMBERS.json`.
2. A source-approved coherent same-transaction capture of relation data and NUMBERS inputs.
3. Deterministic staging, whole-set validation, atomic publication and tested rollback.
4. A database-level restore rehearsal. Session 170 file restoration is not a substitute.

The first three pipeline items are engineering prerequisites; database restore remains subject to zero-cost, security and owner approval. No refresh until all relevant prerequisites pass.

## 5. Governance and unchanged statuses

- B2G-1: **SEALED WITH QUALIFICATIONS**.
- B2G-2: **UNBLOCKED / READY TO START**.
- B2F G-11: **DEFERRED / OPEN / NOT SEALED**.
- B2F and M5: **NOT ACCEPTED**.
- PR #15: **OPEN / DRAFT / UNMERGED**.
- Zero-cost only. No paid resource, billing action, production write, database migration, secret change, Actions run, merge or deployment.

## 6. Session execution

This session records the owner waiver and synchronizes project-control records. It does not alter application code, canonical data, database state, Cloudflare configuration or production. All prior evidence remains attributed to its original session and exact SHA; this report does not claim to rerun those tests.
