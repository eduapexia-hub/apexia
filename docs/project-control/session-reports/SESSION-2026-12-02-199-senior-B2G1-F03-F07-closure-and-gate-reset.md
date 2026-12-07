# Senior Session 199 — B2G-1 F03/F07 closure and acceptance gate reset

**Date:** 2026-12-02  
**Role:** Sole Senior Developer / Project Controller  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `2accc2caec69f5b91bab14a456ab52da954682c6`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Scope:** Stop repeated F03/F07 investigation; verify approved contract, implementation, exact-candidate runtime evidence and current preview; reconcile stale control records. No canonical data or application-code change in this session.

## 1. Executive decision

**F03: CLOSED — implementation, consumer and validation gate.**  
**F07: CLOSED — additive cycle-role contract, role-aware consumers and validation gate.**

The repeated “F03/F07 still open” wording in later control records was stale. The approved Session 150 contract and Session 151 exact-candidate validation already established the required design and consumer behavior. Subsequent current-head evidence confirms that the relevant implementation remained unchanged through the validated application tree and current preview.

Closure does **not** mean every exam family now has a family-wide URL or every historical authority association has been migrated. Those are intentionally not fabricated. The contract makes absence/uncertainty explicit and prevents unsupported associations from being promoted to verified public claims.

**B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED** pending the separate snapshot/source-generation scope decision and remaining independent/consumer acceptance items in section 6. This report does not waive those gates.

## 2. Verified F03 decision and implementation

The owner-approved Session 150 contract defines `exams.source_url` as a family-scope pointer only:
- A source must support the whole canonical exam-family scope.
- A one-cycle advertisement, corrigendum, scheme, result or employer-specific notice cannot populate the family scalar.
- An authority homepage is not an exam-family source.
- Null means no family-level source is recorded; cycle evidence is separate.
- The exam HTML renderer displays the official family-source link only for an HTTPS value and otherwise renders the explicit null disclosure.

Current canonical state is 35/35 exam family `source_url` values null. This is the truthful state under the approved rule, not an implementation failure. The CSV continues to expose the field.

Current `app/jobs/_gen/exam-contract.mjs` implements `renderFamilyExamSource`, HTTPS checks and source coverage disclosure. Current `app/jobs/_gen/build.mjs` calls the renderer in exam detail pages. No URL was invented or inserted.

## 3. Verified F07 decision and implementation

The approved additive contract defines `relations.exam_cycles[]` and `relations.exam_cycle_authority[]`, with an 11-value controlled role vocabulary, explicit source/evidence/status/scope fields and exact-primary public assertion threshold.

Current implementation:
- validates cycle and authority endpoints and role vocabulary;
- requires HTTPS-or-null source pointers, explicit scope notes, evidence grades, verification statuses and valid dates;
- rejects a verified cycle/role without exact-primary source evidence;
- counts only verified `exam_conducting_body` cycle edges in conductor directories/counts;
- renders other verified roles under their own labels;
- keeps all 59 legacy `exam_authority` associations and all 35 `exams.authority_slugs` compatibility values unchanged;
- presents legacy associations as unverified, not as proof of who conducts an examination.

Current `exam_cycles[]` and `exam_cycle_authority[]` are deliberately empty. No row-level evidence currently meets the exact public-assertion threshold. The 59-row Session 144 ledger is a research/disposition crosswalk, not an instruction to manufacture 59 verified edges. No blanket conversion, alias deletion, inferred cycle ID or canonical relation mutation is warranted.

## 4. Exact validation and current-preview evidence

1. **Session 151 exact-candidate owner validation:** at `1ce43c36d8c7b52f312878b82c28c1714cb535ab`, owner-supplied Termux output recorded four Node syntax checks, focused F03/F07 contract regression, five byte-identical static CSV projections, freshness regression, data-foundation validator 20 PASS / 6 WARN / 0 FAIL, 688-page static build, and all five generated-HTML assertions PASS.
2. **Final F03/F07 application tree:** GitHub compare from the Session 169 tested SHA `2e694e281915941b1afcb5e1fda5f452c238538c` to the Session 195 validation SHA `8b086f63574873249a3ed8b23dfd503e7dc371ee` shows no changes to `app/jobs/_gen/build.mjs` or `app/jobs/_gen/exam-contract.mjs`. The only application/test change in that interval is an additional 46-line hardening to `assert-b2g1-data-foundation.mjs`; remaining changes are project-control/source-contract documents and fixture tooling.
3. **Session 195 exact-head validator:** owner-supplied run at `8b086f63574873249a3ed8b23dfd503e7dc371ee` recorded 22 checks PASS / 6 warnings / 0 failures, five static CSV projections byte-identical, freshness PASS and clean worktree.
4. **Current branch continuity:** compare from `8b086f...` to current HEAD `2accc2...` contains only project-control documentation changes; no app, test, canonical-data, package or generator changes.
5. **Current exact-head Cloudflare preview:** latest PR #15 Cloudflare bot comment reports **Deploy successful** for commit `2accc2c`, preview `https://9766dbe2.apexiawb.pages.dev`. This is a branch preview, not production-main.

Taken together, the approved F03/F07 implementation and consumer behavior are validated; later stale entries must not reopen them absent a concrete regression or new primary evidence.

## 5. Residual data facts — explicitly not reasons to loop

- 35/35 family-level exam source URLs remain null by design until family-wide first-party evidence exists.
- 59 legacy authority edges remain compatibility-only. Zero verified cycle-role edges is an honest evidence outcome, not a reason to blanket-convert.
- Session 196 completes the bounded six-PSC-record review. MVI Technical scheme/result, ICDS detailed syllabus and some Forest Service subject/post details remain unknown or partially supported and must remain null/unverified.
- 336/348 public post source URLs remain null; the 12 researched canonical enrichments remain preserved. Reopen only for new first-party evidence or a concrete contradiction, not broad repetitive searches.
- The 2026-11-22 snapshot's zero `vacancy_post` edges is an observed snapshot fact only. Do not infer vacancy/post joins from titles or unreadable attachments.
- The 13 WB-DA evidence pointers are populated; the residual is source qualification (identity/listing only), not missing URLs. The separate CEO row null is unrelated.
- Departments and 238 `post_department` edges remain withheld under the existing public boundary. The approved direct nullable `posts.department_slug` scalar is preserved.

These conditions must be described accurately in public disclosures and acceptance notes. They are not a mandate to keep researching without a bounded source lead.

## 6. Remaining B2G-1 gates — do not confuse with F03/F07

The following are separate from F03/F07 and remain unresolved:

1. **Full source projection/reproducibility:** no complete clean-checkout generator is established. The historical relation exporter depends on an external untracked `q.py` helper and writes directly; the NUMBERS generator is absent. Authority/exam/register JSON serialization and several transformations still lack complete primary lineage. The fixture-only source-bundle validator is not a production capture/generator.
2. **Cross-artifact atomicity:** Session 197's 15-table read was one coherent read-only statement and the temporary access route was removed. It does not prove that the committed `relations` and `NUMBERS` artifacts were produced from the same source transaction. Their recorded export/generation dates differ. The ten-artifact Git blob manifest proves byte integrity, not shared database snapshot atomicity.
3. **Recovery scope:** Session 170 proves isolated committed-file corruption detection and restoration. It is not a historical database restore rehearsal.
4. **External consumer/trust inventory:** in-repository consumers and disclosures have been mapped; absence of third-party consumers has not been independently established.
5. **Independent review:** PR #15 currently has no submitted review and no review threads. The current successful Cloudflare preview is not an independent senior review.
6. **Residual provenance completeness:** register denominator/currentness, remaining post provenance, vacancy/post candidates and unreadable attachments remain documented limitations. Do not invent values or joins.

The one-time restricted live source-capture/access subgate is CLOSED (Session 197). Current exact-head Cloudflare preview is PASS. Session 170 file-integrity restoration is PASS. Do not reopen these completed subgates unless new evidence contradicts them.

## 7. Senior recommendation — one bounded scope decision

To stop the cycle of repeatedly reopening evidence-limited fields, I recommend treating B2G-1 as a **frozen, integrity-pinned static snapshot milestone**, not as the milestone that delivers a future live database regeneration pipeline:

- Seal the current public snapshot only after the owner explicitly accepts the documented nulls/unknowns and the independent-review/external-consumer checks are dispositioned.
- Keep all live refreshes, canonical data regeneration and database writes disabled for this sealed snapshot.
- Move the complete clean-checkout generator, same-transaction `NUMBERS` + relations capture, atomic publication and database-level recovery rehearsal into a separately tracked B2G-2 prerequisite. No future source refresh may occur until that pipeline passes.
- Preserve the current manifest, exact Cloudflare build, Session 197 capture/parity evidence, Session 170 file-restoration evidence, and F03/F07 implementation as the frozen baseline.

This is a scope change from the earlier B2G-1 acceptance plan, which treated reproducible generation and cross-artifact atomicity as B2G-1 gates. It must not be silently applied. **Owner decision required:** approve this bounded scope split, or retain the original requirement and keep B2G-1 open until the full generator/atomicity/database-recovery path is delivered.

## 8. Non-actions and status

No canonical JSON/CSV, application code, database, RLS/schema, production, secret, billing, Cloudflare configuration, Actions, PR merge or PR closure changes were made. No new live DB access was performed. No paid resource was used.

**F03 CLOSED. F07 CLOSED. B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED pending the explicit scope decision and remaining acceptance items. B2G-2 remains BLOCKED pending that decision. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED.**

