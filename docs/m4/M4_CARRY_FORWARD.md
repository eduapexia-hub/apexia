# M4 carry-forward register (canonical)

Created 2026-11-19 (Asia/Kolkata) under the owner's M4 transition order. Source of the M3 items: `docs/m3/OWNER_ACCEPTANCE.md` section 5.

Columns: **Original M3 limitation** · **Current evidence** · **Blocks M4?** · **M4 workstream** · **Priority** · **Completion condition**.

"Blocks M4?" means it blocks independent M4 Jobs development. Owner decision (section 5 of `OWNER_ACCEPTANCE.md`) says none of the M3 items blocks M4.

Status words used: OPEN · IN PROGRESS · CARRIED (not started) · OWNER DECISION · DONE.

Numbering: CF-01 to CF-09 follow the owner's nine items in order. CF-10 onward are items found during the M4 baseline.

---

| ID | Item | Original M3 limitation | Current evidence | Blocks M4? | M4 workstream | Priority | Completion condition | Status |
|---|---|---|---|---|---|---|---|---|
| CF-01 | Official-source coverage for the 35 examinations | Only 3 exams have a meaningful verdict; VERIFIED 0 of 35 | `docs/m3/AUDIT_35.md` (VERIFIED 0, PARTIALLY VERIFIED 4, CONFLICTING 1, NOT PUBLISHED 2, NOT ACCESSIBLE 8, CANNOT BE DETERMINED 20); `docs/m3/SOURCE_LOG.md` | No | Pillar 1 data; source ingestion (M4 Section F policy; M5 readers) | High | Each of the 35 exams has an official source recorded with its retrieval result (found, not found, or not accessible). Inaccessible is never recorded as NOT PUBLISHED | OPEN |
| CF-02 | Additional verified eligibility criteria | 9 rules; verified rule for 3 exams | `docs/m3/rules/rules.json`; `docs/m3/RULE_GAPS.md`; `docs/m3/SOURCE_LOG.md` | No | Pillar 1 data; Life Engine rules (M3 engine, extended by data) | High | Each new rule has source URL, document, locator, cycle, and a test. No rule carried into a new cycle without evidence. Uncertainty stays visible for the rest | OPEN |
| CF-03 | Official stage-specific links (admit card, result, next step) | 0 verified dedicated pages for Admit, Result, Next step; Prepare has none; Apply has 1 (closed) | `docs/m3/stage_links.json`; `docs/m3/EXIT_REPORT.md` row 6 | No | Pillar 1 links; Life journey | Medium | Each stage link is added only when a dedicated official page is verified. General homepages stay labelled as general. No invented URL | OPEN |
| CF-04 | Official syllabus document discovery and ingestion | 0 of 35 exams have published syllabus topics; hook present | `docs/m3/OWNER_ACCEPTANCE.md` section 3; exam page text "No syllabus is published in this record" | No (M4 Jobs pages do not need topics) | Pillar 2 (Syllabus), attached to the exam object | High | For each exam: an official syllabus document is located, its source recorded, and its topics ingested with the document as the source. Absence is recorded as NOT FOUND, not as "no syllabus exists" | CARRIED |
| CF-05 | Subject-wise syllabus and learning content | Subject-wise content absent; topics not invented | Learn, PYQ, tests and practice routes exist in `app/` but are outside the Blueprint's M3/M4 scope | No | Pillar 3 (Learning) | Medium (after CF-04) | Content is produced only from a verified syllabus source and recorded with its provenance. Completion states for syllabus stay distinct: hooks, topics present, content present | CARRIED |
| CF-06 | Manual screen-reader validation | NOT TESTED: no assistive technology in the environment | `docs/m3/a11y/SCREEN_READER.md`; EXIT_REPORT row 12a | No | Accessibility QA (M2-T-series and M8 accessibility certification) | High (before public release) | A screen reader (for example NVDA, JAWS, VoiceOver or TalkBack) is run on named pages, with the browser and version recorded. Results recorded per workflow. Until then the status stays NOT TESTED. No WCAG conformance claimed | CARRIED |
| CF-07 | Physical Android device testing | NOT TESTED; inherited from M2 T8 | M2B finish board: "physical Android NOT PERFORMED" | No | Cross-device QA (M8 release) | Medium | A physical Android device is used on named Jobs and Life pages, with model and OS recorded. Until then NOT TESTED. Do not repeat acquisition attempts during M4 | CARRIED |
| CF-08 | Performance long-tail monitoring and attribution | Pooled maximum recurs at 78–106 ms; p95 passes (≤ 16 ms); source not confirmed as application code | `docs/m3/perf/PERF_ATTRIBUTION.md`; `docs/m3/perf/attribution.json`; `docs/m3/OWNER_ACCEPTANCE.md` section 10 | No | Performance monitoring (M4 section I; M7 detection-lag monitoring) | Medium | Targeted monitoring per package (p50, p95, max, counts over 16 ms and 50 ms). If an app-side cause is found, fixed and re-measured. Harness not modified. Maximum not claimed resolved until measured | CARRIED |
| CF-09 | Deployment verification and hosting handover | Live SW `apexia-life-6dcc27c07de2` vs expected `apexia-life-d8c72b8b2086`: MISMATCH; deployment dashboard not accessible | `docs/m3/EXIT_REPORT.md` R13 review; `b6a641b` | No | Release (M4 closure; M8 launch) | High | One deployment verification after the final M4 commit: expected build, actual build, SW version, commit, functionality, and preview currency recorded. MATCH or MISMATCH stated. No polling. No hosting or credential change by the engineering team | OPEN (one check at M4 closure) |
| CF-10 | M4 batch record (W8, W9, W10 batch commits and wave reports) | M2B finish board: M4 batch record OPEN, "owner decision needed" | `docs/m2b/M4_BATCH_RECORD.md`; `apexia_synthesis/FINISH_BOARD.md` | No | Process record (M2B closure) | Medium | Owner decides either to accept the consolidated delivery as a process limitation, or to require a retrospective wave report. Note: "M4" here means the M2B composite batches in LEAD_ORDERS, which is a different use of the name from the Blueprint's M4 | OWNER DECISION |
| CF-11 | Offline reading of the Jobs section | Not a Blueprint M4 requirement; no service worker on the Jobs section | `public/_headers`; no `sw.js` under `public/jobs/` | No | Jobs offline (owner decision) | Low | Owner decides whether Jobs needs offline reading. If yes, a new work package with its own test | OWNER DECISION |
| CF-12 | A–Z directory for posts | Posts index is grouped by group and department; no A–Z rail | `public/jobs/posts/index.html` (321 links, grouped) | No | M4 package P5 (decision first) | Low | Owner decides if posts need an A–Z rail. If yes, implemented as M4 P5 with a test. Bodies already have an A–Z rail on `/jobs/sites/` | OWNER DECISION |
| CF-13 | Placement of Pillars 2 and 3, and the existing non-Jobs routes | Blueprint defines Pillar 2 (Syllabus) and Pillar 3 (Learning) but does not schedule them; `app/` has learn, pyq, tests, practice, daily-quiz, current-affairs and syllabus-prototype routes | `MASTER_BLUEPRINT_JOBS_v2.md` section 1; repository `app/` listing | No | Roadmap (owner) | High (decision needed before M5 or Pillar 2 starts) | Owner names the next milestone after M4 and the status of the existing non-Jobs routes. Until then none is extended | OWNER DECISION |

---

## Register rules

- An item is closed only with its completion condition met and recorded. Progress is not closure.
- No carry-forward item converts a PARTIAL or NOT TESTED status to PASS.
- The M3 criteria statuses in `docs/m3/EXIT_REPORT.md` (reconciled matrix) are not changed by this register.
- Items CF-01 to CF-09 are the owner's accepted M3 exceptions. Their numbers are used in `docs/m3/OWNER_ACCEPTANCE.md`.
