# W2 — fixes (FX1–FX6) and posts (W2-A … W2-D)

## FX1 — W1's evidence, re-sent

W1 task table, raw break-its and the R13 proof are in the previous message and re-stated in this
wave's report. Handover: `APEXIA_MASTER_HANDOVER.md`, heading `# PART J` (W1) and `# PART J2 —
CORRECTIONS (W1, appended; nothing above is edited)`; PART J2 holds the X-statuses and LD1–LD9.
R13 for the W1 push: deployment `f7cab9d7` built `62bdb4a`; `5a139b81` built `08011a1`;
`/jobs-skeleton` 200 / 20,267 B, `/jobs/design` 200 / 16,792 B, `authorities.json` 277,
`posts.json` 352 (at the time), `search-index.json` 671, CSV rows 675.

## FX2 — the link T9 lost

`accountant` → `urban-development-municipal-affairs-department` restored. `post_department` 237 → 238,
`posts.without_department` 137 → 136, exactly as the lead predicted. Then the break-it was rebuilt
under LD11 and re-run:

```
BEFORE  19 tables  fingerprint 5061da2bd5f37e68239a194919d3deaf
BREAK   post exists: 0 (expected 0) · post_department 237 (before 238)
AFTER   19 tables  fingerprint 5061da2bd5f37e68239a194919d3deaf
X4-T9 PASS — post_department 238 rows · RESTORE CLEAN
```

## FX3 — the full route table

Generated, not transcribed: every distinct `methods` set with its count, a TOTAL row equal to
`watch.rows`, `identity.routes_sum_to_watch_rows` and `identity.cadence_sum` both PASS at 218.
`legacy-tls` (3), `reader-relay` (4) and `browser-link` (4) are in the table as their own states —
they were never merged away; the W1 table simply stopped at the sets it had room for, which is a
defect of the table, not of the data.

## FX4 — the document is rendered

`docs/RECONCILIATION.tmpl.md` + `docs/NUMBERS.json` → `docs/RECONCILIATION.md`. The host arithmetic
is now `214 corpus + 2 added hosts + 3 found − 1 duplicate = 218`, and the surviving row is named
`webel.in` while the deleted one is `www.webel.in`. The build test fails on an unfilled placeholder
or a `key = number` sentence that disagrees with the data; both break-its are in the wave report.

## FX5 — live claims

`docs/LIVE_CLAIM_AUDIT.md`: eight findings, five sentences suppressed or rewritten at the source, one
allowed with its reason ("Closes today" is a status derived at runtime, not a freshness claim), two
patterns found nowhere.

## FX6 — performance

`docs/PERF_BASELINE.json`, `docs/BUDGETS.md`, `app/jobs/_tests/assert-perf.mjs`. Headless Chromium
would not start (missing `libnspr4.so`); three launch methods failed, the fourth — installing the
shared libraries — worked, so the vitals are measured, not excused.

## W2-A — exam links

`POSTS 352 → 348 · exam_post 138 · linked posts 125 · zero-link posts 223` (at the time of the
audit: 352/138/125/227 before W2-B deleted the four junk rows).

Every one of the 236 zero-link posts was scanned against all 20 corpus files for its designation and
for the 35 examination names in the same line — not only the 25 sampled. **15** posts had corpus
lines naming an examination. **9** survived a strict check (the designation must appear in that
examination's own row) and were linked with file, line and the verbatim line; **6** were rejected and
deleted again because the line named the examination but not the designation. Evidence in
`apexia_synthesis/w2/W2A_EXAM_LINKS.json` and `W2A_VERDICTS.json`.

The 25 sampled zero-link posts, each with a file:line or the note that the corpus has no verbatim
line: in `W2A_EXAM_LINKS.json` under `sample`. Verdict: **PARTIAL** — the scan is complete, the
sentence stays suppressed (LD13) until every remaining zero-link post has been through the same
check by hand, task `W2-A2`.

## W2-B — post junk

`apexia_synthesis/w2/W2B_JUNK.md`. Four parser artefacts deleted, three short names kept with
reasons, the inserted/kept split measured at 252/96 rather than 256/76.

## W2-C — merged examinations

`jobs.exam.variants` (jsonb) now carries, for all 35 examinations, every source row's own stage text,
subject text and post list, with the source file. **16** examinations have more than one source row —
the same 16 groups that were merged. What the corpus does **not** carry per row is a qualification or
an age limit: the rows are CSV cells of authority · examination · posts · stages · subjects. Nothing
was lost, because nothing was there; no limit was invented. Public exam count stays 35.

## W2-D — categories

19 distinct categories, and their counts sum to all 277 authorities — `identity.categories_sum_to_authorities`
PASS. The lead's worry ("22 hosts may have no category") is disproved: zero authorities have a null
or empty category.

What the count did expose: **18 authorities are register members, not bodies** — rows such as
`pscwb`, `wbprb`, `wbcssc`, `wbbpe` with `category = "register member (…)"` and **no host**, while
the real bodies (`psc-wb-gov.in`, `prb-wb.gov.in`, `westbengalssc-com`, `wbbpe-wb.gov.in`) sit in the
directory as well. This is the webel defect again, eighteen times. It is not fixed here because
`jobs.register_member.authority_slug` points at those rows and a blind delete would strip the
registers; the remap is task `W2-D2`, with the 18 slugs listed in `apexia_synthesis/w2/W2D_CATEGORIES.md`.
