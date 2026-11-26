# M5 B0 — Deep comparison of AB0 and BB0

## Bottom line

- **Neither package recovers the original 214-authority parser/family crosswalk. Neither completes B0, closes an M5 gate, accepts M5 or authorizes M6.** The inspected repository records say **B0 BLOCKED / M5 NOT ACCEPTED / M6 CLOSED** (with a date caveat below).
- **BB0 is the better fit for the live Apexia project and the more useful package for the current B0/B1 evidence situation.** Its strongest contribution is its careful, separate, explicitly non-canonical source register, conflict list, limitations, placement map and refusal to claim that it recovered B0 provenance.
- **AB0 is the more ambitious software build**—typed source registry, richer exam patterns, verification dashboard, database mirror and APIs—but it assumes a different application/runtime/data architecture. Applying it as written would conflict with the current Next.js static export, existing Supabase client/security model and B8’s blocked persistence gate. Some of its strongest-looking claims are not independently evidenced in the ZIP and one baseline timestamp is later than the governing date.
- **Overall current-project usefulness scores:** AB0 **3.3/10**; BB0 **6.8/10**. These are review scores, not formal project acceptance scores. **B0 completion score for both: 0/10.**

“Better” depends on the question: AB0 is more feature-complete as a standalone prototype; BB0 is more disciplined and useful as an evidence-only, repo-aware handoff. For the project’s actual open B0, BB0 is the better choice—but only as an unaccepted evidence package, not as completed B0 or code ready to blindly merge.

---

## 1. What was inspected and what was not done

### Download and inspection method

The supplied public Google Drive folder displayed two archives: `AB0.zip` and `BB0.zip`. Both were downloaded and integrity-checked without credentials. The ZIP CRC checks passed. AB0 contains 74 ZIP entries, 48 regular files and about 337 KB uncompressed; BB0 contains 99 ZIP entries, 56 regular files and about 843 KB uncompressed. Internal paths were checked before extraction; no path-traversal entry was found.

I inspected the handoff/control documents, code paths that drive architecture and data, JSON structures/counts/references, the static source desk, generated-data and placement instructions, and compared their claims to the inspected Apexia branch. Structural scans were used for all records to check counts, field coverage, duplicate IDs/URLs, role/disposition distributions and foreign-key references; representative high-risk records and conflicts were inspected directly. This is a deep review, but it is **not** a claim that every character of every large registry/data source was manually verified against the originating government website. The files provide no raw capture bundle for every source claim.

**Nothing was implemented.** No source files in Apexia were changed; no files were added to GitHub; no PR or deployment was made; no Supabase connection, migration or write occurred. The supplied JavaScript/TypeScript was inspected as text and was **not executed**. The existing B0 evidence package in the repo also remains unchanged.

### Important baseline

The comparison baseline was independently checked in the supplied read-only reconnaissance checkout: `origin/jobs/m5-primary-recovery` resolves to `ebd789039da8d156bdf23fa5004d9aef6dc35b05`. The working checkout itself is the task branch `work/junior-m5-J-SOURCE-003` at `ce08d9326e0c5654d41ce9b4e6109ac0bec96e70`; its tree matches the recorded development ref in this checkout. This establishes the snapshot comparison basis, **not a live GitHub refresh**. Project control identifies B0 as recovery of the original 214-authority parser/family crosswalk and supporting provenance. It records that original source as not recovered; the 268 authority rows, 145 P4 hosts and 62 reconstructed assignments must remain separate, and no replacement method has owner approval. This is the controlling B0 context available for evaluating both ZIPs.

Both package manifests cite that development commit, and BB0 explicitly says it did **not** re-read live HEAD. The project-control files in the supplied checkout also contain updates dated 2026-11-26, later than the governing date for this review, 2026-11-24 (Asia/Kolkata). I use them only as the supplied repository snapshot's recorded status, not as independently time-validated events. AB0’s `baseline.ts` separately declares a capture at `2026-11-26T14:58:42.200Z`, and related files say “2026-12 probe”; these claims are future-dated and cannot be treated as verified current evidence here. BB0 cites 2026-11-24 but says live HEAD was not reverified. Before any later action, refresh the actual GitHub ref and resolve the date inconsistencies.

---

## 2. What each archive contains

### AB0 — one integrated, alternate job-engine prototype

**Intended concept:** an all-source directory, a competitive exam index and a live source reachability/attestation engine. Its handoff claims 157 source records, 38 exams, 23 districts and namespaced `m5_b0_*` tables.

**Files grouped by function**

- **Instructions/config:** `HANDOFF-M5-B0.md`, `src/lib/jobs/b0/HANDOFF.md`, `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `drizzle.config.json`.
- **Standalone scaffold pages and API:** `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`; jobs directory/exam/source/engine pages; `/api/health`; `/api/jobs/b0/registry`, `/seed` and `/verify` route handlers.
- **UI:** eight jobs components including source/exam explorers, pattern tables, dashboard, badges, tabs and recheck button.
- **Registry/exam domain:** `types.ts`, `baseline.ts`, `store.ts`, registry files for boards/departments/districts/education/PSUs/national bodies, exam builders and two exam data files, and the verification checker.
- **Persistence:** Drizzle DB client, schema exports, `jobs-b0` schema and a SQL migration creating six `m5_b0_*` tables.

It is a real implementation proposal, not simply a source inventory. It wants project-level package/config changes, migrations, dynamic API routes, seeding, runtime probing, manual attestation and scheduled checks.

### BB0 — a labelled evidence package plus two read-only views

**Intended concept:** add a separate, visibly labelled register and “Source desk” without merging it into `public/data/jobs/authorities.json`, changing the current job homepage, modifying Supabase or changing Cloudflare configuration.

**Files grouped by function**

- **Placement/handoff controls:** `HANDOFF_START_HERE.md`, `handoff/START_HERE.md`, and within the intended placement subtree `START_HERE.md`, `JUNIOR_DEVELOPER_INSTRUCTIONS.md`, `CHANGE_REPORT.md`, `NON_CLAIMS.md`, `AUDIT_TRAIL.md` and `PLACEMENT_MANIFEST.json`.
- **Evidence/data:** `meta.json`, `source-register.json`, `exam-families.json`, `conflicts.json`, `fetch-log.json`, `populations.json`.
- **Two read-only views:** `public/jobs/m5-b0/index.html` and `app/jobs/m5-b0/page.tsx` (the intended target route is `/jobs/m5-b0`; the static HTML link is `/jobs/m5-b0/index.html`).
- **Preview-sandbox files not meant to be copied:** a separate `src/` demo app, root `package.json`, `next.config.ts`, `postcss.config.mjs`, `drizzle.config.json`, `eslint.config.mjs`, and `scripts/b0/catalogue.mjs` plus `emit.mjs`. The package instructions say not to copy these to Apexia.
- **Duplicate preview data copies:** the preview archive has copies under its own `public/data/jobs/m5-b0/` and the actual placement tree under `handoff/apexia-repo-root/public/data/jobs/m5-b0/`. The six JSON files in those two locations are byte-identical and match the six data checksums in the manifest. The repo-bound set is the latter path after removing the `handoff/apexia-repo-root/` prefix.

The manifest lists 14 intended placement paths. It checksums the six data JSON files, but not the HTML page, Next page, or the six accompanying documentation files. So its checksum assurance is useful but is **not a full checksum of all 14 files**. Also, `CHANGE_REPORT.md` says sandbox validation logs exist, but no validation-log files are included in the ZIP; the exact commands/output cannot be independently reviewed from the package.

---

## 3. What AB0 does well

### A. Significant functional breadth

AB0 is the more feature-rich prototype. It has a modular source registry and exam schema; directory/exam detail screens; a verification dashboard; source probes with statuses such as `live`, `blocked`, `timeout`, `dns-fail`, `missing` and `manual-live`; a static initial registry; endpoints for registry/seed/verify; history/state tables; and exam-stage/paper/subject/topic structures. Its division between **curation provenance** and **runtime reachability** is a useful principle: a timeout from a datacenter should not be interpreted as a dead government site, and provenance alone should not be marketed as current reachability.

### B. Data volume and detail

It claims 157 sources, with 11 recruitment boards, 28 departments, a district registry, 32 education/university rows, 18 PSUs and 43 national-source rows in its source files. Its exam files contain 19 WB and 19 national exams, with more detailed stages/papers/marks/topic seeds than BB0’s 12 largely cautious exam records. The registry has 28 named B1 backlog leads rather than silently dropping every source that lacks a URL.

### C. Some useful integrity logic

The registry assembler checks duplicate IDs, source/exam references, primary URL inclusion, HTTPS primary URLs and a 23-district invariant. The store uses upserts and separates append-style check history from a materialized latest state. The checker labels failures rather than flattening every non-200 into “dead.” The handoff also warns not to overwrite the app homepage/layout wholesale.

### D. Potential future value

If the owner later approves a dynamic Jobs product architecture, a sanitized version of its type system and status model may be worth studying. It could inspire a requirements/design proposal after the correct B0 identity and B8 persistence gates are resolved. That is a **future option**, not justification to install this build now.

---

## 4. Why AB0 is not safe or useful to apply as written

### A. It solves a different B0

AB0 calls B0 a “Job Engine Foundation” and describes the absent blueprint as the reason it names new modules/tables. The live project’s B0 is specifically blocked on recovering the original 214-row parser/family crosswalk or obtaining owner approval for a separately labelled replacement. AB0 contains neither the original crosswalk nor an approved replacement decision. Its own handoff says the original blueprint did not reach the sandbox. Its registry is therefore a new parallel catalogue, not recovered B0 provenance.

### B. It does not match the existing Apexia app structure or versions

The actual Apexia app uses root-level `app/`, `components/` and `lib/`, Next 15.5.29/React 19.0.1, TypeScript alias `@/*` to repository root, and `next.config.ts` with static export. AB0 is a Next 16.4.2 / React 19.2.6 scaffold organized under `src/app`, `src/lib`, `src/db`; it uses separate ESLint/PostCSS/Drizzle configuration and has no Apexia dependency lockfile. Its included demo homepage/layout are not Apexia’s.

A note saying “copy these files as-is” does not resolve that structural/version mismatch. Copying `src/` wholesale would create a second app tree; adapting import paths is code editing and still does not solve route, runtime, or security compatibility.

### C. It changes the deployment model

AB0 introduces server API routes (`/api/jobs/b0/*`) and a database-backed engine, then proposes a Cloudflare Cron Trigger/Worker and `@opennextjs/cloudflare`/Node compatibility/Hyperdrive or another database driver. The inspected Apexia config is Cloudflare **Pages static export** (`output: "export"`, output `out`) and has no Worker source/bindings. The current project has no Cloudflare cron wiring for these routes. Dynamic API routes and direct Postgres are not compatible with the current static export merely by copying files. Adopting AB0 would require a separately authorized runtime/deployment architecture change.

### D. It introduces a second database path and violates the B8 boundary

The actual project’s browser-facing Supabase JS singleton is `lib/supabase.ts`; the control records prohibit unapproved deployed-schema inspection, writes and migrations while B8 is blocked. AB0 instead creates `src/db/index.ts` using Drizzle plus `pg.Pool` from a `DATABASE_URL`, and the handoff instructs the developer to run `m5_b0.sql` in the Supabase SQL editor, seed tables, deploy, and schedule verification. That is a new privileged direct-Postgres path, not use of the current Supabase client contract.

The migration comment explicitly notes direct PostgreSQL access as the application role and that it bypasses RLS; RLS is left as a policy “of your choosing.” The six-table namespace prevents table-name collisions but does not satisfy project authorization, RLS/security review, immutable evidence contract, deployed-schema inspection, non-production proof, or rollback requirements. The seed endpoint upserts rows, the verify endpoint writes history/state, and the attestation endpoint mutates manual-live state.

There is also a security concern in the routes: when `CRON_SECRET` is absent, `authorized()` returns `true`; the handoff does not provide a secure default configuration for that environment. `GET` summaries are unprotected, and manual attestations do not record an authenticated human identity in the shown API contract. These may be addressable in an approved redesign, but they are not acceptable assumptions for current production integration.

### E. Provenance and test claims are not sufficiently reviewable

- `baseline.ts` claims real probe results for all 157 sources at `2026-11-26T14:58:42.200Z`. The raw request/response captures, exact run log, environment/egress manifest and hashes are not included. Under the current governing date that timestamp is future-dated, so it is not usable as verified evidence here.
- The handoff states `npx next typegen`, `tsc --noEmit`, `npm run build`, schema push, seed and a full verification run all passed in the sandbox, but no command transcript, build log or database-test output is in the archive. This cannot validate the actual Apexia repository.
- The supplied Drizzle config has a local placeholder Postgres URL, not an owner-verified Supabase connection. The actual repo does not use this scaffold or its Drizzle client.

### F. Concrete URL/identity conflicts

AB0’s own source entries treat `wbbpe.org` as a Primary Education Board primary/recruitment URL while its baseline reports a cloud 403. BB0’s direct fetch log says `wbbpe.org` served unrelated football-streaming content and correctly marks it as a hazard; the current project evidence also warns against that host. A 403 is not proof of an official site, and it cannot override the contradictory content evidence. AB0’s Madrasah Service Commission record also treats `wbmsc.com` as the official/live site, while BB0’s fetch result says the host displayed a default server page. These conflicting observations need raw, dated, source-identity evidence before any public link is accepted.

AB0 has the correct MAKAUT first-party host `makautwb.ac.in`, but it does not appear to carry the newly documented Murshidabad University / `msduniv.ac.in` conflict as a separate record. It must not be used to settle M5-FA-023 by omission.

### G. Other implementation caveats

- The “23 districts” assertion appears in the schema/registry, but source coverage is broader than merely having 23 district rows; it does not prove district-level recruitment route completeness.
- The handoff says 28 calls cover 157 sources with batches of 6. `ceil(157 / 6)` is **27**, not 28. Small arithmetic error, but a runbook should be corrected before operational use.
- The checker treats an HTTP 2xx response from a `www`-swapped/alternate/HTTP-fallback URL as `live` without inspecting the response body/title or proving that it is the intended authority. It records the final URL, but a content-identity check is absent. This is reachability evidence, not proof of official identity.
- Topic seeds are included in B0 tables even though B5 official syllabus coverage is incomplete and M6 is closed. The package says `indicative` patterns must be resolved first, but the integration plan still risks creating a parallel early syllabus source.

**AB0 conclusion:** impressive as an isolated prototype and valuable as a design reference; poor fit for the actual open B0 and current stack. Applying it now would create high risk of a second catalogue/database, unauthorised persistence and broken deployment/build behavior.

---

## 5. What BB0 does well

### A. It honors the control boundary

BB0 repeatedly states that B0 provenance recovery remains blocked; it does not claim the 214-row source was found or that the 179-row dataset replaces it; it tells the recipient not to join by slug, not to change canonical `authorities.json`, not to resolve M5-FA-023, not to touch Supabase/Wrangler/secrets, and not to call M5 accepted. Its `CHANGE_REPORT`, `NON_CLAIMS`, `AUDIT_TRAIL`, placement instructions and metadata agree on that core point.

That restraint is a major strength compared with AB0’s “finished, self-contained foundation” framing and deployment runbook.

### B. It provides a useful, inspectable, separate source inventory

Its manifest claims 179 records: 147 records in the state “all sources” lane, 9 competitive-host records, 3 hazard records, 12 exam-family rows and 10 conflict records. Structural checks found:

- 179 unique source IDs and legal names; 147 `inAllSources`, 9 `inCompetitive`, 3 hazards.
- 125 records have a homepage URL, 54 do not; only 8 records have a recruitment URL.
- 69 homepages are labelled secondary-directory-derived and not live-fetched; the source population therefore is not equivalent to a verified official recruitment-route catalogue.
- 12 exam records have no dangling conductor IDs in the package, but most have secondary, partial, index-only, name-only or unextracted pattern evidence. The package itself says this is not B5 syllabus acceptance.
- 24 fetch-log entries; 14 are marked failed. A separate result distribution includes official/secondary successes, a hazard page, an unusable default page and other non-success outcomes. Failures are kept as unresolved rather than converted into “does not recruit.”

The strongest value is not the headline 179. It is the explicit data model around `populationId`, `lane`, roles, confidence, evidence level, homepage/recruitment dispositions, `doNotInfer`, hazard flags and excluded lanes.

### C. It preserves important conflicts

The ten conflict records identify, among other things:

- MAKAUT/Murshidabad and M5-FA-023; no canonical host assignment.
- Central School Service Commission versus a separate/unresolved Staff Selection Commission identity.
- Madrasah versus Municipal Service Commission, including the ambiguous WBMSC abbreviation.
- `wbbpe.org` returning unrelated content, with `.gov.in` and claimed application-route distinctions preserved.
- WBHRB host ambiguity, PSC homepage/index/application login distinctions, Kolkata district versus KMC, WBUHS and RRGU host concerns, and the 268/145/62 population distinction.

These are directly relevant to B2 and reduce the risk of reintroducing known bad joins. In particular, BB0 preserves the M5-FA-023 conflict rather than pretending a new catalogue settles it.

### D. It is additive and comparatively low-impact

At the inspected repo SHA, the intended paths did not exist. The placement instructions isolate the package under `public/data/jobs/m5-b0/`, `public/jobs/m5-b0/`, `app/jobs/m5-b0/` and a clearly labelled evidence folder, with explicit stop-on-collision instructions. It does not change existing authority/exam JSON, shared clients, package/configuration, migrations or Cloudflare settings. If approved later, its file placement is much closer to the current root-level Apexia tree than AB0’s alternate `src/` scaffold.

### E. It has a checksum and handoff discipline

The six listed data-file SHA-256 values were independently recalculated and match; the duplicate preview copies match the intended placement data copies. The instructions state which subtree is the payload and which is a preview sandbox. The “do not copy the preview `src/` or `package.json`” rule is critical and correct.

---

## 6. BB0’s limitations and defects

### A. It does not close B0 or improve the missing original provenance

This is explicit and correct: BB0 is a **new labelled discovery set**, not the original `data/authorities.json`, `crosswalk_v2`, parser-family mapping or adjudication register. It supplies no row-level bridge between its IDs and the original 214 rows, the current 268 authorities, 145 P4 hosts or 62 assignments. It must not be counted as B0 recovery or used to force B2 reconciliation.

Its own placement instruction calls it “the job-engine source base,” which is slightly ambiguous. Read the detailed non-claims and metadata as controlling: it is only a separately labelled evidence register; B0 stays blocked.

### B. Its department and university evidence is often weaker than existing repo evidence

For the 53 state-department and 23-district name tables, the register’s evidence notes say the URLs came from `wbxpress.com/west-bengal` because the government page could not be fetched. Those rows are marked secondary and not live-fetched. The repository already has the bounded J-SOURCE-001 53-department IGOD evidence accepted with qualifications, with captures and a senior review. Therefore, the BB0 department slice is not an upgrade to that source evidence; it is partly redundant and in some rows less authoritative. It should be reconciled against the accepted task CSV/captures, not used to overwrite them.

For the 31 state universities and six departmental universities, BB0’s population notes say the relevant WBSCHE page was not fetched or rely on a cited excerpt/project-control. The current branch already has B1 Batch 01/02 reports with direct WBSCHE discovery and route/source limitations. BB0 adds a structured register representation, but not stronger first-party evidence for those populations by itself.

### C. It is not a complete recruitment-route inventory

Only 8 of 179 records have a populated `recruitmentUrl`; 145 are explicitly `not-published`. That is honest, but it means the desk mostly indexes organisations/homepage candidates, not verified recruitment routes. The `app` page displays the homepage and evidence note but does not display the source record’s `recruitmentUrl` or role labels; the static HTML similarly centres homepage/disposition. It is therefore more useful as an evidence/catalogue desk than a complete candidate-facing “where to apply” product.

The 179 is a mixed set: state bodies, named bodies, portals/indexes, vendors, private universities, central/national exclusions, admission boards and hazards. The separate booleans and lanes are good, but never describe 179 as “179 verified state-government recruitment sites.” The relevant state official view is 147 records, many with secondary or withheld information.

### D. Evidence is annotated, but raw capture/reproducibility is limited

The fetch log has short results/notes, not raw page bodies, timestamps, final redirect URLs, response headers, capture hashes or full replay manifests for all 24 results. Many register notes cite URLs or search excerpts, but there is no one-row structured source-reference field connecting every claim to a saved capture. The BB0 package also does not include the J-SOURCE-001/002/003 capture folders, so overlap checks must point back to the repo’s evidence index and reports.

BB0 correctly calls out those limitations and labels secondary/index evidence. This is a good disclosure, not proof that the underlying source claims have been independently verified.

### E. The two views can diverge and one has a concrete rendering/security issue

BB0 ships a static HTML desk and a separate React/Next page with overlapping but different behavior. The React view shows only `shown.slice(0, 80)` while reporting the full match count, has no pagination/load-more, and does not show the recruitment URL/roles; the static view renders the rows differently. Both fetch static JSON, but they are hand-maintained artifacts. They can drift.

The static HTML uses `innerHTML` template interpolation for source rows, exam rows and conflict titles, and puts `homepageUrl` into an HTML string without escaping or protocol allowlisting. Because names, evidence notes, URLs and other fields ultimately derive from external source material, this needs an escaping/DOM-rendering and URL-scheme review before it is served publicly. The React view escapes text by normal JSX rendering, but its clickable URL is not constrained to `https:` in the component itself. The current dataset may be curated, but the rendering pattern should not be treated as safe by default.

The ZIP’s source-register and conflict JSON are under `public/`, so all records/notes—including hazards and exclusions—would be publicly retrievable after deployment. That may be intentional for a public evidence desk, but it should be an explicit owner decision rather than an accidental consequence of a path name.

### F. Manifest and validation completeness need improvement

- The manifest has hashes for only the six JSON data files, not all 14 files it instructs the recipient to place.
- The report points to sandbox validation logs that are not in the ZIP. No Apexia build, route, accessibility or security test was run from the actual repository in this review.
- The intended placement is additive, but an instruction to “copy contents” should always be executed from the exact `handoff/apexia-repo-root/` subtree—not from the ZIP root, which also contains preview `src/`, scripts and duplicate data. The detailed instructions clarify this; a careless extraction could still create unintended files.

**BB0 conclusion:** good evidence discipline and much better control alignment; incomplete source evidence and not a B0 closure. Before public use, the static HTML injection/URL handling, two-view drift, route visibility, all-file integrity and actual repo build should be reviewed.

---

## 7. Direct comparison

| Dimension | AB0 | BB0 | Better for current Apexia? |
|---|---|---|---|
| Actual current B0 meaning | Reframes B0 as a new engine foundation; no original crosswalk | Explicitly preserves original B0 as blocked and labels the new set separately | **BB0** |
| Evidence/data volume | 157 source registry records; 38 exam records; baseline says 157 probes | 179 mixed-lane records; 12 exam records; 24 fetch-log rows; 10 conflicts | Depends: AB0 has more exam detail; BB0 has richer exclusions/conflict metadata |
| Source lineage | Per-source provenance text/type, but baseline lacks raw run evidence and has a date issue | Evidence levels, population and limitations are explicit; many raw captures still absent | **BB0**, with limitations |
| Current codebase compatibility | Separate `src/` scaffold, newer framework, Drizzle/pg, dynamic API, new deployment architecture | Root-level additive route/data/evidence paths; no dependency/config/database changes requested | **BB0** |
| Supabase/B8 safety | Requests SQL migration, direct DB access, seed/write and attestation while B8 is blocked | Explicitly forbids Supabase/migrations/writes | **BB0 by a wide margin** |
| Cloudflare compatibility | Requires Worker/Cron/OpenNext/Node compatibility or Hyperdrive; current app is static Pages export | No Cloudflare config/Worker changes | **BB0** |
| Exam-pattern richness | 38 records, extensive stage/paper/topic detail; much must remain indicative/unverified | 12 records, many intentionally partial/secondary/unextracted | **AB0 for breadth**, neither passes B5 |
| Conflict handling | Some relevant distinctions, but material host contradictions and missing M5-FA-023 record | Ten explicit conflicts, including current M5-FA-023 and hazardous domains | **BB0** |
| Public UX | Richer separate directory, exam and operations dashboard | Useful source desk but two implementations; React view capped at 80 | **AB0 as prototype**, BB0 as minimal evidence UI |
| Security | Direct DB privilege/RLS/open-route concerns; new dynamic endpoints | No writes/secrets, but raw `innerHTML`/URL injection risk in static page | Neither ready; BB0 is easier to harden |
| B0 acceptance impact | No original source recovery; no approved replacement | No original source recovery; says so accurately | **Neither; both are 0/10 for closing B0** |

### Are they compatible with each other?

Not as code or datasets. They define separate schemas and identifiers, use different architecture/runtime assumptions, and contain conflicting judgments for some domains. Do not concatenate the counts or merge IDs. Any later evidence crosswalk must be built row-by-row with source, date, identity and decision fields; conflict rows remain open until adjudicated. AB0’s Drizzle table model and BB0’s static JSON/register model are separate designs, not plug-compatible layers.

---

## 8. What each adds compared with the repository

### AB0 additions (if considered only as design/prototype material)

- A typed distinction between authority records, exam bodies, URL/provenance basis and runtime probe status.
- A new candidate register of 157 sources and 38 exam records, including many national sources and a B1 URL-confirmation backlog.
- Detailed exam stages/papers/marks/topic seeds beyond the current repository’s 35 exam rows, which project control says are not a complete officially sourced inventory.
- A source-check dashboard, manual-attestation concept, route/API sketches and normalized operational history tables.

**Not added:** original 214 parser crosswalk, verified row-level bridge to the 268/145/62 populations, B2 adjudication, approved persistence contract, approved RLS/schema, a compatible Cloudflare Pages implementation, or M5 acceptance evidence.

### BB0 additions

- A new 179-row labelled source register with separate state, central, private, vendor, admission and hazard lanes; 147 rows counted in its `inAllSources` view and 9 marked competitive hosts.
- A 12-row exam-family catalogue, a 24-entry fetch log, 15 population definitions and 10 named conflict records.
- Explicitly withheld URLs and “do not infer” guidance, especially for `msduniv.ac.in`, `wbbpe.org`, `wbmsc.com` and `rrgu.org`.
- A checksum-backed, separately placed static data bundle and two lightweight read-only source desk views; no canonical overwrite or database deployment is required by its instructions.

**Not added:** original 214 crosswalk, a row-level mapping to the current 268 authorities/145 hosts/62 assignments, complete official recruitment routes, full source captures/independent tests, accepted B2 identity decisions, B8 persistence or any M5 gate closure.

### Cumulative value if treated strictly as evidence

Taken together, they contribute a useful **new research lead set** and a design sketch: more named organisations/exams, explicit excluded lanes, high-risk domains and candidate source routes. They also surface disagreements that need attention rather than hiding them. But their totals overlap with existing records and each other. **Do not add 157 + 179 + 268, or 38 + 12 + 35, or infer completeness from those totals.** They are different populations with different definitions, IDs, source quality and dates. The additions belong in a reconciled evidence crosswalk after review, not directly in canonical `authorities.json`, current exam files, source families or Supabase.

---

## 9. Ratings

Scores are out of 10 for the artifact **as supplied**, based on the current project’s actual B0 meaning and architecture. A high score in a component does not mean the related M5 acceptance gate passes.

| Criterion | Weight | AB0 | BB0 | Basis |
|---|---:|---:|---:|---|
| Fits the actual B0 objective | 20% | 2.0 | 5.0 | Neither recovers the original crosswalk. BB0 is explicit evidence-only work; AB0 presents a new engine as B0 foundation. |
| Respects current control gates / no unauthorized changes | 15% | 1.0 | 9.0 | AB0 explicitly asks to migrate, seed, deploy and schedule; BB0 prohibits those actions. |
| Fit with existing repo and deployment | 15% | 1.0 | 8.0 | AB0 is a separate Next/Drizzle/Worker scaffold; BB0’s intended paths are additive, though still require build/security review. |
| Source breadth and classification | 10% | 8.0 | 8.0 | AB0 has broad source registry; BB0 has more rows and stronger lane/conflict structure. Counts are not comparable. |
| Evidence/provenance and caveat quality | 10% | 3.0 | 7.5 | AB0 baseline lacks raw proof and is temporally inconsistent; BB0 labels evidence levels and non-claims, though raw captures are limited. |
| Exam/pattern detail | 5% | 8.5 | 4.5 | AB0 has more detailed patterns; many are indicative/secondary and cannot satisfy B5. |
| Security and data-governance readiness | 10% | 2.0 | 5.0 | AB0 direct DB/RLS/open-route risk. BB0 has no writes/secrets but HTML injection/URL handling needs work. |
| Test/reproducibility evidence | 5% | 3.0 | 4.5 | AB0 reports tests but provides no logs; BB0 checksums six data files but no included test logs and incomplete checksums. |
| Implementation completeness as a sandbox artifact | 5% | 8.0 | 6.0 | AB0 implements more; BB0 provides a static desk + route and data package, not full product integration. |
| Handoff clarity | 5% | 6.0 | 8.5 | AB0 has an extensive handoff but instructions assume a different stack; BB0 has strong placement/non-claims guidance and clear subtree mapping. |

**Weighted current-project score:** AB0 **3.3/10**; BB0 **6.8/10** (rounded).  
**Separate prototype-completeness score:** AB0 **7.5/10**; BB0 **6.0/10**.  
**B0 gate completion:** AB0 **0/10**; BB0 **0/10**.  

The weighted score intentionally prioritizes correct scope, governance, compatibility and provenance over number of files or features. BB0’s score is not higher because it closes B0—it does not. It is higher because it supplies useful evidence with a safer, more honest boundary.

---

## 10. Which is more helpful, and why the other is less helpful

### More helpful for the project right now: BB0

BB0 is more helpful **as a separate evidence package** because it is tailored to the exact current branch/commit, declares the live HEAD was not re-read, carries the B0 blocker forward, avoids canonical edits and schema writes, and records known identity/domain conflicts. It can improve the human evidence base if its rows are reconciled with existing accepted J-SOURCE reports and its weak/secondary citations remain labelled.

It is not ready for automatic merge into public routes: the evidence should first be checked against the current branch; source overlap should be adjudicated; all files should be hashed; the static-page HTML injection risk addressed; and any public exposure approved. Those are review needs, not instructions to implement now.

### Less helpful for current B0: AB0

AB0 is less helpful **for this B0 milestone now** not because it lacks effort or functionality, but because it solves a different problem and assumes authority it does not have: new B0 meaning, new database, new runtime, migration, live seeding, verification writes and cron deployment. The current project’s actual B0 is still a provenance-recovery blocker, and B8 explicitly prohibits those persistence steps without owner approval. The scaffold would add a parallel source of truth and a deployment change before identity and acceptance gates are resolved. Its richer exam content may be valuable later, but should not be allowed to look authoritative until its source evidence is independently validated.

### No “winner” for closing the B0 blocker

Neither package proves that the original 214-row crosswalk is recovered, and neither provides an owner-approved replacement method. In the current B0 register, both should be recorded as **external evidence/proposal received, not accepted, not canonical, not implementation-authorized**. If no explicit B0 replacement decision is made, B0 remains BLOCKED regardless of which package looks more complete.

---

## 11. Important contradictions and questions to preserve

1. **WBBPE domain:** AB0’s registry points to `wbbpe.org` as the Primary Education Board site while classifying cloud 403 as a block. BB0 says direct content was unrelated football-streaming material and marks it as a hazard; it identifies the `.gov.in` candidate as unverified. Do not link `.org` based on AB0’s status alone.
2. **WBMSC/Madrasah domain:** AB0 calls `wbmsc.com` live/official; BB0 says direct fetch returned a default server page. Preserve both observations with their missing capture/time context until a fresh, permitted official verification resolves them. Use full commission names, not the ambiguous abbreviation.
3. **MAKAUT/Murshidabad:** BB0 documents the current project conflict and declines assignment; AB0 lists MAKAUT at `makautwb.ac.in` but does not resolve the `msduniv.ac.in` row. Neither replaces B2 adjudication.
4. **Date of AB0 baseline:** baseline capture is recorded after the governing current date and source files include “2026-12 probe” wording. Confirm whether this reflects a later sandbox clock or an erroneous/future timestamp before citing it.
5. **Department evidence:** BB0’s department URLs are explicitly secondary-directory-derived; the repo’s J-SOURCE-001 evidence is a stronger, accepted-with-qualifications IGOD slice. Use the repository evidence as primary continuity and do not substitute BB0’s weaker rows.
6. **Package validation claims:** AB0’s claimed passing tests and BB0’s missing sandbox logs need exact commands/results if test status is relied upon. Neither zip demonstrates the actual Apexia build passed.
7. **New public data:** BB0’s `public/` paths expose the entire register, exclusions and conflict notes. Confirm whether those internal evidence details are intended to be public before any deployment.
8. **Complete source tree:** AB0 requires a substantive architecture and dependency transition; BB0 is smaller but its two views and static JSON are not yet part of the existing system. Neither should be applied as a whole-tree replacement.

---

## 12. Final recommendation

For the current milestone, **BB0 is the more helpful of the two**, strictly as a candidate evidence dossier and potential additive source desk. Retain its claims at the confidence level its files actually support; cross-check against the accepted J-SOURCE-001/002/003 records and the current B1/B2 reports. Do not treat its JSON as canonical or the UI as production-ready.

**Do not apply AB0 as supplied.** Keep it as an architecture proposal only. Its dynamic Drizzle/Postgres runtime, tables, migrations, routes and Cloudflare cron plan would need a separate owner-approved technical design after the B0/B8 blockers and current deployment constraints are addressed. Its data and pattern claims need independent evidence review before any future reuse.

**Status recorded in the inspected repository snapshot:** B0 BLOCKED; B1 in progress; B2 open with the MAKAUT/Murshidabad conflict; M5 NOT ACCEPTED; M6 CLOSED. No evidence in either ZIP changes those recorded decisions. Because some project-control entries are future-dated relative to the governing review date and no live GitHub refresh was performed, re-verify current status before relying on it operationally.
