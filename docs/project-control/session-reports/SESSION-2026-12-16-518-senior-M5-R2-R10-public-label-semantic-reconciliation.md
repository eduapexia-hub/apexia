# Senior Session 518 — M5 R2 / R10 historical-current authority public-label reconciliation

**Date:** 16 December 2026  
**Work ID:** `M5-R2-R10-PUBLIC-LABEL-SEMANTIC-RECON-518`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-r10-current-head-reconciliation-2026-12-15`  
**PR:** #35 — OPEN / DRAFT / UNMERGED; stacked on PR #32  
**Starting HEAD:** `167206b16831c0dcad6f694c9f0a8beb6d7777db`  
**Scope:** seven historical/current public-label field differences; existing repository evidence only.

## 1. Takeover and scope

The live PR metadata and branch ref agreed at the starting SHA above. PR #35 retained its original base, the exact PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PRs #32, #35, #36 and #37 remained open/draft/unmerged; no branch or PR relationship was changed.

This session continued the next action recorded in Session517. It used only existing repository snapshots, generators, profile contracts, reports and corpus records. There was no web retrieval, source retry, file acquisition, canonical data edit, generated-output edit, application change, workflow change, database/Supabase/production operation or PR lifecycle action.

## 2. Structural finding — these are not seven interchangeable label corrections

The historical 214-authority snapshot and current 268-authority catalogue retain all 214 historical slugs (214/214); the current catalogue has 54 additional identities. The seven differences are:

- Historical `publicLabel` distribution: 207 `Official`, six `Retired domain`, one `Successor named in notice`.
- Current `public_label` distribution: 268 `Official`.
- Current lifecycle `status` distribution: 227 `active`, 34 `declared`, six `legacy`, one `merger-pending`.

The recovered historical generator `apexia_kit/tools/gen_authorities.py` expressly derives `publicLabel` from `status`: active/declared → `Official`; legacy → `Retired domain`; merger-pending → `Successor named in notice`; dissolved → `Dissolved`. The six historical retired-domain labels and one successor label are therefore status-derived values in that historical model.

The current profile contract and renderer separate these dimensions. The current profile displays `public_label` as **“Corpus designation”**, qualified with “as recorded in the source data”; it separately displays record status and warns that legacy records are retained for historical reference, not as current recruitment destinations. The profile contract also prohibits treating a recorded URL alone as proof of current domain ownership, availability or recruitment activity.

**Reconciliation:** the repository evidence shows a field-model difference between the historical generator (status-derived public label) and the current schema/profile (separate corpus designation plus lifecycle status). This is a structural explanation of the seven values, not proof that an owner-approved semantic migration decision was made. No explicit owner/architecture decision authorising the semantic migration was located in the reviewed control records. Therefore this report classifies the differences only; it does not approve changing either field or any canonical record. All six `legacy` statuses and the single `merger-pending` status remain preserved in the current catalogue. This does not validate every `Official` designation; the row evidence below still applies.

## 3. Seven-row disposition

| Authority slug | Historical label → current `public_label` | Current `status` | Existing-evidence disposition |
|---|---|---|---|
| `wbpsc-gov-in` | Retired domain → Official | `legacy` | PSC's first-party announcement dated 01-02-2024 says the Commission migrated to `psc.wb.gov.in` and the previous `wbpsc.gov.in` URL no longer exists as its website. Retain legacy status. “Official” is only the current corpus designation for the PSC identity, not an active-site claim. |
| `wbbeprimary-org` | Retired domain → Official | `legacy` | **EVIDENCE HOLD.** WBBPE Session129 says this differently spelled host is not authenticated by a first-party Board notice; it is not named in Notice 1082/WBBPE/2025 and no current first-party link was found. Its `Official` designation is unsupported by the evidence recorded in that audit. Do not call it a retired official Board domain, assert fraud, or delete it; its past official status is also unproven. |
| `wbbpe-org` | Retired domain → Official | `legacy` | First-party WBBPE Notice 1082/WBBPE/2025 dated 23-05-2025 names this predecessor domain, discontinues it from 26-05-2025 and replaces it with `wbbpe.wb.gov.in`. Historical official-domain identity and present legacy status are compatible. |
| `wbbprimaryeducation-org` | Retired domain → Official | `legacy` | The same first-party WBBPE migration notice names and discontinues this predecessor domain from 26-05-2025. Historical official-domain identity and present legacy status are compatible. |
| `old-westbengalssc-com` | Retired domain → Official | `legacy` | Existing Session402/Session280 evidence identifies the Central School Service Commission's old host as the publisher of official, cycle-specific notices, including 2025 NTS/SLST material. It is not a second authority. Keep legacy/older-site status; do not generalise the limited notice-host evidence into an unrestricted current-site claim. |
| `wbmsc-com` | Successor named in notice → Official | `merger-pending` | This is the **Madrasah Service Commission** identity, not the separate Municipal Service Commission or Medical Services Corporation. The current model keeps merger-pending status and does not assert completed succession. Existing merger narrative is corpus-sourced in the reviewed material; this session did not recover or revalidate a first-party merger instrument. Keep the distinction and evidence qualification. |
| `hmcgov-in` | Retired domain → Official | `legacy` | Existing corpus lists `hmcgov.in` as an older/alternate Howrah Municipal Corporation site and `myhmc.in` as the current site. The present source review found no first-party evidence establishing current operation or a precise retirement date for `hmcgov.in`. Keep legacy status and treat “Official” only as the recorded corpus designation, not a live destination claim. |

## 4. What is resolved and what remains open

1. **Seven field differences classified:** six historical `Retired domain` values and one `Successor named in notice` value are explained by the historical status-to-label mapping; the current catalogue preserves their lifecycle states in `status`.
2. **One explicit identity-evidence concern remains:** `wbbeprimary-org.public_label=Official` conflicts with the existing Session129 finding that the exact host is not confirmed by a first-party Board source. It remains an evidence hold; no canonical correction is authorised by this task.
3. PSC and the two WBBPE predecessor domains have first-party migration evidence. The old School Service Commission host has limited, dated official notice-host evidence. The Howrah old-host and Madrasah merger statements retain corpus/source-quality qualifications.
4. No label, status, authority name, host, role, relation, alias, route, reader family or generated profile was changed. The 19 parser/family dispositions from Session517, M5-FA-023, the protected 27-post decision and all prior holds remain untouched.

## 5. Validation and control

This is a control-documentation/source-meta-check only. No application or test source, fixture, workflow, schema, SQL or generated output changed. No tests, build, Actions workflow or runtime/browser/device validation was run or claimed. The existing integrated Actions 49611328100 (6/6) and standalone 49611328116 success remain evidence only for tested candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; they are not new Session518 validation.

The starting comparison from that tested candidate to Session518 start was 44 commits ahead / 0 behind, 30 changed paths, all documentation/project-control. This session adds control/report documentation only.

## 6. Next action and milestone truth

- Keep `wbbeprimary-org` an explicit evidence hold. Any proposed change to its canonical designation must first have a dated, reversible, evidence-backed proposal and an owner decision; this session did not authorise it.
- Continue the remaining R2/B2/CF-M5-07 identity, alias, route and reader-family issues without reopening the 19 completed row classifications or repeating Session506's bounded source attempt.
- Preserve F9.3-010 as a production DDL/ACL/RPC/migration hard blocker; B2G-8.3 remains open/not sealed; B2-F G-11 remains deferred/open/not sealed; protected 27-post decision unchanged.
- **M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** No sub-milestone or package is sealed by this report.

**Relay:** read this report after the Session517 report. The final commit SHA is the post-publication PR #35 branch head recorded by the live GitHub ref; the report and control-sync changes are documentation-only.


## 7. Post-publication PR-stack recheck

After the Session518 commit, PR #35 and its branch ref agree at `6f636662338799d94d1237b532c7564976de045c`, OPEN / DRAFT / UNMERGED, still based on PR #32 exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`.

PR #36 remains OPEN / DRAFT / UNMERGED with head `af16511daa5ffd93e8bcb157da2534de5d43a67f`. Its base ref is the PR #35 branch, but its reported base SHA is still `f5a6f6798116539b9b554a17dbf44d255c71cc95`, while PR #35's branch head is `6f636662338799d94d1237b532c7564976de045c`. The initial post-publication comparison from the recorded PR #36 base SHA to PR #35 head `6f636662338799d94d1237b532c7564976de045c` was 4 commits ahead / 0 behind, all documentation/project-control. A subsequent control-sync commit moved PR #35 to final HEAD `b7ea91f8706f30dd20c1291d45d51094879659a0`; the final comparison is now 5 commits ahead / 0 behind, with all changed paths still documentation/project-control. PR #36 was not modified. **Do not rebase, retarget or rewrite PR #36 without an explicit owner decision.** Re-fetch both PRs and branch refs before any later stack operation.

The historical/current field-model explanation above is a source/code observation only. No separate owner-approved semantic-migration decision was identified in the reviewed decision/control records; no canonical change is authorised by this report.


## 8. Final relay head after control-record alignment

The final Session518 documentation-control alignment commit is `b7ea91f8706f30dd20c1291d45d51094879659a0` (parent `6f636662338799d94d1237b532c7564976de045c`). PR #35's branch ref and PR metadata agree at this SHA. PR #35 remains OPEN / DRAFT / UNMERGED on the unchanged PR #32 base.

At the post-publication checkpoints, PR #36's unchanged recorded base SHA `f5a6f6798116539b9b554a17f44d255c71cc95` was compared with successive PR #35 heads. The observed comparisons showed only documentation/project-control paths. The exact ahead/behind distance is snapshot-sensitive because the active branch has received sequential relay-control commits. Always re-fetch the live PR #36 base SHA, PR #35 branch/PR head and compare before any stack action. This is a stack snapshot discrepancy, not an instruction to alter PR #36.


## 9. Relay re-fetch instruction

The current branch/PR head is not hard-coded into this continuing work item because the report and project-control files are themselves updated through documentation-only commits. Incoming seniors must begin with a live fetch of the PR #35 head and branch ref, PR #36 base/head metadata, and a fresh compare from PR #36's recorded base SHA. Treat the recorded base relationship as a stale-snapshot observation, not a code conflict. No rebase, retarget or PR lifecycle change is authorised by Session518.
