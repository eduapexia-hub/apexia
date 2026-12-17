# Senior Session 516 — M5 R2 / R10 authority and reader-family structural reconciliation

**Date:** 16 December 2026  
**Work ID:** `M5-R2-R10-AUTHORITY-FAMILY-STRUCTURAL-JOIN-516`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-r10-current-head-reconciliation-2026-12-15`  
**Starting PR #35 HEAD:** `f5a6f6798116539b9b554a17dbf44d255c71cc95`  
**Parent PR #32 HEAD / PR #35 base:** `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**PR #35:** OPEN / DRAFT / UNMERGED. **PR #32:** OPEN / DRAFT / UNMERGED. PR #36 and #37 were left unchanged.

## 1. Purpose and frozen scope

Advance the user-directed owner-independent R10 family/authority reconciliation using only the repository snapshots and already-committed evidence. The task checks structural continuity among the historical 214-authority recovery, the current 268-row authority catalogue, the 145-row P4 readiness snapshot and the 62-row M5 family-assignment register.

This is a **source meta-check**, not source research, live-reader verification, formal identity/family adjudication, a canonical-data correction, an acceptance pass or M5 acceptance. No external URL was fetched, no capture was repeated, and no source or dataset contents were changed. The one-time five-URL acquisition authority used in Session506 remains exhausted; its DNS failures were not retried.

## 2. Starting state and reused exact evidence

The live branch ref and PR #35 metadata agreed at `f5a6f6798116539b9b554a17dbf44d255c71cc95`. PR #35 remained stacked on the exact PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #36 and #37 remained separate open draft branches; neither was modified.

The current tested application/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, with integrated Actions run [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS (6/6) and standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS, both attached only to that exact candidate. GitHub compare from `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` to starting HEAD `f5a6f6798116539b9b554a17dbf44d255c71cc95` is 41 commits ahead / 0 behind / 26 changed paths; every changed path is project-control or documentation. No application, test, fixture, schema, workflow or runtime path changed in that comparison.

Exact repository evidence blobs read for this meta-check:

| Evidence | Git blob SHA |
|---|---|
| `docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/authorities.json` (historical 214) | `91f5f60ccd178c09152a90f330538e9d2006ce29` |
| `public/data/jobs/authorities.json` (current 268) | `49b08381ec2af26409c3714860d9a094c4295b2d` |
| `docs/m5/evidence/register_source/P4_PARSE_READINESS.md` (P4 145) | `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f` |
| `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` (M5 62) | `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7` |

## 3. Method

- Historic and current authorities were joined on exact authority `slug`. For every common slug, host, name and role values were compared; public labels were compared separately.
- M5 assignment rows were joined to current authority rows on `authority_slug`; the corresponding host and authority name were compared with `host_normalized` and `authority_name`.
- The P4 readiness table was parsed by host. Its 62 `LIST-PARSEABLE` hosts were compared with the 62 M5 assignment hosts, and P4 family labels were compared with `family_p4`.
- To compare taxonomies without pretending labels are identical, P4 `custom-asp-jsp` / `custom-html` map to implementation `custom`; P4 `wordpress` maps to `wordpress-rest`; P4 `nic-portal` maps to `nic`; `s3waas` remains `s3waas`.
- Historical `parser` values were compared separately with the assignment's implementation `family`; for this comparison the historical `wordpress` parser label maps to `wordpress-rest`. This isolates legacy parser drift from the current P4-to-implementation mapping.

## 4. Structural results

### 4.1 Historical and current authority catalogues

- Historical recovery: **214 rows / 214 unique slugs**.
- Current authority catalogue: **268 rows / 268 unique slugs**.
- All **214/214 historical slugs** are present in the current catalogue; zero historical slugs are missing.
- **54 current-only slugs** have no matching historical slug in this comparison.
- Across the 214 common slugs, there are **zero host, name or role-value differences**.
- There are **7 public-label differences**; these are preserved, not adjudicated:

| Slug | Historical label | Current label |
|---|---|---|
| `wbpsc-gov-in` | Retired domain | Official |
| `wbbeprimary-org` | Retired domain | Official |
| `wbbpe-org` | Retired domain | Official |
| `wbbprimaryeducation-org` | Retired domain | Official |
| `old-westbengalssc-com` | Retired domain | Official |
| `wbmsc-com` | Successor named in notice | Official |
| `hmcgov-in` | Retired domain | Official |

The current catalogue has **50 records with no direct host value** and **218 distinct non-empty host values**. These are catalogue facts, not a reason to invent a host or collapse an authority into a website.

### 4.2 P4 population and M5 assignment join

The P4 readiness denominator remains **145**: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER.

The assignment overlay contains **62 rows**, 62 unique assignment IDs, 62 unique authority slugs and 62 unique normalized hosts. Results:

- P4 LIST-PARSEABLE host set ↔ M5 assignment host set: **62/62 exact membership; no missing or extra hosts**.
- P4 `family` ↔ assignment `family_p4`: **62/62 exact matches**.
- Assignment authority slug ↔ current 268 catalogue: **62/62 present**.
- Assignment host and authority name ↔ current catalogue record: **62/62 exact matches**.
- P4 family taxonomy ↔ current implementation family after the explicit mapping above: **62/62 matches**.

These joins prove the structural bridge between the recorded snapshots only. They do not prove that all authority assignments are semantically correct, that the source is recruitment-bearing, that every reader works, or that any profile is ready for Stage 1. Existing assignment counts remain 50 NOT_ASSESSED source dispositions and 58 UNRESOLVED profiles.

### 4.3 The 19 historic-parser / current-implementation-family differences

The separate legacy comparison reproduces **19 differences among the 62 assignment rows**. The exact affected IDs are:

`M5-FA-002, 006, 008, 011, 014, 015, 021, 022, 028, 032, 037, 041, 047, 048, 049, 051, 055, 060, 061`.

Existing committed evidence divides them as follows:

| Existing evidence disposition | Count | Rows |
|---|---:|---|
| VERIFIED_HTML_PROFILE (assignment reconciliation still open) | 4 | `006, 032, 037, 060` |
| Captured, but not an admitted reader profile (route-scope mismatch / archive-not-recruitment / review-pending) | 3 | `041, 049, 051` |
| ROBOTS_UNAVAILABLE; no route body or route hash | 1 | `002` |
| P4 readiness row only; source disposition NOT_ASSESSED | 11 | `008, 011, 014, 015, 021, 022, 028, 047, 048, 055, 061` |

The four profile-verified rows are not assignment-identity closures. The three capture-backed rows are not reader passes: WBGDRB's captured route is unrelated RRB content, WBLLROA is an archive/compendium rather than a recruitment feed, and WBMSC remains SOURCE_CAPTURED_REVIEW_PENDING with pagination unproven and zero Stage 1 cards. The blocked and P4-only rows remain unassessed. No family label or canonical row was changed.

### 4.4 Priority identity case retained

M5-FA-023 remains `NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN`. Sessions503–506 already documented first-party legal/institutional evidence associating `msduniv.ac.in` with Murshidabad University / Murshidabad Maharaja Krishnanath University, while the current canonical row still bears the old MAKAUT identity. The domain relationship to `murshidabaduniversity.ac.in` remains unproven, and the one-time raw-capture attempt failed at DNS before HTTP. This session made no repeat request and no canonical correction. Conflict001 / B2 / CF-M5-07 remain OPEN.

## 5. Acceptance and safety disposition

- This was a manually executed source meta-check against fetched repository file contents. **No repository test was added or run; no Actions workflow was dispatched.**
- The 41-commit compare to the tested candidate is documentation/control-only; existing exact-SHA CI evidence is reused only at `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
- R2/B2/CF-M5-07 remain OPEN. G-01 remains PARTIAL / FAIL FOR COMPLETENESS; G-02 remains FAIL / OPEN; G-03 remains FAIL; G-04 remains PARTIAL. O1 remains PARTIAL; O4 remains a bounded meta-check. No criterion was promoted to PASS.
- No authority JSON, assignment CSV, P4 readiness snapshot, reader, test, fixture, app source, schema, production record, secret, deployment, provider, billing or PR lifecycle state was changed.
- The disputed 27-post governance decision was not modified or reinterpreted.
- B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

## 6. Next bounded action

Continue a row-level evidence reconciliation of the 19 historic-parser differences, starting with the four existing verified-profile records and three capture-backed exclusions, while retaining assignment-reconciliation and route-scope qualifications. Keep the 11 P4-only rows NOT_ASSESSED; do not fetch sources or attachments outside a new, exact, policy-compliant finite approval. Handle the seven public-label changes as a separate comparison family. Do not edit M5-FA-023 or any canonical authority/family data until an evidence-backed, dated, reversible adjudication exists.

**Session closeout:** technical deliverable is the 214/268/145/62 structural bridge and the 19-row evidence-status split. It is not a seal of R2, B2, R7, B6, O1–O7 or M5. The next senior must fetch the live PR #35 branch head before editing.
