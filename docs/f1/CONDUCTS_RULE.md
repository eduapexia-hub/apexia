# Conducts split (F1 task 3)

**Rule.** An authority is classed CONDUCTS if it appears in the `exam_authority` links (the database rows where exam and authority are joined, role `conducting`; equal to the `authority_slugs` field of `exams.json`) or if its corpus roles include the token `conducts`. Every other authority is PUBLISHES_ONLY. Named-no-URL bodies are classed by the same rule and marked `named_no_url = yes`; they are shown as "named; official site not provided".

**Result** (from `/tmp/conducts.json`, script `f1_conducts_split.py` run against the clone):
- authorities_total 268 (`authorities.total`)
- exam-link authorities 17 (equal to the 17 distinct authority slugs in the 59 `exam_authority` rows)
- conducts-role authorities 18
- CONDUCTS 28 · PUBLISHES_ONLY 240 · identity 28 + 240 = 268 → true
- named_no_url 37

Files: `docs/f1/conducts_split.csv` (all 268), `docs/f1/conducts_only.csv` (28), `docs/f1/publishes_only.csv` (240).
