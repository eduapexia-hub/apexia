# UNIVERSE RECONCILIATION — amendment A1

**Status: complete. Every number below is produced by script from the data. None is typed by hand.**
Regenerate with:

```bash
python3 ~/apexia_kit/tools/corpus_fetch.py      # 20/20 corpus files -> apexia_synthesis/corpus
python3 ~/apexia_kit/tools/universe.py          # hosts  -> data/universe.json
python3 ~/apexia_kit/tools/names.py             # name candidates (audit aid)
python3 ~/apexia_kit/tools/context.py           # one evidence line per host (audit aid)
python3 ~/apexia_kit/tools/gen_authorities.py    # rows   -> data/authorities.json + authorities_report.txt
python3 ~/apexia_kit/tools/exams.py             # exams  -> data/exams.json
python3 ~/apexia_kit/tools/named_bodies.py      # named-but-no-URL bodies
```

---

## 1. The six numbers the senior reviewer found inconsistent

| # | What the blueprint said | What is now measured | Why the difference existed |
|---|---|---|---|
| 1 | category rows summed to **196**, not 218 | **214** rows, and the 14 categories sum to **214** | The 196 figure was a hand-tallied table; the 218 was a different hand tally. Neither came from data. Both are now replaced by `Counter(category)` over the row list. |
| 2 | tiers summed to **222** | A **62** + B **40** + C **106** + legacy **6** = **214** | The blueprint asserted confidences by eye. Confidence is now **derived**: A = named in 3+ corpus files, B = 2, C = 1, legacy for superseded domains. |
| 3 | "14 categories" listed only 13 | 14 categories, all present, summing to 214 | One category (health) had been dropped from the display table while its rows were still counted. |
| 4 | deep links "15" in one place, "36" in another | **95** watchable URLs across **80** hosts; of which **23** are district recruitment pages | The "36" was a guess at 23 districts × extra paths; the "15" was a partial list. The district table in the corpus gives **23** pages exactly (21 × `/notice_category/recruitment/`, North 24 Parganas `/notice/recruitment`, South 24 Parganas `/recruitment`). The extra 72 watch URLs come from boards, departments, courts and corporations and were never counted before. |
| 5 | "10 principal authorities" vs "11" | **12 HOT sources** = 11 statutory recruiters/boards + 1 department | The list is now explicit, not a number: WBPSC, WBPRB, WBHRB, WBMSC (Municipal), WBSSC (School), WBCSC (College), WBBPE, WBMSC (Madrasah), WBGDRB, WEBCSC, WBPRMS — plus the Health Department's own recruitment list, which is not a board but publishes vacancies the board does not. |
| 6 | host count 218 | **214** | 4 phantom hosts were line-wrap artifacts, not websites. See §2. |

---

## 2. Why 214 and not 218: the four dropped artifacts

The corpus is PDF and markdown text, so long URLs wrap mid-token:

```
https://www.westbe
ngalssc.com
```

A naive regex turns that into two hosts and invents a body. The extractor now
re-joins **177** wrapped tokens before extracting, then rejects structural
artifacts. Four remain as prefixes of a real host and were removed **with proof**:

| Dropped | Proof it is not a website |
|---|---|
| `wb.gov` | always the wrap tail of `wb.gov.in`; no standalone occurrence |
| `psc.wb.gov` | always the wrap tail of `psc.wb.gov.in` |
| `prb.wb.gov` | always the wrap tail of `prb.wb.gov.in` |
| `hrb.wb` | always the wrap tail of `hrb.wb.gov.in` |

One suspected artifact was **kept**, because the corpus proves it is real:
`webcsc.org` appears standalone 8 times while `webcsc.org.in` appears once. Both are
now separate rows. Merging them would have deleted a real website — exactly the
failure the owner warned about.

Also rejected as artifacts (never websites): bare TLD strings (`com`, `org.in`,
`ov.in`), single-letter hosts (`b.com`, `l.in`, `y.org`) and every truncated
`https://www.<partial>` fragment.

---

## 3. Normalisation rules now applied (A1)

```
lowercase  ·  drop scheme  ·  drop port  ·  drop path  ·  drop query
drop a leading www. / www2. / m.          (same site)
KEEP meaningful subdomains                (psc.wb.gov.in ≠ prb.wb.gov.in)
strip trailing punctuation the prose left attached ( . , ; : ) " ' ` | * )
```

`site` (the registrable domain) is computed and stored for grouping and reporting.
It is **never** used to merge rows: `wbmsc.com` (Madrasah Service Commission) and
`wbmsc.gov.in` (Medical Services Corporation Ltd) are different bodies on different
domains and stay separate.

---

## 4. What the 214 consist of

| Axis | Breakdown |
|---|---|
| **Category** (14, sums to 214) | departments 46 · districts 29 · education 27 · psu 20 · commissions 16 · other 15 · municipal 15 · health 9 · judiciary 9 · transport 7 · panchayat 6 · power 6 · master 5 · police 4 |
| **Domain authenticity** (publishing axis, B1) | O1a 124 · O1b 70 · O2 12 · X 8 |
| **Corpus confidence** (evidence label only) | A 62 · B 40 · C 106 · legacy 6 |
| **Lifecycle** | active 173 · unverified 24 · temp 10 · legacy 6 · merger-pending 1 · dissolved 0 |
| **Watch cadence** | HOT 12 · WARM 41 · COOL 116 · COLD 4 · none 41 |
| **Names** | stated word-for-word by the corpus **152** · expanded from the domain and flagged **62** |

The 41 rows with cadence `none` are the rows that have no URL at all, or an
unverified one: they are listed, named and explained, and they are never watched.

---

## 5. Authorities named with no URL (never counted as reachable)

Amendment A1 requires these to appear and requires them to be excluded from the
reachable count. Volume 3 of the corpus states that the West Bengal State Council
of Higher Education lists **31 state universities**, then names them. Extraction
returns **31** — the corpus's own claim is confirmed rather than repeated.

→ `data/named_bodies.json`, status `named, URL not yet confirmed`.

Still to be extracted at M1 (each needs a per-body reading pass, so they are not
half-done here): the state public-sector undertakings named in Volume 3's SPSE
section, the 23 Zilla Parishads implied by Volume 2, and the district court
establishments Volume 2 says need individual inspection.

---

## 6. Exams and posts

| Table | Measured | Mapped |
|---|---|---|
| `2search__CSV` | **24** data rows (the blueprint said 23) | every row → an Exam entity |
| `1stSearch__CSV.pdf` | **32** data rows | every row → an Exam entity |
| **total rows** | **56** (the blueprint said 55) | **0 orphans** |
| **canonical exams** | **35** | WBCS groups A–D collapse to one exam with four variants; the corpus's fused rows ("Upper Primary TET & SLST", the WBMSC umbrella, the High Court umbrella) are split and the split is recorded |
| `EcosystemC` §C post directory | **115** post rows: **15** Group A, **15** Group B, **85** Group C | Post entities at M1 |

→ `data/exams.json` carries every row with its file and row number, so any single
line can be traced back to the page it came from.

---

## 7. The one reconciliation that is still open

`dcourts.gov.in` is named by **one** corpus file, so measurement labels it
confidence C even though a High Court notice quoted in that same file says it is the
replacement for the discontinued district-court URLs. Confidence is not raised by
argument; it stays C. Its **authenticity** is O1a because it is a government
domain, and authenticity is the axis that gates publishing — so the distinction has
no bad consequence. Recorded here so the discrepancy is not mistaken for an error.

---

## 8. Evidence

| File | What it holds |
|---|---|
| `data/universe.json` | 214 hosts, each with the corpus files that name it, its URLs and its paths |
| `data/authorities.json` | the 214 curated rows (name, category, roles, authenticity, confidence, status, watch config, contact) |
| `data/authorities_report.txt` | the reconciliation report, generated |
| `data/exams.json` | 56 rows → 35 exams, with the merge map |
| `data/named_bodies.json` | 31 universities named with no URL |
| `data/source-routing.json` | per-host reachability, pass 1 and pass 2 |
| `corpus/manifest.json` | the 20 source files with sha256 and word counts |
