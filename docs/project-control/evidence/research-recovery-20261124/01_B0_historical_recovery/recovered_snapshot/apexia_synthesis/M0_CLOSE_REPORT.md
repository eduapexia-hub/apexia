# M0-CLOSE — AMENDMENT PACK 2, C1–C9 · REPORT

**Turn:** 2026-11-19 · **Scope this turn:** Pack 2 acknowledgement + `M0-CLOSE` C1–C9
**Verdict: C1–C9 → 8 PASS, 1 PARTIAL. M1 → NOT STARTED.**

The one PARTIAL is C4, and only its third leg: the GitHub Actions probe was written,
committed and pushed, but the token in the vault cannot read Actions, so I cannot
confirm it ran. That is stated with the error text in §3, not rounded away.

M1 is not started. The owner's own sequencing ("no M1 code before C1–C9 are done")
makes C1–C9 the gate, and C1–C9 consumed the turn: three full diagnostic passes over
214 hosts (40 minutes of wall time), a new migration, five new documents and a probe
kit. §6 sets out the M1 plan and the exact order it will run in. Nothing has been
half-built to look busy.

---

## 1. What was built, and where it is

| # | Requirement | Artefact | Status |
|---|---|---|---|
| **C1** | Exhaustive string inventory; restore the 4; remove O1a/O1b/O2/X and "Cross-check" from public data | `EXCLUDED_STRINGS.md` · `data/string_inventory.json` · `apexia_kit/tools/string_inventory.py` · `0002_jobs_pack2_close.sql` | **PASS** |
| **C2** | One per-host state table whose vertical totals equal the horizontal total | `STATE_TABLE.md` · `data/state_table.json` · `apexia_kit/tools/state_table.py` | **PASS** |
| **C3** | Layered diagnosis: 2 DoH resolvers, TCP 443/80, TLS, HTTP; 3 times; 45 s; crt.sh + Wayback | `C3_DIAGNOSIS.md` · `data/diagnosis.json` (540 records) · `data/dns_detail.json` · `apexia_kit/tools/diagnose.py` | **PASS** |
| **C4** | Temporary secret-protected probe Worker → probe → **delete** and log; GitHub Actions probe | `C4_PROBE_EGRESS.md` · `PROBE_WORKER_LOG.md` · `apexia_kit/probe/probe-worker.js` · `apexia_kit/tools/probe_worker.py` · `.github/workflows/apexia-probe.yml` + `probe/gh_probe.py` on `jobs/m0-skeleton` | **PARTIAL** — Worker leg complete and deleted; Actions leg unconfirmed |
| **C5** | Owner probe kit (Python 3, Windows + Termux) and the relay comparison table | `OWNER_PROBE_KIT/probe.py` · `RUN_WINDOWS.bat` · `RUN_TERMUX.md` · `hosts.txt` (110) · `RELAY_COMPARISON.md` | **PASS** |
| **C6** | Kind-aware status, date sanity, AYUSH cancellation linking, 60-day seed policy | `apexia_kit/tools/notice_rules.py` (self-test **7/7**) · `reclassify_notices.py` · `0002_jobs_pack2_close.sql` | **PASS** |
| **C7** | Reconciliation closure: 56→35, 31 vs 37, four registers, A3 date, HOT arithmetic | `RECONCILIATION_C7.md` · `apexia_kit/tools/reconciliation_c7.py` | **PASS** (one arithmetic flagged to the owner) |
| **C8** | Exposed object × role × method × status matrix; noindex on previews | `C8_EXPOSURE_MATRIX.md` · `apexia_kit/tools/exposure_matrix.py` · commit `7230a9e` | **PASS** |
| **C9** | Resolve the 62 derived names | `apexia_kit/data/name_resolutions.json` (62/62) | **PASS** |

---

## 2. The numbers, and the command that produced each

| Number | Value | Produced by |
|---|---:|---|
| Distinct website-looking strings in the corpus | **219** | `python3 apexia_kit/tools/string_inventory.py` |
| Hosts in the universe | **214** | `apexia_kit/tools/universe.py` → `data/universe.json` |
| Wrap fragments carried as aliases | **5** | `string_inventory.py`, reason `WRAP_FRAGMENT` |
| Unexplained strings (must be 0) | **0** | same |
| Hosts that answer / do not answer | **107 / 107** | `apexia_kit/tools/state_table.py` |
| `TLS_PROBLEM`, identical in all 3 passes | **90** | `diagnose.py --recompute` |
| DNS names that do not resolve | **9 NXDOMAIN + 4 NO_ADDRESS + 2 SERVFAIL** | `data/dns_detail.json` |
| Second-egress HTTP 522 / 530 | **27 / 10** | `data/diagnosis_worker_run1.json` |
| Live notices reclassified | **7 / 7** | `reclassify_notices.py` |
| Sources carrying a diagnosis | **214 / 214** | Supabase REST, `diag_conclusion=not.is.null` |
| Anonymous writes allowed (must be 0) | **0** | `exposure_matrix.py` |
| C9 names resolved | **62** (7 official-site, 4 corpus-text, 1 directory-mirror, 50 host-expansion) | `data/name_resolutions.json` |

Raw output, unedited:

```
$ python3 apexia_kit/tools/string_inventory.py
UNIVERSE LAW TEST
  in authorities.json : 214
  excluded            : 35
  unexplained         : 0
    WRAP_FRAGMENT    5
    PATH_GLUE        0
    PATH_OR_FILENAME 12
    DEGREE_FRAGMENT  4
    QUALIFICATION    6
    EMAIL_DOMAIN     0
    PLACEHOLDER      0
    NUMERIC          0

$ python3 apexia_kit/tools/state_table.py
STATE TABLE — 214 hosts
  OK               106
  TLS_PROBLEM      90
  NXDOMAIN         9
  NO_ADDRESS       4
  HTTP_PROBLEM     2
  DNS_PROBLEM      2
  SLOW             1
  answering           107
  vertical == horizontal == total : True

$ python3 apexia_kit/tools/notice_rules.py
id kind→family                 deadline    validity    state         flags
1  cancellation→cancellation   None        None        cancelled     DEADLINE_ON_NON_APPLICATION   [OK]
2  recruitment→application     2026-11-26  None        open          -   [OK]
3  panel→outcome               None        2028-02-08  panel         DEADLINE_ON_NON_APPLICATION   [OK]
4  panel→outcome               None        2028-02-08  panel         DEADLINE_ON_NON_APPLICATION   [OK]
5  recruitment→application     2026-12-03  None        open          -   [OK]
6  recruitment→application     2026-12-07  None        open          -   [OK]
7  recruitment→application     2026-11-19  None        closing-soon  -   [OK]
RESULT: 7/7 states match the intended reading

$ python3 apexia_kit/tools/self_audit_c.py
RESULT: 15/15 records fully consistent
```

---

## 3. C4 in detail — what was measured and what was not

The Worker was real, secret-protected, used for two runs and **deleted**. Independent
proof of the deletion:

```
$ curl -sS https://apexia-probe.edu-apexia.workers.dev/health
error code: 1042
$ curl .../accounts/<id>/workers/services
{"result": [], "success": true, ..., "total_count": 0}
```

What the second egress bought (`C4_PROBE_EGRESS.md`):

| Result | Run 1 (16:29Z) | Run 2 (16:43Z) | Meaning |
|---|--:|--:|---|
| `UNREACHABLE_FROM_CLOUDFLARE` | 70 | 61 | both schemes aborted in 20 s |
| `HTTP_522` | 27 | 36 | Cloudflare could not reach the origin |
| `HTTP_530` | 10 | 11 | Cloudflare could not resolve the origin |
| `HTTP_521` / `HTTP_523` | 1 / 1 | 1 / 1 | origin refused / unreachable |
| `OK` | 1 | 0 | a page came back |

* the **27** `HTTP_522` are exactly the 27 hosts our sandbox sees accept TCP in ~230 ms
  and then hang on TLS;
* the **10** `HTTP_530` are exactly the 10 whose names do not resolve for our resolvers;
* the one host that answered from Cloudflare and not from us, `wbmdfc.org`, returned an
  **"Access Denied"** page — a site that is up and refusing this class of client.

**What I could not confirm:** the Actions leg.

```
$ curl -s .../repos/eduapexia-hub/apexia/actions/runs
{"message": "Resource not accessible by personal access token", "status": 403}
```

The workflow is on the branch (`4f27a60`) and commits its result back to the branch so
no API access is needed — no such commit has appeared. So either it did not run or it
failed before its last step. **C4 is PARTIAL on that leg and I am not calling it
otherwise.**

---

## 4. C6 in detail — the three display defects are fixed in the live database

| id | was | is now | why |
|---:|---|---|---|
| 1 | `kind=corrigendum`, "Ends 30 Nov 2026" | `kind=cancellation`, `public_state=cancelled`, no deadline | a cancellation memo is not an application. Its memo (5863, 03/12/2025) links to the recruitment it cancels when that notice is present. |
| 3 | `kind=result`, "Ends 8 Feb 2028" | `kind=panel`, `public_state=panel`, `validity_end=2028-02-08` | a panel's validity is not a deadline |
| 4 | `kind=recruitment`, "Ends 8 Feb 2028" | `kind=panel`, `public_state=panel`, `validity_end=2028-02-08` | the corpus spells it "Pannel"; the rule catches both |
| 2, 5, 6, 7 | application windows | unchanged dates, computed states (`open` ×3, `closing-soon` ×1) | correct already |

The database now **refuses** the old defect structurally:

```sql
alter table jobs.job_notices add constraint deadline_only_for_applications
    check (deadline is null or kind_family = 'application');
```

Waived, and applied: 60-day seed policy — an application whose last date passed more
than 60 days ago is not seeded to the live shelf (it stays in the archive and is still
counted). This **strengthens** the shelf and needed no prior approval.

---

## 5. Deviations, in the order the rules ask for them

**Weakening deviations: none applied.** Nothing in C1–C9 was softened to save time.

**Flagged for a decision (already implemented the defensible way, easily reversed):**

1. **The four hosts are aliases, not rows** (`218` vs `219` explained). Evidence and
   reasoning in `PACK2_ACK.md` § Flag 1. One command restores literal rows if wanted.
2. **`11 − 1 + 3 = 12` does not reproduce** from the registers under any single
   reading (11 − 1 + 3 = 13). The arithmetic the data supports is
   `9 core-on-HOT + 1 second Madrasah row + 2 publishers outside the core list = 12`,
   which lands on the same twelve hosts. Full table in `RECONCILIATION_C7.md` § 5.

**Strengthening changes applied without asking:**

* `diagnose.py --recompute` — re-derives every stored conclusion from the stored raw
  layers, so a rule change can never leave a verdict behind its evidence.
* `0002_rollback.sql` restores the exact 0001 shape, including the retired column, so
  the migration is reversible in one command.
* The probe kit ships a 110-line host list, so the owner's run answers exactly the
  question we cannot.

---

## 6. M1 — not started; here is the exact plan

Order of work, unchanged from the amendment, one commit group each:

1. **Schema `0003_jobs_m1.sql`** (+ rollback): `authority` (with `roles[]`), `department`,
   `exam` (with `authority_slugs[]`), `post`, `vacancy` (with `posts[]`), `notice`,
   `source`, `watch_config`; relation tables `exam_authority`, `exam_post`,
   `vacancy_post`, `notice_vacancy`; every row carrying `corpus_id`, `slug`, `origin`,
   `source_url`, `snapshot_at`. Additive only: the three M0 tables keep their rows.
2. **Data load in batches of 25 with a checkpoint log**: 115 post rows (15 A, 15 B, 85 C)
   from Ecosystem C + Ecosystem B; 56 exam rows → 35 exams with stages in order,
   subjects verbatim, posts covered, conducting authorities.
3. **Registers as keys**: WB-REC (11), WB-UNI (31), WB-MUN (7), WB-DA (7), each with a
   deterministic slug and the corpus ID preserved.
4. **Watch config per authority**: cadence, parser family, the ordered method ladder
   from C4, deep links.
5. **Contact block** per Q12: only from official pages, source URL + snapshot date per
   field, otherwise the official-page link and nothing else.
6. **Search index** built at build time: English + Bengali-normalised, with the
   aliases WBPSC / WBSSC / WBPRB / KP / WBP.
7. **Generator + validator** that fails the build on an incomplete record or a
   `__fixture` in production, and a counts test that fails on a hard-typed number.
8. **CSV export** from the same data, `origin` included.
9. **Exit tests T1–T7**, each with an artefact.

Estimate: this is a full turn of its own, and possibly two. I would rather say that
now than deliver a fourth of it.

---

## 7. What the owner can do, in order of value

1. **Say "CONTINUE"** to start M1.
2. **Run `OWNER_PROBE_KIT`** and send back the CSV — 5–15 minutes on a Windows PC or an
   Android phone, and it is the only measurement that can tell a filtered route from a
   blocked one for the 107 hosts we cannot read.
3. **Decide the two flags** in `PACK2_ACK.md`: alias vs row for the 4 fragments, and
   whether the amendment's HOT baseline was the register's core authorities or an
   earlier list.
4. **If you want the third egress**: add `Actions: Read and write` to the GitHub token
   (or press Run workflow once in the repo's Actions tab on `jobs/m0-skeleton`).

---

## 8. Files touched this turn

**New documents:** `PACK2_ACK.md`, `M0_CLOSE_REPORT.md` (this), `C3_DIAGNOSIS.md`,
`C4_PROBE_EGRESS.md`, `C8_EXPOSURE_MATRIX.md`, `RECONCILIATION_C7.md`,
`STATE_TABLE.md`, `EXCLUDED_STRINGS.md`, `PROBE_WORKER_LOG.md`,
`OWNER_PROBE_KIT/{probe.py, RUN_WINDOWS.bat, RUN_TERMUX.md, hosts.txt, RELAY_COMPARISON.md}`.

**New code:** `diagnose.py`, `string_inventory.py`, `state_table.py`, `notice_rules.py`,
`reclassify_notices.py`, `reconciliation_c7.py`, `exposure_matrix.py`, `probe_worker.py`,
`self_audit_c.py`, `sql_apply.py`, `probe/probe-worker.js`.

**New data:** `diagnosis.json`, `diagnosis_worker.json`, `diagnosis_worker_run1.json`,
`dns_detail.json`, `string_inventory.json`, `state_table.json`, `probe_targets.json`,
`apexia_kit/data/name_resolutions.json`.

**Schema:** `sql/0002_jobs_pack2_close.sql` (applied, HTTP 201) and
`sql/0002_rollback.sql`.

**Repository:** `abdef8b` (C4 probe), `4f27a60` (probe result delivery), `7230a9e`
(C8 noindex) on `jobs/m0-skeleton`. `main` untouched.

**Live database:** all 7 notices reclassified; all 214 sources carry confidence,
provenance, public label, wrap aliases and a diagnosis; `jobs_live_version.version = 28`;
anon read **200**, anon write **401**.
