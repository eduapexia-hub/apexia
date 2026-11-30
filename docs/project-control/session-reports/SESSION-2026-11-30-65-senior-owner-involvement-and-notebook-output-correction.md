# Senior Session 65 — owner involvement and notebook-output correction

**Date:** 2026-11-30 (Asia/Kolkata)  
**Role:** Senior / sole developer  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Workstream:** M5 → B2 → B2F → G-11

## Owner communication correction

The owner is not a developer/operator and has explicitly stated they approve decisions but do not understand technical development details. Senior agents must not assume the owner can interpret raw notebook, shell, SQL, build or diagnostic output.

Session 64 committed `tools/backup-restore-preflight/colab_pg17_runtime_preflight.ipynb` but did not execute it. Session 64 report correctly states that it was committed but not run and says no owner action was requested. A subsequent assistant message incorrectly asked the owner to open/run it and send notebook output. This contradicted the report and created an unexplained technical burden. The request is withdrawn.

## What "notebook output" means

It is the diagnostic text printed by the notebook after execution: OS/architecture, Python version, memory/disk, available PostgreSQL binaries and locally cached package candidate. It is not a backup, database dump, credential, restore result or project artifact. The notebook is read-only and does not connect to Supabase, install packages, start services or access project data.

## Standing owner-minimization rules

1. Senior agents must inspect the repository's current state, session reports, decisions, blockers and acceptance gates before asking the owner anything.
2. Never ask the owner to interpret or transcribe technical output. If an owner-operated step is genuinely unavoidable, explain in plain language exactly what action is needed and why, and request the minimum possible evidence (prefer a screenshot or a simple yes/no confirmation, not raw logs).
3. Before asking for any owner action, first determine whether the task can be completed by the agent through connected GitHub/Supabase/Box tools or another already authorized route. Do not transfer routine development work to the owner.
4. Do not ask the owner to run a notebook, terminal, SQL, shell or diagnostic command merely because it is convenient. State the technical reason, security implications, expected time/effort, and stop conditions first; seek approval for that specific action if it changes state or exposes data.
5. Never ask for passwords, service-role keys, database URLs, private keys, recovery keys or unredacted production output in chat.
6. A repository artifact being committed does not mean it was executed. Record exact status as NOT RUN until verified execution evidence exists.
7. Every session handover must give the next senior a clear next action that is agent-owned where possible. If owner involvement is unavoidable, record one simple, justified owner action and what the owner should expect to see.
8. Owner's standing constraints remain: zero cost, no payment method, no repeated Termux/PRoot setup, no Codespaces retries, no unsafe changes to live validation, no production export or restore until every gate is passed.

## Immediate disposition

- Withdraw the request for the owner to provide notebook output.
- Do not interpret absence of notebook output as a blocker caused by owner non-cooperation.
- Notebook remains committed and NOT RUN.
- Senior must continue repository-level route investigation and determine whether the diagnostic can be executed through an agent-controlled, policy-compliant route. If no such route exists, propose one minimal owner step with a clear explanation, only when necessary.
- No runtime, account, notebook execution, package installation, Supabase access, export, encryption, Box upload, restore, billing/payment, Actions, merge or deployment occurred in this correction.

## Status

G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.
