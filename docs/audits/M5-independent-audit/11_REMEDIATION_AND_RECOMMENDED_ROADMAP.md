# 11 — Remediation and Recommended Roadmap

This roadmap is a recommendation only. It is not an owner-approved implementation plan and does not authorise code, schema, database or deployment changes.

## 1. Dependency order

~~~mermaid
flowchart TD
  A[B0: Recover source truth and registers] --> B[B1: Independent source universe]
  B --> C[B2: Examination and route universe]
  C --> D[B3: Official syllabus reconciliation]
  A --> E[B4: Reader-family and pagination completion]
  E --> F[B5: Classifier ground truth]
  A --> G[B6: Approve persistence contract]
  E --> G
  F --> H[B7: Integration and final regression]
  G --> H
  D --> H
  H --> I[B8: M5 owner acceptance]
  I --> J[Separate M6 proposal and approval]
~~~

## 2. Work packages

### B0 — Recover and reconcile source truth

- **Objective:** Recover the original 214-authority crosswalk and reconcile the 268/145/62 datasets.
- **Why:** Current 62-row register is reconstructed; family assignments are not authoritative.
- **Dependencies:** Access to original handover/archive and historical source commits.
- **Senior:** Own identity model, conflict rules and adjudication decisions.
- **Junior:** Locate artifacts, compare rows, prepare discrepancy tables and provenance references.
- **Deliverable:** Recovered source/crosswalk or owner-approved replacement with every mismatch visible.
- **Acceptance:** All 62 current assignments and the 268 identity records are cross-referenced; no family decision is inferred from target counts.
- **Owner approval:** Required for replacing the original source of truth.

### B1 — Independent official recruitment-source discovery

- **Objective:** Establish the in-scope official recruitment source universe.
- **Why:** Existing inventory does not establish completeness.
- **Senior:** Approve inclusion/exclusion rules, source identity and evidence standards.
- **Junior:** Research departments, districts, boards, commissions, municipalities, universities, PSUs, statutory bodies and recruitment portals in grouped batches.
- **Deliverable:** Dated official-source master register with source URLs, recruitment route, role, evidence and status.
- **Acceptance:** Each source has evidence or an explicit unresolved/excluded disposition; duplicates and shared hosts are reconciled.
- **Owner approval:** Required to confirm product scope, especially central-government coverage.

### B2 — Examination and recruitment-route inventory

- **Objective:** Discover distinct examination families and recruitment routes, not merely authority names.
- **Why:** One authority can conduct several distinct recruitment processes.
- **Senior:** Define canonical exam identity and route/stage model.
- **Junior:** Extract official notification, eligibility, qualification, age, relaxations, stages, pattern and language data in grouped authority batches.
- **Deliverable:** Examination master register with source references and verification dates.
- **Acceptance:** Historical, discontinued, proposed and active routes are distinguishable; every field has a source or remains null/unverified.
- **Owner approval:** Required for final in-scope exam universe.

### B3 — Official syllabus and learning-content reconciliation

- **Objective:** Map official syllabus wording to subjects, topics, subtopics, chapters, stages and languages.
- **Why:** Existing F1 CSV has 35 rows and topics missing across all rows in its corpus field.
- **Senior:** Approve provenance model and subject/topic mapping rules.
- **Junior:** Extract official syllabi, compare content and prepare source-linked gap tables.
- **Deliverable:** Official syllabus-to-learning crosswalk, including applicable language requirements.
- **Acceptance:** No generic coaching substitution is represented as official syllabus content; missing/ambiguous sections remain visible.
- **Owner approval:** Required for final syllabus coverage criteria.

### B4 — Source-family reader and pagination completion

- **Objective:** Complete evidence-backed reader dispositions for assigned S3WaaS, WordPress, custom and NIC routes.
- **Why:** Current coverage is partial; WBCSC and Bankura have explicit pagination gaps.
- **Senior:** Own reader contracts, ASP.NET postback engineering, parser correctness and source-family acceptance.
- **Junior:** Capture permitted pages, verify row structures, prepare checksummed fixtures and source dispositions.
- **Deliverable:** Reader or explicit non-reader disposition for every assignment.
- **Acceptance:** Claimed readers traverse complete listings, preserve provenance, pass fixture and negative tests; partial/blocked sources cannot publish.
- **Owner approval:** Required before any change to source scope or access method.

### B5 — Classifier ground-truth validation

- **Objective:** Establish classification accuracy using independently labelled real titles.
- **Why:** Current real-title sample is too small and concentrated.
- **Senior:** Define taxonomy, ambiguity policy, metrics and review rules.
- **Junior:** Prepare multi-family title sample and proposed labels with original source evidence.
- **Deliverable:** Labelled dataset, adjudication record, confusion matrix and regression fixtures.
- **Acceptance:** Per-class false positives/negatives and unresolved labels are reported; unclassified remains valid.
- **Owner approval:** Not required for evidence preparation; required for taxonomy changes.

### B6 — Stage 1/Stage 2 persistence contract

- **Objective:** Agree on durable, immutable source-card and additive enrichment storage.
- **Why:** Current contracts are in memory; deployed schema is unknown.
- **Senior:** Own schema design, RLS, idempotency, identity, recovery and integration.
- **Junior:** Prepare repository SQL inventory and read-only schema evidence where permitted.
- **Deliverable:** Approved contract and test plan.
- **Acceptance:** Owner approval, deployed schema inventory, migration review and non-production integration proof before production writes.
- **Owner approval:** Explicitly required.

### B7 — Integration, lifecycle boundary and final regression

- **Objective:** Verify the approved M5 reader/persistence path and its handoff to later lifecycle work.
- **Why:** Legacy feed-fetcher is separate; complete live lifecycle is not demonstrated.
- **Senior:** Own integration, data integrity, security and final regression.
- **Junior:** Prepare scenario fixtures for new notices, amendments, extensions, cancellation, duplicates and source outages.
- **Deliverable:** End-to-end evidence and remaining-gap report.
- **Acceptance:** New source evidence reaches approved persistence without duplicate/stale/misleading output; unsupported scenarios remain explicit.
- **Owner approval:** Required for production writes and any M6 scope.

### B8 — M5 final acceptance

- **Objective:** Close M5 only after all approved gates pass or have formally accepted exceptions.
- **Senior:** Produce final gate-by-gate report.
- **Junior:** Reconcile registers and evidence links.
- **Deliverable:** Final M5 exit report and owner acceptance record.
- **Acceptance:** Final commit tests, source and syllabus matrices, persistence proof, carry-forward dispositions and owner decision.
- **Owner approval:** Mandatory.

## 3. Recommended senior/junior operating model

Senior owns architecture, evidence rules, canonical identity, difficult parsers, postback engineering, database design, security, integration and acceptance. Junior owns repeatable source discovery, capture review, structured row preparation, syllabus extraction, fixture preparation and documentation.

The senior must validate sampling methods and adjudicate exceptions. The junior must not change family assignments, invent source classifications, approve reader completeness or create migrations.

## 4. Batch sizing

- Source discovery: 15–25 records per batch, grouped by institutional type or geography.
- Examination verification: group by conducting authority and common notification format, but preserve distinct recruitment routes.
- Syllabus extraction: group by official syllabus format and language, not merely by subject label.
- Reader engineering: group by actual page/API structure; a difficult ASP.NET host may be its own batch.
- Every batch needs scope, evidence, output schema, exception rules and measurable completion criteria.

## 5. M6 entry conditions

M6 remains closed until:
1. M5 owner acceptance is recorded.
2. Source/authority crosswalk is reconciled.
3. Required reader and capture coverage is established.
4. Stage 1/Stage 2 persistence is implemented under an approved contract.
5. Required integration and regression tests pass on the final commit.
6. Source failures and incomplete coverage are represented honestly.
7. The owner authorises M6.

This dossier does not start M6 or approve any remediation work.
