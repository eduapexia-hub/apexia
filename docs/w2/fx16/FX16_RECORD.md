# FX15 + FX16 record (K7, K3, seeded quotes, UNRESOLVED, recall test)

Status by item (R1 words only):
- FX15 (K7, typed-count scan extended to out/ and public/*.html): **PASS** — `scripts/assert-r18.mjs` now scans out/**/*.html|txt and public/*.html. Jobs surface (3 pages, 12 typed counts): PASS, all NUMBERS values. Site scan (2,598 files, 1,509 typed counts): 822 not NUMBERS values outside Jobs, reported by area, not failed (R15: `/` is outside Jobs and is not edited). Outside-Jobs hits include the news figure "5,893 posts" on `/`, `/notifications` and `index.txt` (3 files). That figure is not a NUMBERS key and is recorded here, not edited.
- FX16a (K3, 9 vs 21 evidence links): **PASS** — the gap is closed. The 21 evidence-bearing exam links were checked against their cited lines by the written rule (below). Result: 21 → 16 (all COUNTS): 6 demoted (AD-FX16-1: 4; AD-FX16-2: 2), 1 added (AD-FX16-3: junior). `docs/w2/fx16/evidence_links_final.csv`.
- FX16b (3 non-verbatim seeded quotes): **PASS** — the group-A/B/C quote was a 160-character fragment and is replaced by the full cited line (verbatim). The other two quotes are verbatim substrings of their lines, but the lines do not qualify for their stored post (noted). Corrected table: `docs/w2/seeded_quotes_fx16.csv`. Original kept: `docs/w2/seeded_quotes.csv`.
- FX16c (UNRESOLVED rows decided by the written rule): **PASS** — 26 rows decided (AD-FX16-4). 0 UNRESOLVED remain.
- FX16d (recall test): **PARTIAL** — on the 25 seeded rows, the rule agreed with the recorded decision on 22/25 before corrections. The 3 disagreements are each explained and corrected (junior, inspector, fire). The sample is 25 rows, so generalisation is untested. Output: `docs/w2/fx16/rule_results.json`.

## The written rule (applied everywhere; `apexia_kit/tools/fx16_rule.py`)
A hit counts only if all three hold: (1) the quote is a verbatim substring of the cited line; (2) the post's name, with parenthetical qualifiers removed, appears whole-word on that line (case-insensitive); (3) a named exam title, not a commission acronym (WBPSC, WBPRB, WBHRB, WBBPE, WBSSC, WBCS, WBCSC, WBMSC), and not the designation itself, appears whole-word on the same line.

## K3 decomposition (live, after FX16)
- Linked posts 132 = 116 W1 set (evidence-free links, audited by W2-A) + 16 evidence-bearing links (rule COUNTS).
- Link rows 145 = 129 evidence-free + 16 with evidence. Ledger wording in `ledger_changes.md` updated.
- The old 12 "evidence-bearing links with no ledger record" were not in the W1 set: 116 posts have evidence-free links only (DB query). They are now each recorded in `evidence_links_final.csv` or in the AD list below.
- Zero-link posts 216 (DB). `docs/w2/zero_link_posts.csv` holds 220 rows: the 4 extra rows are not reconciled (OPEN, reported to lead).

## Decisions (AGENT DECISIONS; each with its reversal)
- **AD-FX16-1** Demoted four evidence-bearing links that failed the rule on the cited line: clerk-2 (the cited line ends at "Lower Division"; "Clerk" is not on it), staff-nurse (board list, no named exam), west-bengal-audit-service-officers ("Audit and Accounts Officer" on the line, not the stored name), west-bengal-civil-service-executive-group-a (the line says "(Exe.)" and "Examination", not the stored name). Rows saved: `docs/w2/fx16/demoted_links_rows_before.jsonl`. Reversal: re-insert those rows and set exam_link_state LINKED.
- **AD-FX16-2** Demoted inspector-backward-classes-welfare (FX8 LINK-ADDED; cited line "Inspector of Backward Classes Welfare", the stored name has a comma) and miscellaneous-services (its cited line names "Miscellaneous Services" only as the exam title, so the only tie is the post naming its own exam). Rows saved: `docs/w2/fx16/demoted_links_rows_before_2.jsonl`. Reversal: restore those rows and set LINKED. If the lead accepts "of"/"," as equivalent, the inspector link is restored.
- **AD-FX16-3** Linked junior (Junior Engineer) to sae-psc (Sub-Assistant Engineer Examination) on `1stSearch__CSV.pdf.txt:20`: the line lists "Junior Engineer (Civil, Mech, Elec)" under "Sub-Assistant Engineer (SAE)". Reversal: delete that exam_post row and set NO-EXAM-NAMED.
- **AD-FX16-4** Resolved all 26 UNRESOLVED rows to NO-EXAM-NAMED: no candidate line (zero-link search hit or own evidence line) both ties the designation to a named exam. Candidate lists: `docs/w2/fx16/unresolved_by_rule.json`; the list of rows before the change: `docs/w2/fx16/unresolved_before_ad4.jsonl`. Reversal: set those rows back to UNRESOLVED. This also reverses AD-W2b-1's holding state for the seeded hit at Ecosystem__EcosystemB.pdf.txt:439.

## Live counts after FX16 (NUMBERS.json, regenerated)
posts 348 · linked 132 · without exam link 216 · link rows 145 · evidence rows 16 · NO-EXAM-NAMED 216 · UNRESOLVED 0 · LINKED state 132 · identity 132 + 216 = 348.
