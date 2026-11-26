# Senior Independent Review — J-SOURCE-002

**Review date:** 2026-11-26  
**Reviewer:** Senior Project Controller  
**Task status:** ACCEPTED_WITH_QUALIFICATIONS for the bounded discovery batch  
**Junior PR:** [#4](https://github.com/eduapexia-hub/apexia/pull/4)  
**Junior branch/head:** `work/junior-m5-J-SOURCE-002` @ `ff782d6e5697e03a50f07d6ae75e19c516b416ee`  
**Base at submission:** `jobs/m5-primary-recovery` @ `59eb99052120d5fd9cf8aacbb11376bb45b88cb2`  
**Merge commit:** `ddfc33119c7bf4c5dc5d22316a4944a926067172`

## 1. Senior decision and scope

The J-SOURCE-002 submission is accepted with qualifications for its bounded evidence scope: the 21 direct IGOD West Bengal Boards / Undertakings entries, the 18-link archived WB Government Corporations/Boards cross-check, the destination attempts, the three historical recruitment/notice route findings, and the retained evidence bundle.

This acceptance does **not**:
- establish a complete West Bengal authority or recruitment-source universe;
- close B1 or any other B-package;
- authorize canonical authority additions, alias changes, source-family assignments, reader certification, parser changes or application changes;
- establish that any listed recruitment notice is currently open;
- establish that inaccessible destinations have no recruitment route.

No junior rework is required for this bounded task. The junior's original CSV and capture manifest remain the immutable submission snapshot. This addendum is the senior adjudication layer and must be read alongside them.

## 2. Independent checks performed

- Inspected PR #4 metadata, its two commits, all 19 changed paths, the PR body, the Cloudflare comment and the post-merge state.
- Independently parsed the submitted CSV: 18 header fields, 21 data rows, every row exactly 18 fields.
- Parsed `igod_entries_extracted.json`: 21 extracted entries; all 21 directory labels match the 21 CSV labels.
- Inspected the retained IGOD category capture and the retained WBJEEB, WBKVIB, WBSAPCS and WBTC page captures. The three recruitment/notice findings are supported by their first-party listing pages, subject to the limitations below.
- The junior reports that its RFC 4180 validator passed and verified all 15 manifest file hashes. The remote-only senior review did not independently rerun that Python validator or recompute all 15 hashes in a local checkout; this limitation is not represented as a senior hash re-run.
- No application code changed, so no application test suite was required or run.

## 3. WBIDC / WBIIDC senior adjudication

**Decision: WBIDC and WBIIDC are distinct organizations. Do not merge them and do not assign the `wbidc-com` corpus row to WBIIDC.**

Independent official evidence checked on 2026-11-26:

1. Government of West Bengal Silpa Sathi Help Desk: https://trainingss.wb.gov.in/helpdesk  
   The service table separately lists “Allotment of land in Industrial Area (WBIDC)” and “Allotment of land in Industrial Area (WBIIDC)” as separate entries, with different dealing officers and contact details (page lines 302–317; the distinction is repeated for building-plan services at lines 334–349).
2. WBIIDC official profile: https://wbiidc.wb.gov.in/profile  
   The page identifies WBIIDC as a statutory Government of West Bengal organization established under Act XXIV of 1974 (lines 44–51); its head-office contact block identifies the WBIIDC site and contact (lines 71–77). The page states “Last updated on 18.04.2026” (line 83).
3. WBIDC first-party memorandum: https://www.wbidc.com/assets/doing_business/Memorandum.pdf  
   The document identifies “West Bengal Industrial Development Corporation Ltd.” and lists www.wbidc.com and WBIDC's corporate identity details (lines 0–7; the body names West Bengal Industrial Development Corporation Limited at lines 27–37).
4. IGOD's WBIIDC result links to https://wbiidc.wb.gov.in, while its separate WBIDC result has no listed site link.

**Effect on the submitted register:** the junior's `AMBIGUOUS` match for WBIIDC against the 268-row corpus is superseded for future reconciliation. Treat WBIIDC as **NO_MATCH against the current 268-row corpus snapshot**; the `wbidc-com` record is WBIDC, not a WBIIDC alias. The original CSV is preserved unchanged as the junior submission snapshot; this senior decision is controlling until a later evidence-backed register revision is made. No canonical row is added.

**WB Government directory conflict remains open:** the archived WB directory entry is labelled “West Bengal Industrial Infrastructure Development Corporation” but links to `https://www.wbidc.com/`, which first-party WBIDC material identifies as WBIDC. The archived record is internally inconsistent. Do not use that one row to assign a canonical WBIIDC or WBIDC destination. Keep it as one conflicted directory record until the live WB directory can be captured or the source owner corrects it. The 2026-08-20 replay itself carries a 30-April-2022 last-updated footer; it is not a current directory snapshot.

## 4. WBTC, nested child and source-population treatment

- **WBTC:** https://wbtconline.in/home identifies itself as “West Bengal Transport Corporation” and “A Government of West Bengal Undertaking” (lines 5–6). This supports the identity of the linked portal. It does not establish that `wbtconline.in` and the separate `wbtc.co.in` corporate-host record are interchangeable canonical hosts. Preserve the portal/corporation distinction for B2; the junior's cautious POSSIBLE relationship is retained.
- **Sabooj Sathi:** the captured `Others (1)` child is a scheme-level child under the SC/ST & OBC Development and Finance Corporation, not one of the 21 direct Boards/Undertakings cards. It is correctly excluded from the 21-row denominator and retained as a separate source lead.
- **WB directory cross-check:** retain four clean overlaps and one conflicted WBIIDC-labelled / WBIDC-linked directory record. The remaining 13 WB-only and 16 IGOD-only entries remain separate. Do not collapse the two source lists to one authority count while the conflicted directory row remains unassignable.

## 5. Recruitment-route adjudication

1. **WBJEEB:** the Employment page lists recruitment to Officer-on-Special-Duty at the Board, dated 24-01-2025. `DIRECT_RECRUITMENT` is supported as the primary one-code-per-row role. The captured homepage separately supports its exam-conducting role; that secondary role remains in the README note. The notice is historical, not a current vacancy claim.
2. **WBKVIB:** the Notices & Tenders page lists selection of retired employees on contractual basis for the Board, dated 02-03-2026. `PUBLISHES_RECRUITMENT_NOTICE` is the safe classification. The linked recruitment-labelled PDF was not opened; employer/application details and current status remain unverified.
3. **WBSAPCS:** the Requirements page lists recruitment for pCoE & ART MCH with dates 02-07-2024 to 15-07-2024. `PUBLISHES_RECRUITMENT_NOTICE` is supported. The employer and current status remain unverified.

None of these findings establishes an application window that is currently open.

## 6. Destination failures and date qualification

- The original manifest's 11 unsuccessful direct destination attempts remain accurate as a record of the junior's capture run: eight TLS timeouts, two DNS failures and one redirect target returning 404.
- The senior's separate browser check opened the WBIIDC profile page, so WBIIDC identity is now partially verified even though the junior's root GET failed. Its recruitment route/role remains unreviewed. The manifest is not rewritten.
- The other inaccessible/redirected destinations remain unresolved, not negative findings. Do not infer “no recruitment” from a timeout, DNS failure, redirect or limited homepage review.
- The junior report uses a 2026-11-24 session-date anchor, while its capture manifest and GitHub evidence/report commits are dated 2026-11-26. Commit timestamps prove upload/commit timing, not the actual start date of a multi-day session. Preserve the original report and manifest; mark the session-date anchor as unverified rather than silently changing or backdating it.

## 7. Repository, merge and deployment state

- PR #4 was merged into `jobs/m5-primary-recovery` at `ddfc33119c7bf4c5dc5d22316a4944a926067172`.
- The PR changed 19 documentation/evidence paths only. No canonical data, reader/parser code, application code, database, migration or production configuration was changed.
- Cloudflare reported a successful **branch preview** for PR head `ff782d6e5697e03a50f07d6ae75e19c516b416ee`: https://work-junior-m5-j-source-002.apexiawb.pages.dev . This is not a production deployment.
- The merged commit `ddfc331...` had no status checks or workflow runs returned by the GitHub connector at review time. Do not claim a post-merge build or production deployment.
- GitHub rejected the formal APPROVE review action because the connected identity was also the PR author. A transparent senior review comment was posted on PR #4 before merge; no separate GitHub approval is claimed.

## 8. M5 position and next dependency

At this review checkpoint the authoritative work register remains:

| Package | Status |
|---|---|
| B0 | BLOCKED |
| B1 | OPEN / IN PROGRESS |
| B2 | OPEN |
| B3 | OPEN |
| B4 | PARTIAL |
| B5 | OPEN |
| B6 | PARTIAL |
| B7 | OPEN |
| B8 | BLOCKED |
| B9 | OPEN, gated by B3–B8 |
| B10 | NOT STARTED |
| B11 | DEFERRED |

J-SOURCE-002 advances one bounded B1 evidence batch only. B0 remains blocked because the original 214-authority parser/family crosswalk has not been recovered. There is no recorded owner approval to replace it. The 268 identity rows, 145 historical P4 hosts and 62 reconstructed M5 assignments remain separate populations. Do not infer a replacement from counts or promote the 62-row reconstruction.

The older 23-November M5 A–P execution directive remains a carry-forward obligation. The current B0–B11 work packages do not silently replace or weaken those legacy closure requirements. M5 remains OPEN / NOT ACCEPTED; M6 remains CLOSED.

**Next action:** continue B1 source discovery in a new bounded directory batch while keeping B0 visibly blocked. B0 may move only when the original artefact/sanitized Git bundle is supplied or the owner explicitly approves a separately documented replacement-crosswalk plan. No junior rework is required for J-SOURCE-002.
