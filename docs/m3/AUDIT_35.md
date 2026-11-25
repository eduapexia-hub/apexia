# M3 Source Audit — 35 examinations (Step 3)

As of 2026-11-19 (session date). **Correction (final-completion run):** this audit (Step 3) made NO network requests. It was generated from the existing corpus, `coverage.json`, `rules.json` and `RULE_GAPS.md`. Host results cited below come from the earlier Step 2 log and from two single attempts recorded on 2026-11-19 in the final-completion run (`old.westbengalssc.com` fetched; `wbhrb.in` failed). Machine record: `docs/m3/audit_35.json`. Carry-forward reasons are marked as such.

## Method and rules applied

- A **directory row is not an eligibility rule.** It is recorded as context only.
- A rule is applied only to the cycle its own source names. No rule is carried into a new cycle without an authoritative source for that cycle.
- An unreachable host is **NOT ACCESSIBLE**, not NOT PUBLISHED. NOT PUBLISHED needs an official source that was reachable and that states no detailed notice exists.
- A search snippet or third-party page is never evidence. `chc.formflix.org` (declared, no source URL) is excluded.
- Blocked hosts were not retried without new evidence.

## Distribution

| Classification | Count | Exams |
|---|---|---|
| VERIFIED | 0 | — |
| PARTIALLY VERIFIED | 4 | misc-services, slst, set, upper-primary-tet |
| CONFLICTING | 1 | prb-si |
| NOT PUBLISHED | 2 | audit-accounts, judicial-service |
| NOT ACCESSIBLE | 8 | excise-constable, hc-groupd, hrb-services, jail-warder, hc-clerical, hc-ldc, hc-steno, prb-constable |
| CANNOT BE DETERMINED | 20 | clerkship, coop-bank, municipal-mazdoor, fire-operator, municipal-fso, gp-ps, wssc-group-cd, icds-supervisor, municipal-ja, power-je, kps, mvi, wbmsc-services, power-oe, municipal-sae, sae-psc, food-si, primary-tet, wbcs, forest-service |

**VERIFIED: 0.** No exam has a fully verified, current-cycle eligibility rule. Four exams are partly verified, each for its own cycle or rule level.

## Per-exam accountability

| # | Exam | Classification | Authority (status) | Advertisement / reference | Cycle | Rule IDs | Missing | Conflict | Reason |
|---|---|---|---|---|---|---|---|---|---|
| 1 | clerkship | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and eligibility criteria | none | Corpus directory row is a general pattern, not a rule. No detailed notice for this exam has been retrieved from psc.wb.gov.in. |
| 2 | coop-bank | CANNOT BE DETERMINED | mscwb-org (active) | not identified | not identified | — | Detailed notification and criteria | none | MSCWB listing read; no detailed advertisement read for this exam. |
| 3 | municipal-mazdoor | CANNOT BE DETERMINED | mscwb-org (active) | not identified | not identified | — | Detailed notification and criteria | none | MSCWB listing read; no detailed advertisement read for this exam. |
| 4 | excise-constable | NOT ACCESSIBLE | prb-wb-gov-in (active) | not identified | not identified | — | All criteria (notice host blocked) | none | prb.wb.gov.in returned HTTP 500 and timeouts across attempts. The notice may exist; it could not be read. Not treated as unpublished. |
| 5 | fire-operator | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and criteria | none | PSC host reachable; no detailed notice for this exam has been read. |
| 6 | municipal-fso | CANNOT BE DETERMINED | mscwb-org (active) | not identified | not identified | — | Detailed notification and criteria | none | MSCWB listing read; no detailed advertisement read for this exam. |
| 7 | gp-ps | CANNOT BE DETERMINED | dlsasouth24pgns-org (active), wbslsa-bangla-gov-in (active) | not identified | not identified | — | Detailed notification, criteria and correct authority | none | Authority mapping needs review: the corpus maps this exam to legal-aid bodies (DLSA South 24 Parganas, WBSLSA). DLSA home page reached; it lists legal-aid engagement notices, none for this exam. WBSLSA HTTP 500. The mapping is recorded as is and flagged, not corrected. |
| 8 | wssc-group-cd | CANNOT BE DETERMINED | westbengalssc-com (active), old-westbengalssc-com (legacy) | not identified | not identified | — | Detailed notification and criteria | none | WBSSC home page reachable; no group-D detailed notice read. |
| 9 | hc-groupd | NOT ACCESSIBLE | chc-formflix-org (declared), calcuttahighcourt-gov-in (active) | not identified | not identified | — | All criteria (High Court host blocked) | none | calcuttahighcourt.gov.in blocked (HTTP 500 / timeouts; not retried). chc.formflix.org excluded: declared host, no source URL, not an official site. |
| 10 | hrb-services | NOT ACCESSIBLE | hrb-wb-gov-in (active), wbhrb-in (declared) | not identified | not identified | — | All criteria (HRB host blocked) | none | hrb.wb.gov.in HTTP 500 in Step 2. wbhrb.in attempted once on 2026-11-19 (fetch error, not retried). Carry-forward from Step 2 for hrb.wb.gov.in; wbhrb.in result recorded this run. |
| 11 | icds-supervisor | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and criteria | none | PSC host reachable; no detailed notice read for this exam. |
| 12 | jail-warder | NOT ACCESSIBLE | prb-wb-gov-in (active) | not identified | not identified | — | All criteria (PRB host blocked) | none | prb.wb.gov.in blocked; not an unpublished notice. |
| 13 | hc-clerical | NOT ACCESSIBLE | chc-formflix-org (declared), calcuttahighcourt-gov-in (active) | not identified | not identified | — | All criteria (High Court host blocked) | none | calcuttahighcourt.gov.in blocked. chc.formflix.org excluded (not official). |
| 14 | municipal-ja | CANNOT BE DETERMINED | mscwb-org (active) | not identified | not identified | — | Detailed notification and criteria | none | MSCWB listing read; no detailed advertisement read. |
| 15 | power-je | CANNOT BE DETERMINED | wberc-gov-in (active), wbsedcl-in (active) | not identified | not identified | — | Detailed notification and criteria | none | WBERC (wberc.gov.in) fetch failed in Step 2; not retried. WBSEDCL home page reached; no eligibility on it. Directory row is a general pattern only. |
| 16 | kps | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and criteria | none | PSC host reachable; no detailed notice read for this exam. |
| 17 | hc-ldc | NOT ACCESSIBLE | chc-formflix-org (declared), calcuttahighcourt-gov-in (active) | not identified | not identified | — | All criteria (High Court host blocked) | none | calcuttahighcourt.gov.in blocked. chc.formflix.org excluded. |
| 18 | misc-services | PARTIALLY VERIFIED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | Advt No. 13/2024, issued 20.05.2026 (Important Announcement 20.05.2026, Notification 1707-F(P2) 16.05.2026) | 2024 cycle; online application closed 09.06.2026 (closed on 19.11.2026) | elig.misc-services.age, elig.misc-services.age.amendment, elig.misc-services.qualification | Advertisement chunks 1–3 unread; original PDFs not retained (no SHA-256 for the advertisement); relaxation and category rules only partly transcribed; no current open cycle | none recorded | Degree, Bengali ability and age 20–44 as on 01.01.2024 read from the official advertisement and notice (fetch tool, text). Applies to the 2024 cycle only; not applied to any new cycle. |
| 19 | mvi | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and criteria | none | PSC host reachable; no detailed notice read. |
| 20 | wbmsc-services | CANNOT BE DETERMINED | mscwb-org (active) | not identified | not identified | — | Detailed notification and criteria | none | MSCWB listing read; no detailed advertisement read. |
| 21 | power-oe | CANNOT BE DETERMINED | wberc-gov-in (active), wbsedcl-in (active) | not identified | not identified | — | Detailed notification and criteria | none | WBERC fetch failed in Step 2; WBSEDCL home page reached; no eligibility on it. |
| 22 | slst | PARTIALLY VERIFIED | westbengalssc-com (active), old-westbengalssc-com (legacy) | WBSSC Recruitment Rules 2025 (Kolkata Gazette Extraordinary, 29.05.2025), Rule 3(iv), Schedules I-A and I-B. Retained with SHA-256 (93c4c0b3…) | Rule-level; no cycle advertisement retrieved | elig.slst.age, elig.slst.qualification.ix_x, elig.slst.qualification.xi_xii | Cycle advertisement (to fix the age reference year); XI–XII qualification defers to NCTE, which the rule does not restate | XI–XII qualification: CONFLICTING/undetermined (NCTE reference only) | IX–X qualification and age 21–40 read from retained rules text. Rule-level source only; applicability to a specific cycle is not established. |
| 23 | set | PARTIALLY VERIFIED | wbcsc-org-in (active) | Advertisement No. 27/SET, 01.08.2025. Retained with SHA-256 (fcfe2c4a…) | 27th SET; test 14.12.2025 (past). No 2026 cycle read | elig.set.qualification, elig.set.age | Current-cycle advertisement; recruitment age not stated in the advertisement (SET has no upper limit; recruitment age from a Government Order not retrieved) | none recorded | Master's with 55% (general/EWS) or 50% (OBC-NCL, SC, ST, PwD, transgender) read from the retained advertisement. Applies to the 27th SET only. |
| 24 | hc-steno | NOT ACCESSIBLE | chc-formflix-org (declared), calcuttahighcourt-gov-in (active) | not identified | not identified | — | All criteria (High Court host blocked) | none | calcuttahighcourt.gov.in blocked. chc.formflix.org excluded. |
| 25 | municipal-sae | CANNOT BE DETERMINED | mscwb-org (active) | not identified | not identified | — | Detailed notification and criteria | none | MSCWB listing read; directory row is a general pattern only. |
| 26 | sae-psc | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and criteria | none | PSC host reachable; no detailed notice read. |
| 27 | food-si | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and criteria | none | PSC host reachable; no detailed notice read. |
| 28 | upper-primary-tet | PARTIALLY VERIFIED | westbengalssc-com (active), old-westbengalssc-com (legacy) | WBSSC Recruitment Rules 2025, Schedule I-C (29.05.2025), retained with SHA-256 | Rule-level | elig.upper-primary-tet.recruitment-pass | TET eligibility itself (not stated in the rule); cycle advertisement | none recorded | Recruitment prerequisite only: a pass in the State TET, in addition to the NCTE minimum. Not the TET's own eligibility, which is not determined. |
| 29 | primary-tet | CANNOT BE DETERMINED | wbbpe-wb-gov-in (active), wbbeprimary-org (legacy) | not identified | not identified | — | Detailed TET notification and criteria (2026) | none | wbbeprimary.org reachable, notices only, no 2026 criteria found. wbbpe.wb.gov.in not accessible. |
| 30 | wbcs | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and criteria | none | Directory row is a general pattern only. PSC host reachable; no detailed notice read. |
| 31 | prb-constable | NOT ACCESSIBLE | prb-wb-gov-in (active) | not identified | not identified | — | All criteria (PRB host blocked) | none | Directory row only. prb.wb.gov.in blocked. |
| 32 | prb-si | CONFLICTING | prb-wb-gov-in (active) | not identified (directory row only) | not identified | — | Notice text; the corpus value cannot be checked against a notice | 20–27 years vs 'recently updated limits up to 30' within one corpus row | Conflict recorded from the corpus directory (Ecosystem A p.4–5). The PRB notice cannot be read, so the conflict cannot be resolved. Verdict remains cannot-determine. |
| 33 | audit-accounts | NOT PUBLISHED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | Indicative Advertisement 9/2025 | Indicative only | — | Detailed advertisement and criteria | none | The indicative advertisement states no eligibility criteria. No detailed advertisement was found on the reachable PSC list read on 19.11.2026. Not classed NOT ACCESSIBLE because the PSC host was reachable. |
| 34 | forest-service | CANNOT BE DETERMINED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | not identified | not identified | — | Detailed notification and criteria | none | PSC host reachable; no detailed notice read. |
| 35 | judicial-service | NOT PUBLISHED | psc-wb-gov-in (active), wbpsc-gov-in (legacy) | Indicative Advertisement 02/2025 | Indicative only | — | Detailed advertisement and criteria | none | The indicative advertisement states no eligibility criteria. No detailed advertisement found on the reachable PSC list read on 19.11.2026. |

## Corrections to earlier labels

- `elig.slst.age` and `elig.slst.qualification.ix_x` were labelled VERIFIED in `rules.json`. The source text is verified, but it is a general appointment rule, not a cycle advertisement. At exam level, slst is PARTIALLY VERIFIED. The rule-level labels in `rules.json` are not changed in this step; the exam-level classification here is the audit result.
- `elig.set.qualification` was labelled VERIFIED. The advertisement is verified text, but its test was held on 14.12.2025, so it does not establish the current cycle. At exam level, set is PARTIALLY VERIFIED.
- The earlier coverage labels (RULE-BACKED, DIRECTORY PATTERN ONLY) are replaced by the six-class set above. Directory-pattern exams are CANNOT BE DETERMINED, except prb-si (CONFLICTING) and prb-constable (NOT ACCESSIBLE).
- Host statuses updated from Step 2: wberc.gov.in and wbslsa.bangla.gov.in attempted once (failed); dlsasouth24pgns.org reached (home page only); hrb.wb.gov.in HTTP 500.

## Open flags

- **gp-ps authority mapping** needs review. The corpus maps it to legal-aid bodies. This is recorded, not corrected.
- **misc-services**: the 2024 cycle closed on 09.06.2026. Its rule is not applied to any later cycle.
- **prb-si**: the conflict is in the corpus directory row. It cannot be resolved until the PRB notice is readable.
