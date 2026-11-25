# FX17 + FX18 record — provenance of posts without a source line (LD18), FX9

Status (R1 words):
- **FX17 (trace the 85 posts with no source line by three methods): PASS.** Methods run in order over the 20 corpus text files (`apexia_kit/tools/fx17_trace.py`, output `docs/w2/fx17/trace_results.json`):
  - M1 exact: the full name (parenthetical removed) whole-word on one line → 50 traced.
  - M2 normalised: name tokens with connectors removed, as an ordered run on one line → 3 traced.
  - M3 token-set: all significant tokens on one line, with at least one distinctive token (head words such as teacher, assistant, school, co-operative cannot trace a post alone) → 5 traced.
  - Result: 58 traced, 27 untraced of the 85. The 263 rows traced at W2 are unchanged.
  - Tightening record: the first M3 version (75% of tokens) traced posts on generic words only (e.g. "Assistant Teacher", "school", "co-operative"), spot-checked and tightened before the final run. The M3 hits that remain (5) were read individually; 4 of 5 are whole-designation matches ("Civil Judge (Junior Division) - via WBJSE", "Deputy Director of Technical Education", "Matrons (Group D) in State-aided schools", "Sub-Inspector / Sub-Inspectress (UB/AB), Sergeant"); "Community Health Officer NHM/District" is traced on a line that names NHM hiring Community Health Assistants, which is a weaker match and is marked as M3 in the file.
- **FX18 (UNTRACED ≤5%, else BLOCKED-2 with breakdown; statuses in R1 words): BLOCKED-2.** 27 / 348 = **7.8 %** remain UNTRACED after three methods (LD18 bar 5 %). Breakdown: `docs/w2/untraced_posts.csv` (27 rows). Every name token of the 27 appears somewhere in the corpus; none is on one line in the stored form (wording differs). None is hidden or deleted (LD18). Per LD18 this is reported to the lead; the owner is not asked.
- **FX9 (provenance): BLOCKED-2** — the 5 % bar is not met on 348 posts (27 untraced, 7.8 %; on the 85 original rows, 27 / 85 = 31.8 %).

## Internal state (LD18)
- `docs/w2/post_provenance.csv` now has `provenance_state` ∈ {TRACED, UNTRACED} and `trace_method_fx17` for all 348 rows: TRACED 321, UNTRACED 27.
- NUMBERS: provenance.rows 348 · provenance.unverified 27 · provenance.unverified_pct 7.8.
- DB: no provenance column added (the state is internal to the CSV; OPEN for the lead if a DB column is wanted).

## AGENT DECISION AD-FX17-1
- The traced rows get their `source_file`/`source_line` from the first hit (M1 → M2 → M3). Reversal: restore `docs/w2/post_provenance.csv` from git commit `6f91399` (before this change).
