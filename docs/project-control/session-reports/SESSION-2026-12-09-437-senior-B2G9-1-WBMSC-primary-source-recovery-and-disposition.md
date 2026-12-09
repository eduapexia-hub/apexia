# Senior Session 437 — B2G-9.1 WBMSC primary-source recovery and F07 disposition update

**Date:** 2026-12-09  
**Workstream:** M5 → B2 → B2G-9 → B2G-9.1  
**Branch:** `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`  
**Starting SHA:** `a8a6935a8abc4ef8926351d054d75dbe749356e4`  
**Ending SHA:** current PR #28 head at handoff; retrieve the exact SHA from PR metadata. This report and later control-record commits are project-control/report-only descendants after tested code candidate `7863a83c7b58534da9ce717670a6834883187c72`.  
**PR:** #28 — OPEN / DRAFT / UNMERGED.

## Objective

Continue the B2G-9.1 closure work without reopening sealed work. This session targeted F07 WBMSC rows #37 (`municipal-sae`) and #57 (`wbmsc-services`) using issuer-authored source material. The work is audit/source capture and a disposition update only; no canonical data was changed.

## Source recovery

### WBMSC Advertisement 12 of 2025

Exact application-portal PDF text was retrieved from:

`https://mscwbonline.applythrunet.co.in/ApplicationDoc/12of2025.pdf`

The advertisement is dated 24-11-2025 and covers Assistant Engineer (Civil), Sub-Assistant Engineer (Civil), and Draftsman under Changrabandha Development Authority, one vacancy per post. The application window is 03-12-2025 to 24-12-2025. The SAE Civil selection scheme is 200-mark written MCQ plus 40-mark Personality Test, with Civil Engineering diploma syllabus. The ad references Executive Officer/requiring-body letters 195 (22-10-2024) and 223 (17-11-2025).

UDMA first-party authority pages use both `Changra Bandha Development Authority` and `Changrabandha Development Authority`; the existing canonical authority is `changra-bandha-development-authority`. This is recorded as a source-name variant candidate, not a new entity or alias mutation.

### WBMSC Advertisement 02 of 2026

Exact application-portal PDF text was retrieved from:

`https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf`

The advertisement dated 11-03-2026 is for Computer Assistant under 13 Development Authorities, one vacancy per named requiring body. The application window is 16-03-2026 to 17-04-2026. The advertisement expressly defers the method of recruitment and syllabus; no written-test scheme or appointing authority is inferred.

The 13 requiring-body names map to 13 existing authority records in the repository: 10 exact-name matches and three first-party UDMA spelling variants (Tarakeswar/Tarkeshwar, Changrabandha/Changra Bandha, Gazaldoba/Gazoldoba). No new authority entities are needed. The Computer Assistant post itself is not present in the current 348-post catalogue.

### Audit artifacts

- `docs/b2g/B2G-9.1_WBMSC_SOURCE_CAPTURE_SESSION437_2026-12-09.csv`: 16 rows / 27 columns; three post rows for Advertisement 12/2025 and 13 requiring-body rows for Advertisement 02/2026.
- `docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION437_2026-12-09.csv`: new append-only 37-row disposition snapshot.
- `docs/b2g/B2G-9.1_SESSION437_WBMSC_CYCLE_OWNER_DECISION_PACKET.md`: bounded owner decision; no canonical changes until explicit approval.

**Custody qualification:** the exact portal PDF text was retrieved, but raw PDF bytes were not retained in the runtime/repository. SHA-256 and Git blob fields are intentionally blank. This is not a binary-custody pass.

## F07 disposition

The historical 37-row denominator remains unchanged. Two rows now have source-ready cycle candidates awaiting owner decision:

- #37 — exact WBMSC 12/2025 Changrabandha SAE Civil cycle evidence.
- #57 — exact WBMSC 02/2026 Computer Assistant cycle evidence; the separate 09/2025 NKDA original remains unverified.

Updated counts: **16 cycle-bound; 10 evidence-open; 8 source-ready/owner-decision-held within the 37-row denominator; 3 contradicted/no-positive-role.** F07 #41 remains an additional source-ready held row outside the denominator.

The status update is audit-only. No cycle IDs, exam-cycle-authority edges, exam-post edges, authority-post edges, post entities, aliases, or authority entities were applied. D-B2G-032 remains limited to its previously approved 35 rows; this packet is separate.

## Validation

The deterministic B2G-9.1 validator was extended to read the Session 437 disposition and verify:
- 16-row / 27-column WBMSC source capture;
- 3 Advertisement 12/2025 post rows and 13 Advertisement 02/2026 requiring-body rows;
- 13/13 canonical authority matches, including 10 exact and 3 first-party UDMA spelling variants;
- explicit missing PDF byte hashes;
- no unapproved cycle/role mutations for F07 #37/#57;
- updated 16 / 10 / 8 / 3 disposition counts.

Exact push run 48372783709 and PR run 48372803193 both SUCCESS at tested code candidate 7863a83c7b58534da9ce717670a6834883187c72. Focused exam cycle-authority contract PASS; B2G-1 validator 24 checks / 6 documented warnings / 0 failures; B2G-9.1 source/legacy-parity validator PASS including the Session 437 source capture and 16/10/8/3 disposition; Jobs build 688 pages / 732 sitemap URLs PASS. Later descendants are project-control/report-only through branch head b02f4f92b680cfa1642e7fe5f7e153cd742131be.

## Preserved boundaries and remaining blockers

- B2G-9.1 remains **IN PROGRESS / NOT SEALED**.
- 10 F07 cycle gaps remain evidence-open; 8 source-ready rows remain held for owner decision; 3 contradicted rows remain without positive roles.
- The WBMSC 09/2025 NKDA original remains unverified.
- Four additional Bankura official PDFs remain visually reviewed but without local byte hashes.
- Three filename/body mismatches and the Purulia Memo 3158 date/application/publication distinctions remain explicitly documented.
- Residual semantic/source review remains; owner-performed second review does not replace the required external independent senior review.
- No deployment, database/schema/auth/RLS/secrets/billing changes, PR merge, or PR closure.

## Next actions

1. Obtain the owner's explicit decision on the bounded Session 437 WBMSC cycle/post proposal. Do not apply it without that decision.
2. Continue the remaining 10 evidence-open F07 gaps and 8 held rows without inferring roles or identities.
3. Continue the remaining semantic/source review and recover the four Bankura PDF binaries/hashes if a permitted route becomes available.
4. Complete external independent senior review and the full B2G-9.1 exit gate before requesting a seal.

