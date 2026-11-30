# Senior Session 63 — G-11 zero-cost restore-route feasibility review

**Date:** 2026-11-30 (Asia/Kolkata)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Scope:** One small, non-executing step: evaluate available compute, restore and retention routes against the owner's strict $0/no-payment constraint. Documentation and public-doc research only.

## 1. Safety boundary and current verified constraints

- Owner's GitHub screenshot shows the Actions product budget at **$0.00 / $0.00 spent** and **Usage blocked**. Treat Actions as unavailable for compute, even though GitHub Free may normally include a monthly allowance. Do not trigger a workflow or attempt to bypass the block.
- GitHub Free published allowance is 500 MB Actions storage and $12/month included compute for eligible private-repository standard runner usage; overage is billable absent an effective stop. The owner's actual UI is the controlling constraint: Actions is blocked at $0. This is not permission to change or raise the budget.
- Supabase connector inventory previously verified exactly two ACTIVE_HEALTHY projects: production `grpljrehqhauydoxvgwx` and `apexia-b2f-validation`. Organization `apexia` is Free. Supabase Free permits two active projects across organizations per owner/admin; paused projects do not count. Both current slots are occupied.
- `apexia-b2f-validation` is a live validation environment. It must not be paused, reset, deleted, restored over or repurposed as a temporary restore target without a separately reviewed impact plan and explicit owner approval. No such action is proposed here.
- Termux/Ubuntu PRoot PostgreSQL installation route is discontinued by D-B2F-G11-003 and Sessions 49–54. No terminal step is requested.
- Box account previously verified active, 10 GiB capacity / 0 used, with the seven approved backup-vault subfolders. Box is a retention destination, not a PostgreSQL compute/restore engine.
- Box's current official documentation states Free Personal allows 250 MB maximum per file; Box Mobile application-specific maximum is 15 GB, still subject to the account's plan-level limit. The 250 MB Free Personal account limit therefore governs this user's single-file upload. Total account capacity is 10 GB from the prior connected-account inspection. Actual max file size should be rechecked in Box account settings before any transfer. No file uploaded.

## 2. Route feasibility matrix

| Route | Compute / restore feasibility | $0 certainty | Current disposition |
|---|---|---|---|
| GitHub Actions runner | Technically possible, but owner account's Actions $0 budget currently displays Usage blocked | No usable compute under current stop; do not bypass | **REJECTED FOR NOW** |
| Existing Supabase validation project | PostgreSQL 17.12 is available but this is a live B2F validation project, not disposable | Free project already exists; use would risk disrupting active validation | **PROHIBITED AS RESTORE TARGET** |
| New temporary Supabase Free project | Technically could provide isolated PG17 service | Both allowed active project slots already occupied; freeing a slot would require pausing or deleting an existing project | **NOT AVAILABLE WITHOUT DISRUPTIVE OWNER DECISION** |
| Termux / Ubuntu PRoot | Prior package simulations/scripts could not prove safe PostgreSQL service start and rollback | No additional terminal work allowed under D-B2F-G11-003 absent materially new evidence | **DISCONTINUED** |
| Box | Independent encrypted retention is plausible; Box does not provide PostgreSQL execution | Existing Free account, 10 GiB verified; Free Personal file cap 250 MB | **RETENTION CANDIDATE ONLY** |
| Google Colab Free | Official FAQ describes account-private ephemeral VMs, dynamic/unpublished limits, idle termination and max 12-hour runtimes depending on availability. A notebook can run interactive code; not a guaranteed service or durable host. | Google says free of charge, but resources are not guaranteed and limits fluctuate. Any paid upgrade/compute purchase is out of scope. | **UNVALIDATED RESEARCH CANDIDATE ONLY** |
| Kaggle Notebooks | Official docs describe notebook compute, 12-hour CPU/GPU sessions and 20 GB output disk at time of documentation. Account eligibility, mobile usability, confidential-data controls and exact free quota are not yet verified. | Appears to offer free notebook compute but not yet proven suitable for this sensitive recovery workflow | **UNVALIDATED RESEARCH CANDIDATE ONLY** |

## 3. Google Colab candidate — strict qualifications

Official Google Colab FAQ:
- https://research.google.com/colaboratory/faq.html
- https://research.google.com/colaboratory/tos_v6.html

The FAQ says free runtimes are free of charge, execute in a VM private to the user's account, may be deleted when idle, have dynamic/unpublished usage limits, and may run for at most 12 hours depending on availability and usage patterns. Colab explicitly disallows file hosting, media serving, web-service offerings unrelated to interactive compute, and containerization to circumvent anti-abuse policies.

Therefore:
- Colab may be investigated only as an actively used, one-off interactive notebook for a bounded isolated PostgreSQL 17 restore rehearsal—not as a persistent database, remote server, file host, tunnel or unattended worker.
- No Docker/container-based workaround; no SSH/web UI service; no public notebook, shared notebook or published data.
- No project credential, dump or key is to be placed in notebook source, notebook output, Drive, shared datasets or logs.
- A future proposal must establish a private notebook/runtime, ephemeral encrypted-file handling, exact account permissions, network reachability, a safe no-secret dry run, resource fit and cleanup.
- Google may terminate a free runtime and does not guarantee limits. This candidate cannot be the only copy or durable retention.
- Do not connect Colab to production or upload production data in this feasibility stage. No account setup or owner action requested.

## 4. Box retention feasibility

Official Box file-size reference:
- https://support.box.com/hc/en-us/articles/360043697314-Understand-the-Maximum-File-Size-You-Can-Upload-to-Box

Free Personal max single file: 250 MB. Box Mobile application-specific ceiling: 15 GB, but the account plan cap remains 250 MB. The existing Box account's 10 GiB total capacity was verified through the Box connector earlier. A ciphertext archive below 250 MB may be uploaded through Box mobile manually, subject to a later account-settings check and a successful harmless test file. If ciphertext exceeds 250 MB, splitting into authenticated-encrypted independent chunks or a different zero-cost provider would need review; do not assume multipart upload changes the Free account per-file cap. Box API/ChatGPT text upload functions do not prove a binary production-archive upload path. No upload was attempted.

## 5. Smallest real blockers remaining

1. **No verified safe isolated PostgreSQL 17 restore engine.** GitHub Actions is blocked by the owner's zero budget; existing Supabase validation must remain live; PRoot is discontinued. Colab/Kaggle are not yet validated for this sensitive one-off workload.
2. **No verified trusted production export runtime/path.** The approved manifest is not an executable export; least-privilege credentials and safe network path remain unproven.
3. **No verified ciphertext size / Box upload rehearsal.** Database catalog size alone does not represent full Auth snapshot, metadata, dump compression or ciphertext size.
4. **Value-level redaction/secret review remains outstanding** for approved sensitive fields in `site_settings`, `jobs.watch_config` and other manifest-identified JSONB columns.
5. **No encryption/key custody rehearsal with the owner's actual device and destination.** Prior model-container GPG test is not an owner-controlled production backup rehearsal.

## 6. Next safe development step

Continue repository-level research only: determine whether a private, interactive, free notebook runtime (Colab first, Kaggle as fallback) can lawfully and safely perform a short-lived PG17 restore test without hosting services or persisting data. Build a no-secret preflight notebook/checklist and validate only package/version availability and temporary local PostgreSQL lifecycle using synthetic data, before any project credential or production archive is considered. Do not ask owner to set up an account or run anything until the candidate passes technical and policy review. If no safe zero-cost candidate is validated, leave G-11 blocked and do not compromise the zero-cost requirement.

## 7. Non-actions and status

No Supabase query/connection, production row read, export/dump, credential change, encryption of project data, Box upload, notebook/runtime creation, GitHub Actions run, billing/payment/secret change, workflow edit, restore, rollback, validation-project change, merge or deployment occurred.

- G-11: PARTIAL / OPEN / BLOCKED.
- B2F-BACKUP-001: OPEN / CRITICAL.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- Production and validation: unchanged.

## 8. Sources

- GitHub Actions billing and usage: https://docs.github.com/en/actions/concepts/billing-and-usage
- GitHub included usage by plan: https://docs.github.com/en/billing/reference/product-usage-included
- Supabase billing / Free project limit: https://supabase.com/docs/guides/platform/billing-on-supabase
- Supabase billing FAQ (updated 2026-11-26): https://supabase.com/docs/guides/platform/billing-faq
- Box maximum upload size: https://support.box.com/hc/en-us/articles/360043697314-Understand-the-Maximum-File-Size-You-Can-Upload-to-Box
- Google Colab FAQ: https://research.google.com/colaboratory/faq.html
- Google Colab Terms: https://research.google.com/colaboratory/tos_v6.html
- Kaggle Notebooks documentation: https://www.kaggle.com/docs/notebooks
