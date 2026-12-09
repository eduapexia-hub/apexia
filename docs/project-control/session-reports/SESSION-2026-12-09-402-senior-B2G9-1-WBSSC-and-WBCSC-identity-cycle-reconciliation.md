# Senior Session 402 — B2G-9.1 WBSSC and WBCSC identity/cycle reconciliation (2026-12-09)

## Instruction and recovered context
Continue B2G-9.1 on PR #28 after Senior Session 401. Owner-authorized scope is read-only identity, cycle, route and relation reconciliation. Recovered `ApexJobMasterGPT.md`, PR #28 description, project-control checkpoint, roadmap, archive index, Sessions 397–401 and the 59-row Session 394 F07 crosswalk. B2G-F G-11 remains deferred; B2G-9.0 remains owner-accepted sealed with qualifications under D-B2G-031; B2G-9.1 remains in progress.

## Repository checkpoint
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting HEAD: `3caceac182faa9098be1c94fecf41ee412ae693d` (Session 401 archive-index commit)
- PR #28: open, draft, unmerged; stacked on the prior B2G-9.0 evidence branch.
- Session 402 CSV commit: `8477eb8b3711e27191c1819abb7760ff6eb57973`
- The GitHub connector was used for repository reads/writes; no local Git working-tree status was available in this session.

## Investigation and official evidence checked (capture/check date: 2026-12-09)

### West Bengal Central School Service Commission (WBSSC)
1. Current Commission portal `https://www.westbengalssc.com/otrgrpcd/recruitment/` explicitly lists three distinct streams: 2nd SLST(AT), 2025; 1st SLST(SPL EDU), 2025; and 1st SLST(NTS), 2025. It directs candidates to the old website for 2nd SLST(AT), 2025 notices and links old-host vacancy pages. The 2nd SLST(AT) FAQ identifies the Central Commission's selection process and aided/sponsored secondary and higher-secondary school appointments.
2. The first-party NTS brochure at `https://www.westbengalssc.com/otr/downloads/nts/How%20to%20apply%20NTS_latest.pdf` identifies 1st SLST(NTS), 2025 for Group-C and Group-D and directs applicants to the current Commission website.
3. The old-host notice `https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_PriliminaryInterviewList_GroupD_1stSLSTNTS2025_05_Nov_2026merged.pdf`, dated 05-11-2026, is issued by the West Bengal Central School Service Commission and concerns the 1st SLST(NTS), 2025 Group-D preliminary interview list. This supports the old host as an official Commission notice-publishing host for that named cycle, not a second authority.
4. The old-host notice `https://old.westbengalssc.com/sscorg/wbssc/download/notice/Notice_Counselling_Upper_79_Petitioners_1stSLSTAT2016_05_Nov_2026.pdf`, dated 05-11-2026, concerns 79 petitioners in 1st SLST(AT), 2016 for Upper Primary Schools. It is appointment-selection/counselling evidence, not an Upper Primary TET notice.
5. The current 2025 Rules link covers selection/appointment of Assistant Teachers for Upper Primary (except Work Education and Physical Education), IX-X and XI-XII. That does not establish a separate Upper Primary Teacher Eligibility Test.

### West Bengal College Service Commission (WBCSC)
1. Official About page: `https://www.wbcsc.org.in/wbcsc/Default.aspx`. It states WBCSC selects and recommends Assistant Professors, Librarians and Principals to government-aided colleges and conducts the UGC-accredited State Eligibility Test (SET).
2. The official site links its e-certificate service to `https://www.wbcsconline.in/`; the online system lists separate recruitment advertisements (including Assistant Professor Advt. 1/2026 and Principal Advt. 2/2024) and SET notices.
3. Official 27th SET advertisement: `https://www.wbcsconline.in/UploadDocument/Notice/728/27%20SET.pdf`; the 27th SET was a distinct eligibility-test cycle (Advt. 27/SET, examination proposed for 14-12-2025). Its extension notice and result notice are separate lifecycle documents.
4. SET is not an appointment cycle. WBCSC's recommendation role for college posts must remain separate from SET eligibility testing and from the aided college/employing establishment.

## Row-level dispositions appended
The 59-row crosswalk remains 59 rows. Four append-only Session 402 evidence columns were added (total 48 columns). Six rows received new annotations:
- #50 `set::wbcsc-org-in`: WBCSC mandate and 27th SET evidence. Corrected interpretation in the new evidence fields: SET-conducting body and separately selection/recommendation for advertised college posts. The inherited candidate-role note contains an unrelated WBP/KP phrase; it is preserved historically but explicitly disavowed for this row.
- #51 `slst::old-westbengalssc-com`: current-to-old Commission notice-host link reverified for 2nd SLST(AT), 2025; legacy host is not a second authority.
- #52 `slst::westbengalssc-com`: current Commission identity and distinct AT, Special Educator and NTS 2025 recruitment streams reverified.
- #53 `upper-primary-tet::old-westbengalssc-com`: old-host official 1st SLST(AT), 2016 Upper Primary counselling evidence; not TET evidence.
- #54 `upper-primary-tet::westbengalssc-com`: current Rules establish Upper Primary teacher appointment selection scope, not a separate TET.
- #58 `wssc-group-cd::old-westbengalssc-com`: NTS Group-D 2025 old-host notice verified. The `wssc` slug remains ambiguous; no separate Staff Selection Commission identity is inferred.

The remaining 53 rows are explicitly marked not reverified in Session 402. Earlier Session 394–401 evidence and all prior dispositions were preserved. The CSV update commit is `8477eb8b3711e27191c1819abb7760ff6eb57973`.

## Findings, uncertainty and decisions
- WBSSC's current and old hosts represent one Central School Service Commission identity; old-host use is cycle-/notice-scoped, not evidence of a second authority.
- WBSSC's AT, Special Educator and NTS streams are separate recruitment families. Upper Primary SLST teacher appointment must not be conflated with TET eligibility testing.
- The WBCSC row's inherited WBP/KP candidate-role phrase is demonstrably unrelated and must not drive role assignment. No canonical correction was made; it is preserved and explicitly superseded by this row-specific evidence pending approved model changes.
- No authority identity, exam family, cycle ID, notice ID, employer ID, public relation or canonical JSON was changed. No inference was made from a portal/host to an employer or appointing authority.
- Primary-source retrieval was available for the current portals and notices cited above; no broad domain ownership/redirect conclusion beyond the exact source-supported claims is made.

## Tests and non-actions
- No tests, Actions, builds, runtime/browser/HTTP/device checks or database operations were run; this was a read-only evidence review with project-control/CSV documentation changes.
- No schema, ID, canonical data, application code, auth/RLS, secrets, production deployment, billing, PR merge or closure action.
- No unsupported test pass or production status is claimed.

## Exact next action
Continue the remaining F07 triage with the education/municipal edge population. Prioritise exact primary-source notices for any still-unresolved Upper Primary eligibility-test claim and distinguish WBSSC appointment selection from WBBPE TET cycles; then reconcile remaining municipal relationships without treating WBMSC as employer. Re-open sources for the exact cycle before proposing any canonical binding. Preserve the 59-row denominator and mark unreviewed rows explicitly.

## End-of-session status
B2G-9.1 remains IN PROGRESS; PR #28 remains open/draft/unmerged. Session report and archive/control-centre updates are committed in the following control-sync commit recorded in the latest checkpoint. B2G-8 overall remains NOT SEALED; B2-F G-11 DEFERRED; M5 NOT ACCEPTED; M6 ineligible.
