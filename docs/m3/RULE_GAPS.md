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
