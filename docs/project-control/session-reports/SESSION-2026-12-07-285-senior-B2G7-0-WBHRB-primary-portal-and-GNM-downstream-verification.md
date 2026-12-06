# Senior Session 285 — WBHRB primary portal and GNM downstream verification

Date: 2026-12-07  
Role: Sole Senior Developer  
Scope: Continue the exact one-time, manual/read-only public source-acquisition scope approved in Session 276. Candidate-level source inspection in this session is limited to approved B4C-062 and B4C-064. No candidate scope expansion.

## 1. Bootstrap and approval boundary

Re-read the Session 276 approval record. It authorizes 29 enumerated candidate IDs only and expressly excludes broad scraping/crawling, automation, paid services, login/CAPTCHA bypass, canonical application data changes, Actions/runtime, database/schema writes, secrets/account access, deployment, merge/PR closure and billing. This session used manual public-page inspection only.

## 2. WBHRB issuer-domain resolution

The actual issuer portal was reached at `https://hrb.wb.gov.in/`, which redirects to `https://www.hrb.wb.gov.in/`. Its page identifies itself as the “WEST BENGAL HEALTH RECRUITMENT BOARD”, displays the Board’s Benfish Tower address and contact details, and labels itself “Only Official Website”. It lists official notices under that Board identity.

Important domain distinction: `https://wbhrb.in/` redirects to `https://www.wbhrb24.in/`, a general exam-preparation/information website. It is not the issuer portal and was not used as evidence. Do not confuse `wbhrb.in` with the official `hrb.wb.gov.in` domain.

## 3. B4C-062 — GNM 7/2025 official downstream evidence

The official HRB portal lists:
- Memo No. 278/HFW-53024/8/2025-SECY(HRB)(HFW)-Dept. of H&FW-Part (2), dated 16.02.2026, candidate response and scorecard notice for Advertisement R/Staff Nurses, Gr. II/GNM/7/2025 dated 07.08.2025.
- Memo No. 279/HFW-53024/17/2025-HRB SEC-Dept. of H&FW, dated 16.02.2026, panel-list notice for the same GNM advertisement.
- Memo No. 288/HFW-53024/17/2025-HRB SEC-Dept. of H&FW, dated 16.02.2026, corrigendum to the panel-list notice for the same advertisement.

The opened official one-page candidate response notice confirms:
- exact advertisement identity and date: R/Staff Nurses, Gr. II/GNM/7/2025 dated 07.08.2025;
- CBT held on 31.12.2025 and 01.01.2026;
- scorecard fields include raw marks out of 100, pro-rated raw marks out of 85, normalized marks and category-wise minimum marks of the last shortlisted candidate for interview.

This is first-party downstream cycle corroboration, not the original advertisement or full selection scheme/syllabus. The direct PDF link for the panel list and the “Read All Notice” endpoint were inaccessible to the browser in this pass. Original advertisement bytes, complete scheme/syllabus and source-custody metadata/hash were not retained. **B4C-062 remains REVIEW_REQUIRED**; do not mark the syllabus or full cycle structure verified from the downstream scorecard notice.

## 4. B4C-064 — official medical recruitment family index

The official HRB home page lists multiple issuer notices/advertisement references in 2025–2026, including GDMO special-drive, Medical Officer (Specialist), Director of Homoeopathy and other medical/health posts. This confirms that the issuer portal has distinct post-specific medical recruitment routes; it does not identify or resolve every unresolved B4C-064 family lead (Medical Officer/Homoeopathic MO/Physiotherapist). The family lead must be split only when exact advertisement/post/grade and cycle documents are recovered. **B4C-064 remains UNVERIFIED / unresolved family lead**.

## 5. B4C-063 — Pharmacist Grade III 10/2023

No issuer-hosted original Advertisement R/Pharmacist Grade III/10/2023 or its scheme was recovered in this pass. The official HRB portal currently shows a separate Pharmacist Grade-III Advertisement 11/2025; it is a different cycle and was not substituted for B4C-063 or added as a new candidate under this approval. B4C-063 remains REVIEW_REQUIRED. Third-party copies remain discovery-only.

## 6. Repository changes

- Appended two evidence-ledger rows: official HRB issuer portal/index for the B4C-064 family lead (bounded index observation only), and official GNM 7/2025 candidate-response/scorecard notice for B4C-062.
- Appended one candidate adjudication overlay row for B4C-062: official downstream corroboration only; retain cycle identity but keep original ad/full scheme/syllabus unresolved.
- No historical inventory row was rewritten. No new candidate ID or family was added.
- No original binary bytes, page-count/size/MIME custody manifest or SHA-256 is claimed. Browser-readable page/PDF text only was inspected.

## 7. Gate status and non-actions

B2G-7.0 remains IN PROGRESS / ENTRY GATE NOT MET. B4/R4 remains PARTIAL; B5/R5 remains OPEN; 35-family official-index completeness remains NOT PERFORMED; recruitment-cycle/stage/paper/subject/topic denominator remains NOT FROZEN; independent review remains outstanding. B2G-7.1 onward remains gated; B2G-8/9 planned/not started; M5 NOT ACCEPTED; B2F G-11 DEFERRED / OPEN / NOT SEALED; separate M6 CLOSED / NOT ELIGIBLE.

No tests, builds, Actions, runtime, automated crawling, login/CAPTCHA, database/schema/canonical writes, secrets/account access, deployment, billing, paid services, merge or PR lifecycle action occurred.

## 8. Exact next work

Continue only the remaining approved candidate IDs. Prioritize issuer-hosted WBMSC originals for B4C-036–048 and the exact WBSSC source notices/schemes for B4C-028/029/057, then the exact P&RD artifacts for B4C-033/069 and the other named approved candidates. Preserve unresolved records where original sources are unavailable. The 35-family index-completeness exercise requires its own bounded, auditable evidence matrix and must not be claimed complete until every family has an evidenced index disposition. Then reconcile the denominator and obtain independent review before any seal.

**Disposition: WBHRB official issuer portal identified; B4C-062 gains downstream primary corroboration only; B4C-062 and B4C-064 remain unresolved; B4C-063 original remains unrecovered; no acceptance gate passed.**


## Addendum — correction to prior WBHRB domain attribution (2026-12-07)

A review of the official issuer portal exposed a provenance error in Session 279's prior report and B4C-063 overlay row. Session 279 treated `wbhealthprotal.org` as the official HRB homepage/archive. Session 285 verified the Board portal at `https://www.hrb.wb.gov.in/`; that homepage identifies the West Bengal Health Recruitment Board and labels itself “Only Official Website”. The earlier `wbhealthprotal.org` archive/follow-up therefore cannot currently be relied on as issuer-hosted evidence. This addendum does not assert that the domain is malicious; it corrects only the unsupported issuer attribution.

The exact Pharmacist Grade III 10/2023 advertisement and scheme were not recovered from the verified `hrb.wb.gov.in` portal in this pass. B4C-063 remains REVIEW_REQUIRED; the Session 279 archive-based identity corroboration is downgraded pending authentication. The correction is recorded append-only in the candidate adjudication overlay and evidence ledger (S285-WBHRB-003). Historical Session 279 text is not rewritten.

This correction does not alter B2G-7.0 gate status or authorize any new candidate scope.
