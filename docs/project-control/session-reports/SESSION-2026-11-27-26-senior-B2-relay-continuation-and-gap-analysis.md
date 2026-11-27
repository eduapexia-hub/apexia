# Apexia Jobs — Senior Session 26: B2 relay continuation and renewed gap analysis

- **Session ID:** 2026-11-27-26
- **Date/timezone:** 27 November 2026, Asia/Kolkata
- **Role:** Senior lead developer / B2 continuation
- **Owner authorization:** Continue B2 only, senior-only; do not start B3 or M6
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting SHA:** `dbd3f8a77a316353f723025e995c3627ddfe0041`
- **Existing PR:** #10 (open draft; evidence/control branch)
- **Scope:** Continue the previous Sessions 24–25 B2 work; preserve its baseline and evidence; independently investigate outstanding obligations.

## 1. Relay handover recovered
Read the Session Reports Archive README and reviewed the latest B2 Sessions 24 and 25 reports, current state, work register, master roadmap, evidence index, B2 evidence README, canonical-population reconciliation, family taxonomy report, discrepancy register, hostless reconciliation, unresolved 186 primary candidates, five multi-match dispositions, and alias-host review. Confirmed primary branch HEAD and PR #10 remain open draft; base development branch remains `jobs/m5-primary-recovery` at `271595d05963fc1414fd3edf3afd3d057475b30e`.

## 2. Confirmed prior work and population
- Canonical structural population: 268 records; 214 historic corpus + 54 non-corpus (40 named-no-URL + 14 research-added).
- Historic key-field reconciliation: 214/214.
- Non-corpus B0 audit reconciliation: 54/54.
- P4 readiness: 145 unique hosts (62 parseable/assignment; 83 other states); host reconciliation 145/145.
- M5 assignment crosswalk: 62/62 slug/host/name concordance.
- Literal family comparisons: historical parser/M5 43 exact + 19 differences; P4 platform/M5 reader 25 exact + 37 differences (not a defect count).
- Route recheck: 44/44 register agreement; 36 normalized-different, 1 equivalent, 7 unavailable.
- B1 candidate matching: 46 unique matched candidate IDs / 51 associations / 5 multi-match; 186 unmatched primary observations and 44 unmatched secondary observations are separate populations.
- Alias review: 24 rows, corrected B1 confidence 18 HIGH / 5 MEDIUM / 1 LOW; B2 19 HIGH / 4 MEDIUM / 1 LOW.
- Hostless crosswalk: 50 rows, 28 university directory hosts, 20 B1 candidate associations, 2 without either candidate mapping.
- Known high-priority conflict: MAKAUT/Murshidabad host mismatch; separate WBMSC acronym collision.

## 3. Renewed gap investigation
The exact historical 13-family + 2-listing adjudication IDs/definitions remain unrecovered from the files examined. Do not infer these are the 19 parser-family or 44 route-difference rows. Preserve these as distinct populations pending source recovery.

## 4. Guardrails
No canonical catalogue, assignment, reader/parser, app, DB/schema/migration, Cloudflare, or production changes. No junior agents/tasks. No B3 or M6. Only evidence, control, source-research and reproducible validation are in scope.

## 5. Session 26 actions and validation
- Re-read continuity/control/evidence documents and identified the exact primary B2 branch and existing PR.
- Confirmed current B2 evidence tree and key CSVs are present.
- Started renewed source recovery for the 13+2 dispute population.
- No tests or runtime application validation performed at this checkpoint; the work is research/control-focused.

## 6. Additional source recheck performed

Two hostless WB-REC records were rechecked using official-source indexed pages and direct-page inspection where available:
- **High Court / district judiciary route:** Calcutta High Court official district recruitment index and Purba Medinipur official district court page expose recruitment routes. The district-court page shows Recruitment, district employment notifications, and a district-specific application link; this supports a distributed judgeship route rather than a single generic apply portal. Direct High Court fetch timed out; direct district page was read. Candidate hosts/routes are documented without canonical promotion.
- **WBPHIDCL:** First-party indexed corporate/recruitment/news pages identify the domain and recruitment content including Advertisement 03/2025, application, written exam notice and admit card. Direct fetch timed out/HTTP 500; candidate host/route identified but direct capture remains open.
- Created `B2_HOSTLESS_TWO_ROUTE_SOURCE_RECHECK.csv` and updated the hostless 50-row crosswalk, B2 README, evidence index and current state. No canonical field was changed.


## 7. Next actions
1. Recover the original 13 family + 2 listing IDs/definitions from historical source files, if possible.
2. Triage unresolved identity/host/route records into evidence-backed statuses without promoting uncertain candidates.
3. Reconcile hostless university routes and shared municipal route scope without conflating directory, notice-publisher and employer roles.
4. Re-evaluate remaining multi-match/alias rows and route/family discrepancies; prioritize items with actionable first-party evidence.
5. Validate all evidence files and control records at the final B2 head, create final senior disposition and gate recommendation, and stop before B3.

**Status:** B2 remains IN_PROGRESS; this is a continuation checkpoint, not a closeout.
