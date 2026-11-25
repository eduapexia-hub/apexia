# M3 — The Life Engine: starting handover (preparation only; NOT implemented)

Source: `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md`, section "M3 — The Life Engine". Owner-authorised in the final target.
Status: NOT STARTED. Nothing in this file is implemented. M3 begins only after M2B is declared complete.

## Scope (from the approved Blueprint)
1. Candidate profile with no account: eligibility inputs stored locally (IndexedDB or localStorage, exportable JSON). No login, no email, no password, zero PII on the server.
2. Eligibility engine: for each examination, answer "can this candidate apply", cite the corpus rule, print the reason.
3. Journey spine: Discover → Qualify → Prepare → Apply → Admit → Result → Next step. Each exam is a card on the spine; each stage links to the official page.
4. Calendar: every published date becomes an event; personal timeline of what closes in 7 days, what opened, what result is awaited. Built from data only.
5. Syllabus and preparation hooks: the syllabus pillar attaches to the same exam object.
6. Life Engine exit: a candidate with a profile gets a ranked, explained list of exams they can apply for today (each with the official link and the justifying sentence), and a 12-month calendar built only from published dates.

Constraints: no server account, no PII, no login, offline-first. Zero third-party requests and the M2 byte budgets (LD15) still apply.

## Starting facts (verified 2026-11-21, final M2B source)
- Published counts: 268 bodies (28 conduct, 240 publish-only); 35 examinations; 321 public posts (348 stored; 27 internal-only); 7 notices; 4 registers, 70 named members.
- The Blueprint's "35 exams and 99 posts" is stale. Use `docs/NUMBERS.json` values.
- Exam records: `public/data/jobs/exams.json` (35 rows). Syllabus: 35 rows, 17 aligned, 0 topics (`docs/f1/syllabus_completeness.csv`). No topic-level field exists; do not invent topics.
- Eligibility fields (age limits, qualification, category rules): NOT yet verified as structured data in the corpus. Step 1 of M3 is to check which eligibility rules exist with a citation, and to record any gap rather than fill it.
- Departments remain withheld (`DEPTS_PUBLISHED=false`).

## First steps when M3 is authorised to start
1. Inventory the citable eligibility rules per exam from the corpus (file:line). Record the gap list.
2. Write the candidate-profile schema and the local-storage contract (no server write path).
3. Build the eligibility engine as a pure function with break-its per rule (same pattern as M5).
4. Only then: spine, calendar, syllabus hooks, exit list.
