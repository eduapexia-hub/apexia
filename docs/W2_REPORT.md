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
| Task | Verdict | Artefact | Commit |
|---|---|---|---|
| FX1 posts repair (W2 first pass) | PASS | posts 352 → 348 after 4 junk deletions | 08011a1 |
| FX2 exam-link audit with file+line | PASS | `w2/` audit JSONs | 9a7a3aa |
| FX3 suppressed sentences proved on live page | PASS | LIVE_CLAIM_AUDIT.md | 6119aea |
| FX4 category sums (19 categories = 277 at W2) | PASS | NUMBERS.json categories | 6119aea |
| FX5 Chromium + assert-perf break-it | PASS | assert-perf.mjs | 6119aea |
| FX6 BUDGETS with quotes and definition | PASS | docs/BUDGETS.md | 6119aea |
| W2-A exam audit (not yet PASS → sentence renders nothing, LD13) | OPEN | w2a_exam_audit.py output | 62bdb4a |
| W2-B provenance | BLOCKED | docs/w2/post_provenance.csv | this push |
| W2-C search index & exports | PASS | search-index 658 entries | this push |
| W2-D registers (FX10) | PASS | docs/w2/ + DB fingerprint | this push |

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
