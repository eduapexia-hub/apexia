# Senior Session539 — M5 O2 WordPress source-field and URL coverage

**Date:** 17 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R7-O2-WORDPRESS-ROW-SOURCE-PROVENANCE-539`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / [PR #35](https://github.com/eduapexia-hub/apexia/pull/35) (OPEN / DRAFT / UNMERGED)  
**PR base:** PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Starting PR HEAD:** `806900f9d028f9b26bfa0ad5bc1c7595d29511a9`  
**Test-only commit / exact tested HEAD:** `dc56035406227201e4eef6f051dcff9f25e2267e`  
**Integrated Actions run:** [49911766397](https://github.com/eduapexia-hub/apexia/actions/runs/49911766397)

## Takeover and baseline

The repository-root `ApexJobMasterGPT.md` v3.20 was followed; the Library mirror is v3.0 and is not authoritative. Session538, current-state, acceptance and O1–O7 evidence-map records were reused. PR #35 was re-fetched before editing and retained its existing PR #32 base.

This is a bounded offline O2 evidence task. Existing source-capture, profile and fixture baselines were reused. No new source, host, route, family identity, or denominator was introduced.

## Frozen scope and change

Added one source-bound regression to `app/jobs/_tests/m5/test_wp_html.py`. It exercises the four already verified HTML profiles using their existing pinned capture fixtures:

| Existing profile | Captured rows tested |
|---|---:|
| SCERTWB | 8 |
| WBTIDCL | 4 |
| West Bengal State Warehousing Corporation | 26 |
| Calcutta Tramways | 1 |
| **Total** | **39** |

For every returned item, the regression checks nonempty `source_url`, correct `listing_url`, a profile-allowed source origin, the expected `ITEMS` result and captured item count, plus the top-level title/description/date values against retained parser source fields. It preserves publication-date labels separately from application start/end dates, checks WBTIDCL's source start/end labels including invalid/reversed values, and keeps CTC start/end fields null where the capture has no such dates.

**Evidence-quality qualification:** the all-row loop is a parser/source-field consistency regression over pinned captures. It compares top-level result values with the same parser's retained source-field representation; it is not an independent second parser or independently adjudicated ground-truth corpus. Existing fixture hashes and selected literal assertions remain in place. No new classifier labels were created.

The commit changes exactly one file: `app/jobs/_tests/m5/test_wp_html.py`. No reader, profile, source capture, fixture, canonical host assignment, workflow, database or runtime code changed.

## Exact-candidate validation

The pull_request event run [49911766397](https://github.com/eduapexia-hub/apexia/actions/runs/49911766397) is associated with exact `head_sha=dc56035406227201e4eef6f051dcff9f25e2267e`, completed SUCCESS, **6/6 integrated jobs**:

| Integrated job | Result |
|---|---|
| M5 Python readers and offline contracts | PASS — 307 tests, 0 failures/errors |
| Read-only anonymous Data API | PASS |
| Mail lifecycle | PASS |
| Disposable PostgreSQL 17 migration/concurrency contract | PASS |
| B2G-7.3 network-disabled synthetic adapter tests | PASS |
| Web regression / TypeScript / production build / cross-package contracts | PASS |

The Python job log explicitly records `test_all_verified_wordpress_profiles_preserve_each_items_source_fields_and_url ... ok`. The run is exact-head automated evidence; it is not production, deployment, manual or privacy QA.

## O2 and M5 acceptance truth

**O2 remains PARTIAL / OPEN.** This adds row-complete source-field consistency checks for four existing WordPress profiles and 39 captured items. It does not prove full O2 across the reconstructed 62-assignment population, the 50 source dispositions still marked NOT_ASSESSED, other reader families, or every notice/description/date case. It does not independently validate the live site or currentness of historical content.

The other owner-adopted criterion positions are unchanged:
- **O1 PARTIAL / OPEN:** no real source-backed WordPress EMPTY listing added; family ITEMS/EMPTY denominator and CF-M5-11 remain incomplete.
- **O3 PARTIAL / OPEN:** independently adjudicated representative holdout and per-class precision/recall evidence remain absent.
- **O4 PASS only for frozen P4 state enumeration / structural join scope**, not live freshness or reader acceptance.
- **O5 PARTIAL / BLOCKED:** persistence and authoritative production schema/migration/recovery evidence remain unresolved; F9.3-010 remains a hard blocker for production DDL/ACL/RPC/migration activity.
- **O6 OPEN / NOT IMPLEMENTED:** WP-M5.7 browser/archive scope and historical-record contract remain undecided.
- **O7 AUTOMATED EXACT-CANDIDATE CI PASS:** run 49911766397, 6/6 on `dc56035406227201e4eef6f051dcff9f25e2267e`. Manual/device/deployed/privacy closeout remains NOT RUN / UNVERIFIED.

CF-M5-07 G0 remains OPEN; the historic 13 family + 2 listing identities were not inferred or substituted. F9.3-007 and F9.3-011 remain OPEN. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** Only the project owner may accept M5 and separately authorise M6.

## Non-actions and stop conditions

No new source request, live network acquisition, attachment/PDF fetch, source retry, profile promotion, canonical data/identity mutation, production DB/schema/ACL/RPC/migration, secret/credential/provider change, deployment, mail/push send, paid resource, workflow dispatch/retry, or PR lifecycle/stack operation occurred. PR #35 remains Draft and retains the exact PR #32 base.

## Next action for the incoming senior

Continue the frozen M5 queue from the recorded O1/O2/O3/O5/O6 residuals using existing approved evidence only. Do not repeat Sessions530/531/532/538, invent CF-M5-07 identities, fill source denominators with synthetic tests, or start WP-M5.7 / production persistence without their recorded prerequisites. Preserve this exact Actions evidence for `dc56035406227201e4eef6f051dcff9f25e2267e`; any later code/test/workflow input change requires fresh exact-head validation.

**Session disposition:** source-bound offline regression implemented; M5 Python suite PASS at exact SHA; integrated CI PASS 6/6; O2 remains PARTIAL / OPEN; M5 remains NOT ACCEPTED.
