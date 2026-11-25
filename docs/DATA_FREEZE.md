# DATA FREEZE v1 (RL8) — status: TAGGED `data-freeze-v1` → `0563cda`

Every number below is a `docs/NUMBERS.json` key (R19). Regenerated 2026-11-20 by `gen_numbers.py` (clone copy, commit 078f10d base + F1 changes). Values unchanged by M2B.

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

**Tag `data-freeze-v1`: CREATED on `0563cda`** (annotated; pushed to origin). Created at the close of F1 after the requirement-by-requirement check in `docs/f1/F1_VERIFICATION.md`. Data changes after this point follow RL8: only for a defect that shows on a built page, one line each on the board. The tag is not retargeted.

## Waivers and rulings
- RL1 — FX9 provenance bar (5 %, 7.8 % measured): WAIVED by lead. The lead's word is "WAIVED"; it is not one of the R1 status words, so it is recorded as the lead's term.
- RL2 — K1 live LCP 346–364 ms: CLOSED by lead ruling, under the 1.0 s budget.
- LD17 performance waivers: unchanged (`docs/PERF_WAIVERS.json`, two `/jobs/design` entries). RL6 removes them in F2.

## Known data defects (recorded, not repaired)
- **Slug collision (Purulia notices): fixed in M2B (`eea52b1`).** Two notices share the 80-character slug `recruitment-notification-under-department-of-health-family-welfare-office-of-the` (memo 990 and memo 1039). Relations now carry a `notice_key` (the slug, or slug plus a memo hash when the slug collides). The export aborts on an ambiguous join, and the build fails on duplicate keys. Public counts are unchanged.
- **Zero-link evidence gaps (audited, M2B commit `eea52b1`).** 3 of the 216 rows (`clerk-2`, `miscellaneous-services`, `staff-nurse`) had blank evidence fields. A real corpus search was recorded; the verdict stays `NO-EXAM-NAMED` and is unverified (no exam designation found in the corpus outside exam directories).
- **Department count unreconciled.** Database 50, category `departments` 46, handover 47. Withheld from every published page.
- **Exam links, public versus database.** Database `exam_post` 145 rows; 10 of them belong to internal-only posts, so the public file has 135.
- **Syllabus topics.** `exams.json` has no topic field; 0 of 35 exams have topics present. Stages and subject groups are recorded per exam, in two batches (25 + 10), in `docs/f1/syllabus_completeness.csv`. Anything empty renders nothing.
- **Syllabus stage coverage.** 17 of 35 exams have subjects for every stage; 18 are PARTIAL (at least one stage has no subject list).
