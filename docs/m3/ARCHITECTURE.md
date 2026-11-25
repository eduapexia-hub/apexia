# M3 Life Engine — Architecture and Data-Source Mapping (Step 1)

Status: step 1 draft. Local to this repository; not committed or deployed by this document.

## 1. Principles

- **Local-only.** Candidate profile lives in the browser (IndexedDB/localStorage). No account, login, email, password, or server-side PII. Nothing is sent over the network.
- **Zero third-party requests.** No webfonts, CDNs, analytics, or external libraries. Same-origin static assets only.
- **Offline-first.** All rules, calendar data, and pages are static files served from `/jobs/…`; the evaluation engine runs in the client.
- **No invented rules.** Eligibility rules are only those with a cited source. Anything else resolves to `cannot_determine`.
- **Three-way result.** Every (profile, exam/post, rule) evaluates to `eligible`, `not_eligible`, or `cannot_determine`. `cannot_determine` is never rendered as either of the other two.

## 2. Source hierarchy

| Tier | Kind | Use in M3 | Example |
|---|---|---|---|
| T1 | Notification / official advertisement | Authoritative for an exam or post | none in the current corpus |
| T2 | Official exam or authority record in the Jobs data (`public/data/jobs/*.json`) | Structure, identity, dates when published | `exams.json`, `relations.json` `vacancy` |
| T3 | Corpus directory pattern (`directory-pattern`) | General orientation only; never applied as eligibility to a specific post | `Ecosystem__EcosystemA.pdf.txt` pp. 4–5 |
| — | Press reports (e.g. `lib/ageRules.ts`) | **Not a source.** Excluded from M3. | — |

A T3 row can only produce `directory-pattern` evidence. It can never produce an `eligible` or `not_eligible` verdict for a specific post. Its confidence is always “general pattern; varies by advertisement”, as the corpus itself states.

## 3. Rule model

A rule record:

```
{
  "id": "elig.<exam-slug>.<criterion>",
  "exam_slug": "<exams.json slug>",
  "post_slug": "<posts.json slug> | null",     // null = exam-level pattern
  "criterion": "age_min | age_max | qualification | …",
  "value": { … },                                // e.g. {"min":21,"max":36}
  "source": {
    "tier": "T1 | T2 | T3",
    "file": "docs/m3/source/… or public/data/jobs/…",
    "sha256": "<hash of the file at build time>",
    "locator": "page/line"
  },
  "status": "notification | directory-pattern | conflicting | none",
  "notes": "…"
}
```

Evaluation for one profile and one post:

1. Find the post's exam(s) via `relations.json` `exam_post`.
2. For each criterion with a rule at `notification` status, evaluate it. If no such rule exists, the criterion is `cannot_determine`.
3. A `directory-pattern` rule is shown as context (“typical range for this kind of post, per the directory; check the advertisement”), never folded into the verdict.
4. `conflicting` rules (two values for the same criterion) make the criterion `cannot_determine`, and both values are shown with their locators.
5. Overall: any `not_eligible` criterion → `not_eligible`; all criteria `eligible` → `eligible`; otherwise → `cannot_determine`.

Because no current rule is at `notification` status, step 2 will show every verdict as `cannot_determine`. That is the honest state of the data, not a defect.

## 4. Coverage and the directory evidence

Source: `docs/m3/source/ecosystem_a_directory_pages_4_5_lines_255_420.txt` (SHA-256 in `docs/m3/source/SOURCES.sha256.txt`).

Six exam designations have a `directory-pattern` row:

| exam slug | Designation | Qualification (pattern) | Age (pattern) | Note |
|---|---|---|---|---|
| `wbcs` | WBCS (Executive) | Bachelor's degree | 21–36 | |
| `clerkship` | LDA / Clerk | Madhyamik and typing | 18–40 | |
| `prb-si` | Sub-Inspector | Bachelor's degree | 20–27 | **Conflicting:** the same row says “recently updated limits up to 30” |
| `prb-constable` | Constable | Madhyamik | 18–30 | |
| `municipal-sae` | SAE (Municipalities / KMC) | Diploma in Civil / Mechanical / Electrical | 18–37 | |
| `power-je` | Junior Engineer (WBSEDCL) | Diploma in Electrical | 18–32 | |

The remaining 29 exams have no directory row. See `docs/m3/RULE_GAPS.md`.

## 5. Vacancies and the apply-today dashboard

- The 7 vacancies (`vac-001`…`vac-007`) have **no exam link** in the current `relations.json`. They cannot be placed under an exam without invention. They are listed as their own items with source attribution.
- The dashboard “apply today” list shows only items that are (a) eligible for the profile and (b) inside an open window taken from a published date. Right now no item can meet (a), so the list is empty and says why. Four vacancies are application windows; `vac-007` closes 2026-11-19 (today, local time), so it is shown as closing today only after the status check in step 5.

## 6. Calendar

Built only from published dates in the Jobs data (India time, Asia/Kolkata). Window: 12 months from today. No estimated dates. Each event carries its source record id.

## 7. Module layout (planned)

```
app/jobs/life/…           static pages (dashboard, journey, calendar, profile)
app/jobs/life/_rules/     rules.json (generated from docs/m3/rules source file, with hashes)
app/jobs/life/_engine/    evaluate.ts  (pure, no DOM, unit-tested)
app/jobs/life/_profile/   schema v1, import/export, validation
public/jobs/life/…        built assets (no external requests)
```

No M4–M8, watch engine, Learning pillar, or Syllabus pillar code is included. The syllabus and preparation hooks (step 8) are placeholders keyed to the exam record only.

## 8. Open items for step 2

- Record each of the 29 gap exams with an explicit `none` status and locator (`RULE_GAPS.md`).
- Decide whether the conflicting Sub-Inspector row is shown as two values or as “cannot determine”. Decision (agent, per standing governance): show both values and resolve to `cannot_determine`.
