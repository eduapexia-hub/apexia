# B2G-1 F07 — consumer compatibility and cycle-scoped migration audit (Session 143)

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `13fc5903c37ceb70c04b1d57df3cf54b5568c6df`  
**PR:** #15 OPEN / DRAFT / UNMERGED  
**Scope:** Read-only audit of every repository consumer and validator contract for the 59 current `exam_authority` edges.  
**Disposition:** CONSUMER IMPACT CONFIRMED; CYCLE-SCOPED ROLE MODEL REQUIRED BEFORE ANY EDGE/ROLE MUTATION.  
**Canonical changes:** none.

## 1. Executive result

The current `exam_authority` relation contains **59 edges**, across **35 exam families** and **17 distinct authority identities**. All 59 use `role: "conducting"`. The role property is structurally required but is not used to decide what the product displays as a conducting body.

This is a material public-accuracy issue, not merely a vocabulary cleanup. A simple role-string change would not fix the user-facing output. Removing duplicate/incorrect edges without migrating the parallel `exams.authority_slugs` field would also fail the existing validator.

## 2. Exact consumer findings at starting HEAD

Source: `app/jobs/_gen/build.mjs` (blob `d302eca586d3046525ccf601c8bf87ea0f47729f`).

| Consumer | Observed implementation | F07 consequence |
|---|---|---|
| Conducting-body directory | Lines 144–159 build `examLinked` from every `REL.exam_authority` edge; any linked authority is counted as conducting, regardless of `edge.role`. `authorities.conducts` and `publishes_only` are checked against `docs/NUMBERS.json`. | Portals, regulators, aliases and unsupported bodies are promoted into the “conducts exams” shelf solely by relation membership. |
| Authority profile | Lines 409–425 list every linked exam and show the label “Examinations run”; the role on each relation is not read. | Employer, legacy-domain or portal associations would be shown as exams run by that body. |
| Exam directory | Lines 457–465 calculate body counts from every relation edge. | Duplicate aliases inflate body counts; portal/regulator/committee relationships would be counted as conductors. |
| Exam detail page | Lines 457 onward build `conductors` by filtering only `exam_slug`; line 483 renders all linked authorities under “Run by” and line 485 says the official site of the body that runs it is linked above. | Every relation edge is publicly asserted as a conducting body; the role value is ignored. |
| Authority role pills | Lines 161 and 425 render `authorities.json.roles` using a separate legacy corpus vocabulary (`notices`, `employer`, `conducts`, `apply`, `master`). | This does not interpret `relations.exam_authority[].role`; the two role systems must not be conflated. |

Source: `app/jobs/_tests/assert-b2g1-data-foundation.mjs` (blob `d729dc635f681a1aea80b155d20e039b236feb02`).

- Lines 270–271 require the current relation keys `exam_slug`, `authority_slug`, `role` and valid endpoints.
- Lines 282–288 require each exam's legacy `authority_slugs` list to match the relation authority membership exactly.
- The validator does not currently enforce an allowed role enum, cycle/notice identifier, source URL, evidence grade, effective dates or role-specific consumer semantics.
- The current all-`conducting` condition is emitted as a warning at lines 442–446; it is not a failing gate.

Source: `docs/b2g/B2G-1_DATA_CONTRACT_V1.md` (blob `4927b39aed27de33a8b6f5781c79634156883602`), sections 3.5 and 5. The current v1 shape is `exam_authority: exam_slug, authority_slug, role`; contract v1 is DESIGN ONLY / NOT OWNER-APPROVED / NOT ENFORCED. It requires backwards compatibility and separately approved schema changes.

## 3. Consequence for the current 59-edge inventory

The current graph is not ready for a safe blanket role conversion. Evidence notes already distinguish:

- **Duplicate-domain identities:** PSC's legacy host edges and WBSSC old/current host edges must not be counted as separate conducting bodies. Preserve historical/official notice-host provenance where evidence supports it; do not equate a hostname with a second authority.
- **Contradicted associations:** `coop-bank → mscwb-org`; `gp-ps → dlsasouth24pgns-org / wbslsa-bangla-gov-in`; `power-je/power-oe → wberc-gov-in`.
- **Portal role defects:** four Formflix links are not conducting relationships; Formflix is verified only for the High Court LDA 2024 workflow, not every composite court exam family.
- **Succession omission:** KPS 2016 was originally handled by the former West Bengal Staff Selection Commission and later finalised by PSC; current generic graph omits the predecessor identity and duplicates PSC's legacy domain.
- **Composite family problems:** co-operative, Panchayat, High Court/district judiciary, power utility, WBMSC, WBHRB, WBP/KP and WBSSC records combine distinct cycles, employers, posts or test types.
- **Domain uncertainty:** WBHRB alternate domains and WBBPE `wbbeprimary.org` remain unverified; the current WBHRB official host and WBBPE current host are separately documented. Do not label uncertain domains fraudulent or silently delete them.
- **Other supported bodies:** PSC, WBPRB, WBCSC, WBMSC and WBSSC have cycle-specific supporting evidence, but a broad exam-family link is not a substitute for an exact notice/cycle binding.

See the full 59-row disposition matrix `B2G-1_F07_59_EDGE_REVIEW_SESSION122_2026-12-01.md` and focused Sessions 123–130. Those findings are evidence-led proposals, not owner-approved canonical changes.

## 4. Recommended target model (design proposal only)

Keep exam families and recruitment cycles distinct. A single exam family can have multiple employer, advertisement, eligibility-test or recruitment cycles.

Proposed additive logical entities:

### `exam_cycles[]`
- `cycle_id`: stable unique key; never derived from a mutable display title alone.
- `exam_slug`: existing family key.
- `cycle_label`, `cycle_type` (e.g. recruitment, eligibility_test, historical_succession).
- `advertisement_no` / `notice_key` where available.
- `employer_scope` / `post_scope` as explicit stable references where known.
- `published_on`, `valid_from`, `valid_to` where first-party evidence states them.
- `source_url`, `evidence_grade`, `scope_note`, `verification_status`.

### `exam_cycle_authority[]`
- `cycle_id`, `authority_slug`, `role`.
- `source_url` supporting this exact role on this exact cycle.
- `evidence_grade`, `valid_from`, `valid_to`, `scope_note`.
- Unresolved or contradicted associations remain explicit review dispositions, not invented authority links.

Controlled role vocabulary proposed in the existing role proposal:
`exam_conducting_body`, `recruiting_authority`, `appointing_authority`, `employer`, `issuing_department`, `selection_committee`, `application_portal`, `oversight_regulator`, `successor_finalising_authority`, `notice_publisher`, `historical_authority`.

Do not treat `recruiting_authority` as synonymous with `exam_conducting_body`. The “Bodies that conduct exams” shelf should be based only on verified `exam_conducting_body` relationships; other roles should have their own labelled presentation. A regulator, portal, employer or notice publisher must never appear under “Run by” merely because it is related to a cycle.

### Compatibility and migration rule

1. Preserve the existing `exam_authority` and `exams.authority_slugs` v1 representation as legacy compatibility data during a reviewed transition; do not reinterpret it as a trusted role graph.
2. Add the cycle-scoped representation only after owner approval of the schema and role vocabulary.
3. Build role-aware readers and explicit UI labels before moving public claims to the new graph. Until an exact cycle relationship is verified, show a clearly labelled legacy/undetermined association or no role claim.
4. Migrate each edge only when the exact cycle, authority identity, role, first-party source and scope are evidenced. Keep alias/domain provenance separate from authority identity.
5. Update `docs/NUMBERS.json` and the authority/exam counts from the new role semantics; do not count every relationship as a conductor.
6. Preserve a deterministic rollback snapshot and dual-read/compatibility tests until all consumers are migrated.

This proposal is not an implementation instruction or approval. The current Data Contract v1 remains design-only; the new cycle-scoped model is also unapproved.

## 5. Required acceptance tests before any F07 canonical migration

- Allowed role enum and no legacy catch-all `conducting` in the new relation set.
- Every relation endpoint resolves; every `cycle_id` resolves to exactly one cycle; no duplicate `(cycle_id, authority_slug, role, notice_key)` tuple.
- Every public role assertion has a first-party source URL, evidence grade, scope note and verification status.
- Domain aliases are not counted as independent authority bodies.
- Portals, regulators, employers, issuers and committees never render as exam conductors.
- Authority profile role labels and exam-detail role sections derive from the same verified cycle-scoped graph.
- Legacy `authority_slugs` parity is either retained explicitly as a compatibility crosswalk or retired under a separately approved major-version migration; never silently drift.
- `NUMBERS.json`, CSV projections, generated pages, search output and all relevant consumers pass exact-SHA regression/build tests.
- Reconciliation report accounts for all original 59 edges as retained, superseded, split, contradicted or unresolved, with a source-backed reason and rollback path.

## 6. Safe next sequence

1. Finish a source-backed cycle/notice ledger for all 59 existing edges; distinguish exact-cycle evidence from board/authority identity evidence.
2. Complete the F07 role vocabulary and target contract review, including authority alias representation and backwards-compatibility policy.
3. Present the owner with the exact additive schema and consumer migration proposal for explicit approval.
4. Only after approval, implement the role-aware consumer and validator changes in a separate, reviewed code commit.
5. Produce a 59-edge before/after crosswalk; do not mutate any canonical edge until the exact owner-approved diff is available.
6. Run owner-side exact-SHA Termux validation and inspect generated HTML output; no Actions, paid services or production writes.
7. Keep B2G-1 open until F03, provenance, vacancy/department, trust, snapshot, rollback and other acceptance gates pass.

## 7. Non-actions and status

No `relations.json`, `exams.json`, `authorities.json`, `NUMBERS.json`, CSV, generated HTML, runtime code, database/Supabase, production, security/RLS, deployment, secret, Actions, billing or paid resource was changed. No runtime tests/build were run in Session 143; this is a source-level read-only audit.

**F07 HIGH / OPEN. B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED.**
