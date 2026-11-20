# LIVE CLAIM AUDIT — FX5 (LD13)

Rule: no public sentence may stand on an open audit. If its backing audit is not PASS, the
sentence renders nothing. It is never replaced by a different claim.

Audited with `curl -s <live URL> | grep -o -i "<pattern>"` against the preview deployment
`5a139b81` (commit `08011a1`), then again after the fix against the deployment named in the wave
report. The patterns were: `not published`, `exam not named`, `today`, `moments ago`, `queued`,
`next sweep`, `will be`, `outside the window`, `sandbox can't reach`, `Watched live`, `Listed`.

| # | sentence, as it stood | where | backing audit | verdict | action |
|---|---|---|---|---|---|
| 1 | "Every authority, official, with the contact details its own page publishes — or the words **Not published**." | `public/jobs-skeleton.html` line 124 | W3-CONTACTS (OPEN) | cannot stand | **removed**; sentence is now "Every authority and official, with what each one publishes." |
| 2 | `"phone": "Not published"`, `"email": ...`, `"address": ...` on 277 authority rows | `public/data/jobs/authorities.json` | W3-CONTACTS (OPEN) + LD8 | cannot stand as a claim | **removed at source**: the export now writes an empty cell, and the page renders nothing for it. 0 occurrences of "Not published" in the file |
| 3 | "Reads directly **today**" | `app/jobs/design/Primitives.tsx`, HealthBadge state `live` | LD4 (a "today" claim needs a runtime check within 24 h; a static build has none) | cannot stand | **replaced** with "Watched live" |
| 4 | "Listed, read from the archive" | same file, state `listed` | LD4 + LD14 closed set | rewritten | **replaced** with "Listed" |
| 5 | "Read this **evening**" | same file, state `evening` | LD4 (no time word is derivable) | cannot stand | **state deleted**; the union type is now `"live" \| "listed"` |
| 6 | "exam not named by the corpus" | nowhere on the live pages (searched: 0 hits) | W2-A (PARTIAL) | may not be introduced | nothing to remove; the sentence stays out until W2-A is PASS |
| 7 | "Closes today" / "Closes in Nd" | `public/jobs-skeleton.html`, `kolkataToday()` | none — this is **not** a freshness claim | allowed | kept: a status derived in the browser from a stored `end_date`, which is what M3 requires. It asserts nothing about when the page was watched |
| 9 | "Contact not published" | `public/jobs-skeleton.html` line 330 | W3-CONTACTS (OPEN) | cannot stand | **removed**: the block now renders nothing when there is no contact |
| 10 | "Last date not published" | `public/jobs-skeleton.html` lines 159, 190 | X3 (vacancy ≠ notice) — **PASS** | allowed | kept. It is a statement about a parsed notice that carries no closing date, and X3 is PASS. It is not a contact claim and not a freshness claim |
| 8 | banned closure words ("queued", "next sweep", "will be", "outside the window", "sandbox can't reach") | live pages | R1 | none found | 0 occurrences on both routes |

## What the live page must now prove

After the deploy: `curl` both routes and grep for `Not published`, `today`, `moments ago`,
`evening`, `exam not named` — each must return 0. That command and its output are in the wave
report's evidence section.
