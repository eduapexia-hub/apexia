# LEAD ORDERS — ADDENDUM 2 (after W2 review)

Save this message VERBATIM as apexia_synthesis/LEAD_ORDERS_ADDENDUM_2.md and commit it.
LEAD_ORDERS.md and ADDENDUM_1 stay in force. If they conflict, ADDENDUM_2 wins. Re-read all
three plus WAVE_STATE.md at the start of every session and wave. Never edit them.

=== 1. VERDICT ON W2 ===

GOOD (keep): the restored link and the 19-table checksum under LD11, the 5 suppressed
sentences proved on the live page, the exam-link audit with file+line, the 4 junk rows
removed, exam variants kept, 19 categories summing to 277, Chromium working, assert-perf
with a break-it, and the BUDGETS document with quotes and a definition.

W2 IS NOT COMPLETE. Four W2 items are open and your 7-section report (R17) did not arrive.
Do W2b below. Do not start W3.

H1  No W2 report: no Task|Verdict|Artefact|Commit table. R17 was broken.

H2  After D37 the posts total is no longer 352. You gave no new figures for posts, exam
    links, post_department, search index or CSV rows, and no live-byte proof after the last
    push.

H3  SPEED: 90 KB was judged on "JS added by the Jobs route" = 1,214 B. A cold landing on
    /jobs/design loads 241,912 B gz of shared framework + 12,342 B site CSS. First paint on
    /jobs/design is 732–744 ms vs 328 ms LCP on static /jobs-skeleton. Visitors arrive cold
    from search, so the cold-landing total is what counts (LD15).

H4  /jobs/design is called "client-rendered". Required: content in the HTML with
    JavaScript off. Unproven.

H5  "M2 adds no JavaScript at all" was false: the page chunk is 1,214 B.

H6  D36: 44 hosts have no cadence. Blueprint v2 §5 says archive-read and quiet bodies are
    COLD (daily). Conflict not logged; the cadence identity must count these hosts.

H7  D40: "18 register-member authorities are not deleted" is never explained. Say in plain
    words what they are and why they exist.

H8  LCP for /jobs/design was never measured: the old headless shell does not report LCP.

BANNED closure words stay banned. A wave with open items is not "completely done".

=== 2. NEW DIRECTIVES (log in handover PART J as LD15–LD16, R18) ===

LD15 COLD-LANDING JS LAW. The decisive speed number for a read page is the TOTAL gz
  JavaScript a first-time visitor downloads, framework included. Hard cap: 90 KB gz.
  Target: ≤30 KB. A read-only page should hydrate nothing it does not need. Interactivity
  is progressive enhancement: native HTML first (<details>, <dialog>, anchors, CSS sticky),
  then one small vanilla script. If the current Next shell cannot meet the cap, the Jobs
  read pages move to a lighter shell (decided by the W3-SHELL spike, section 4).
  The 1,214 B page chunk figure remains reported, but it is no longer a PASS by itself.

LD16 COMPOSITE PORTABILITY. Components built from M2b onward must be pure functions of
  typed props that output markup, with no hooks, state or effects. They must be usable in
  any shell chosen by W3-SHELL. W2b/W3 builds no composites. This only constrains how M2b
  will be written.

R18  Any public figure or sentence stating a count reads from NUMBERS.json at build time.
  Grep out/ for typed counts. Any typed count that is also a NUMBERS key fails the build.

=== 3. WAVE W2b — CLOSE THE W2 DEBTS (do now; stop after) ===

Commit and update WAVE_STATE.md after every task.

FX7 (H1, H2) Receipts.

  a) Create docs/W2_REPORT.md, rendered from a template (LD12), with the full 7 sections
     for W2. The Task|Verdict|Artefact|Commit table covers FX1–FX6 and W2-A…W2-D. Paste
     that table into chat.

  b) Print the CURRENT NUMBERS.json values (with their queries) for: posts.total,
     posts.with_exam_link, posts.without_exam_link, posts.exam_link_rows, post_department
     rows, posts.without_department, authorities.total, departments, search-index entries,
     CSV rows. Show every identity green. Explain each figure that moved since W1, e.g.
     352 → 348 for the 4 deleted rows.

  c) R13 proof for the latest push: deployment id, commit SHA built, curl byte sizes and
     counts of authorities.json, posts.json, search-index.json and the 5 CSVs, plus
     curl|grep on the live HTML proving no typed stale count ("352", "99 posts", "265")
     remains.

  d) Raw outputs: the LD11 T9 before/after checksums, and the assert-perf break-it.

FX8 (H8, W2-A2) Enumerate every remaining zero-link post in
  docs/w2/zero_link_posts.csv. Columns: post slug, designation, strings searched
  (designation, normalised form, aliases), files searched (all 20), hit count with
  file:line, verdict ∈ {LINK-ADDED, NO-EXAM-NAMED, AMBIGUOUS}. Batches of 25, commit per
  batch. Use the D38 rule: a hit counts only if the corpus line ties that designation to a
  named exam, not just names the exam. Never invent. AMBIGUOUS rows stay unlinked and
  listed. After 100% enumeration, add the 25 seeded quotes (file+line, R14). Add an
  exam_link_state column ∈ {LINKED, NO-EXAM-NAMED, UNRESOLVED}. The public sentence "exam
  not named by the corpus" may return ONLY for NO-EXAM-NAMED rows, ONLY after W2-A is
  PASS. UNRESOLVED renders nothing. Re-run X4, regenerate exports and the index; every
  identity green.

FX9 (W2-B2) docs/w2/post_provenance.csv: one row per post (count equals posts.total):
  raw string → normalised designation → source file:line. Keep source_file and line
  INTERNAL only (it must never reach a public file). A post without a recoverable source
  line is listed with a reason. If more than 5% of posts have none, stop that task as
  BLOCKED with evidence (R4) and report. Add an identity.

FX10 (H7, W2-D2) Say in plain words what the 18 register-member authorities are, with the
  full list and why each exists. Remap the registers to the canonical rows, then delete
  them. Register counts stay as they are: 11, 31, 7, 21 = 70 members. Prove no register
  member points to a deleted row. Run it under LD11 checksums, with a break-it.

FX11 (H4, H8) Two things.

  a) JS-off check: curl the LIVE /jobs/design and /jobs-skeleton HTML with no JavaScript.
     Show that the real primitives and content are in the markup. If /jobs/design is
     client-rendered, find out why (a 'use client' file, a provider in the root layout, or
     something else). Make it server-rendered if it can be done within app/jobs/** (R15).
     If not, record the evidence and the cost.

  b) LCP for /jobs/design. Method order: (1) Chromium new headless mode (channel chromium,
     not headless shell) with a buffered largest-contentful-paint PerformanceObserver;
     (2) Lighthouse CLI with mobile throttling, median of 3; (3) a documented fallback
     metric. Record 3 runs, median, in docs/PERF_BASELINE.json. Make assert-perf fail if
     LCP > 1.0 s once the method works.

=== 4. REVISED WAVE PLAN (task IDs unchanged; grouping changed) ===

W2b  FX7–FX12 (now)

W3   W3-SHELL spike, then W3-SEARCH

W4   W3-CONTACTS, W4-LEAK, W4-RLS

W4b  W4-M2A-PROOF

W5   W5-PASSA, W5-VOLUMES (+ the 13 UDMA URLs)

W6   W6-CRAWL

W7   W7-ROUTES (+ relay measurement, listing pages, Save Page Now)

W8–W14 M2b, gallery, M2-T1…T12, close — as in LEAD_ORDERS.md, with LD15 and LD16
  binding.

M2b does not start until W2b–W7 are each PASS or BLOCKED with R4 evidence.

W3-SHELL (read now, do not start): build ONE representative read page (the 277-row
  authority directory with A–Z anchors, collapsible <details> groups, the M2a primitives)
  in four ways:
  A current Next layout;
  B a Next route group with its own root layout, no site providers, no client components;
  C Next server components with the hydration scripts removed from the exported HTML by a
    post-build step (only if links, anchors and <details> still work; log the risk);
  D plain static HTML generated by a script, with one vanilla enhancement file.
  Measure each: HTML/CSS/JS raw+gz+br, requests, cold-landing JS total, LCP/TBT/CLS
  (mobile, 4× CPU, slow-4G, 3 runs, median), JS-off rendering, service-worker precache
  compatibility, the frozen-lesson lock (R15), how the site's nav and bottom bar would
  integrate (name every dependency), and the code size to maintain. Decision rule: lowest
  cold-landing JS that meets every hard requirement; ties go to lowest LCP. Any option over
  90 KB is disqualified. Log it as AGENT DECISION with the numbers and a reversal. I will
  review it before M2b.

=== 5. REPORT FORMAT (R17) ===

1 six-line summary · 2 Task|Verdict|Artefact|Commit table · 3 evidence excerpts · 4 AGENT
DECISIONS · 5 open items with IDs · 6 PERF line (P8, now with cold-landing JS total) · 7
phone links · RESOURCE REQUESTS: none. Commit it as docs/W2B_REPORT.md AND paste it in
chat.

End with exactly: "WAVE W2b COMPLETE — send CONTINUE". Then stop. Do not start W3.

BEGIN NOW. Start your reply with:

"W2b START — ADDENDUM 2 committed at <hash>".
