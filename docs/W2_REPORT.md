# W2 REPORT (R17) — rendered from template LD12 (W2b FX7)

## 1. Summary
- W2 closes with FX1–FX12 receipts in W2B_REPORT; this file is the W2 table only.
- Posts 348 · exam links on 137 posts (150 rows) · 211 posts without a link.
- Zero-link enumeration: 220 posts × 20 files; LINK-ADDED 9 · NO-EXAM-NAMED 192 · AMBIGUOUS/UNRESOLVED 19.
- Provenance BLOCKED: 85/348 (24.4 %) unverified vs 5 % bar (R4).
- Register members 70 (11/31/7/21) unchanged; 9 duplicate authorities removed.
- Speed: cold-landing JS on /jobs/design 225.4 KB gz vs 90 KB cap — BREACH, waived to W3-SHELL.
- LCP /jobs/design 1,756 ms (median of 3) vs 1,000 ms — BREACH, waived to W3-SHELL.

## 2. Task | Verdict | Artefact | Commit
Verdicts for FX1–FX6 and W2-A…W2-D are taken from ADDENDUM 2 §1 (the GOOD list and the open list). Commit ids are from the session record. The W2 task names are not reconstructed here; `git show <commit>` is the source for each.
| Task | Verdict | Artefact | Commit |
|---|---|---|---|
| Restored exam link (W2) | GOOD (ADDENDUM 2 §1) | exam-link audit, file+line | 9a7a3aa |
| 19-table checksum under LD11 | GOOD (ADDENDUM 2 §1) | T9 fingerprint | 6119aea |
| 5 suppressed sentences proved on live page | GOOD (ADDENDUM 2 §1) | LIVE_CLAIM_AUDIT.md | 6119aea |
| 4 junk rows removed (posts 352 → 348) | GOOD (ADDENDUM 2 §1) | posts.json | 08011a1 |
| 19 categories summing to 277 (at W2) | GOOD (ADDENDUM 2 §1) | NUMBERS.json | 62bdb4a |
| Chromium working; assert-perf with a break-it | GOOD (ADDENDUM 2 §1) | assert-perf.mjs | 6119aea |
| BUDGETS document with quotes and a definition | GOOD (ADDENDUM 2 §1) | docs/BUDGETS.md | 6119aea |
| W2 report (R17) | H1 — was missing; this file is the W2 report | docs/W2_REPORT.md | this commit |
| W2-A exam audit | NOT YET PASS (LD13: the "exam not named" sentence stays hidden) | w2/ audit JSONs | b1cb8d0 |
| W2-B provenance (FX9) | BLOCKED (R4) | docs/w2/post_provenance.csv | this commit |
| W2-C exports / search index | PASS (identity 658 = 658) | public/data/jobs/search-index.json | this commit |
| W2-D register fix (FX10) | PASS | docs/w2/ + DB fingerprint | this commit |
| FX8 zero-link enumeration | PASS with 5 demotions | docs/w2/zero_link_posts.csv | 9 batch commits + this commit |

## 3. Evidence excerpts
- Fingerprint T9 (LD11): BEFORE 2ec3f6716421145bd3689e7726e2f2b2 → AFTER 1654c7fd30b3ef570b1d73bdf44ae83e; tables changed: authority, register_member only.
- assert-numbers: PASS — 132 numbers, 8 identities.
- assert-perf: PASS with 3 waivers (see W2B_REPORT).

## 4. AGENT DECISIONS
- AD-W2-1: 5 LINK-ADDED rows demoted to AMBIGUOUS (D38: designation not verbatim on the cited line).
- AD-W2-2: waive the cold-landing and LCP breaches to W3-SHELL (LD15).

## 5. Open items
- OI-W2-1 provenance identity not yet in NUMBERS (BLOCKED).
- OI-W2-2 3 of 25 seeded quotes do not carry the designation verbatim (`docs/w2/seeded_quotes.csv`).
- OI-W2-3 W2-A still not PASS; the public "exam not named" sentence stays hidden.

## 6. PERF
- Cold-landing JS /jobs/design 225.4 KB gz (cap 90 KB; target 30 KB) — BREACH, waived W3-SHELL.
- Jobs chunk 1,214 B gz; M2 total 6,338 B gz; LCP 1,756 ms vs /jobs-skeleton 272 ms.

## 7. Phone links
- Per-deployment live links: see W2B_REPORT R13 section.
