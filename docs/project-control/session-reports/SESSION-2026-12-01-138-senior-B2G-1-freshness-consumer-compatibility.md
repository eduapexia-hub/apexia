# Senior Session 138 — B2G-1 freshness and consumer compatibility audit (2026-12-01)

## Scope and starting point
Repository `eduapexia-hub/apexia`; branch `senior/b2g-1-data-foundation-2026-12-01`; starting HEAD `654ded27e90fd1aa2755a233e12bf19b0816b989`. Read the proposed Data Contract v1, build generator, freshness/composite helpers, CSV exporter, feeds generator, search client, public data metadata and prior F16 disposition. This is a read-only audit. No application code, canonical JSON/CSV, generated output, database, production or deployment changes.

## 1. Consumer inventory — observed paths

| Consumer | Reads | Output / behaviour | Compatibility implication |
|---|---|---|---|
| `app/jobs/_gen/build.mjs` | Committed `authorities.json`, `exams.json`, `posts.json`, `registers.json`, `relations.json`, plus `docs/NUMBERS.json` | Generates static HTML pages and search artifacts; derives application-window status from build date; checks counts and relationship integrity | Build-time consumer of current JSON shapes; no live DB/network query in this file |
| Static Jobs pages | Generated from the five JSON snapshots and relations | Authority, exam, post, notice, vacancy and register pages | Packed/free-text fields and relation semantics are directly rendered; field/meaning changes can alter pages |
| `app/jobs/pages/search.js` / `public/jobs/assets/search.js` | `/jobs/search.json`, `/jobs/search-terms.json` | Client-side search; expects each index item to have `t,s,k,u` and optional `q` | Search index is a separate generated consumer contract; no direct read of canonical JSON |
| `app/jobs/_gen/feeds.mjs` | `relations.json`, `authorities.json`, generated HTML tree | Generates `vacancies.csv`, RSS and sitemap | Vacancy identity/join and notice memo rules are operational dependencies |
| Static CSV exporter | Five canonical JSON snapshots | Writes only authorities/exams/posts/notices/registers CSVs; default is read-only `--check`; write requires both `--write` and `--confirm-static-csv-overwrite` | CSV headers/order and legacy cell serialization are compatibility surface |
| Downloads page | Five static CSVs plus generated `vacancies.csv` | User-downloadable tabular exports | CSV is not a complete JSON mirror; notices are positional; vacancies are generated from relations |

The proposed Contract v1 correctly distinguishes JSON source records from narrower CSV projections and records the consumer map. The contract remains DESIGN ONLY / NOT OWNER-APPROVED / NOT ENFORCED. Repository inspection cannot establish the complete inventory of external/third-party consumers of public downloads; that compatibility gap remains open.

## 2. Freshness discrepancy — concrete finding

Observed exact snapshot metadata:
- `public/data/jobs/relations.json`: `meta.exported_on = 2026-11-22`; source says Jobs schema read-only.
- `docs/NUMBERS.json`: `meta.generated_at = 2026-11-21T06:45:56Z`; `database = "unknown"`; individual figures are labelled source=db.
- `app/jobs/_gen/build.mjs` reads those committed files with local `readFileSync`; it does not query the database. It derives `TODAY` from the Asia/Kolkata build date for application-window display.
- `app/jobs/_gen/freshness.mjs` currently comments that the build reads the corpus file and Jobs database at build time. That comment does not describe the observed implementation.
- `build.mjs` calls `C.staleState(TODAY)`; the stale banner therefore displays the site build date, not `relations.meta.exported_on`.
- The About page says records are shown as stored in the database when the site was built and separately warns that the build date is not a data update date. Actual data inputs are earlier committed snapshots.
- `FRESHNESS.listed` and `FRESHNESS.watched_live` are defined but have no observed consumer in `composites.mjs`; no live watch/verification claim is currently rendered by these helpers.

**Risk:** the explanatory copy and build-date banner do not make the dataset's actual snapshot date sufficiently explicit. A fresh static build can render an older exported dataset; a build timestamp must not be mistaken for a data refresh or a live check. The current notice-window state is still intentionally derived from the build date using the stored deadline, not from a live source check.

## 3. Narrow recommended correction — proposal only

1. Change the freshness helper comments to state that the generator reads committed JSON/NUMBERS snapshots; it does not query the live Jobs database or perform live site checks.
2. Change the stale banner argument from build `TODAY` to the data snapshot date `REL.meta.exported_on`, and label it explicitly as the **data snapshot/export date**. If the site build date is also useful, display it separately and clearly label it as build date.
3. Revise the About/Freshness paragraph and footer so they distinguish (a) source snapshot/export date, (b) static site build date, and (c) live source monitoring (not performed by this static page).
4. Keep live application-window state derivation based on build date and the notice's stated deadline; do not use the snapshot `public_state` as live status. Preserve Session 98's owner-approved snapshot-at-export semantics.
5. Add deterministic assertions for snapshot-date display, absence of live-check claims, and separate build-date status derivation. Run focused fixtures, static CSV `--check`, full offline validator and a static build only in the owner's Termux environment after the code patch is approved.

No wording patch is applied in this session. This is a UI trust/freshness semantics change and should be reviewed as an exact text/code diff before implementation.

## 4. Compatibility and rollback disposition

- Existing contract v1 stable keys, field types, CSV headers/order, legacy serializer and relation keys must remain unchanged during this narrow correction.
- Search index item shape `t,s,k,u,q?` is a separate generated interface; no search-client migration is needed for a freshness-copy-only patch.
- No runtime consumer currently reads `public_state` to render live application-window state; the downloadable notices CSV still exposes the snapshot field.
- `static-csv.mjs --check` is read-only. Its write path is guarded by two flags but remains an operator-invoked write, not an authorization system.
- The normal Jobs build is not read-only: it removes/rebuilds `public/jobs` and then invokes feed generation. Do not describe `npm run build` as a no-write audit.
- Rollback for a future approved UI-only patch: revert the exact patch commit on the feature branch, verify the previous freshness copy and consumer outputs, then rerun the focused checks. For any future canonical data patch, revert the paired JSON/CSV projection as one reviewed commit; never restore one side alone. No production rollback is implicated here.

## 5. Acceptance disposition

- **Consumer map:** REPOSITORY-INTERNAL PATHS DOCUMENTED; external consumer inventory still OPEN.
- **Freshness semantics:** OPEN — snapshot date and build date need explicit separation in rendered copy.
- **F15 exporter:** source inspection confirms a read-only check path and dual-flag write guard; runtime PASS remains the Session 135 owner-run evidence on unchanged code/data.
- **F16 notice snapshot state:** Session 98 owner-approved Memo 990 correction and snapshot-at-export semantics remain intact; do not reopen.
- **Contract v1:** NOT OWNER-APPROVED / NOT ENFORCED.
- **B2G-1:** IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-2 remains BLOCKED; B2F G-11 remains DEFERRED / OPEN / NOT SEALED; M5 remains NOT ACCEPTED.

## Source files inspected
- `docs/b2g/B2G-1_DATA_CONTRACT_V1.md` (blob `4927b39aed27de33a8b6f5781c79634156883602`)
- `app/jobs/_gen/build.mjs` (blob `a1ba516c62098470848fae67060f36757d7daca2`)
- `app/jobs/_gen/freshness.mjs` (blob `448fac41a06c4d0ee9e1c65196e7f49243f2ceb3`)
- `app/jobs/_gen/composites.mjs` (blob `3aa09a49ffc993e0c899eb8c24c1954054643ef6`)
- `app/jobs/_gen/static-csv.mjs` (blob `a890affb518f3ee953b34c39e634e21cfc1342be`)
- `app/jobs/_gen/feeds.mjs` (blob `3087de5c2b05a7a5c09ca7b30aced0245f0f0838`)
- `app/jobs/pages/search.js` (blob `28e6b6acb524b81b2f246da65689f5466caf3b04`)
- `public/data/jobs/relations.json` (blob `0c331758a5a079ee294236c1e0b404a16c56d2b1`)
- `docs/NUMBERS.json` (blob `c4611c9ce4e35dd5e24383f62a30dd05f35aaebb`)
- `docs/b2g/B2G-1_F16_NOTICE_STATE_DISPOSITION_2026-12-01.md`

## Non-actions
No canonical JSON/CSV, app code, generated artifacts, database/Supabase, production, secrets, billing, Actions, deployment, PR review/merge or branch changes beyond this documentation report and project controls.


## 6. Snapshot pairing / trust boundary refinement

The two inputs do not currently carry a shared snapshot identifier or manifest:
- Relations and notice/vacancy data: exported 2026-11-22.
- NUMBERS count snapshot: generated 2026-11-21T06:45:56Z; its metadata says database=`unknown`.

The build checks the committed values/counts against each other, which is useful consistency evidence, but the repository does not prove that both files came from one atomic database snapshot or the same export transaction. A date-only display for relations must not imply that the count snapshot has the same timestamp. A future export bundle should include one manifest with source database identity (non-secret), transaction/snapshot ID where available, per-file generation time, row counts and hashes; do not inject this into canonical records without owner-approved contract changes.

Trust wording is conservative in the current generated About page: “Official” is explicitly the corpus's declaration, and the page says Apexia has not checked each site for accuracy. This helps avoid a false verification badge. Keep that limitation visible while 35 exams and 348 posts lack first-party source_url values.

Additional code observation: `build.mjs` imports `FRESHNESS` but does not use it; `FRESHNESS.listed` and `FRESHNESS.watched_live` are not consumed by the current composite helpers. This is non-functional dead configuration, not evidence of live monitoring.
