# Apexia Jobs — Senior Session 435

**Date:** 2026-12-09  
**Task:** Recover B2G-8 continuity, reconcile its accepted sub-milestones and identify the remaining overall closeout gate.  
**Role:** Sole Senior — project controller, architect and reviewer  
**Repository:** `eduapexia-hub/apexia`  
**Starting branch:** `senior/b2g86-performance-regression-2026-12-09`  
**Starting SHA:** `f7618aaa23b173eaeb0aae66649598f7d5bea96c`  
**Relay branch:** `senior/b2g8-relay-recovery-2026-12-09` (created from the exact starting SHA)

## 1. Owner instruction and boundaries

The owner requested seamless continuation and comprehensive closure of B2G-8, with B2-F G-11 remaining deferred. The owner also clarified that repository KPS means **Krishi Prayukti Sahayak**, not the separate WBPRB KPS examination.

This session is limited to B2G-8 recovery and project-control reconciliation. The KPS clarification belongs to the separate B2G-9.1 evidence stream; no KPS canonical data or authority relationship was changed here. B2G-9.1 work was not continued or merged into this B2G-8 task.

Existing owner decisions remain binding. In particular, D-B2G-027 accepted only the B2G-8.3 fail-closed safety interlock and explicitly left offline-cache delivery incomplete. It prohibited enabling Cache Storage reads/writes under that decision. A broad request to continue development does not silently supersede that precise security boundary.

## 2. Repository and PR recovery

Verified repository `eduapexia-hub/apexia`, private visibility, default branch `main`, and read/write permission. The active B2G-8 history is the stacked PR sequence:

| PR | Workstream | Verified head | State |
|---|---|---|---|
| #24 | B2G-8.4 | `255d09780ff285404044be582b65e4f28a2d97c4` | OPEN / DRAFT / UNMERGED |
| #25 | B2G-8.5 | `badd9691833b36ccfe4c27ba1604201e906150b7` | OPEN / DRAFT / UNMERGED |
| #26 | B2G-8.6 | `f7618aaa23b173eaeb0aae66649598f7d5bea96c` | OPEN / DRAFT / UNMERGED |

Exact tested candidates and post-test comparisons:

- 8.4: `0da1fcec95907fe0451d845418fc079e70007aa2`; Actions run [48151872322](https://github.com/eduapexia-hub/apexia/actions/runs/48151872322) SUCCESS. PR #24 head is 10 commits ahead; compare confirms all intervening changes are project-control/session-report documentation only.
- 8.5: `fc3ebf9f5d02fb1183b09a132d37853ae0ecf319`; Actions run [48232456888](https://github.com/eduapexia-hub/apexia/actions/runs/48232456888) SUCCESS. PR #25 head is 31 commits ahead; compare confirms documentation/control-only changes.
- 8.6: `7b0470bccd369ee39c94a87cedd1973391d5e787`; Actions run [48237461428](https://github.com/eduapexia-hub/apexia/actions/runs/48237461428) SUCCESS, 14/14 workflow steps. PR #26 head is 32 commits ahead; compare confirms documentation/control-only changes.

The exact 8.6 run reports 62/62 explicit tests: 8.3 safety 6/6, 8.4 network UX 28/28, AdminEditors 16/16, 8.5 source 10/10, plus two audit fixtures. Static artifact audit: 2,024 generated HTML files, 67 JS chunks, one CSS file, zero missing local JS/CSS references. Admin JS remains a disclosed size warning: 1,911,989 raw / 773,993 gzip / 692,283 Brotli bytes.

## 3. Reconciled B2G-8 status

| Sub-milestone | Verified disposition |
|---|---|
| 8.0 | COMPLETE WITH QUALIFICATIONS — source inventory; 37 route/page entry points inventoried |
| 8.1 | COMPLETE WITH QUALIFICATIONS — owner-authorised offline/freshness contract; no implementation authority by itself |
| 8.2 | DESIGN BASELINE COMPLETE WITH QUALIFICATIONS — trust/key custody and numeric byte budgets remain open |
| 8.3 | Safety interlock CLOSED WITH QUALIFICATIONS under D-B2G-027; **offline-cache product delivery NOT COMPLETE / NOT SEALED** |
| 8.4 | SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-028 |
| 8.5 | SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-029 |
| 8.6 | SEALED WITH QUALIFICATIONS — OWNER ACCEPTED under D-B2G-030 |

### Decisive remaining gate: B2G-8.3 offline-cache delivery

The 8.1 contract defines a limited public-content offline capability with explicit freshness/privacy rules. The 8.2 design requires deny-by-default admission, trusted release metadata, per-resource SHA-256/size/schema/identity/freshness validation, staged snapshot commit, quota recovery, previous-known-good retention and multi-tab-safe update/rollback.

The 8.3 implementation deliberately removed the unsafe broad same-origin fetch cache. The current worker is network-only: no fetch interception and no Cache Storage content reads/writes. It deletes only the exact audited legacy namespace after activation and retains push/deep-link handling. This is a safe containment posture, not delivery of offline lessons/tests/bank data.

Open 8.3 feature gates remain:
1. A zero-cost release-manifest trust root and explicit authenticity/compromise limits; key custody is unresolved.
2. Exact semantic allowlist and deterministic release-wide manifest/snapshot binding.
3. Measured compressed transfer, decoded payload and supported-device storage budgets.
4. Per-class response/schema/identity/freshness/integrity validation.
5. Staged namespace, complete-snapshot marker, active pointer, interruption/quota recovery and previous-known-good rollback.
6. Positive and negative tests for every permitted and excluded resource class.
7. Supported-browser/Android Cache Storage, offline, update, multi-tab and rollback validation.
8. Full exact-SHA build/regression, accessibility/performance and independent review, followed by owner acceptance.

No resource is currently admitted to Cache Storage. No signing key, secret, paid service, new endpoint or production integration has been created or approved.

## 4. Why B2G-8 cannot yet be sealed

D-B2G-027 expressly accepts only the safety interlock and states that the offline-cache feature remains incomplete. D-B2G-030 closes 8.6 and releases the next product-track work; it expressly does **not** seal B2G-8 overall or enable Cache Storage reads/writes.

Therefore, marking B2G-8 overall sealed now would contradict the current owner-approved scope and acceptance record. The remaining decision is whether to:
- continue the intended offline-cache feature under a separately approved, zero-cost trust/budget/security implementation plan; or
- explicitly change B2G-8's product scope to a network-only installable PWA and defer offline content caching as a later feature.

Neither alternative is adopted by this session. No new owner decision or acceptance waiver is recorded.

## 5. Control-record findings

The B2G-8 work register had stale/incomplete entries: the overall B2G-8 row still said PLANNED / NOT STARTED; several 8.4 and 8.5 implementation rows still displayed pre-acceptance states; and there was no 8.6 acceptance row. This session reconciles those records with D-B2G-028/029/030 and adds a distinct open 8.3 cache-delivery work item. Historical task rows remain present; their current disposition is marked as superseded by the owner-accepted qualified seals.

The project-control centre and session archive are updated on the isolated relay branch. No changes are made to application code, tests, workflows, canonical data, PDFs, database, auth/RLS, secrets, production, deployment or billing.

## 6. Tests and limitations

This was a read-only GitHub/repository recovery and control-record session. No local checkout, Node test, TypeScript check, production build, browser/device run, offline simulation, live API fault injection or Actions dispatch was performed. Previously cited Actions runs are independently checked against their exact candidate SHAs and remain scoped to those candidates.

No independent second-person review is claimed. Physical Android/browser, rendered accessibility, no-JS, fresh CWV/HTTP, storage, worker lifecycle, push/deep-link and other manual qualifications remain NOT RUN as recorded in D-B2G-029/030.

## 7. Next action and owner decision required

Before enabling any Cache Storage content reads/writes, obtain a separate explicit owner decision on the 8.3 continuation and its zero-cost trust/key-custody approach. Until then, preserve the network-only worker and do not admit resources.

Once the owner selects the intended product scope, continue with a bounded 8.3 trust-root and resource-budget design review, then implementation only after the exact allowlist, validation, staged-commit, rollback and test contracts are accepted.

B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED. M6 remains ineligible. No PR merge or production deployment is implied.


## 8. Publication addendum

The B2G-8 work register has now been reconciled: the overall row is IN PROGRESS with the 8.3 offline-cache feature explicitly open; historical 8.4/8.5 task rows are marked superseded by D-B2G-028/D-B2G-029; 8.0, 8.1, 8.5 owner acceptance, 8.6 owner acceptance and the 8.3 cache-delivery continuation are individually registered. The archive README and project-control records are updated and verified on this relay branch.

**End-of-work control checkpoint:** `6bd9265b072ea9e754d46943b5655c0ac39405e2` (the work-register reconciliation commit; the subsequent report publication amendment is documentation-only).
