# Senior Session 392 — B2G-9.0 owner-qualified seal and B2G-9.1 release (2026-12-09)

## Instruction and owner authority
The project owner explicitly approved qualified sealing of B2G-9.0 and authorized continued development. This session records the owner decision as D-B2G-031. Acceptance is limited to the B2G-9.0 inventory/traceability gate and its stated qualifications; it is not B2G-8 closure, M5 acceptance, or M6 authorization.

## Bootstrap and live repository verification
- Read the Library operating agreement `ApexJobMasterGPT.md` v2.0 and recovered the B2G-7-to-B2G-9 sub-milestone blueprint.
- Repository: `eduapexia-hub/apexia` (private); connected GitHub permissions report push/admin available.
- PR #27: OPEN / DRAFT / UNMERGED; head branch `senior/b2g90-product-surface-inventory-2026-12-09`; observed head SHA `000f3a016f0599a5679066a8db2981ac8405cf63`; base is PR #26 branch `senior/b2g86-performance-regression-2026-12-09`.
- PR #26 remains OPEN / DRAFT / UNMERGED, based on the B2G-8.5 branch. Default repository branch is `main`; historical development branch `jobs/m5-primary-recovery` exists. The current 8.6→9.0 work is an intentionally stacked PR chain; no primary-branch merge is performed by this session.
- Session 391 report and all six Session 391 CSV evidence files are present in the PR #27 tree. The archive README already indexes Session 391.
- The Session 391 report's stated final checkpoint SHA `9d8bd1976a1774d90daaa25abae10462a9b1c1a3` differs from the live PR #27 head observed here (`000f3a016f0599a5679066a8db2981ac8405cf63`). The live GitHub head is authoritative for this session.
- No independent second-person reviewer was available. This is recorded as NOT AVAILABLE, not passed.

## B2G-9.0 owner disposition
**Decision: B2G-9.0 SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-031).**

Accepted technical inventory evidence from Session 391:
- 732 sitemap URLs, zero duplicates; 688 Jobs URLs exactly reconcile to committed generated Jobs HTML route targets; 44 app URLs exactly reconcile to the 44-entry app sitemap allowlist.
- Search index: 662 records / 659 distinct URL strings / zero missing generated targets; shared register targets and notice fragments retain their documented semantics.
- 38 app source entries (37 page files plus one JSON route handler).
- 38 separate Life Engine routes, explicitly excluded from the Jobs sitemap.
- 40 shared components mapped to consumers and assigned test owners.
- 22 client-state/persistence surfaces inventoried.
- 16 findings/orphan/undocumented-consumer dispositions retained.
- All inventoried route/component/state surfaces have assigned Senior B2G-9.4 test owners and planned test contracts.

### Accepted qualifications — not waived or passed
1. Per-path Next export audit artifact was not retained; the earlier aggregate 2,024 HTML count does not prove per-path app-route rendering.
2. No B2G-9.0 test suite was executed. Existing tests are mapped evidence leads only.
3. Browser, HTTP, physical-device, accessibility, privacy and security runtime checks were not performed.
4. TestPlayer autosave copy vs component-state persistence remains a B2G-9.2 truthfulness follow-up.
5. Optional onboarding IP-based city/region lookup requires B2G-9.3 privacy review.
6. Admin local PIN vs server-side authorization boundary requires B2G-9.3 security review.
7. Push subscription retention, unsubscribe/delete and account association remain unverified for B2G-9.3.
8. No independent reviewer was available; independent review remains a later B2G-9.5 requirement.

These qualifications remain visible in the B2G-9.1+ work and are not represented as PASS. No application or canonical-data changes, test runs, Actions dispatch, database/auth/RLS/secrets changes, production deployment, billing or merge are claimed or performed in this session.

## B2G-9.1 release — Identity, Cycle, Route and Relation Reconciliation
The blueprint's entry scope is released on a new isolated stacked workstream after the accepted 9.0 inventory:
- Compare public/static output with canonical inputs and accepted evidence.
- Reconcile authority identity, conducting body, employer, post, exam family, recruitment cycle, stage, syllabus and notice relationships.
- Keep legacy compatibility edges distinct from verified cycle-scoped relations.
- Do not infer vacancy-post joins or authority roles.
- Explicitly list withheld and ambiguous relations.
- Exit gate: no unsupported edge or identity merge; all denominators and exclusions documented.

### Initial controls
- Preserve source rows and prior audit history; append reconciliation dispositions rather than overwrite.
- No canonical JSON/database mutation, schema/RLS/auth change, live write, external production testing, deployment, paid service or billing.
- Use official/accepted source evidence; distinguish identity discovery from verification; retain source URL, capture/check date, exact evidence locator, original/normalised values, reviewer and status.
- Assign separate populations/denominators for authority identities, conducting bodies, employers, exam families, cycles, posts and route edges. Never conflate counts.
- Preserve unverified and ambiguous edges as withheld; specifically no inferred vacancy-post or authority-role relation.
- No junior task was assigned in this session.

## Verification and limits
- GitHub repository, PR #27, live branch head, report, inventory artifacts, project-control records, and B2G-9.1 blueprint were inspected.
- No application tests were run because B2G-9.0 is an inventory gate and its report explicitly records no 9.0 test execution.
- No Actions run, production deployment, database operation, external runtime check or merge was initiated.
- Cloudflare bot comments on PR #27 report a branch preview success for commit `80e62ac`; this is only a preview signal, not production deployment or browser/runtime acceptance.

## Project boundaries after this session
- B2G-9.0: SEALED WITH QUALIFICATIONS — OWNER ACCEPTED (D-B2G-031).
- B2G-9.1: RELEASED / IN PROGRESS on its own isolated branch and draft PR.
- B2G-8.6: SEALED WITH QUALIFICATIONS (D-B2G-030).
- B2G-8 overall: NOT SEALED.
- B2-F G-11: DEFERRED / OPEN / NOT SEALED.
- M5: NOT ACCEPTED.
- M6: CLOSED / NOT ELIGIBLE.
- PR #27 remains OPEN / DRAFT / UNMERGED; no merge or deployment is implied by the qualified seal.

## Next senior action
Execute B2G-9.1 identity/cycle/route/relation reconciliation against the actual canonical data, generated output and accepted evidence. Start with read-only population and edge inventory; preserve legacy edges, do not infer unsupported joins, and produce an append-only disposition register plus deterministic integrity assertions. Only propose canonical mutations after a separate evidence-backed change plan and owner approval.

## Session identifiers
- Session: 392.
- Starting branch: `senior/b2g90-product-surface-inventory-2026-12-09`.
- Starting observed SHA: `000f3a016f0599a5679066a8db2981ac8405cf63`.
- B2G-9.0 artifacts/report: PR #27.
- No end SHA is asserted in this report's source text; the final documentation and next-workstream commits are verified from GitHub after publication.
