# Senior Session 64 — G-11 private Colab runtime preflight artifact

**Date:** 2026-11-30 (Asia/Kolkata)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001

## 1. Research conclusion

Google Colab's current official FAQ confirms:
- Free Colab is free of charge, but compute is not guaranteed and limits fluctuate.
- Managed runtimes prohibit file hosting, media serving, unrelated web-service offerings, remote proxies, and containerization to circumvent anti-abuse policy.
- Code runs in a VM private to the user's account; idle VMs are deleted and runtime lifetime is limited.
- Free notebooks can run for at most 12 hours depending on availability and usage.
- Notebook sharing exposes notebook contents, code, output and comments. Drive mount gives notebook code access to the user's Drive files.
- Colab AI features collect prompts/code/output and may involve human review; do not put sensitive data in those features.

Sources:
- https://research.google.com/colaboratory/faq.html (reviewed 2026-11-30; relevant FAQ sections)
- https://research.google.com/colaboratory/tos_v6.html

Interpretation: a private, actively used notebook may be a candidate for a one-off local interactive compute test, but the policy does not explicitly approve running a PostgreSQL database service. Therefore no PostgreSQL service, container, tunnel, external web UI, proxy or unattended worker is proposed. Any future synthetic local PG17 lifecycle test must keep the database bound to loopback, be driven interactively by notebook cells, expose no service externally, and stop if policy/terms are unclear. Colab remains a research candidate, not an approved restore engine.

Kaggle official docs show a Docker-container notebook environment with shell/package installation and versioned output storage. That creates an explicit containerized environment but not a determination that running a database service is permitted or appropriate. Its saved notebook versions may persist outputs; it is not preferred for sensitive restore testing until privacy/output controls are independently understood. Source: https://www.kaggle.com/docs/notebooks.

## 2. Repository artifact created

Created:
`tools/backup-restore-preflight/colab_pg17_runtime_preflight.ipynb`

This notebook is strictly read-only. It reports OS, architecture, Python, effective UID, RAM/disk, available PostgreSQL binaries and the locally cached APT package candidate. It does not:
- connect to any project or external database;
- request or handle secrets;
- refresh package indexes or install packages;
- start PostgreSQL or any service;
- mount Drive;
- download, export, decrypt or write project data;
- invoke Actions or any paid service.

It includes stop conditions and instructions to keep the notebook private, avoid sharing outputs, avoid Colab AI for project material, and stop at any paid-plan/payment prompt. It is committed but not run. No user action has been requested yet.

## 3. Why this is the next small step

This provides a harmless capability check before any package install or data handling. It cannot prove PostgreSQL 17 installation, service lifecycle, export network access, encryption, Box transfer or restore. A successful read-only preflight would only justify a separate review of a synthetic-data-only local PostgreSQL lifecycle test. It would not authorize production export.

## 4. Gates still open

1. Verify private account-owned runtime and no payment/upgrade requirement.
2. Verify the environment is appropriate under platform rules for an interactive, loopback-only synthetic PostgreSQL test.
3. If permitted, separately design and review package installation and cleanup in the ephemeral runtime.
4. Test PG17 version, cluster initialization, start, SQL round-trip, shutdown and cleanup using synthetic data only.
5. Establish a trusted production export path and credential handling; no production credentials in chat/notebook source/output.
6. Establish authenticated encryption, independent key custody, checksum and ciphertext size.
7. Rehearse Box binary upload/retrieval using harmless synthetic ciphertext; verify actual plan limit and quota.
8. Perform isolated restore of approved production archive only after every prior gate passes; never use the live validation project.

## 5. Non-actions and current status

No Colab account/runtime was created or executed. No Kaggle runtime was created. No package was installed. No Supabase connection/query, production row read, dump/export, credential access, encryption, Box upload, Actions run, billing/payment/secret change, restore, rollback, validation-project change, merge or deployment occurred.

- G-11: PARTIAL / OPEN / BLOCKED.
- B2F-BACKUP-001: OPEN / CRITICAL.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.


## Session 65 correction

The notebook remains NOT RUN. The later request for the owner to run it and send output was withdrawn because it contradicted this report's statement that no owner action had been requested. See Session 65 report for standing owner-minimization rules.
