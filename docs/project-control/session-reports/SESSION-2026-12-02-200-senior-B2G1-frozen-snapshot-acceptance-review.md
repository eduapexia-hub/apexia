# Senior Session 200 — B2G-1 frozen-snapshot acceptance review

**Date:** 2026-12-02  
**Role:** Sole Senior Developer / Project Controller  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `a57beb9a2d790e73edd7dbf015297092eba88f24`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Owner decision:** approved in the current ChatGPT conversation: freeze the integrity-pinned static snapshot for B2G-1; move full clean-checkout generation, same-transaction publication/atomicity and database restore rehearsal to B2G-2 as hard prerequisites before any future refresh.

## 1. Executive disposition

The approved scope split is now adopted in the B2G-1 acceptance plan.

**The frozen-snapshot technical acceptance checks PASS with qualifications.** The ten public snapshot artifacts are byte-identical to the approved manifest; the exact F03/F07 application implementation and static build have successful owner-run and Cloudflare evidence; the owner-run offline data validator has 22 PASS / 6 WARN / 0 FAIL; the five generated CSV projections and vacancy projection parity pass; the one-time restricted source capture and file-integrity restore subgates are closed; F03 and F07 are closed.

**B2G-1 is not marked SEALED in this report** because the original project-control requirement for an independent review remains unmet: PR #15 currently has no submitted review and no review threads. I will not describe a self-review as independent or waive this gate by implication. The owner-approved scope split does not itself identify an independent reviewer or explicitly waive independent review.

This is a single, bounded remaining acceptance gate—not another F03/F07 investigation. No other broad research loop is recommended.

## 2. Adopted B2G-1 / B2G-2 boundary

B2G-1 is now defined as the existing, immutable, integrity-pinned static snapshot and its validated static consumers. The snapshot is frozen at the ten artifact blob identities in `docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json`. No live refresh, data regeneration, canonical data mutation, database write, or inferred enrichment is permitted as part of B2G-1 closure.

The following are transferred to B2G-2 as mandatory prerequisites **before any future refresh or replacement of the frozen snapshot**:
1. A clean-checkout, fully reproducible generator for all public Jobs JSON/CSV and NUMBERS outputs.
2. A source-approved, read-only, coherent same-transaction capture contract that binds relations and NUMBERS to one snapshot.
3. Deterministic staging, complete validation, atomic publication and rollback.
4. Database-level recovery/restore rehearsal.
5. Any future live schema/ACL/RLS revalidation and capture authentication necessary for that new pipeline.

The old exporter with external untracked `q.py`, missing NUMBERS generator, incomplete field lineage and `NOT_PROVEN_NON_ATOMIC` source snapshot must remain documented as historical limitations. They are not represented as solved.

## 3. Frozen artifact integrity — PASS

The manifest `docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json` was fetched from the current branch. Its ten expected Git blob SHA-1 values were independently compared with GitHub's current blob SHA for each exact artifact at branch HEAD. **10/10 PASS**:

| Artifact | Result |
|---|---|
| authorities.json | PASS |
| authorities.csv | PASS |
| exams.json | PASS |
| exams.csv | PASS |
| posts.json | PASS |
| posts.csv | PASS |
| notices.json | PASS |
| registers.json | PASS |
| relations.json | PASS |
| docs/NUMBERS.json | PASS |

Manifest identity: `apexia-b2g1-snapshot-2026-12-02`; captured-from commit `83b12ee77b2e6be957282a993c81984a500bfe47`; consistency remains explicitly `NOT_PROVEN_NON_ATOMIC`.

This confirms exact committed bytes, not shared-database-transaction provenance. The manifest guard is wired into `npm run build` before and after the static build.

## 4. Runtime, consumer and deployment evidence — PASS within stated scope

- Session 195 owner-run Termux exact-head validation at `8b086f63574873249a3ed8b23dfd503e7dc371ee`: three Node syntax checks PASS; all five static CSV projections byte-identical; freshness regression PASS; data-foundation validator **22 PASS / 6 WARN / 0 FAIL**; clean worktree.
- The same validator verified row counts (authorities 268, exams 35, posts 348, registers 4, notices 7, vacancies 7), declared relation endpoint/schema checks, CSV/JSON parity, vacancy projection parity, corpus lineage and WB-DA identity/listing qualification.
- Session 151 owner-run F03/F07 tests and HTML assertions PASS; Session 169 Cloudflare exact-head build/deployment PASS; Session 195 application tree retains the same F03/F07 consumer implementation.
- Latest Cloudflare PR bot result is **Deploy successful** for exact head `2accc2caec69f5b91bab14a456ab52da954682c6`, preview `https://9766dbe2.apexiawb.pages.dev`. Compare from that exact successful preview head to current branch HEAD `a57beb9a2d790e73edd7dbf015297092eba88f24` is documentation/project-control only. No application, tests, package, canonical data or generator files changed after the preview. Do not claim a new Cloudflare run for the documentation-only HEAD.
- Repository-internal Jobs consumers have been mapped. External/third-party direct downloads or integrations cannot be enumerated from repository evidence. However, the ten public snapshot artifacts are byte-for-byte unchanged from the pinned manifest; no field, path or schema removal was made. This residual external-consumer uncertainty is explicitly accepted for the frozen baseline by the owner's approved freeze decision. No assertion is made that external consumers do not exist.

## 5. Recovery and source access subgates — PASS within stated scope

- Session 170 disposable clean-clone rehearsal: 10-artifact manifest PASS; deliberate artifact corruption rejected; restoration returned to PASS; worktree clean; no branch mutation. This closes file-integrity/tamper-detection/restoration only, not database restore.
- Session 197: one read-only statement captured 15 allowlisted Jobs tables (590,243 bytes; comparison fingerprint `b1fed77ed2b9df3f15194dbd99047998`); exact row counts and relation sets were compared; all temporary roles, grants, policies, schema and function were removed and absence verified. No source rows changed. This closes the one-time restricted access/capture and parity subgate, not the future generator or the frozen artifact's atomicity.
- No live refresh or source regeneration is performed for this freeze.

## 6. Data limitations accepted for the frozen baseline

The owner-approved freeze preserves uncertainty; it does not turn unknowns into verified facts.

- Register: WB-DA member identity/listing evidence is available, but does not establish statewide denominator or currentness. The 13 member evidence pointers are populated; their evidentiary scope remains limited.
- Exams: 35/35 family-level `source_url` fields remain null because no family-wide first-party source is established. Cycle-specific facts remain distinct from family-wide claims.
- Authority: 59 legacy `exam_authority` edges remain compatibility-only; new cycle-role arrays remain empty until exact-primary evidence exists.
- PSC: the bounded six-record review is complete; MVI Technical scheme/result, ICDS syllabus and some Forest Service subject/post details remain unknown or partially supported.
- Posts: 12 researched first-party canonical URL enrichments are preserved; 336/348 public `source_url` values remain null. Do not overwrite the 12 enrichments with live DB nulls.
- Vacancy/post: the frozen 2026-11-22 snapshot has zero `vacancy_post` edges; this is not a statement about current live state. Candidate joins and two unreadable attachments remain unpromoted.
- Departments: 50 department rows and 238 `post_department` edges remain withheld. The 215 direct `posts.department_slug` values are preserved under the approved scalar boundary; no joined department details are exposed.
- WB-DA stale Session 197 URL count was corrected in Session 198; the 13 URLs are populated, with identity/listing-only qualification. The separate CEO row null is unrelated.

These limitations are visible in the source contracts, validator warnings and evidence ledger. No unsupported data has been added to make the validator green.

## 7. Remaining gate: independent review

Current GitHub state for PR #15:
- PR remains OPEN / DRAFT / UNMERGED.
- Submitted review count: 0.
- Inline review-thread count: 0.
- No independent reviewer identity is recorded.

The project-control acceptance plan requires independent review. The sole senior developer cannot satisfy that requirement by reviewing their own work. The owner has approved the frozen-snapshot scope split and accepted the known data limitations/external-consumer uncertainty inherent in that freeze; that approval is not silently treated as an independent review waiver.

**Required to seal B2G-1:** one independent reviewer must review PR #15's frozen-snapshot scope, the ten-file manifest, consumer compatibility boundary, F03/F07 decisions and Session 195/169/170/197 evidence, then submit an APPROVED review or a documented findings disposition. If the owner wishes to replace that gate with explicit owner risk acceptance, a separate explicit instruction is required; no such waiver is inferred here.

## 8. Session 200 change boundary and final status

Documentation-only acceptance update. No application code, test code, package files, public JSON/CSV, NUMBERS, source database, schema/RLS, secrets, production, Cloudflare configuration, Actions, billing, merge or PR-close operation changed. No paid resource used.

- Owner-approved frozen-static-snapshot scope split: **ADOPTED**.
- Ten artifact manifest integrity: **PASS 10/10**.
- Static validation / CSV parity / freshness: **PASS**, with six explicitly accepted data warnings.
- F03: **CLOSED**.
- F07: **CLOSED**.
- Cloudflare exact preview: **PASS** for 2accc2c; current HEAD differs only in documentation.
- File-integrity recovery: **PASS** (Session 170).
- Restricted source capture/access and parity: **PASS** (Session 197).
- External consumer inventory: **DISPOSITIONED WITH QUALIFICATION**; external direct consumers unknown, public artifact bytes unchanged.
- Full generator, source atomicity, atomic publication and database restore: **MOVED TO B2G-2 HARD PREREQUISITES** before any refresh.
- Independent review: **OPEN — sole remaining B2G-1 acceptance gate**.
- B2G-1: **NOT SEALED pending independent review**.
- B2G-2: **BLOCKED pending B2G-1 seal**, then starts with the transferred generator/recovery prerequisites.
- B2F G-11: **DEFERRED / OPEN / NOT SEALED**.
- M5: **NOT ACCEPTED**.


## Repository write verification

Session 200 report and synchronized project-control records are committed on the B2G-1 branch. Ending HEAD: `9fc86702fce871993bae17c44492a8bbab2a2bfc`. The branch compare confirms this exact HEAD. These Session 200 commits modify documentation/project-control records only; no application, tests, package, canonical snapshot or generator files changed. PR #15 remains OPEN / DRAFT / UNMERGED.
