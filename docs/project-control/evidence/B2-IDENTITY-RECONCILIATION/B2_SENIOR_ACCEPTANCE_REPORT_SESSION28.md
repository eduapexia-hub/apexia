# B2 Senior Acceptance Report — Session 28 Final Closeout Disposition

**Date:** 2026-11-27 (Asia/Kolkata)  
**Authority:** Owner-authorised senior-only B2 continuation  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/m5-b2-identity-reconciliation-2026-11-27  
**Starting HEAD:** 06ed8369fb1e853208bf752b20f061204b8e32f0  
**PR:** #10 — open, draft, unmerged  
**Scope:** B2 only; B3 not started; M6 remains closed

## Executive disposition

Session 28 closeout work is complete to the extent supported by accessible evidence. The independent data-integrity audit passes for the 20 reviewed CSV registers (1,756 data rows), and the final control/evidence package has been prepared.

**Formal B2 milestone acceptance is WITHHELD. B2 remains IN_PROGRESS / NOT ACCEPTED.**

This is not a cosmetic status. The original 13-family + 2-listing dispute identifiers and definitions remain unrecovered; the 268 canonical records are structurally accounted for but not independently adjudicated for legal identity; multiple hosts, routes, aliases and reader-family relationships remain unresolved or only partially verified. No owner-approved waiver or accepted exception has been issued. Closing B2 or opening B3 would overstate the evidence.

## Scope and safety boundary

- Senior-only execution; no junior agents, assignments, submissions or reviews.
- Existing B2 branch and prior work preserved; no restart or replacement dataset.
- No changes to canonical authorities, host/source URLs, recruitment roles, aliases, family assignments, exam/syllabus records, application/readers, database/schema/migrations, security, Cloudflare configuration, deployment or production.
- No PR merge. PR #10 remains open and draft.
- No B3/M6 activity.

## Independently verified population and CSV integrity

Twenty B2 CSV registers were retrieved from the branch and parsed with a quote-aware CSV parser. Total data rows: **1,756**. Each register matched its expected row count; row widths were consistent; the designated keys were nonblank and unique; zero duplicate keys were detected. The executed audit had **zero failures**. This was an independent JavaScript-based audit in the connected tool environment. The Python validator added for future local reproduction is **not claimed to have been executed locally**.

### Field-level comparisons

| Comparison | Result |
|---|---:|
| Historical 214 host matches | 214/214 |
| Historical 214 name matches | 214/214 |
| Historical normalized entry/source URL matches | 214/214 |
| Historical status matches | 214/214 |
| Historical public-label matches | 207/214 |
| Independent P4 host matches | 145/145 |
| M5 assignment slug matches | 62/62 |
| M5 assignment host matches | 62/62 |
| M5 assignment name matches | 62/62 |
| Route register/status matches | 44/44 |

### Discrepancy and route populations

- 70 discrepancy rows partition exactly into **19 parser/family literal differences + 44 listing-route literal differences + 7 public-label differences**.
- Independent route normalization outcome is **36 normalized-different, 1 normalized-equivalent, 7 no-current-route**. The earlier Session 24 count of 43 normalized-different is superseded.
- The 50 hostless rows partition into **28 university-directory host candidates + 20 B1 candidate-name associations + 2 without either mapping**. These are candidates/relationships, not canonical host promotions.
- The 145-host P4 population comprises 62 LIST-PARSEABLE assignments and 83 other readiness states: 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER.
- The 268 canonical records comprise 214 historic corpus and 54 non-corpus rows (40 named-no-URL, 14 research-added). Structural reconciliation does not independently prove legal identity, current host ownership or route ownership.
- The 54 non-corpus audit remains separate from the canonical 214 historic population; candidate URL leads are not treated as verified hosts.

## Candidate, alias and route disposition

- B1 matching: 46 unique matched candidate IDs / 51 canonical associations; five candidates are multi-mapped. The separate unmatched populations remain 186 primary and 44 secondary observations.
- Alias review: 24 evidence groups; B2 confidence is 19 HIGH / 4 MEDIUM / 1 LOW. Confidence is not an identity proof; lower-confidence relationships remain unresolved.
- University recruitment-route register: 28 rows, updated after Session 27 rechecks; 16 direct-route verified (one host-qualified), 2 partial, 9 open and 1 integrity concern.
- Shared municipal route register: 22 records (21 Development Authorities plus Chandannagore Municipal Corporation). Thirteen Development Authorities appear in the specific 2026 Advertisement No. 02; the remaining eight are not in that advertisement. This is not an exhaustive vacancy or individual-host claim.
- Public-label adjudication: 7 rows — 4 VERIFIED, 2 PARTIALLY_VERIFIED, 1 UNVERIFIED. The unresolved cases remain qualified.
- WBBPE extra-host recheck: the migration notice names wbbpe.org and wbbprimaryeducation.org; wbbeprimary.org and wbbprimary.org were observed but lack first-party linkage/ownership/recruitment proof. They remain unverified candidates, not official hosts or an allegation of fraud.
- Howrah: current myhmc.in recruitment/notice evidence is supported by official district links and an HMC-issued corrigendum; the hmcgov.in lifecycle/redirect remains unverified.

## Material conflicts preserved

### Conflict 001 — MAKAUT / Murshidabad University
Evidence supports a high-confidence host/identity mismatch candidate: msduniv.ac.in is associated with Murshidabad University, while MAKAUT has its distinct official host makautwb.ac.in. The canonical row and M5-FA-023 assignment remain unchanged. A reversible adjudication is documented, but direct current lifecycle recapture and approved canonical correction remain outstanding.

### Conflict 002 — WBMSC acronym collision
The West Bengal Municipal Service Commission, West Bengal Medical Services Corporation Ltd and West Bengal Madrasah Service Commission are three distinct bodies. The shared municipal statutory/recruitment-route evidence is preserved. Do not merge or assign Municipal Service Commission routes to wbmsc.com or wbmsc.gov.in. Direct capture and alias relationship checks for the Commission’s primary site remain qualified.

## Historical 13 + 2 recovery

A bounded recovery search was repeated across the current B2 evidence package, earlier B2 branch materials, relevant project-control/session records, audit dossier material and Library search results. The preserved historical 214-row parser register and recovery handoff are available. **The exact original identifiers, row definitions and source artifacts for the separate 13-family + 2-listing adjudication population were not recovered.**

They remain a distinct blocked population. They must not be equated to the 19 family differences or the 44 route differences. No replacement list, guessed IDs or inferred adjudications were created.

## Residual exceptions / uncertainties

The residual register at B2_RESIDUAL_UNCERTAINTY_AND_PROPOSED_EXCEPTION_REGISTER.csv contains outstanding identity, host, route, taxonomy, historical-source, alias, candidate, reader/runtime and acceptance limitations, with statuses and required action. No proposed exception is marked owner-accepted. The report intentionally retains OPEN, PARTIALLY_VERIFIED, BLOCKED and NOT_ADJUDICATED dispositions.

## Validation and limitations

- Executed: independent quote-aware parsing and shape/key audit of 20 CSVs; expected row counts, widths and key uniqueness; specified cross-register comparisons and status partitions. Result: PASS, 0 failures.
- Added: validate_b2_final_integrity.py, a standard-library Python reproduction script for checkout execution. It was not executed in this environment.
- Not executed: repository-local Python validator, CI, application build, reader runtime, live pagination/archive completeness tests, deployment preview, production checks or the complete M5 regression suite on this final candidate SHA.
- Earlier 211-test result belongs to an older SHA and is not evidence for this B2 closeout.
- Source accessibility and capture limitations are not converted into negative recruitment findings.

## Gate verdict and B3 boundary

- B2: **IN_PROGRESS / NOT ACCEPTED** — closeout documentation and independent CSV audit completed, but evidence obligations remain blocked/open.
- G-02 / CF-M5-07: **FAIL / OPEN**.
- M5: **NOT ACCEPTED**.
- B3: **ENTRY NOT AUTHORISED / NOT READY**.
- M6: **CLOSED**.

### Minimum evidence required before reconsidering B2 acceptance

1. Recover the original 13-family + 2-listing dispute IDs/definitions and their source artifacts, or obtain a separate owner-approved scope/exception decision. No waiver is presumed.
2. Complete row-level legal identity, host, official source and recruitment-route adjudication for the relevant unresolved records.
3. Resolve or explicitly owner-disposition high-risk conflicts, including M5-FA-023 and alias/shared-host cases.
4. Complete evidence-backed family/reader dispositions without conflating historical parser, P4 platform and operational reader taxonomies.
5. Run the required repository-local validation and relevant full tests/build against the exact final candidate SHA.
6. Have the owner review the residual register and make any formal milestone acceptance/exception decision.

**Senior recommendation:** preserve this branch and the evidence package; do not merge or promote canonical values from this closeout. B2 acceptance and B3 entry remain blocked until the above evidence and owner decision are satisfied.
