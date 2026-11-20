# DATA FREEZE v1 (RL8) — status: NOT TAGGED

Every number below is a `docs/NUMBERS.json` key (R19). Regenerated 2026-11-20 by `gen_numbers.py` (clone copy, commit 078f10d base + F1 changes).

| Entity | Database (`*.total`) | Published file | Key |
|---|---:|---:|---|
| Authorities | 268 | 268 | `authorities.total` · `files.authorities_json` |
| Posts | 348 | 321 listed | `posts.total` · `files.posts_json` |
| Exams | 35 | 35 | `exams.total` |
| Notices | 7 | 7 | `notices.total` |
| Registers | 4 | 4 | `registers.total` |

**Posts: 27 are internal-only (RL1).** The 27 UNTRACED posts (`docs/w2/untraced_posts.csv`) are kept in the database and in that internal file. They were removed from the four public files (`posts.json`, `posts.csv`, `search-index.json`, `relations.json`). The database count is unchanged (348). Published count is 321.

**Departments: withheld.** The department count is not published. Three figures disagree: database rows 50 (`posts.departments`), authorities in category `departments` 46 (`category.departments`), and the handover figure 47. This stays withheld until someone reconciles them.

**Search index:** 631 entries (`files.search_index`). This is 658 minus the 27 internal-only posts.

**Tag `data-freeze-v1`: NOT CREATED.** RL8 requires the tag in F1. F1 is not complete (see the F1 report, task 4 syllabus topics). A tag now would freeze data that still has an open change.

## Waivers and rulings
- RL1 — FX9 provenance bar (5 %, 7.8 % measured): WAIVED by lead. The lead's word is "WAIVED"; it is not one of the R1 status words, so it is recorded as the lead's term.
- RL2 — K1 live LCP 346–364 ms: CLOSED by lead ruling, under the 1.0 s budget.
- LD17 performance waivers: unchanged (`docs/PERF_WAIVERS.json`, two `/jobs/design` entries). RL6 removes them in F2.

## Known data defects (recorded, not repaired)
- **Slug collision (Purulia notices).** Two notices share the 80-character slug `recruitment-notification-under-department-of-health-family-welfare-office-of-the` (memo 990 and memo 1039). `notice_vacancy` joins by slug, so it maps both windows to one notice. Public pages join vacancy to notice by memo text instead, and show a window's status only when the memo agrees.
- **Zero-link evidence gaps.** 3 of the 216 rows in `docs/w2/zero_link_posts.csv` have no earlier evidence row; their evidence fields are blank.
- **Department count unreconciled.** Database 50, category `departments` 46, handover 47. Withheld from every published page.
- **Exam links, public versus database.** Database `exam_post` 145 rows; 10 of them belong to internal-only posts, so the public file has 135.
- **Syllabus topics.** `exams.json` has no topic field; 0 of 35 exams have topics present (`docs/f1/syllabus_completeness.csv`).
