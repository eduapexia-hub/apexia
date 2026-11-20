LEAD ORDERS — ADDENDUM 3 (after the W2b status review)

Save this message VERBATIM as apexia\_synthesis/LEAD\_ORDERS\_ADDENDUM\_3.md

and commit it. LEAD\_ORDERS.md, ADDENDUM\_1 and ADDENDUM\_2 stay in force.

If they conflict, ADDENDUM\_3 wins. Re-read all four plus WAVE\_STATE.md

at the start of every session. Never edit them.



=== 1. VERDICT ===

GOOD (keep): withdrawing the premature "COMPLETE"; stopping FX9 at 24.4%

as ordered; the honest "zero JS" retraction; logging the T5 gap; the

identities (136 numbers, 10 identities); the stale-count deploy fix.

W2b IS STILL OPEN. Do W2b-CLOSE below (FX13–FX18). Do not start W3.

K1  Live /jobs-skeleton LCP was 328 ms (W2) and is 524 ms now. Same

    budget, 60% slower, unexplained. Speed is the owner's top priority.

K2  You waived /jobs/design yourself. Only the lead waives budgets. See

    LD17: I grant a formal, time-limited waiver, and the build must read

    it from one file.

K3  W2-A recorded 9 links; the database holds 21 evidence-bearing links

    (150 link rows, 137 linked posts). zero\_link\_posts.csv has 220 rows

    but 211 posts are zero-link today. Nothing reconciles these.

K4  Seeded quotes: 22 of 25 verbatim. 20 posts UNRESOLVED. 191

    NO-EXAM-NAMED rows: only 25 checked by hand. "Owner correction

    needed" and "owner judgement" break O2/R8: you decide by the written

    rule (a hit counts only if the line ties that designation to a

    named exam), log an AGENT DECISION with a reversal, and move on.

K5  Authorities 277 → 268 (FX10 removed 9). No ledger split: how many of

    the 9 were origin corpus, named-no-URL, or research-added? Where did

    each one's source line, watch row and contact row go? FX10 is

    re-graded PARTIAL until this is shown.

K6  The last deployment (bbd1fe94) is at d4b1fc1. HEAD is ac3f776.

    Four commits are not shown as deployed. R13 is unproven for HEAD.

K7  Typed counts remain in out/ (e.g. "5,893" on out/index.html). T5

    does not scan public/\*.html (OI-W2b-9).

K8  Status words: "Done, with open items" and "Done, with one re-check

    pending" are not allowed. Use PASS / PARTIAL / OPEN / BLOCKED /

    WITHDRAWN only (R1).

K9  FX9: 85 of 348 posts have no recorded source line. This needs a

    real unblock plan, not a stop.

K10 The report said the line "WAVE W2b COMPLETE" waits for the owner's

    review. Wrong gate. See R20.



=== 2. NEW DIRECTIVES (append to handover PART J) ===

LD17 PERF WAIVERS. Create docs/PERF\_WAIVERS.json, one entry per waiver:

     {route, rule, reason, granted\_by:"lead", expires:"W3-SHELL"}.

     I grant exactly one: /jobs/design against the LD15 cold-landing

     90 KB cap and the 1.0 s LCP, because it is a noindex lab page,

     not a visitor landing page. assert-perf reads ONLY this file. The

     build fails if a waiver is used for any route not listed, or for a

     rule not listed, or after the expiry task is DONE. No other route

     may breach any budget. No Jobs page that visitors land on may ship

     in the heavy shell. The existing site home "/" is outside Jobs:

     do not edit it (R15). Only measure it and note it in the handover.

LD18 FX9 POLICY. Do not delete any post for lack of a source line, and

     do not hide any now. After the methods in FX17, add an internal

     column provenance\_state ∈ {TRACED, UNTRACED}. If UNTRACED is ≤5%

     of posts, FX9 passes with the list published in

     docs/w2/untraced\_posts.csv. If it is &gt;5% after all 3 methods,

     mark BLOCKED-2 with the breakdown and tell me; I decide whether

     those posts are held out of public files. Never ask the owner.

R19  Every claim of a count in chat or docs cites a NUMBERS.json key or

     a command output. Every status line uses the R1 words only.

R20  You may emit "WAVE W2b COMPLETE — send CONTINUE" when every task

     FX7–FX18 is PASS, or BLOCKED with R4 evidence. The lead reviews

     after that. The owner is never the gate.



=== 3. WAVE W2b-CLOSE (do now; commit and update WAVE\_STATE per task) ===



FX13 (K5, K3, FX7b) Ledger and receipts.

  a) docs/w2/ledger\_changes.md, rendered from NUMBERS.json (LD12).

     Section 1, posts: the exact slugs behind 352 → 348 and the reason

     for each (the 4 junk rows of D37). Section 2, authorities: the 9

     removed rows, one line each: slug, origin, host, canonical row it

     was merged into, what happened to its watch row, contact row,

     register membership, and its source file:line. Then print the new

     identity "corpus + named-no-URL + research-added = authorities

     total" with the live split. If any removed row was origin corpus,

     show that it is a U2 normalisation duplicate (same host after

     www-stripping) with the proof. If not provable, restore it.

     Section 3, one table of every figure that moved since W1: key,

     old, new, reason.

  b) Re-grade FX10 to PARTIAL until a) is PASS. Then update it.

  c) Paste the raw assert-perf break-it output (FX7d) into

     docs/W2B\_REPORT.md and chat: break → fail → restore with LD11

     checksums.

  d) R13 for HEAD. Cloudflare Pages API: list the latest 5 deployments

     with id, status and commit SHA. If HEAD ac3f776 is not the live

     deployment, find out why (not triggered, failed, or docs-only).

     Trigger or fix, then curl the live bytes and counts: authorities

     268, posts 348, exams 35, notices 7, registers 4, search-index

     658, and the 5 CSVs (268/348/35/7/4). Grep the live HTML for stale

     typed counts: "352", "277", "671", "675", "263", "265", "99 posts".



FX14 (K1, K2, FX11) Speed proof, measured live.

  a) JS-off: curl the LIVE /jobs/design and /jobs-skeleton HTML with no

     JavaScript. Show raw: byte size, whether the primitives and real

     words are in the markup, and a word count of visible text. If

     /jobs/design is empty without JS, find the cause (a 'use client'

     file, a provider in the root layout, or something else) and say

     whether it can be server-rendered inside app/jobs/\*\* (R15). If

     not, record the evidence.

  b) Cold-landing JS total, live: list every script URL with its gzip

     bytes for /jobs-skeleton, /jobs/design and "/". Record the sum.

  c) LCP regression. Re-measure live /jobs-skeleton: 5 runs, mobile

     emulation, 4× CPU, slow-4G, same method as W2, median and spread.

     Then A/B: build the W2-era commit and the current HEAD locally

     with identical settings. Find which change moved LCP (HTML size,

     data inlined, CSS, JS, font stack, cache headers). Fix it if it is

     ours. Target ≤ the W2 figure, hard limit 1.0 s. Record the cause.

  d) LCP for the live /jobs/design with the method that works (chromium

     new headless, or Lighthouse CLI, median of 3). Record in

     docs/PERF\_BASELINE.json. Implement LD17 and make assert-perf read

     docs/PERF\_WAIVERS.json. Break-it: remove the waiver → the build

     fails; use it on another route → the build fails; restore.

  e) Update docs/BUDGETS.md with live cold-landing rows. Any budget

     claim without a live number is marked PARTIAL.



FX15 (K7, OI-W2b-9) R18 closure.

  Extend the typed-count scan to out/\*\*/\*.html and public/\*.html and

  the JS bundles' string literals. List EVERY number-like token of 3+

  digits or with a thousands comma (including "5,893") and classify it:

  DATA (must read from NUMBERS.json at build time), or CONSTANT (not a

  data count: a CSS size, an HTTP code, a date) with a one-line reason

  in an allowlist file. A DATA token not generated from NUMBERS.json

  fails the build. Break-it: insert a stale "263" into public/ HTML →

  the build fails; restore with checksum.



FX16 (K3, K4, W2-A2) Exam-link audit closure.

  a) Reconcile and print: 9 vs 21 evidence links. List the 12 links

     that the W2-A record missed (post slug, exam, evidence file:line,

     verbatim text, which task added each, and when). Append a handover

     CORRECTION. Do not call this an "owner correction".

  b) Reconcile zero\_link\_posts.csv: its row count, the verdict counts,

     and the live zero-link count (211), with the arithmetic.

     Regenerate it so rows = posts with zero link now, plus a separate

     file for LINK-ADDED rows.

  c) Fix the 3 non-verbatim seeded quotes: replace each with the exact

     file:line text, or change the verdict if the line does not support

     it. After that, 25 of 25 must be verbatim, shown by a script that

     diffs the quote against the file line.

  d) The 20 UNRESOLVED and assistant-teacher-classes-ix-x-secondary:

     decide each by the written rule (D38). Print the raw lines and

     the decision for all 20. Anything left AMBIGUOUS needs a reason.

     Log an AGENT DECISION with a reversal. No owner questions.

  e) RECALL TEST. Run the finder blind on the 137 posts already

     LINKED. Report how many it re-finds, and print each miss. If recall

     is below 95%, fix the finder and re-run it on the 191

     NO-EXAM-NAMED rows. Add 2 more seeded batches of 25 NO-EXAM-NAMED

     rows with the raw corpus lines checked by hand (50 more checked).

  f) W2-A is PASS only when a), b), c), d) and e) are PASS. Until then

     the sentence "exam not named by the corpus" stays suppressed

     (LD13). If W2-A is PASS, the sentence may return ONLY for

     NO-EXAM-NAMED rows. Re-run X4 and regenerate exports and index

     with every identity green.



FX17 (K9, FX9) Post provenance unblock.

  a) Classify the 85 unverified posts by origin: (i) inserted from the

     Ecosystem C tables, (ii) updated, (iii) kept because exams.json

     names them, (iv) from the old search-result column, (v) other.

     One table with counts.

  b) Method 1: trace via exams.json, then through that exam's source

     row in the CSVs (2search, 1stSearch) to the file:line that lists

     the post.

     Method 2: normalised-designation and alias grep across all 20

     corpus files (batches of 25, commit per batch).

     Method 3: the original insertion record (x2\_posts.json, the M1b

     generator inputs, git history of the first insert) to recover the

     source string and file.

  c) Record each post's chain in docs/w2/post\_provenance.csv. Source

     file and line stay INTERNAL (never in public files). Add the

     provenance\_state column and an identity. Apply LD18.



FX18 (K8) Status hygiene.

  Rewrite every status in WAVE\_STATE.md and the report to R1 words.

  Every PARTIAL, OPEN or BLOCKED has an ID and a next action.



=== 4. PERF LINE (every wave from now) ===

Per route: HTML/CSS/JS/data raw+gz+br bytes, cold-landing JS total,

LCP/CLS/TBT median of 3 and the delta vs docs/PERF\_BASELINE.json.

Any user-facing route over a budget is a defect to fix in the same

wave. Only the PERF\_WAIVERS.json entry is exempt.



=== 5. REPORT FORMAT (R17) ===

1 six-line summary · 2 Task|Verdict|Artefact|Commit table (FX7–FX18) ·

3 evidence excerpts · 4 AGENT DECISIONS · 5 open items with IDs · 6 PERF

line · 7 phone links · RESOURCE REQUESTS: none. Commit as

docs/W2B\_REPORT.md and paste it in chat. End with exactly:

"WAVE W2b COMPLETE — send CONTINUE" (R20 conditions), then stop.

Do not start W3.



BEGIN NOW. Start your reply with:

"W2b-CLOSE START — ADDENDUM 3 committed at &lt;hash&gt;".
