# M5 decisions (AGENT DECISIONS, each with reason and reversal condition)

AD-M5-01 — Bootstrap script absent. `APEXIA_SAFE_RECOVERY_BOOTSTRAP.sh` named in the directive is not in the workspace or uploads. Its steps were performed by hand (new clone into `/home/user/m5_build/apexia`, branch `jobs/m5-readers` from `39f0929`). Reason: the directive requires a new branch from the accepted main SHA; that is achieved. Reversal: if the script is supplied, run it in a separate directory and diff the results.

AD-M5-02 — Register is RECONSTRUCTED. The original 62-row register is not present on main. It is rebuilt from `P4_PARSE_READINESS.md` (sha256 `4e5d635d…ab8`, copied to `docs/m5/evidence/register_source/`) by `build_register.py`. Each row is labelled `RECONSTRUCTED_PROFILE_OPEN`. Reason: directive §3 allows a reconstruction when no original exists, labelled as such. Reversal: when an original register or adjudication file is recovered with provenance, reconcile row by row.

AD-M5-03 — Truncated listing URLs rejected. Two P4 listing URLs (`anagrasarkalyan.gov.in`, `dpl.net.in`) are exactly 90 characters and are token-truncated. They are blank in the register with status `REJECTED_TRUNCATED_90_CHARS`. Reason: directive §4 (a 90-character truncated token is not a canonical URL). Reversal: a verified full URL from a fetched official page.

AD-M5-04 — Normalisation is identity for the 62. All P4 hosts are already bare lowercase hostnames. No `www.` stripping is applied because the accepted normalisation rule was not found in the repository. Reason: no invented rule. Reversal: when the accepted rule is located, rerun the normalisation and diff.

AD-M5-05 — Family mapping. `s3waas` → s3waas; `wordpress` → wordpress-rest; `custom-html` and `custom-asp-jsp` → custom (28 total, one custom family per directive §2). Reason: directive family totals. Reversal: per-host probe that shows a different family (for example, a WordPress host with no REST route moves to custom and the totals are re-reconciled, not forced).

AD-M5-06 — Bare category labels are never classified. Titles such as "Recruitment" or "Circular Notices" return `unclassified`. Reason: they are menu headings observed in the P4 sample, not notices (directive §8, no guessing). Reversal: a real notice whose full title equals one of these labels.

AD-M5-07 — Tender-type titles are blocked from Application, Result and Panel. Tender, quotation, NIT, NIQ and expression-of-interest titles fall to `unclassified` unless a Cancellation or Corrigendum rule matches. Reason: directive §8 ("Tenders are never Application or Result"; tender panel and quotation are named false positives). Reversal: evidence of a recruitment notice carrying tender wording.

AD-M5-08 — "inviting application(s)" added to the Application rule. Reason: real P4 titles ("Notice inviting application for engagement…") were otherwise unclassified. Reversal: a false positive found in the labelled sample.

AD-M5-09 — Stage 1 checksum scope. `card_sha256` covers every field except itself (canonical JSON, sorted keys). Stage 2 refuses a card whose checksum does not match. Reason: directive §7 ("must refuse safely when the source card is missing or altered"). Reversal: a schema change, recorded as a new `schema_version`.

AD-M5-10 — Known limitation: corrigendum rule matches "Amendment of/to/in …", so a title such as "Amendment of Service Rules" is classified Corrigendum. Reason: no evidence yet to separate it. Reversal: labelled-sample evidence; a refinement would be a new rule with a test.

AD-M5-11 — Shared rule set. `reader_table` re-exports `contract.classify_kind`; there is one classifier. Reason: directive §8 and §6 (single canonical implementation). Reversal: none expected.


AD-M5-12 — Reproducible reconstructed register with evidence overlay. The 62-row P4-derived register is rebuilt from the pinned P4 source and authorities.json, then applies M5_ASSIGNMENT_OVERLAYS.json. The overlay is restricted to reader/evidence fields; host, authority identity, assignment ID and family remain protected. p4_listing_url_raw preserves the literal P4 route separately from the effective evidence-backed listing_url. Reason: the four verified WordPress profiles must survive deterministic regeneration, and a verified reader route may differ from a rejected or truncated P4 route. Reversal: if the original authoritative assignment register/crosswalk is recovered, reconcile it row by row and replace reconstructed identity only with cited provenance. Profile verification does not itself close assignment reconciliation.


AD-M5-13 — WordPress host dispositions are separate from assignment reconciliation. Each of the seven P4 WordPress-labelled host rows must end with a verified reader profile or an evidence-backed explicit source state. Four currently have verified HTML profiles; Anagraha is robots-blocked, WBGDRB has P4 content-scope mismatch, and WBLLROA is a document archive rather than a verified recruitment feed. The last three remain profile-open and assignment-open. Reason: a host can be fully inspected and still be unsuitable or unavailable for a recruitment reader; forcing such a host into a parser would ingest unrelated data. Reversal: a new robots-permitted capture of a genuine host-specific recruitment list plus deterministic fixture and tests.


AD-M5-14 — Do not infer the M5 Stage 1 persistence table from legacy Supabase objects. The repository defines \`notifications_posts\` as published notice cards and \`feed_items\` as the Step 515 normalized/scored intake inbox; the latter has a \`raw jsonb\` column but the current feed-fetcher does not populate it with M5 Stage 1. No \`job_notices\` DDL was found in the inspected SQL set. Reason: the M5 Stage 1 card is immutable, checksum-verified and carries richer capture provenance than either existing table's documented contract. Reversal: an authenticated deployed-schema inventory plus an owner-approved Stage 1/Stage 2 storage contract and integration tests. Until then, do not create a table, repurpose \`raw\`, or write to Supabase.


AD-M5-15 — Do not publish from a paginated ASP.NET first page. WBCSC's captured NoticeBoard uses a ListView whose item fields are paired by stable ASP.NET control-ID suffix. The same page exposes enabled DataPager Next/Last submit controls and page numbers 2–4. The M5 capture path uses public GET only and will not submit ViewState/event-validation forms. The reader may parse the captured first page for source analysis, but it must report PARTIAL and emit zero Stage 1 cards until every page is deterministically and safely captured. Reason: a first-page subset is not the complete listing and must not be mistaken for a complete recruitment feed. Reversal: a reviewed, policy-approved pagination method with fixtures for all pages, terminal-state verification and deduplication tests.


AD-M5-16 — Accept recovered historical 214-row parser baseline; keep detailed M5 family reconciliation open.

The recovered historical `apexia_synthesis/data/authorities.json` contains 214 unique hosts/slugs and exactly matches the current 214 `origin=corpus` rows on host, slug, name, historical `entry` vs current `source_url`, and lifecycle status. Its historical parser values are custom=101, nic=91, s3waas=22. Fourteen core extracted files independently match the recovery source manifest's SHA-256 values. The original 443 MB archive itself was not included, so its whole-file hash/CRC remain manifest-reported; senior did not replay the generator.

**Decision:** accept the historical register as recovered source evidence and mark the B0 historical-source-recovery work item COMPLETED WITH QUALIFICATIONS. Preserve the 214 JSON and its lineage unchanged under the project-control evidence tree. Do not copy the historical parser field into the current 268-row canonical file.

This decision does not replace AD-M5-05, AD-M5-12 or the detailed CF-M5-07 requirements. Historical parser metadata, observed P4 page family and operational reader disposition are different fields. Keep 13 family + 2 listing adjudications open, record 19 literal old-parser/M5-family differences separately, keep seven historical/current public-label differences open, and leave M5-FA-023 for B2 adjudication. The 62-row P4-derived register remains reconstructed, and the remaining 152 historical rows receive no inferred modern family.

No canonical data, parser, reader, app, DB, migration or deployment change is authorised by this decision. B2 remains OPEN, B6 PARTIAL, G-02 FAIL, M5 NOT ACCEPTED and M6 CLOSED.


AD-M5-17 — Captured-title classifier calibration (Session 489).

A source-linked, title-level regression sample is stored in `app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv`. It contains 71 exact titles from six already-captured issuer pages, across four P4 reader labels that remain reconstructed under CF-M5-07. Labels are provisional single-pass technical manual labels, not owner-approved ground truth, a representative population, or an independent inter-rater study.

The sample supports: explicit waiting/selected/eligible/passed candidate lists and appointment-in-post outcomes as Result; explicit recruitment/contractual/walk-in invitations as Application; and conservative Unclassified handling for requisitions, vacancy-status feedback/lists, interview schedules and non-recruitment notices. "Revised" alone is not a Corrigendum signal. Preserve explicit correction terms and the tender-type negative control. No real captured Admit card title is present, so that class remains synthetic-only in this evidence set.

Refinement/reversal condition: a source-grounded false positive/negative in a wider holdout or an owner-approved change to the six-kind semantics. Do not infer authority/family identity from this sample or use it to close CF-M5-07/CF-M5-12. No canonical data, persistence, production or deployment authority is conferred.
