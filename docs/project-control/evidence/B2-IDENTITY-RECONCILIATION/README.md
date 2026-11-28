> **HISTORICAL PREDECESSOR — DO NOT CONTINUE DEVELOPMENT HERE**  
> This branch is retained as the original 2026-11-27 B2 evidence checkpoint for provenance and recovery only. The sole active B2 development branch is [`senior/m5-b2-identity-reconciliation-2026-11-27`](https://github.com/eduapexia-hub/apexia/tree/senior/m5-b2-identity-reconciliation-2026-11-27), and its sole active integration request is [PR #10](https://github.com/eduapexia-hub/apexia/pull/10). Do not push new work here or merge this branch wholesale. See `docs/project-control/BRANCH_AUTHORITY.md` on the active branch for the authoritative branch map.  
>
# B2 — Identity / host / route reconciliation (senior continuation)

**Workstream:** M5 / R2 / B2  
**Owner:** Senior only (no junior tasks)  
**Date:** 27 November 2026 (Asia/Kolkata)  
**Development base:** `jobs/m5-primary-recovery`  
**Working branch:** `senior/b2-identity-reconciliation-2026-11-27`  
**Canonical data boundary:** Evidence and adjudication records only; no canonical JSON, source-family, route, application, database or production changes in this checkpoint.

## Status

**B2 is IN PROGRESS. This package is a validated reconciliation checkpoint, not B2 completion or M5 acceptance.**

## Population reconciliation

| Population | Count | What it means | What it does not mean |
|---|---:|---|---|
| Current authority catalogue | 268 | 268 unique current authority slugs | Not a fully verified legal-entity/host/recruiter universe |
| Historical corpus baseline | 214 | 214 recovered corpus-origin rows | Historical parser value is not an operational reader |
| Current non-corpus rows | 54 (40 named-no-URL + 14 research-added) | Separate catalogue provenance | Not 54 verified official websites |
| P4 readiness snapshot | 145 | Historical host readiness register | Not a current reachability snapshot |
| P4 LIST-PARSEABLE | 62 | 62 hosts in the P4 parseable bucket | Not proven reader correctness |
| M5 assignments | 62 | Reconstructed P4-derived assignment set | Not an approved/recovered full 214-row reader crosswalk |
| B1 primary candidate observations | 232 | Official-index candidate register | Not 232 unique new authorities |
| B1 primary unmatched | 186 | No exact/curated alias match in first pass | Not 186 confirmed new legal entities |
| B1 secondary unmatched | 44 | Unmatched IGOD observations | Not 44 additional unique sites |

## Results independently reproduced from current repository files

1. **268/268 authority slugs are unique.** The current file has 218 non-empty host values and 50 hostless rows; the 218 host values are unique in this snapshot. There are 267 distinct normalized display names, including one duplicated name group: two WBBPE legacy-domain records.
2. **214/214 historical corpus records reconcile** by slug, host, normalized name, entry/source URL (empty and null treated equivalently), and status. This reproduces the prior senior claim; the original generator was not replayed here. The recovered 214 parser distribution remains historical metadata: custom 101, NIC 91, S3WaaS 22.
3. **62/62 M5 assignment rows match** a current canonical row by slug, host and name. This is internal concordance—not independent official identity verification. The 62 are also all in the 145-host P4 LIST-PARSEABLE subset. All 62 P4 LIST-PARSEABLE hosts have later M5 assignments. The other 83 of the 145 P4 hosts are in the other historical readiness states (21 LIST-NOT-FOUND, 16 NEEDS-BROWSER, 46 NO-ANSWER-HERE); they do not have assignments in the 62-row register.
4. **46/232 primary candidate observations** are crosswalked to existing authorities (31 exact normalized-name, 15 curated alias); **186 remain open**. The 105 secondary IGOD observations are separately classified as 31 exact catalogue, 25 duplicates of primary candidates, 5 earlier university evidence duplicates, and 44 unmatched. Do not add these populations together.
5. **Seven historical/current public-label differences** and **19 literal historical-parser/M5-family label differences** have separate row-level CSVs. The 19 taxonomy differences are not the same denominator as the older 13 family + 2 listing disputes.

## Row-level artifacts

- `B2_268_AUTHORITY_IDENTITY_CROSSWALK.csv` — one row for every current canonical authority; links historical baseline, P4 host observation, M5 assignment and matched B1 candidates where available.
- `B2_214_HISTORICAL_VALIDATION.csv` — exact 214-row comparison of recovered historical fields to current corpus.
- `B2_62_ASSIGNMENT_AUDIT.csv` — 62-row assignment/canonical/P4 cross-check; preserves family, listing, capture, status and identity result separately.
- `B2_186_UNRESOLVED_CANDIDATES.csv` — 186 primary candidate observations carried forward without promotion.
- `B2_7_PUBLIC_LABEL_DIFFERENCES.csv` — seven historical/current public-label conflicts.
- `B2_19_FAMILY_LABEL_DIFFERENCES.csv` — 19 literal parser-family label differences, without automatic taxonomy conversion.
- `CONFLICT_REGISTER.csv` — conflict-level dispositions, severity, evidence and next actions.

## Evidence and decision boundaries

- **High-priority M5-FA-023 identity conflict:** first-party evidence strongly supports `msduniv.ac.in` as Murshidabad University, not MAKAUT. MAKAUT's first-party domain is `makautwb.ac.in`. Recommended identity mapping is Murshidabad University → `msduniv.ac.in` and MAKAUT → `makautwb.ac.in`; canonical edits/re-key/alias decisions are not applied in this checkpoint. Official evidence: [Murshidabad University notice (2024)](https://msduniv.ac.in/Pdf/Admission/Important%20Dates2.pdf), [Murshidabad University exam regulations (2024)](https://msduniv.ac.in/Pdf/Regulations/MU%20Exam%20Regulations_2024.pdf), [MAKAUT first-party site](https://makautwb.ac.in/), [MAKAUT career page](https://makautwb.ac.in/page.php?id=211).
- **Seven label differences:** preserve historical and current values. A legacy host must not be labelled Official solely because the current JSON says so.
- **19 parser-family differences:** historic parser labels, observed platform families and operational reader dispositions are distinct layers. Do not automatically translate between them.
- **13 family + 2 listing disputes:** previously recorded as unresolved; exact row IDs/definitions were not located in the project-control/evidence paths inspected during this checkpoint. They remain open pending recovery of the original dispute list.
- **Aliases/shared hosts/non-merges:** carry forward the B1.5 24-group register. The register is strong first-pass evidence; route/redirect details for all groups are not re-fetched in this checkpoint. Confirmed non-merges include the WBMSC acronym collision, parent shared host `wb.gov.in`, and ApplyThruNet vendor/applicant portals. Keep legal entities separate.
- **186 + 44 unmatched candidates:** remain B1 carry-forward observations; B2 does not convert them into canonical authorities.

## Validation performed

- CSV/JSON row parsing and field-shape checks in the connected GitHub data processing session.
- 268 rows / 268 unique slugs.
- 214 historical rows / 214 unique slugs; 214/214 key-field concordance.
- 62 assignments / 62 unique IDs; 62/62 slug-host-name concordance.
- 145 P4 table rows parsed; 62/62 assignment hosts found in P4 parseable table.
- 186 unresolved primary candidate rows; 232 total primary candidate rows.
- 7 public-label differences; 19 literal family-label differences.
- No app test suite, build, live-reader, pagination, database, deployment or production test was run. This is a documentation/data reconciliation checkpoint.

## Next senior-only work

1. Recover the exact 13 family / 2 listing dispute IDs and original definitions.
2. Review all 24 alias/shared-host/non-merge groups against available first-party evidence, prioritising unresolved redirects/host ownership and identity collisions.
3. Adjudicate the seven public labels with dated first-party host lifecycle evidence and proposed reversible decisions.
4. Resolve the MAKAUT/Murshidabad canonical identity/alias route plan, then determine whether canonical data correction is permitted after B2 evidence is complete.
5. Continue a high-risk-first identity and host/route review for non-corpus rows; keep hostless records and B1 unmatched candidates visible.
6. Independently revalidate final row-level dispositions and update project-control records. B3 must not start.


## Additional B2 adjudication — M5-FA-023 and public-label lifecycle

- `CONFLICT-001-ADJUDICATION.md` contains the high-confidence MAKAUT/Murshidabad identity decision, official domain evidence and proposed reversible canonical/route correction. `msduniv.ac.in` is Murshidabad University; MAKAUT is `makautwb.ac.in`; the recruitment notice route candidate on Murshidabad is `General-notice.aspx`, not the current assignment's `Results-notice.aspx`. Canonical changes remain unapplied.
- `B2_7_PUBLIC_LABEL_ADJUDICATION.csv` adjudicates the seven historical/current label differences against first-party evidence. It confirms WBPSC migration and WBBPE discontinuation for `wbbpe.org` and `wbbprimaryeducation.org`; it does **not** extend the WBBPE notice to the similar-but-different `wbbeprimary.org` host. WBSSC's current official site still references the old host for a specific 2nd SLST(AT) 2025 cycle. `wbmsc.com` is confirmed a current official Madrasah Service Commission site. `hmcgov.in` is likely legacy, but formal migration proof remains absent; district-government pages now point to `myhmc.in`.
- `B2_24_ALIAS_HOST_REVIEW.csv` is the row-level senior disposition for all 24 alias/shared-host/non-merge groups. It carries forward the first-party evidence in B1.5; this checkpoint does not claim 24 fresh live fetches. Medium/low confidence groups remain open.


### Additional row-level reviews

- `B2_145_P4_HOST_RECONCILIATION.csv` maps all 145 unique P4 hosts to a current canonical host/slug/name and records the later M5 assignment when present. Validation: 145/145 hosts map to canonical rows; 62/62 parseable hosts map to assignments; 83/145 are non-parseable states.
- `B2_DUPLICATE_NAME_GROUPS.csv` isolates the one exact duplicate display-name group (two WBBPE legacy host rows). Identity group recognition does not permit dropping host-level records or their history.
- `B2_24_ALIAS_HOST_REVIEW.csv` provides the row-by-row B2 synthesis of the 24 alias/shared-host/non-merge groups: 18 high-confidence relationship dispositions, five medium-confidence candidates and one low-confidence alternate. Several host ownership/redirect checks remain open; no canonical merges were applied.
