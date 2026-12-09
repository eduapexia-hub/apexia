# Senior Session 438 — B2G-9.1 exit-gate reconciliation and B2G-8.3 cache recovery (2026-12-10)

## 1. Instruction and scope

Recover the stalled Apexia development relay, read `ApexjobmasterGPT.md` from the Library, inspect the live repository and latest session trail, continue B2G-9.1 closure work, and verify the approved B2G-8.3 offline-cache recovery without reopening already sealed sub-milestones.

## 2. Operating instructions and relay recovery

- Read `ApexjobmasterGPT.md` from Library, including permanent session archive, source-evidence, GitHub, approval, testing and acceptance requirements.
- Read PR #28 and PR #29 live state, current project-control records, session archive index and Session 435/437 handover material.
- PR #28 advanced from `5d8de1c8be9dc5afa087b0c96b07cd8ecd389b6d` through six documentation-only commits to `00738ddd9de0ec08342c213eec20a0786c0bb055`. Those changes were inspected and preserved; no reset, force-push or rewrite was performed.
- Session 436 is indexed in the cross-stream archive, and its implementation dossier contains the detailed addendum and CI evidence. The separately linked report file was not present at the indexed path during this recovery; this report records the recovered evidence rather than claiming the missing historical file exists.

## 3. B2G-8.3 recovery findings (PR #29)

- PR #29 remains OPEN / DRAFT / UNMERGED on `senior/b2g8-relay-recovery-2026-12-09`, branch head `94d05271779181fb623d51b2fe496c57824f194b`.
- The reported cache commits are present:
  - `cf7408db3eddd79df34ea923ea1a2af182ca1bfe`: prevent saved-page confirmation before cache body and integrity marker commit.
  - `95fd08e341a3f563b9fa600681aeeea39e5c54d5`: quota-failure regression test.
  - `dca881e7f819b9cd581f8d7d8c689ee40cddc054`: reject invalid bank-resource membership.
  - Signed-manifest, sampler and bank-shard mismatch hardening is also present.
- Push run [48375001284](https://github.com/eduapexia-hub/apexia/actions/runs/48375001284) and PR run [48375020039](https://github.com/eduapexia-hub/apexia/actions/runs/48375020039) both SUCCESS at code candidate `68f777ae3408251a1d2126993bf301fa3c16569e`.
- Exact test evidence: offline integration 17/17; worker safety 7/7; inherited 8.4 network UX 28/28; AdminEditors 16/16; inherited 8.5 source regression 10/10; TypeScript, static build, route/question-bank, bundle and artifact checks PASS.
- Current PR #29 head `94d05271779181fb623d51b2fe496c57824f194b` is a documentation-only descendant of the tested code candidate. A later run was cancelled after cache suites while a docs-only update was being pushed; it does not invalidate the successful exact code-candidate runs.
- Inventory: 1,327 allowlisted resources / 81,678,878 decoded bytes. Cache is lazy per-resource, not a full automatic download.
- B2G-8.3 remains IN PROGRESS / NOT SEALED. Open gates: production signing key and Cloudflare secret (owner-only; not configured), physical Android/browser offline lifecycle, allowlist-specific compressed size and supported-device storage measurements, release-wide snapshot atomicity, bounded owned-cache eviction/retry, and post-write cache body/marker read-back. Build remains `UNSIGNED_NETWORK_ONLY`.
- B2G-8.4, 8.5 and 8.6 implementation remains sealed and unchanged. No production deployment, key/secret change, database/auth/RLS change, billing or PR merge.

## 4. B2G-9.1 source and identity reconciliation

### 4.1 Existing accepted state reverified

- D-B2G-032 remains limited to the exact 35 owner-approved F07 rows; 24 held rows remain excluded.
- 27 cycle records and 27 cycle-authority role edges remain present: 20 verified and 7 review_required.
- The 59 legacy `exam_authority` edges and 35 `exams.authority_slugs` values remain preserved. No legacy alias is an active cycle-role endpoint.
- Structural inventory: 525/525 legacy relation pairs, comprising 380 authority-post and 145 exam-post; endpoints resolve and pairs are unique.
- Semantic ledger: 525 rows / 28 columns. All rows have nonblank semantic status, confidence, evidence class, cycle-scope status and canonical action. Confidence population: 122 HIGH, 256 MEDIUM, 147 LOW. All 147 LOW-confidence and 95 lexical-only rows have source review/disposition. Remaining semantic uncertainty is explicitly retained; no unsupported canonical role is created.
- Notice-vacancy lineage: 7/7 existing notice-vacancy metadata mappings reconcile; no vacancy-post edge was inferred. Three filename/body mismatches and the Purulia Memo 3158 memo/application/listing-date distinction remain documented. Four additional Bankura official PDFs still lack local byte hashes.
- Owner review input from Session 432 remains recorded. Owner KPS clarification remains controlling: repository KPS means Krishi Prayukti Sahayak, distinct from WBPRB KPS. No WBPRB KPS data is attached to the repository row.

### 4.2 Session 438 source improvement: F07 #48

- Canonical exam row `sae-psc` is currently named “Sub-Assistant Engineer Examination” while its own `posts_covered` field identifies Junior Engineer (Civil, Mech, Elec).
- PSC official index and official recommendation documents identify Advertisement 09/2022 as the Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination, 2022. Owner review Session 432 records the same identity with “rename proposal only”.
- Official sources:
  - https://psc.wb.gov.in/notification_announcement.jsp
  - https://psc.wb.gov.in/Download?param1=20241004125722_JEELEC.pdf&param2=advertisement
  - https://psc.wb.gov.in/Download?param1=20250625170445_Jr_Engineer%28civil%29-2022.pdf&param2=advertisement
- F07 #48 moved from evidence-open to SOURCE_READY_OWNER_DECISION_REQUIRED. A one-row identity proposal and owner decision packet were added.
- Proposed slug `junior-engineers-psc-2022`; proposed cycle `psc-junior-engineers-advt-09-2022`; proposed role `exam_conducting_body` → `psc-wb-gov-in`.
- No canonical exam rename, cycle, role, exam-post, employer or appointing-authority edge was applied. Both legacy v1 authority rows remain preserved; #49 remains the PSC domain-alias crosswalk, not a second authority.
- Official WBBPE Notice 1082/WBBPE/2025 was checked: it identifies `wbbpe.org` and `wbbprimaryeducation.org` as old sites and `wbbpe.wb.gov.in` as replacement. It does not establish the distinct spelling `wbbeprimary.org`; F07 #46 remains evidence-open.

### 4.3 Updated 37-row disposition

- New audit snapshot: `docs/b2g/B2G-9.1_CURRENT_CYCLE_GAP_DISPOSITION_SESSION438_2026-12-10.csv`.
- New source register: `docs/b2g/B2G-9.1_SAE_PSC_IDENTITY_RECONCILIATION_SESSION438_2026-12-10.csv`.
- New owner decision packet: `docs/b2g/B2G-9.1_SESSION438_SAE_PSC_OWNER_DECISION_PACKET.md`.
- The 37-row denominator is unchanged: 16 cycle-bound / 9 evidence-open / 9 source-ready owner-decision-held / 3 contradicted.
- Evidence-open rows: #18, #20, #22, #23, #24, #34, #35, #36, #46.
- Source-ready held rows inside the denominator: #1, #15, #17, #19, #21, #37, #48, #50, #57.
- Contradicted/no-positive-role rows: #5, #40, #42. #41 remains one additional source-ready held row outside the 37-row denominator.
- Secondary WBMSC copies for FSO/Junior Assistant/Paribesh Bandhu and WBHRB host leads were treated as discovery evidence only; no canonical role was inferred from a secondary mirror.

## 5. Exact-head validation and repository changes

- Starting PR #28 head at initial recovery: `5d8de1c8be9dc5afa087b0c96b07cd8ecd389b6d`.
- Preserved intervening documentation-only commits through `00738ddd9de0ec08342c213eec20a0786c0bb055`.
- Session 438 audit commit: `e19c0f777930ad6470105f1122e00e99262147f9`.
- Push run [48378119192](https://github.com/eduapexia-hub/apexia/actions/runs/48378119192) SUCCESS at exact SHA `e19c0f777930ad6470105f1122e00e99262147f9`.
- PR run [48378135847](https://github.com/eduapexia-hub/apexia/actions/runs/48378135847) SUCCESS at the same exact SHA.
- Both runs passed focused exam cycle-authority contract regression, full B2G-1 data-foundation validator, B2G-9.1 source/legacy-parity/approved-cycle validator, and Jobs static pages/feeds build.
- Audit commit files: validator, Session438 37-row disposition, PSC JE identity CSV and owner decision packet. Control-centre/session archive updates follow in a documentation-only commit.
- No canonical data or production configuration changed. PR #28 remains OPEN/DRAFT/UNMERGED. The Cloudflare Pages check was still building a branch check at last observation; no production deployment was performed.

## 6. Exit-gate assessment

A complete evidence-backed matrix is in `docs/b2g/B2G-9.1_SESSION438_EXIT_GATE_MATRIX.md`.

**Recommendation:** B2G-9.1 is technically ready for a qualified owner-acceptance decision, with held/unverified/contradicted rows explicitly excluded from canonical cycle-role data. It is not sealed because the project-control acceptance gate still requires external independent senior review and explicit final owner acceptance or an owner-approved exception/waiver.

## 7. Decisions and boundaries preserved

- D-B2G-032 stays exactly bounded to its 35 approved rows; no extension inferred.
- D-B2G-033 authorizes B2G-8.3 implementation but not production signing keys, Cloudflare secrets or deployment.
- No PR merged or closed; no force-push/reset/branch deletion.
- No Supabase/database/schema/auth/RLS/live data writes; no billing/payment; no secrets requested or stored.
- B2G-8.4/8.5/8.6 remain sealed; B2-F G-11 remains deferred.
- M5 remains NOT ACCEPTED; M6 must not start.

## 8. Next actions for the next senior

1. Confirm PR #28 current HEAD and rerun exact-head CI if any code/data changes occur after `e19c0f777930ad6470105f1122e00e99262147f9`.
2. Obtain external independent senior review, or ask the owner for an explicit, recorded exception/waiver if the owner's second review is to satisfy that gate.
3. Present the Session 438 qualified exit matrix to the owner for final acceptance. Keep #48, #37/#57 and the other held rows unapplied unless specifically approved.
4. If 9.1 is accepted/sealed, move forward to the next approved B2G sub-milestone; do not repeat accepted work.
5. Continue B2G-8.3 separately: resolve remaining B2G-8.2 atomicity, quota lifecycle and read-back gates, then obtain supported-device/browser/storage evidence. Do not reopen 8.4–8.6.
6. Keep B2-F G-11 deferred; do not start M6 before M5 owner acceptance.
