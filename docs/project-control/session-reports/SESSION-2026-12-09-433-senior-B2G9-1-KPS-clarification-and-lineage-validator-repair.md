# Senior Session 433 — KPS clarification and notice-lineage validator repair

Date: 2026-12-09

## Instruction and recovered context

Continue B2G-9.1 on the active PR #28 branch after Session 432. The owner clarified that the repository's KPS row is Krishi Prayukti Sahayak and is distinct from the KPS examination under WBPRB. Read the Library copy of `ApexJobMasterGPT.md`, the archive index, Session 432 report, and current B2G-9.1 control records before changing files.

- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting HEAD: `7006b3a68e0a116a63344a2907b0dbd59a77873f`
- Active PR: #28, OPEN / DRAFT / UNMERGED.
- Workstream: B2G-9.1, IN PROGRESS / NOT SEALED.
- B2-F G-11 remains DEFERRED. M5 remains NOT ACCEPTED; M6 remains ineligible.

## Owner clarification — KPS identity

The owner states that the repository's `kps` examination is **Krishi Prayukti Sahayak**, different from the KPS examination under WBPRB.

Disposition:
- The WBPRB statement in the owner-review response does not apply to the repository's `kps` row.
- Preserve the existing first-party evidence: the 2016 Krishi Prayukti Sahayak examination was conducted by the erstwhile WBSSC and finalized by WBPSC after the statutory succession.
- Do not attach WBPRB authority roles, police recruitment cycle data, police posts or police syllabus to this row.
- If the WBPRB examination is separately in scope, it must be treated as a distinct exam with its own primary evidence.

F07 impact: proposal rows #30 and #31 remain in the 24-row held set. Row #30 proposes the historical WBSSC successor/finalising role but there is no canonical WBSSC authority entity; row #31 is the PSC legacy-host alias/duplicate-edge action coupled to that succession. The owner clarification resolves the acronym mismatch but does not approve either canonical change. The owner approval packet and 59-row proposal register now record this boundary.

This resolves the acronym/identity mismatch only. It does not close the remaining KPS content/scheme gap: the original detailed 2016 advertisement was not recovered from a first-party host, and the current subject representation still needs to account for the 30-mark English précis paper documented in the WBAT judgment. No canonical exam, authority, relation, cycle or post data was changed.

## Exact CI diagnosis and repair

### Baseline failure

At Session 432 candidate `7006b3a68e0a116a63344a2907b0dbd59a77873f`, PR run 48346362251 failed because the notice-vacancy lineage CSV had expanded from 24 to 42 columns after the seven PDF-body annotations, while the deterministic validator still required 24 columns. The focused cycle contract and B2G-1 validator passed; the build was skipped.

### First validator correction

Commit `78603b168ba3fab8c439f4a0c9b1f214c725b98d` changed the validator to require 42 columns and verify all 18 Session 432 fields, seven SHA-256 values, seven upload-branch Git blob hashes and the three filename/body mismatches.

Runs 48350495235 and 48350518090 then exposed the next stale assumption: every `memo_exact` field had to equal `PASS`, even where Session 432 explicitly documented a body/listing contradiction or a memo captured from the PDF when the listing field was empty.

### Evidence-aware memo validation

Commit `ee5ca9d82f06c90ace62d22e4db4ad0d68300de5` introduced explicit branches for:
- exact memo agreement with a matching PDF-body review marker;
- the single Purulia Memo 3158 contradiction, with PDF body date 2026-11-16 and the explicit override disposition;
- the two Bankura panel memo captures, 1342/DPCS/BNK and 1343/DPCS/BNK, where the source-listing field was empty.

Runs 48350966771 and 48350988780 showed that the Additional Inspector row's valid status combines `MEMO_NUMBER_FROM_LISTING_ONLY` with `PDF_BODY_DATE_MATCHES`. The validator was refined to check for the matching marker within the composite status, rather than requiring an exact whole-string match.

### Final exact-head validation

Final implementation commit: `ab880bb35e514f372343d69b55ac7d10dc21032e`.

- Push run [48351230910](https://github.com/eduapexia-hub/apexia/actions/runs/48351230910): SUCCESS.
- PR run [48351249358](https://github.com/eduapexia-hub/apexia/actions/runs/48351249358): SUCCESS.
- All workflow steps passed on both runs: focused exam cycle-authority contract; B2G-1 data-foundation validator; B2G-9.1 reconciliation integrity; Jobs static build.
- B2G-1 data-foundation validator: 24 checks passed, six documented warnings, zero failures.
- Jobs build: 688 pages generated; 732 sitemap URLs.
- The validator now accepts only the explicitly documented memo dispositions and still fails on unrecognised states. The PDF/listing discrepancies remain visible; they were not silently normalized away.

## Files changed

Implementation:
- `scripts/assert-b2g91-reconciliation.mjs` — 42-column and PDF-body custody checks; explicit memo discrepancy/capture states; composite listing/PDF status recognition.

Evidence and project controls:
- `docs/b2g/B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md` — appended owner KPS clarification and retained remaining scheme gap.
- `docs/project-control/CURRENT_STATE.md`
- `docs/project-control/ACCEPTANCE_GATES.md`
- `docs/project-control/BLOCKERS.md`
- `docs/project-control/DECISIONS.md`
- `docs/project-control/SESSION_LOG.md`
- `docs/project-control/EVIDENCE_INDEX.md`
- `docs/project-control/WORK_REGISTER.csv`

Implementation and control commits:
- `78603b168ba3fab8c439f4a0c9b1f214c725b98d` — 42-column PDF-lineage custody assertions.
- `ee5ca9d82f06c90ace62d22e4db4ad0d68300de5` — explicit memo evidence dispositions.
- `ab880bb35e514f372343d69b55ac7d10dc21032e` — composite memo-status marker handling; exact push/PR CI SUCCESS.
- Control-record updates were committed sequentially through `29b638444de3ca556ada58163e34a7cbf3f1a65e` before this report was created.

## Boundaries and review

- No canonical authorities, exams, posts, relations, cycle IDs, vacancies or notice data changed.
- No database/schema/auth/RLS/secrets change, deployment, merge, billing or paid service.
- The seven notice PDFs remain archive/branch byte-parity verified; upstream CDN byte identity was not independently fetched.
- Owner-performed second review is not an external independent senior review. No external independent review is claimed.
- No junior task was assigned or executed in this session.

## Remaining work and next action

1. Recover the correct House Father panel document or obtain issuer evidence correcting the source-page title; keep House Father unbound until then.
2. Continue the 12 evidence-open F07 exact-cycle gaps and six source-ready held edges within the historical 37-row denominator; #41 remains source-ready outside it. Held-edge canonical changes require a separate owner decision.
3. Continue the remaining semantic-family/source gaps, including KPS detailed scheme evidence, MVI 2024 detailed scheme/occurrence, Miscellaneous Services post-specific employer/appointing-authority mapping, HRB host provenance and WBMSC original binary advertisements.
4. Preserve the three filename/body mismatches and Purulia Memo 3158 date/application/publication distinctions as explicit audit facts.
5. Obtain an external independent senior review; owner second review does not substitute for it.
6. Re-run exact-head CI after any further code or data changes. B2G-9.1 remains IN PROGRESS / NOT SEALED until its complete exit gate is met and owner acceptance is recorded.

No deployment, merge or milestone seal occurred in Session 433.
