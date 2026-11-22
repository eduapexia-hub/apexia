# M3 Rule Gaps — Coverage Report (Step 2 input)

Scope: the 35 canonical exams in `public/data/jobs/exams.json`.

## Summary

| Status | Count | Meaning |
|---|---|---|
| Directory pattern (qualification and age) | 6 | `directory-pattern` evidence only; never a verdict for a specific post |
| Conflicting | 1 (within the 6) | `prb-si`: 20–27 vs “up to 30”; resolves to `cannot_determine` |
| No evidence | 29 | Verdict is `cannot_determine` for every profile |
| Notification-level rules | 0 | No T1 source in the corpus |

## Conflict

- `prb-si` Sub-Inspector, Ecosystem A p.4–5: “20 – 27 years (recently updated limits up to 30)”. Two values, one row. Recorded as conflicting. Both values are shown with the locator. Verdict: `cannot_determine` for age.

## Gap list (no directory row)

These 29 exams have no age or qualification evidence in the corpus:

coop-bank, municipal-mazdoor, excise-constable, fire-operator, municipal-fso, gp-ps, wssc-group-cd, hc-groupd, hrb-services, icds-supervisor, jail-warder, hc-clerical, municipal-ja, kps, hc-ldc, misc-services, mvi, wbmsc-services, power-oe, slst, set, hc-steno, sae-psc, food-si, upper-primary-tet, primary-tet, audit-accounts, forest-service, judicial-service

Action: each needs a T1 notification source before any rule can be added. None will be invented. Until then, every profile gets `cannot_determine` for these exams, with the reason “no published eligibility source in the Jobs corpus”.

## Vacancy linkage gap

- `vac-001` … `vac-007`: no `exam_post`/`exam` link in `relations.json`. Cannot be attached to an exam. Listed without eligibility.
- `vac-001`, `vac-002`: panels with no deadline.
- `vac-003` closes 2026-12-07; `vac-004` 2026-12-03; `vac-006` 2026-11-26; `vac-007` 2026-11-19; `vac-005` is a cancellation (2026-11-17).

## Data-field gap

`exams.json` has no age, qualification, or cut-off fields. `posts.json` has none either. The M1 data (`exams.json`, `posts.json`, `notices.json`, `relations.json`) and `data/x2_posts.json` (0 age keys) cannot supply rules.


## Update: official-notification pass (2026-11-19)

Sources: `docs/m3/SOURCE_LOG.md`, `docs/m3/rules/rules.json`.

| Exam | Status now | Source |
|---|---|---|
| misc-services | notification: age 20–44 as on 01.01.2024; degree; applications closed 09.06.2026 | PSC Advt 13/2024 + age notice 20.05.2026 |
| set | notification: Master's 55% (general/EWS), 50% (OBC-NCL/SC/ST/PwD/transgender); age: cannot_determine for recruitment | WBCSC Advt 27/SET (01.08.2025), SHA-256 recorded |
| slst | rule-level: age 21–40 as on 01.01 of advert year; IX–X qualification stated; XI–XII defers to NCTE (conflicting → cannot_determine) | WBSSC Rules 2025 (Gazette 29.05.2025), SHA-256 recorded |
| upper-primary-tet | recruitment rule only (TET pass); TET's own eligibility cannot_determine | WBSSC Rules 2025 Schedule I-C |
| audit-accounts | no criteria in indicative advertisement (9/2025); detailed advert not published | PSC Indicative 9/2025 |
| judicial-service | no criteria in indicative advertisement (02/2025); detailed advert not published | PSC Indicative 02/2025 |

Remaining without evidence: 26 exams, including the 2 above where only indicative adverts exist. Blocked official hosts (PRB, Police, High Court, WBBPE) prevent reading their notifications for the remaining exams. These remain `cannot_determine` and are not invented.

Conflict carried forward: `prb-si` (20–27 vs "up to 30"), and `slst` XI–XII qualification (NCTE reference only).

## Step 3 audit (2026-11-19 checks)
Full 35-exam accountability: `docs/m3/AUDIT_35.md` (readable) and `docs/m3/audit_35.json` (machine-readable). Result: VERIFIED 0; PARTIALLY VERIFIED 4 (misc-services, set, slst, upper-primary-tet); CONFLICTING 1 (prb-si); NOT PUBLISHED 2 (audit-accounts, judicial-service); NOT ACCESSIBLE 8; CANNOT BE DETERMINED 20. Open flag: gp-ps authority mapping.

---
**Reconciliation note (added 2026-11-21, not a rewrite of the step-1 record above).** This file is the step-1 snapshot. The current register is `docs/m3/rules/coverage.json` (as of 2026-11-19) and `docs/m3/rules/rules.json`. In those files, `set`, `misc-services` and `slst` are RULE-BACKED, and this file's "no evidence" list is out of date for those exams. `set` is verified against the locally retained `docs/m3/notices/set-27-advt-2025.pdf` (SHA-256 matches). `judicial-service` and `audit-accounts` are NOT PUBLISHED (indicative advertisement only).

## 2026-11-22 — PSC R6 review additions
- G1 clerkship age (`elig.clerkship.age`): CONFLICTING within Advt 12/2024. Summary reading and explicit date reading differ for birth dates 2 Jan 1978–1 Jan 1979. Result CANNOT BE DETERMINED. Owner or Commission clarification needed.
- G2 misc-services age (`elig.misc-services.age`): the same two-reading pattern, not yet flagged in the record. Not changed in this run. Owner decision needed.
- Clerkship window: closing date extended to 1 Nov 2026 (PSC Announcement 26.10.2026). Closed on 19 Nov 2026.
- Evidence: `docs/m3/campaign/psc_r6_2026-11-22.md`.

## 2026-11-22 — Age conflicts modelled per condition (M3 directive, run 3)
- G1 clerkship age (`elig.clerkship.age`): still CONFLICTING. Now modelled as two explicit readings (A summary 18–45; B birth dates 02.01.1979–01.01.2006 = 18–44). Result is CANNOT BE DETERMINED only for born 02.01.1978–01.01.1979. Verified against the PSC PDF text (fetch tool, 2026-11-22). The record carries no SHA-256 (original not retained).
- G2 misc-services age (`elig.misc-services.age`): now recorded as CONFLICTING (was PARTIALLY VERIFIED with a single reading). Quotation: "Not below 20 years but not more than 44 years as on 01.01.2024 (i.e. born not earlier than 02.01.1980 and not later than 01.01.2004)." Readings A (20–44) and B (20–43) differ for born 02.01.1979–01.01.1980. The Important Announcement of 20.05.2026 restates "up to 44 years as on 01.01.2024" without the birth-date range and does not supersede Reading B. Result CANNOT BE DETERMINED for that band only. Owner decision no longer required for the engine (per directive); the Commission clarification remains open.
- Relaxation (SC/ST +5, OBC-NCL +3, WB only; PwBD up to 45) is applied to each reading. Where the two readings differ after relaxation, the result is CANNOT BE DETERMINED.

## 2026-11-22 — G4: West Bengal general age-limit notification (owner clarification, source recorded)
- Owner clarification: a new state government (May 2026) raised the upper age limit for government jobs by five years. Recorded as a source. Not applied to any verdict automatically.
- Notification: Finance Department No. 1707-F(P2) (amends the West Bengal Services (Raising of Age-limit) Rules, 1981), effective 11 May 2026; reported 16–19 May 2026. Cited by number in the PSC Important Announcement for Advt 13/2024 (20.05.2026), which is the official link used here.
- What the reports say (secondary, not the notification text): for PSC recruitment the maximum age is 41 (Group A), 44 (Group B), 45 (Group C and D). Where an existing limit is already higher, the higher limit continues. Other recruiting bodies: 45. SC/ST/OBC/PwBD relaxations continue.
- Correction to the summary: the increase is not uniform "five years in every category". It is a group-wise ceiling, and it applies only where the post's group is known. The group of each examination is not yet recorded in Apexia's rule data.
- Effect on existing records: misc-services (Advt 13/2024) already states 44 years in its own 20.05.2026 announcement, so no change. Clerkship (Advt 12/2024): the group is not recorded; a Group C cap of 45 equals its existing summary limit and does not change the birth-date conflict. Result for clerkship and misc-services unchanged: CANNOT BE DETERMINED for the conflicting band.
- Open: confirm the group of each PSC examination from its advertisement, and retain the notification PDF with a SHA-256. Until then the notification is context only.

## 2026-11-22 — G2 history (search route, R7)
- Misc-services Advt 13/2024 has a 25.04.2026 version with 20–39 (born not earlier than 02.01.1985). The 20.05.2026 announcement raised the upper limit to 44 and supersedes 39 on that point. The 44 detailed advertisement (rule source) still conflicts on the birth clause (02.01.1980). Band born 02.01.1979–01.01.1980: CANNOT BE DETERMINED. Record: docs/m3/campaign/psc_r7_search_2026-11-22.md.
