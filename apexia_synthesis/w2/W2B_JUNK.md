# W2-B — the post-junk audit

## 1. The split the lead asked to see

| set | measured | note |
|---|---|---|
| posts from the Ecosystem files (inserted by X2) | 252 | after the deletions below; 256 before |
| posts from the search files (kept) | 96 | the lead's figure was 76 |
| total | 348 | was 352 |

Seeded samples (seed 20261120): 25 from each set — raw string, normalised designation and source
file — in `apexia_synthesis/w2/W2B_SAMPLES.json`.

## 2. Junk found and removed, with the corpus reason

| slug | name as stored | why it is not a designation | action |
|---|---|---|---|
| `section-d` | "SECTION D" | a document heading in Ecosystem B, not a post | deleted |
| `section-e` | "SECTION E" | same | deleted |
| `section-f` | "SECTION F" | same | deleted |
| `official-pages-failed-tool-access-…` | "official pages failed tool access (e.g., direct psc/prb full content at times" | a note about the corpus's own collecting, not a post | deleted |

Post total 352 → 348. `post_department` stayed 238 and `authority_post` stayed 380 because none of
the four carried a link (checked before deleting). Reversal (D23): each is re-insertable by slug from
`Ecosystem__EcosystemB.pdf.txt`.

## 3. Names under four characters, and stopword-only names — kept, with reasons

| slug | name | reason it stays |
|---|---|---|
| `anm` | "ANM" | Auxiliary Nurse Midwife — three letters in the corpus itself |
| `gnm` | "GNM" | General Nursing Midwife, same |
| `miscellaneous-services` | "Miscellaneous Services" | the **examination** name WBPSC uses; the corpus lists it as a post in one row. It carries an exam link with file and line: a corpus ambiguity, not a parser error |

Nothing was deleted for being short. A short name is a fact about the administration, not a defect.

## 4. What the sample exposed

Nine of the 25 sampled zero-link posts have **no verbatim line in the corpus**: their designations
were normalised on the way in. That is a provenance gap, not junk — the post exists, the sentence
that named it is not recorded per row. Task `W2-B2` stores `source_line` per post.
