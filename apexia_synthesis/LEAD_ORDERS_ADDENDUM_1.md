# LEAD ORDERS — ADDENDUM 1 (after W1 review)

I am the lead. You are the junior engineer. Save this message VERBATIM as
apexia_synthesis/LEAD_ORDERS_ADDENDUM_1.md and commit it. LEAD_ORDERS.md stays in
force. If the two conflict, this addendum wins. Re-read both files and WAVE_STATE.md at
the start of every session and every wave. Do not edit either file. Only I supersede
them.

=== 1. VERDICT ON W1 ===

GOOD (keep): 80 numbers + 5 identities generated, the build refuses a mismatch, the
reconcile break-it was shown failing twice, the webel duplicate was deleted, the three
university URLs were applied under LD2, ten unread contacts were moved to NOT-YET-READ,
the hostless watch rows were deleted, HOT demotion D33, and the withdrawals of 8.419 ms
and 196.

NOT CLOSED. Fix these first (G1–G9):

G1  post_department fell 238 → 237 because your own X4-T9 break-and-restore did NOT
    restore cleanly. The hole was explained, not fixed, and the earlier "restore is
    clean" claim was false.

G2  Route-set table 103+93+15+3 = 214, but the identity says 218 watch rows. legacy-tls
    (3), reader-relay (4), browser-link (4) are missing from the table. Those are real
    states in Blueprint v2 §4.

G3  Prose errors: "214 corpus + 1 added host + 3 found − 1 duplicate = 218" computes to
    217. Section 5 says "webel.in" where it means "www.webel.in". A doc that claims
    "nothing typed by hand" must be generated.

G4  "Not published on the page" (25 rows) and "exam not named by the corpus" (236 posts)
    may still render publicly while their audits (W3, W2) are open.

G5  "pending-egress" is not in Blueprint v2's route-state list.

G6  Exams merged 56→35 (e.g. WBCS A–D into one exam). Per-row age, qualification,
    stages and posts may have been lost. M3 eligibility needs them per variant.

G7  The v0 category table sums to 196, not 218, so 22 hosts may have no category. The
    judge-strip "14 categories" and the category chips depend on a real count.

G8  PSC was demoted although r.jina.ai once read psc.wb.gov.in (200). That relay was
    never tested from a production egress.

G9  Sections 2 and 3 of your W1 report did not reach me: the task table with commit
    hashes, and the raw break-it outputs. R13 proof for the W1 push (deployment id,
    commit SHA, live bytes) is also missing.

Closure words stay banned: "queued", "next sweep", "will be", "outside the window",
"sandbox can't reach".

=== 2. NEW DIRECTIVES (log in handover PART J as LD10–LD14, R17) ===

LD10 PERFORMANCE LAW (standing, applies to every wave)

Speed is the owner's ultimate goal. It outranks decoration. A feature that breaks a
budget is cut or redesigned. Only I waive a budget.

 P1  Budgets (Blueprint v2 / 05 §6): Jobs JS ≤90 KB gzip; M2 total ≤25 KB; LCP <1.0 s on
     4G budget Android; CLS <0.05; interaction <16 ms. FIRST quote the exact budget
     lines from the Constitution or Blueprint with file and line (R14). Use the
     stricter reading. Record how "25 KB" is defined (JS only, or CSS+JS).

 P2  No data fetch in the page shell or first paint. Data JSON (search index,
     authorities, posts) is fetched only on interaction (search focus) or idle, never
     inlined above 20 KB per page, never render-blocking.

 P3  Report raw + gzip + brotli size of every public data file. The search index may
     not grow >10% over baseline without a logged decision. Compact keys, no duplicated
     text.

 P4  Long lists use content-visibility:auto + contain-intrinsic-size. No JS
     virtualisation unless measured necessary.

 P5  Zero layout shift: reserve sizes, no late-injected UI.

 P6  Cache headers verified LIVE with curl -I: hashed assets immutable, HTML
     revalidated, data JSON versioned or short max-age.

 P7  Zero third-party requests from Jobs pages. Supabase only after user interaction,
     and only from M4.

 P8  Every wave that touches shipped code or public data ends with a PERF line:
     HTML/CSS/JS/data gz bytes per route, delta vs docs/PERF_BASELINE.json, LCP/CLS in
     headless Chromium (mobile emulation, 4× CPU, slow-4G). A build test fails if over
     budget.

 P9  Build-time gates make NO network calls and read committed files only. Prove with
     a grep and an offline run.

 P10 Report Next.js First Load JS per /jobs route, split into "shared framework
     baseline" and "added by Jobs". Do not decide anything from it yet. The decision is
     W14, with numbers.

LD11 BREAK-IT RESTORE PROTOCOL. Before any deliberate break, snapshot a checksum (row
     count + md5 of ordered rows) of EVERY jobs.* table. After restore, assert all
     checksums are identical. A non-identical restore FAILS the test. Re-grade X4-T9
     PARTIAL until re-run.

LD12 No hand-typed numbers in docs/*.md. RECONCILIATION.md and every report doc are
     rendered from a template with {{key}} placeholders from NUMBERS.json.

LD13 No public sentence may stand on an open audit. If its backing audit is not PASS,
     the sentence renders nothing. It is never replaced by a different claim.

LD14 Route-state vocabulary is the Blueprint v2 set (direct, legacy-tls, reader-relay,
     archive, browser-link, none-listed) PLUS pending-egress (a host with a URL not yet
     asked of any production egress). Log it in BLUEPRINT_V2_ERRATA.md. In the UI,
     pending-egress is "Listed", never "Watched live".

R17  Your final message contains all 7 report sections, even if short, including the
     Task | Verdict | Artefact | Commit table. The owner forwards it whole.

=== 3. WAVE W2 = FIX FIRST, THEN POSTS ===

Do FX1–FX6, commit and update WAVE_STATE after each. Write a checkpoint commit "W2-FX
DONE", then go straight on to W2-A…W2-D in the same session. If the session ends, write
the checkpoint and stop.

FX1 (G9) Close W1's evidence. Resend W1's task table with commit hashes, the two reconcile
    break-it outputs (raw), and the gen_numbers run. Confirm handover PART J exists
    (path + heading line) and holds the X statuses and LD1–LD9. Prove R13 for the W1
    push: deployment id, commit SHA built, curl bytes, authorities.json =277,
    posts.json =352, search-index =671, CSV rows =675.

FX2 (G1) Restore the lost post_department link. Diff against the committed pre-T9 data
    (git history or data/x2_posts.json) to find the post. Restore it. Expected:
    post_department =238 and posts.without_department =136. If your numbers differ,
    show the working. Then re-implement the break-it harness under LD11 and re-run
    X4-T9 with before/after checksums. Append a handover CORRECTION: "T9 restore claimed
    clean was not; fixed".

FX3 (G2, G5, G8-prep) Generate the FULL route table from the database. Every distinct
    methods set, with its count and a TOTAL row equal to the watch-row count. Add
    identity.routes_sum_to_watch_rows (=218) and identity.cadence_sum (HOT+WARM+COOL+COLD
    = watch rows). Say where legacy-tls, reader-relay and browser-link went. If they
    were silently merged into direct/archive, say why and restore them as states. Log
    pending-egress per LD14.

FX4 (G3) Make RECONCILIATION.md template-rendered (LD12). Fix the host arithmetic: 214
    corpus + 2 added hosts (www.webel.in, deleted; and ceowestbengal.wb.gov.in) + 3 found
    − 1 duplicate = 218. Fix the webel vs www.webel wording. Add a test that fails if
    docs/*.md contains a hand-typed digit run that is also a NUMBERS.json key and does
    not match. Break-it per R7 and LD11.

FX5 (G4) Live-claim audit. List every public sentence on the live preview whose audit is
    still open: "Not published on the page" (W3), "exam not named by the corpus" (W2),
    anything with "today" or "moments ago" (LD4), and any word on the banned list.
    Suppress each per LD13. Push, deploy, R13 proof, and curl-grep the LIVE page to
    prove they are gone.

FX6 (LD10) Performance baseline, measure only. Create docs/PERF_BASELINE.json from the
    live preview for /jobs-skeleton and /jobs/design:
    - HTML/CSS/JS raw + gzip + brotli, request count, third-party count (must be 0),
      First Load JS (P10);
    - raw/gzip/brotli size of authorities, posts, exams, notices, registers and
      search-index JSON, and whether each is fetched before user interaction;
    - LCP/CLS/TBT in headless Chromium (mobile emulation, 4× CPU, slow-4G), 3 runs,
      median;
    - curl -I cache headers.
    Add the assert-perf build test with budgets from P1 (no network calls, P9).
    Break-it: bump the CSS past budget → build fails → restore with checksum.
    If a budget is already breached, fix it in this wave. If Chromium will not run: 3
    methods, then BLOCKED (R4).

W2-A (D26 audit) Count exam_post rows and distinct posts with ≥1 link (expect 129 rows /
    116 posts; confirm). For every post list the corpus files that tie it to an exam
    (2search CSV, 1stSearch CSV, Ecosystem B §C, Ecosystem C). For 25 seeded-random
    zero-link posts, quote the raw corpus lines (file + line, R14) proving no exam is
    named. Fix missing links. The sentence "exam not named by the corpus" returns only
    where zero files link an exam, and only after this audit is PASS.

W2-B (post junk) Seeded sample of 25 from the 256 inserted posts and 25 from the 76
    kept: raw string → normalised designation → source file. List every post named under
    4 characters or consisting only of "various/etc/other/posts/services". Fix. Restore
    wrongly dropped rows by slug (D23). Re-run X4, regenerate exports and the search
    index, and keep every identity green.

W2-C (G6) Merged exams. For each of the 16 merged groups (56→35), show that every source
    row's own qualification, age/stage text, post list and source file+line survive, in
    an exam_variant table or JSON column. If anything was lost, restore it from the
    corpus. Do not invent any limit the corpus does not state. The public exam count
    stays 35.

W2-D (G7) Categories. Count authorities per category from the database; the counts must
    sum to the authority count. List any host with no category and fix it from the
    corpus's own grouping (WebsiteLists categories), never invented. Add an identity.
    The judge-strip "categories" figure must read the distinct count from NUMBERS.json.

=== 4. CHANGES TO LATER WAVES (LEAD_ORDERS.md §4–6 otherwise stand) ===

W3  Also: search index built inside the generator; browser latency p50/p95 (≥200
    keystrokes, 4× throttle, limit 16 ms) on the real 671-row index; the index is
    lazy-loaded (P2).

W5  Also: find URLs for the 13 UDMA development authorities. Read the links on the
    udma.wb.gov.in archive copy and its other pages. Apply U4-R.

W7  Also: measure the reader relay (r.jina.ai and any other free no-card reader) FROM
    production egress for PSC, PRB, HRB, BPE, WEBCSC, WBHEALTH, with latency and its
    rate limit from current docs. Record whether a relay-read route can sustain HOT
    cadence. If so, reinstate HOT (D33 reversal). If not, state the arithmetic. Measure
    the six remaining HOT hosts' real listing pages too.

W8+ Every M2b batch ends with the PERF line (P8) and a green assert-perf. A component
    that pushes JS over budget is rewritten native-first (<details>, <dialog>, CSS
    sticky, anchor rail) before any JS is added.

=== 5. REPORT FORMAT (R17) ===

1 six-line summary · 2 Task|Verdict|Artefact|Commit table · 3 evidence excerpts (≤15
lines each; full in committed files) · 4 AGENT DECISIONS (reason + reversal) · 5 open
items with IDs in WAVE_STATE.md · 6 PERF line (P8) · 7 phone links · RESOURCE REQUESTS:
none.

End with exactly: "WAVE W2 COMPLETE — send CONTINUE". Then stop. Do not start W3.

BEGIN NOW. Start your reply with:

"W2 START — ADDENDUM 1 committed at <hash>".
