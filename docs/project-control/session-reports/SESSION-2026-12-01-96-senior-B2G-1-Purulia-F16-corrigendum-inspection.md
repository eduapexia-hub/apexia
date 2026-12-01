# Senior Session 96 — B2G-1 Purulia F16 corrigendum primary-source inspection

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Scope:** Inspect owner-uploaded official Purulia corrigendum and original recruitment notice; close the exact F16 corrigendum retrieval/interpretation gap; continue B2G-1 evidence work.  
**Starting branch commit:** latest Session 95 documentation head (revalidated during this session).

## 1. Source inspected

Owner uploaded `Purulia_copy.pdf`, a five-page combined document:
- Page 1: Corrigendum Notice, Memo CMOH/Samiti/1018, dated 06.11.2026.
- Pages 2–5: Original Recruitment Notification, Memo CMOH/Samiti/990, dated 02.11.2026.

Uploaded-file SHA-256: `d5f877d3a3a7854b475c3e2cfad883cff76e6c2ef32fd87ef1a4c0229dc9c3b4`.

The corrigendum states that, under the Mode of Selection heading, the word “BAMS” against serial no. 2 (Ayush Doctor, Mobile Medical Unit — Tribal Dominated Population) and serial no. 5 (Ayush Doctor — Lymphatic Filariasis) shall be read as “BHMS”. It states all other terms and conditions remain unchanged and the corrigendum is an integral part of the original notification.

The original notice's eligibility clauses for both Ayush Doctor posts already specify a graduate degree in Homeopathy (BHMS). The original selection-score clauses used “BAMS examination”; the corrigendum corrects those two references to “BHMS examination”. No broader eligibility or selection-method changes are evidenced.

The original notification records online applications from 05.11.2026 to 19.11.2026 and last date of online registration as 18.11.2026. The corrigendum makes no reference to changing either date; it expressly preserves all other terms and conditions. This supports retaining the original dates.

## 2. F16 disposition

**Corrigendum source-retrieval and wording subtask: RESOLVED.**  
**F16 overall: PARTIALLY RESOLVED / OPEN.**

The remaining public-state issue is separate from the corrigendum: the dataset exported 22.11.2026 stores `public_state=closing-soon` despite the 19.11.2026 end date. The corrigendum does not extend or otherwise amend the dates. The proposed narrow state correction remains `closing-soon` → `closed` for the exact Memo 990 notice record and its public projection, preserving dates and the separate Memo 1039 notice. Do not apply it until the owner approves the exact canonical two-file patch and the meaning/contract of `public_state` is confirmed.

No canonical JSON/CSV, generated output, code, DB, Supabase, production, secret, Actions, billing, deployment, PR merge or base branch was changed. No runtime tests were run.

## 3. Evidence archive

- Detailed page-level note: `docs/b2g/B2G-1_F16_PURULIA_CORRIGENDUM_INSPECTION_SESSION96_2026-12-01.md`
- Existing disposition updated: `docs/b2g/B2G-1_F16_NOTICE_STATE_DISPOSITION_2026-12-01.md`
- Uploaded PDF is the source artifact for this session; its SHA-256 is recorded above. The GitHub evidence note preserves the exact transcription, scope, limits and source URL.

## 4. Next work

1. Continue F03 first-party cycle-by-cycle source coverage across all 35 exam records; do not conflate cycles or patch undated umbrella rows.
2. Continue F07 per-edge role and cycle evidence; all 59 existing edges remain `conducting` pending approved role contract/diff.
3. Continue 348-post provenance, six co-operative no-source rows, eight review-required and one candidate-only rows, WB-DA evidence pointers, vacancy/post joins, department reconciliation and unreadable source attachments.
4. Confirm `public_state` contract and obtain explicit owner approval before applying the narrow Memo 990 status correction.
5. Complete F15 exporter and enhanced validator owner-run Termux checks on the exact final candidate SHA. No runtime PASS is claimed by this session.

**B2G-1 remains IN_PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED.**
