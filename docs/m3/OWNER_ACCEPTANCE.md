# M3 (Life Engine) — Owner acceptance record

**Final milestone status: OWNER-ACCEPTED WITH DOCUMENTED EXCEPTIONS.**

This status is not "all criteria passed". The individual criteria keep their own statuses (below). Owner acceptance is recorded as a separate decision, and it does not change any criterion status.

Decision date: 2026-11-19 (Asia/Kolkata). Decision by: the project owner, in the order "MILESTONE 3 — FORMAL OWNER ACCEPTANCE AND M4 TRANSITION ORDER".

## 0. What this record is, and is not

- **It is** an owner decision to close M3 with the limitations listed in section 5, plus the authorisation to begin M4.
- **It is not** a claim that M3 criteria passed. It is not a claim that every examination is fully verified, that the syllabus is complete, that screen-reader compliance is established, or that a production deployment is verified.
- **The 12 criteria are not a formally approved acceptance list.** They were derived by the engineering team from the owner's M3 scope (`MASTER_BLUEPRINT_JOBS_v2.md` section M3, and the handover in `docs/m3/M3_START_HANDOVER.md`). Their numbering is kept for traceability.

## 1. Final accepted version

| Item | Value |
|---|---|
| Branch | `jobs/m0-skeleton` |
| Final M3 code commit (work) | `d73566f` |
| Final M3 record commits | `b6a641b` (R13 live check record), `e945cfe` (host closure, audit correction, checkpoint) |
| Final M3 record commit for this acceptance | the commit that adds this file (see `git log`; it is the next commit on the branch after `e945cfe`) |
| Build (committed SW version) | `apexia-life-d8c72b8b2086` |
| Live SW observed (once, `b6a641b`) | `apexia-life-6dcc27c07de2` (= build of `5a5b14c`) — **MISMATCH** |

The earlier documents remain as history. The authoritative final matrix is the **RECONCILED MATRIX** in `docs/m3/EXIT_REPORT.md`. The top-level table in section 1 of that file is marked SUPERSEDED.

## 2. Final acceptance matrix (criteria as reconciled; statuses unchanged)

Status words: PASS · PARTIAL · FAIL · BLOCKED · NOT TESTED. A PARTIAL is never promoted to PASS by acceptance.

| # | Criterion (short) | Status | Evidence | Limitation / exception |
|---|---|---|---|---|
| 1 | Profile stored locally; no account, login or server PII; no third-party requests | PASS | `localStorage` only (`apexia.life.profile.v1`); browser suite privacy check; security greps clean | No network test across all sessions; code review and grep |
| 2 | Profile exportable/importable as versioned JSON | PASS | Browser round trip; corrupted JSON, wrong schema and future DOB rejected; `break_it` M14, M15 killed | Only schema v1 exists; no migration path tested |
| 3 | Three-way answer for each exam | PARTIAL | `evaluateExam` gives a verdict for all 35 exams; 88/88 Node tests; `break_it` sweep | Meaningful verdicts for 3 exams only; 32 undetermined, not accessible, not published or conflicting (`AUDIT_35.md`) |
| 4 | Each answer cites the corpus rule and prints the reason | PARTIAL | Rule records (9) with locator and SHA-256 where retained; engine tests | Rules exist for 3 exams; 4 exam-level PARTIALLY VERIFIED |
| 5 | Journey spine: seven stages | PASS | `journey()`; all 35 exam pages carry seven stages; keyboard and browser checks | — |
| 6 | Each journey stage links to the official page | PARTIAL | `kind` stage/authority on each link; `stage_links.test.mjs` (9) | Admit, Result, Next step: general authority pages only. No verified stage-specific page for those stages. Prepare: none |
| 7 | Calendar: every published date becomes an event | PARTIAL | `calendarEvents()`; boundary tests | Only the 5 published windows and rule test dates are events |
| 8 | Personal timeline: closes in 7 days, opened, result awaited | PASS | `personalTimeline()`; 13 boundary tests; browser checks | Result-awaited comes only from the candidate's own entries; no published result dates in the corpus |
| 9 | Syllabus and preparation **hooks** on the same exam record | PASS (scope: integration infrastructure) | See section 3 | No syllabus topics are published in the corpus (0 of 35). The populated syllabus is **not** part of this criterion |
| 10 | Ranked, explained "apply today" list (eligible AND open window) | PARTIAL | `applyToday`; ranking and expired-window tests; empty state tested | The positive path was shown only with a labelled fixture window; no exam is currently eligible and open |
| 11 | 12-month calendar built only from published dates | PASS | `calendarEvents()` over `[today, today + CALENDAR_MONTHS)`; date tests | Sparse: 5 published windows |
| 12 | Offline-first; accessibility; performance budgets | PARTIAL | Offline PASS; axe 0 violations on 38 pages; keyboard PASS; tree check PASS; T12-Life p95 1.18 ms (gate ≤ 16 ms) | See 12a, 12b and 12c |
| 12a | Screen-reader pass with real assistive technology | NOT TESTED | None | No screen reader, speech output or display server in the environment |
| 12b | Physical Android device test (inherited M2 T8) | NOT TESTED | None | Owner-accepted M2 limitation; not performed |
| 12c | Performance long tail | (sub-item of 12) | `PERF_ATTRIBUTION.md`, `attribution.json` | Application source NOT confirmed. Interaction-only max 78.18 ms (GC-dominated); audit-only max 50.41 ms (axe `TimerFire`); pooled maximum recurs at 84–106 ms in this harness |

**Totals:** PASS 6 (1, 2, 5, 8, 9, 11) · PARTIAL 6 (3, 4, 6, 7, 10, 12) · FAIL 0 · BLOCKED 0 · NOT TESTED 2 (12a, 12b).

## 3. Criterion 9 — resolution of the ambiguity

**Question:** does criterion 9 require integration infrastructure, or populated syllabus content?

**Finding:** the source text is "syllabus and preparation **hooks** on the same exam record". The Blueprint M3 section says: "Syllabus and preparation hooks: the syllabus pillar attaches to the same exam object, so 'what is asked' and 'what is open' are one screen" (`MASTER_BLUEPRINT_JOBS_v2.md` lines 132–133). The requirement is therefore **integration infrastructure**. Populated syllabus content belongs to the Syllabus pillar, which the Blueprint does not assign to M3.

**Evidence that the infrastructure exists:** each exam record has a syllabus object; the Life exam page has a "Syllabus and preparation" section on the same screen as the stages and eligibility; the Prepare stage carries the hook. The rendered page states the true absence: "No syllabus is published in this record. Apexia does not invent topics." The matrix row 9 limitation is kept.

**Status:** PASS, **scoped to integration infrastructure**. The status was not changed to improve the acceptance count. Populated syllabus content is a carry-forward item (`docs/m4/M4_CARRY_FORWARD.md`, item CF-04 and CF-05). It is not an M3 criterion.

## 4. Composite break-it tests and the R13 review (bounded review, final)

**Composite break-it tests.**
- The rule that names composite break-it tests is `LEAD_ORDERS.md` line 513 (M5 order): "Each composite gets a break-it test". It is written for the M2B composites, not for M3.
- The **M2B composites** already have break-it tests: `app/jobs/_tests/m2b/composites.mjs`, 31/31, recorded in `docs/f1` and the M2B finish board.
- The M3 composite break-it evidence is the engine-level suite `break_it.test.mjs` (13 tests) and the mutation harness (16 seeded faults, all KILLED, `docs/m3/perf/mutation_results.json`). `docs/m3/BREAK_IT.md` records the owner's failure list.
- **Limitation (accepted):** the Blueprint defines no M3-specific break-it case list. No prescribed M3 suite exists to compare against. The M3 suite is therefore not claimed to be a prescribed suite. Component-level composite tests for M3 are not separately covered.

**R13 (deployment truth).**
- Definition: `LEAD_ORDERS.md` lines 163–165. Requirement: after a push that matters, report the deployment id, the commit SHA it built, and a live-bytes check; "a green push is not a deployed page".
- Executed: one live fetch of `sw.js` (commit `b6a641b`). Served `apexia-life-6dcc27c07de2`; expected `apexia-life-d8c72b8b2086`. **MISMATCH.**
- Deployment id: **not obtainable** from the sandbox (hosting dashboard not accessible, no connected app).
- R13 for the final M3 commit is therefore **NOT PROVEN**. Accepted as an external limitation (section 5, item 7).

## 5. Owner-accepted exceptions (explicit)

| # | Exception | Owner decision | Carry-forward |
|---|---|---|---|
| 1 | Eligibility source coverage: verified rules for 3 exams only; others incomplete, conflicting, inaccessible or undetermined | Accepted. No fabricated criteria; no repeated retries of inaccessible sites; display uncertainty honestly | CF-01, CF-02 |
| 2 | No verified dedicated admit-card, result or next-step page; general authority pages used and labelled | Accepted. No invented stage URLs | CF-03 |
| 3 | No verified syllabus topics in the corpus (0 of 35) | Accepted for M3 as integration infrastructure only. Not proof that no official syllabus exists | CF-04, CF-05 |
| 4 | Screen-reader testing NOT TESTED (no assistive technology) | Accepted as environmental. Not claimed as compliance; no full WCAG 2.2 AA conformance claimed | CF-06 |
| 5 | Physical Android NOT TESTED (inherited M2 T8) | Accepted as an inherited device-testing exception. No further attempts during finalisation | CF-07 |
| 6 | Performance long tail (maximum task 78–106 ms in some measurements; p95 passes) | Accepted as known technical debt, provided no known serious application interaction defect is concealed. None is known; the source is not confirmed as application code. Harness not modified. The maximum is not claimed resolved | CF-08 |
| 7 | Live deployment MISMATCH / NOT VERIFIED; R13 not proven | Accepted as separate from the code milestone. No production deployment success is claimed. No hosting or credential change | CF-09 |

**Not waived:** anything not listed above. The NOT TESTED items stay NOT TESTED. The PARTIAL items stay PARTIAL.

## 6. Limitations stated plainly

- No examination is fully verified. VERIFIED: 0 of 35.
- The syllabus is not complete. Syllabus topics: 0 of 35.
- Screen-reader compliance is not established. Full WCAG 2.2 AA conformance is not claimed.
- Production deployment is not verified. The live service worker is a mismatch.
- The M3 criteria were engineering-derived from the Blueprint and handover, not a formally approved list.

## 7. Completed implementation (summary)

- Local candidate profile (`localStorage`, schema v1, export/import with validation).
- Three-way evaluation engine over 35 exams, with rule citation and reasons.
- Journey spine (seven stages) on each exam page, with stage-specific or general authority links labelled as such (`docs/m3/stage_links.json`).
- Ranked "apply today" list (eligible AND open window only) with empty-state explanation.
- 12-month calendar from published windows only (`CALENDAR_MONTHS`); personal timeline.
- Asia/Kolkata date handling; date tests.
- Syllabus and preparation hook on the exam record (infrastructure).
- Source audit of 35 exams (`docs/m3/AUDIT_35.md`, `audit_35.json`).
- Tests: Node 88/88; browser 31/31; offline PASS; accessibility-tree check PASS; validation messages PASS; axe 0 violations on 38 pages (run at `d73566f`).

## 8. Remaining M3 source gaps

Recorded in `docs/m3/AUDIT_35.md` (distribution: VERIFIED 0; PARTIALLY VERIFIED 4; CONFLICTING 1; NOT PUBLISHED 2; NOT ACCESSIBLE 8; CANNOT BE DETERMINED 20). Hosts that were blocked or failed are listed in `docs/m3/SOURCE_LOG.md`. The `gp-ps` mapping to legal-aid bodies is flagged for review.

## 9. Test results (as recorded)

| Test | Result | Build |
|---|---|---|
| `node --test app/jobs/life/_tests/` | 88/88 PASS | `d8c72b8b2086` (re-run in `e945cfe` run) |
| `browser_test.py` on port 8790 | 31/31 PASS | `d8c72b8b2086` (re-run in `e945cfe` run) |
| `offline_test.py` | PASS | `d8c72b8b2086` (re-run in `e945cfe` run) |
| `a11y_tree_check.py http://127.0.0.1:8790` | PASS | `d8c72b8b2086` (re-run in `e945cfe` run) |
| axe on 38 pages | 0 violations | `d8c72b8b2086` (run at `d73566f`, not re-run) |
| keyboard | PASS (native date stops are a LIMITATION) | run at `d73566f` |
| T12-Life pooled | p95 1.18 ms; max 106.44 ms in that run | run at `d73566f` |
| Mutation harness | 16/16 KILLED | `docs/m3/perf/mutation_results.json` |

## 10. Performance measurements (preserved, not reduced)

From `docs/m3/perf/attribution.json` (n / p50 / p95 / max / count >16 ms / count >50 ms):
- idle: 16 / 0.04 / 0.07 / 0.18 / 0 / 0
- interaction: 5892 / 0.11 / 1.35 / 78.18 / 1 / 1
- audit: 482 / 0.01 / 0.03 / 50.41 / 5 / 1
- combined: 6960 / 0.07 / 1.07 / 54.22 / 9 / 2

Pooled runs in the `a11y_perf` harness recorded maxima of 96.21, 87.90, 100.41, 84.79 and 106.44 ms. These are kept as recorded.

## 11. Carry-forward

The full register is `docs/m4/M4_CARRY_FORWARD.md`. Items CF-01 to CF-09 correspond to the exceptions in section 5.

## 12. Not done in M3 finalisation (explicitly)

- No screen-reader session. No physical Android. No new retries of blocked hosts. No deployment dashboard access. No credential or hosting change. No change to the performance harness.
