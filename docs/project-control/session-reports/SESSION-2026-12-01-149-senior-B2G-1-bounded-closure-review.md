# Senior Session 149 — B2G-1 bounded closure review

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `e43ade77a64ff7690ba4001f7e6f6ef3e8f2c9c6`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Mode:** Read-only cross-gate review plus project-control reconciliation. No application, canonical-data, database, production, deployment, Actions, billing, secret or merge changes.

## 1. Owner direction and operating decision

Owner directed the senior to close B2G-1 efficiently in two or three bounded batches, avoid repeated searches, and make evidence-led decisions rather than loop. Previously completed source investigations are treated as bounded and will not be reopened absent new first-party evidence or a concrete contradiction.

The project operating prompt remains controlling: do not lower gates, invent evidence, or make shared-contract/canonical changes without the required owner approval. Therefore the correct decision is not to force a seal while mandatory high-risk gates remain open.

## 2. Exact-head validation — accepted evidence

Owner supplied complete Termux output after synchronising the clean checkout to exact branch HEAD `e43ade77a64ff7690ba4001f7e6f6ef3e8f2c9c6`.

- Exact SHA gate passed; branch fast-forwarded cleanly from `24f15e7e...` to `e43ade77...`.
- Node syntax checks passed for `static-csv.mjs`, `assert-b2g1-data-foundation.mjs` and `assert-b2g1-freshness.mjs`.
- `static-csv.mjs --check`: all five static CSV projections byte-identical (authorities, exams, posts, notices, registers).
- Focused freshness regression: `B2G-1 freshness semantics: PASS`.
- Full data-foundation validator: **18 checks passed, 6 warnings, 0 failures**.
- Regression fixtures, six relationship scans, JSON/CSV parity, vacancy CSV parity, exam internal lineage, post lineage and WB-DA identity/list matching passed as reported.

This is exact-HEAD local Termux evidence, not GitHub Actions/CI evidence. No workflow runs were returned for this SHA. No write mode was used.

## 3. Completed in this closure batch

1. **WB-DA 13-row evidence pointer:** owner-approved patch is present at canonical commit `8c1c9da0a856ff94e99f586588088660d4101bd0`; exact-HEAD validator confirms the former 13-null condition is resolved. Scope is identity/listing only; it does not prove current operation, powers, recruitment role, contacts, vacancies or a statewide denominator.
2. **Post source patch:** the approved 12-row `posts.json` / `posts.csv` source_url patch remains present and passes current projection parity. Do not reopen those rows without a concrete source contradiction.
3. **Freshness / exporter runtime:** exact-HEAD focused freshness test and read-only exporter check pass.
4. **F03 six PSC-linked records:** Session 136's bounded review remains the accepted research disposition. Do not repeat broad searches. MVI Technical 18/2024 remains separate from Non-Technical and null-preserving because detailed ad, scheme and actual occurrence are unverified.
5. **F07 evidence ledger:** 59 canonical edges reconcile one-to-one with zero key mismatches; ledger records evidence/uncertainty. It is an audit overlay, not approval of current roles.

## 4. Remaining mandatory gates — bounded disposition

| Gate | Current evidence | Decision |
|---|---|---|
| F03 exam source and consumer | 35/35 exam family source_url values null; CSV includes field; HTML renderer ignores it and hardcodes no-link text; composites span cycles/employers | **OPEN / HIGH.** Do not fill with authority homepages or single-cycle notices. Needs approved family-vs-cycle semantics, 35-row coverage ledger and conditional HTML consumer implementation/test. |
| F07 authority roles | 59/59 legacy edges still conducting; 22 bounded identity/cycle/alias dispositions and 22 first-party URLs; 37 rows still lack exact cycle/notice binding; renderer ignores role; validator enforces legacy authority-slug parity | **OPEN / HIGH.** Cannot safely patch role strings or delete edges. Needs owner-approved additive cycle/role contract, coordinated UI/validator/legacy crosswalk, exact 59-edge diff and rollback. |
| Remaining post provenance | 348 posts; 12 approved exact source pointers; 336 null. Among 27 internally untraced: 8 review-required, 1 candidate-only, 6 without external source records | **PARTIAL / OPEN.** Null is correct absent exact source/identity. No bulk URL substitution or title-based merges. |
| Vacancy/post relationships | 7 vacancies; zero applied vacancy_post edges; 12 candidate edges and 7 candidate post identities; two attachments unreadable; department conflicts | **OPEN.** Do not apply candidate links or create post identities from incomplete sources. |
| Department reconciliation | 238 post_department edges withheld/unreconciled; 50 department rows, 46 authority-category rows, 53 IGOD observations and 40 corpus blocks are distinct populations | **OPEN.** Keep department relations withheld. |
| Snapshot provenance | Relations export date 2026-11-22; NUMBERS generation timestamp 2026-11-21; no shared atomic snapshot manifest | **OPEN / PARTIAL.** Freshness UI distinguishes timestamps but cannot prove atomic pairing. |
| External consumers / trust | Repository-internal consumers documented; external/third-party consumers not inventoried; trust/evidence projection remains proposal-level | **OPEN.** Do not claim complete compatibility inventory or public trust contract. |
| Rollback / recovery | No approved end-to-end rollback/recovery drill for this data foundation change set | **OPEN.** Git history alone does not prove rollback readiness. |
| Cloudflare preview | PR comment reports Pages build failed for commit `e43ade7`; no successful preview evidence | **FAIL / OPEN.** No deployment or Cloudflare control change. Do not repeatedly retry builds or trigger paid/Actions workflows. |
| Independent review / owner acceptance | No independent senior acceptance evidence or owner acceptance record | **OPEN.** Required before B2G-1 seal. |

The six validator warnings remain visible and are not silently waived: WB-DA source/denominator qualification; six PSC-linked cycle/content review (bounded disposition recorded, MVI remains null); 59 authority-role semantics; 35 exam first-party source gaps; 336 post first-party source gaps with 12/8/1/6 triage; and zero vacancy-post links.

## 5. Why this cannot honestly be sealed yet

F03 and F07 are explicitly HIGH / OPEN and affect public-facing exam source links and authority attribution. Vacancy/post, department withholding and source provenance remain unresolved at the underlying evidence/identity level. The project prompt prohibits lowering gates and requires owner approval for contract changes or acceptance exceptions.

A defensible closeout in the next two rounds is possible only if the owner approves the narrow contract decisions and the implementation passes exact-SHA tests. If required first-party evidence does not exist or remains inaccessible, those records stay null/withheld and B2G-1 cannot be called sealed under current gates.

## 6. Next two bounded rounds

**Round 2 — one design/implementation batch**
- Prepare one consolidated 35-exam family-vs-cycle coverage ledger from already captured Sessions 93–147; no broad source hunting. Revisit only rows with missing or contradictory evidence pointers.
- Present a precise F03 proposal: family-scope-only meaning for existing scalar exams.source_url; cycle notices/schemes remain separately scoped; HTML link only when the family field is populated; null disclosure otherwise. Keep all 35 values null unless evidence supports family-wide scope.
- Prepare one F07 migration package from the 59-row ledger: role taxonomy, cycle/notice fields, alias/portal/employer/issuer/conductor distinctions, UI and validator changes, legacy crosswalk, exact diff and rollback. Do not apply until owner approves the shared contract.
- In parallel, reconcile project-control records to this exact HEAD and validation result; mark WB-DA and exact-head validation subtasks complete; index Sessions 148 and 149. Preserve historical reports.

**Round 3 — final exact-SHA gate**
- If owner approves F03/F07 contracts, implement the smallest coordinated patch on PR #15; run syntax, focused tests, full validator, five CSV parity checks and generated HTML assertions at exact candidate SHA.
- If first-party sources/attachments remain unavailable or a mandatory contract decision is declined, record the bounded unresolved set and issue a formal **NOT SEALED** closeout rather than another search loop.
- Obtain independent review and owner acceptance only after mandatory gates are evidenced. PR remains draft/unmerged; no deployment.

## 7. Safety and status

Strict zero-cost boundary preserved. No paid resources, Actions runs, production/Supabase/DB writes, secrets, Cloudflare configuration changes, deployment, merge or PR closure. No junior tasks were assigned or performed; sole-senior execution continues.

**Current verdict: B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.**  
**B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED.**

Next action: owner review of F03 family-source semantics and F07 additive cycle-role contract as one bounded approval checkpoint. Other already-audited evidence remains closed to repeated broad searches.
