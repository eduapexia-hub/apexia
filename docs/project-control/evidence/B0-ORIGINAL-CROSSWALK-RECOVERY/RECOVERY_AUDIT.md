# B0 Recovery Audit — Original 214-Authority Crosswalk

**Status:** BLOCKED — original source/provenance not recovered  
**Audit date:** 2026-11-26 (Asia/Kolkata)  
**Repository:** `eduapexia-hub/apexia`  
**Development branch at start of audit:** `jobs/m5-primary-recovery` @ `65e85f341ff9f808dc6dc26e37f4f76798256495`  
**Audit branch:** `audit/m5-independent-dossier` @ `55924701ece555411c59841dba9770cd59bc0558`

## 1. B0 objective and decision boundary

B0 is to recover the historical `data/authorities.json` (214 authority records with parser/family provenance) and its associated source/crosswalk artifacts, then establish a defensible relationship to the separate 268-authority identity corpus, 145-host P4 readiness snapshot and 62 M5 family assignments.

The project-control register explicitly says: await the original `data/authorities.json` or a sanitized Git bundle; no inferred replacement. The audit dossier identifies the missing 214-authority crosswalk as CRITICAL and permits replacement only through owner-approved row-level adjudication.

**Conclusion:** the original source is not present in the currently reachable GitHub repository/branches or in the recovered library materials inspected in this session. No replacement crosswalk was created. B0 remains BLOCKED.

## 2. Artifacts searched for

- `data/authorities.json` (historical 214 rows with `parser` field).
- `docs/m5/evidence/cf-m5-07/crosswalk_v2.json` and `.csv`.
- `family_reconciliation.json`.
- `adjudication_register.json`.
- `db_watch_config.json`.
- `host_profiles.json`.
- Original `.git` directory, Git bundle, pack/index files, reflogs or equivalent recoverable object archive.
- The local recovery branch `jobs/m5-readers` and its reported checkpoint chain.

## 3. Repository and branch-tree search

The current GitHub branch list contains 19 refs. Recursive trees were retrieved for all 19; every returned tree reported `truncated=false`. The branch list contains no `jobs/m5-readers` ref.

Branches inspected:
- `audit/m5-independent-dossier`
- `jobs/m0-skeleton`
- `jobs/m5-primary-recovery`
- `main`
- `phase15-owner-expansion-staging`
- `phase15-syllabus-safe-reconciliation`
- `wave3-part1-editorial-candidate`
- `wave35-incomplete-conditional-draft`
- `wave36-editorial-corrections-incomplete`
- `wave36-incomplete-build-passed`
- `wave36-incomplete-depth-draft`
- `wave36-incomplete-editorial-polish`
- `wave36-incomplete-local-integration`
- `work/junior-m5-J-SOURCE-001`
- `work/junior-m5-J-SOURCE-002`
- `work/junior-m5-J-SOURCE-003`
- `work/senior-post-bootstrap-activation`
- `work/senior-project-control-bootstrap`
- `work/senior-review-J-SOURCE-001`

No tree contains the historical `data/authorities.json`, `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, `db_watch_config`, `host_profiles`, `register_62_reconstructed`, `M5_PROGRESS_REPORT`, `M5_STATUS_CHECKPOINT`, or a `.bundle`, `.pack` or `.idx` artifact. The current development tree has 3,811 entries and the audit tree has 3,702 entries.

## 4. Commit-history path checks

GitHub commit-history queries returned zero commits for the following paths:
- `data/authorities.json`;
- `docs/m5/evidence/cf-m5-07/crosswalk_v2.json`;
- `docs/m5/evidence/cf-m5-07/family_reconciliation.json`;
- `docs/m5/evidence/cf-m5-07/adjudication_register.json`;
- `docs/m5/evidence/cf-m5-07/db_watch_config.json`;
- `docs/m5/evidence/cf-m5-07/host_profiles.json`.

The first three were queried on `jobs/m5-primary-recovery`, `main`, `jobs/m0-skeleton`, `work/senior-project-control-bootstrap` and `work/senior-review-J-SOURCE-001`; all returned zero path-history commits. The latter three were queried on the current development branch and returned zero. This is evidence that the paths are not in the inspected reachable branch histories; it does not prove that an unreachable external archive never existed.

## 5. Recovered M5 records and what they establish

### 5.1 Current 268-row canonical identity file

`public/data/jobs/authorities.json` currently contains 268 records and has no `parser` field. The current record origins are:
- 214 `corpus`;
- 40 `named-no-URL`;
- 14 `research-added`.

The current JSON has 42 records with `source_url` null and 50 with `host` null. It contains 219 distinct non-null hosts. These are current structural counts, not proof of source completeness. The same 268-row file was byte-content-equivalent between the current development branch and the audit branch at the inspected refs.

### 5.2 Current 62-row P4-derived assignment register

`docs/m5/M5_FAMILY_ASSIGNMENTS.csv` contains 62 data rows and 23 columns:
- 62 unique assignment IDs (`M5-FA-001` through `M5-FA-062`);
- 62 unique authority slugs;
- all 62 authority slugs match records in the current 268-row canonical JSON;
- 62 unique normalized hosts; no duplicate host appears in this register;
- all 62 current `shared_host` flags are false;
- P4 family counts: 25 S3WaaS, 7 WordPress, 14 custom-ASP/JSP, 14 custom-HTML, 2 NIC.

The CSV has no `authority_id`, `corpus_id` or `source_authority_id` field. The family fields are explicitly labelled as reconstructed from P4. A successful slug match is useful identity linkage, but it does not establish the missing 214 parser/family crosswalk or adjudicate the 13 family and 2 listing disagreements.

### 5.3 P4 readiness population

`docs/m5/evidence/register_source/P4_PARSE_READINESS.md` reports 145 hosts:
- 62 LIST-PARSEABLE;
- 46 NO-ANSWER-HERE;
- 21 LIST-NOT-FOUND;
- 16 NEEDS-BROWSER.

P4 is a historical/undated host-readiness snapshot, not a canonical source-universe register and not current health evidence.

### 5.4 Reconstruction logic and overlay boundary

`docs/m5/evidence/register_source/build_register.py` states that the 62 rows are built from P4 plus the current 268-row authority JSON. The overlay `M5_ASSIGNMENT_OVERLAYS.json` is restricted to reader/evidence fields; authority identity, assignment ID and family are protected. Its verified reader profiles explicitly keep assignment reconciliation OPEN. This is a correct preservation boundary, not a substitute for the missing original crosswalk.

## 6. Historical local recovery report

The Library copy of `M5_PROGRESS_REPORT.pdf` is dated 2026-11-23 and reports a separate local recovery branch `jobs/m5-readers` at `54ea50b`. It states:
- the original `.git` was absent from that restored workspace;
- searches of the sandbox found no original Git objects, bundles or reflogs;
- the recovery chain was not pushed to origin;
- the 62-row reconstruction and some additional evidence existed in that local workspace;
- the report's test result was 103 passed / 5 errors at its own recovery HEAD, with missing generated evidence causing the collection errors;
- it recommended Option C (restore original history and reconstruct remaining evidence); it also said that because no upload had occurred, a labelled 62-assignment reconstruction (Option B) could proceed.

That report is not a current GitHub commit, and `jobs/m5-readers` is absent from the current branch list. The report's reconstructed JSON/script and 103/5 test result are not present at the current development HEAD and must not be claimed as current/replayable.

**Important distinction:** Option B describes a labelled reconstruction of the 62 M5 assignments from P4. It does not recover the original 214-authority parser crosswalk and is not authority to silently replace that historical source of truth. The current B0 work-register requirement and audit Finding F-002 still require original provenance or explicit owner approval for replacement.

## 7. Controlling evidence and references

- `docs/m5/M5_BASELINE.md`: describes the historical `data/authorities.json` as 214 authorities and records parser counts custom 101, NIC 91, S3WaaS 22.
- `docs/m5/M5_CARRY_FORWARD.md` / CF-M5-07: says the two sources disagree, neither is documented as authoritative, 13 family and 2 listing disputes remain; explicitly says the 268-row current JSON has no parser field and the 62-row P4 register is not enough to resolve the disputes.
- `docs/m5/M5_DECISIONS.md` / AD-M5-02, AD-M5-05, AD-M5-12: records the 62-row register as reconstructed, family mapping as provisional, and overlays as reader/evidence-only while assignment reconciliation remains open.
- Independent audit Finding F-002 in `docs/audits/M5-independent-audit/03_DETAILED_TECHNICAL_FINDINGS.md`: original 214-authority parser crosswalk absent; recover original or owner-approve a row-level replacement.
- Risk R-002 in `10_RISK_AND_BLOCKER_REGISTER.md`: CRITICAL; recover provenance or owner-approve replacement.
- B0 in `11_REMEDIATION_AND_RECOMMENDED_ROADMAP.md`: owner approval required for replacing the original source of truth.

## 8. B0 decision and unblocking condition

**B0 remains BLOCKED. No replacement was created.**

Permitted unblocking paths:
1. Recover the original `data/authorities.json` and its associated crosswalk/adjudication artifacts from a provenance-verifiable historical commit/archive; or
2. Obtain explicit owner approval for a separately labelled replacement of the 214-authority crosswalk, with a row-level reconciliation method, deterministic identity strategy, evidence for every family/listing conflict, preserved prior values, decision rationale and reversal path.

Until one of these occurs:
- do not promote the P4 25/7/28/2 split to authoritative family mapping;
- do not treat the 62-row CSV as equivalent to the 214-authority crosswalk;
- do not generate canonical authority IDs or rewrite authority/family fields to make counts reconcile;
- keep B2's global 268/145/62 reconciliation open and its dependent work explicitly qualified.

## 9. Next safe work

Continue B1 official-source universe discovery as a separate evidence-only inventory. Use the accepted J-SOURCE-003 E051 batch as one completed directory slice, discover other official source populations independently, keep candidates separate from canonical data, and preserve employer/publisher/exam-conducting/application roles. Do not make canonical edits until B0/B2 authority reconciliation is permitted and evidenced.


## Post-audit correction — 2026-11-26 (Senior Session 15)

The statement in Section 5.2 that all 62 reconstructed assignment slugs match rows in the 268-row authority corpus is a **syntactic slug match only**, not proof of correct real-world identity. A high-confidence mismatch has now been found:
- `M5-FA-023` uses `authority_slug = msduniv-ac-in` and labels the entity MAKAUT;
- first-party evidence on `msduniv.ac.in` identifies Murshidabad University, not MAKAUT;
- the 268-row corpus separately contains `makaut` and `murshidabad-university` rows, both without host/source URL;
- MAKAUT's first-party source is `makautwb.ac.in`.

Therefore the 62/268 slug matches must not be described as verified identity matches. At least M5-FA-023 requires B2 adjudication. The detailed issue is `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`. No canonical data or assignment was changed. This reinforces, rather than resolves, the B0/B2 reconciliation blocker.


## Superseding decision — 2026-11-27 (Senior Session 18; independently rechecked Session 19)

The BLOCKED conclusion in Sections 8–9 above records the result of the earlier recovery investigation and remains preserved as historical evidence. It is **superseded for the historical-source-artifact question only** by the subsequent recovered handoff and formal senior decision:

- Junior recovery evidence was submitted on `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`.
- Senior review: `docs/project-control/evidence/B0-RECOVERED-HISTORICAL-BASELINE/SENIOR_REVIEW.md`.
- PR #6 merged the senior review/evidence into the development branch at `d566cc0e131516f15b9daa64260b0355e2167b5a`; PR #7 preserved the original outer ZIP at `e353c70107c4ac6c09a49a9698e434b992dad515`.
- The recovered historical JSON contains 214 rows with parser values; its 214 unique hosts/slugs reconcile to the current 214 `origin=corpus` rows by host, slug, name, historical entry vs current source_url, and lifecycle status.
- Senior independently verified 14 core extracted-file SHA-256 values against the recovery source manifest. Session 19 repeated those 14 checks and again found all 14 matched.
- The original 443,860,271-byte workspace archive itself is not in the handoff. Its whole-archive SHA-256 and ZIP CRC remain manifest-reported, not independently recomputed. The senior did not rerun the historical generator.

**Current B0 disposition: COMPLETED WITH QUALIFICATIONS for historical 214-row source recovery.** The old statement “B0 remains BLOCKED” no longer applies to recovery of the missing historical artifact.

This does **not** close the modern authority/site/host/route/family/reader relationship crosswalk. CF-M5-07 remains OPEN; the 13 family + 2 listing adjudications, 19 literal old-parser/M5-family differences, seven public-label differences and M5-FA-023 identity conflict remain open. B2 remains OPEN, B6 PARTIAL and G-02 FAIL. Do not infer operational reader families for the other 152 historical corpus hosts. No canonical data was changed by this superseding decision.
