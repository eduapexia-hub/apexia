# Senior Session 115 — power utility cycle and authority audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `1e5479d9b77274c74a506daa59ae4665887e3c5a`  
**PR #15:** Open / draft / unmerged at start; no merge.

## 1. WBSETCL Recruitment REC/2026/04 (23-11-2026) — first-party
Inspected the complete 14-page official WBSETCL career notification. It includes 100 Junior Engineer (Electrical) Grade-II posts and 20 Office Executive posts (plus other posts). Registration: 25-11-2026 to 15-12-2026.

**Technical posts including JE Electrical Gr-II:**
- CBT 85 marks, 85 MCQs, 90 minutes, −0.33 per wrong answer.
- Domain Knowledge 50 (qualifying 20); Bengali/Nepali 10 (qualifying 4); General English 10; General Aptitude 15.
- Interview 15 marks; 1:3 category-wise shortlisting.
- Aggregate CBT qualifying marks: UR/EWS 40%, OBC 35%, SC 35%, ST 30%, PwBD 30%.
- Pre-employment medical and police/certificate verification.
- The 2026 notification only covers JE Electrical (not Civil).

**Office Executive:**
- CBT 85 marks, 85 MCQs, 90 minutes, −0.33 wrong.
- Bengali/Nepali 10 (qualifying 4); English 10; Arithmetic 20; Reasoning 15; GK 10; MS Office 20 (qualifying 8).
- Interview 15; same category-wise aggregate minimums.
- This is distinct from WBSEDCL's historical Office Executive structure.

Official PDF: https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf. Official career index: https://www.wbsetcl.in/career.php.

## 2. WBSEDCL Office Executive — MPP/2017/04, 26-04-2017
Inspected the complete official WBSEDCL advertisement. It prescribes Written Test 100 (2h) + Computer Proficiency Test 20 (MS Word/Excel/PowerPoint, 30m) + Viva-Voce 30 = 150.
Written MCQ subjects/marks: General Awareness 15; Reasoning 15; Quantitative Aptitude 20; English Grammar & Comprehension 20; Data Analysis/Interpretation/Sufficiency 20; Computer Awareness (MS Office) 10.
Official source: https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Advertisement.Office%20Executive.Notification%20No.-MPP-2017-04...dt...26.04.2017.pdf.

## 3. WBSEDCL Junior Engineer (Electrical) Gr-II — MPP/2025/04, 24-11-2025
Official WBSEDCL notification prescribes CBT 85 + Personal Interview 15 = 100, CBT 90 minutes, −0.33 per wrong answer. CBT components: Domain Knowledge 50 (qualifying 20), English 5, Quantitative Aptitude 10, MS Office Computer Proficiency 10, Bengali/Nepali vernacular 10 (qualifying 4). Category aggregate qualifying: UR/EWS 40%, SC 35%, ST 30%, OBC(A/B) 35%, PwBD 30%. This is not the same distribution as WBSETCL JE 2026.
Official source: https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/pdf/Careers/Website%20Notification%20w.r.t%20Notification%20No.%20MPP-2025-04%20Dt.%2024.11.2025_27_11.pdf.

## 4. Canonical and F07 authority implications
Canonical `power-je` currently combines WBSEDCL/WBSETCL JE (Electrical/Civil), uses generic Written Exam + Interview and “Core Engineering Subject, GK, Reasoning, English”, has no source_url and lists `wberc-gov-in, wbsedcl-in` as authority slugs. Canonical `power-oe` similarly combines both utilities and lists `wberc-gov-in, wbsedcl-in`.
But `authorities.json` identifies:
- `wberc-gov-in` = West Bengal Electricity Regulatory Commission; its role currently says employer, which is not supported as employer for the WBSEDCL/WBSETCL recruitment notices reviewed.
- `wbsedcl-in` = WBSEDCL, employer/notices.
- `wbsetcl-in` = WBSETCL, employer/notices; this authority is omitted from the two power exam rows despite the row titles explicitly naming WBSETCL.

Candidate F07 correction: remove WBERC as recruiting employer/conducting body for these utility-specific cycles unless separate evidence supports another role; add WBSETCL to the relevant cycle-specific exam relationships; keep WBSEDCL and WBSETCL as separate employers with separate source/scheme records. This is a proposal only pending full edge-by-edge evidence and owner approval.

## 5. Actions / non-actions
- Added cycle-specific official utility scheme findings and authority-role discrepancy to documentation.
- No canonical JSON/CSV, authority edges, generated exports, code, database/schema, production, security/RLS, deployment, billing, Actions, secrets, PR merge or base-branch changes.
- No runtime tests or owner Termux validation.

## 6. Next work
Continue F03 for remaining unreviewed HRB, WSSC and court families and full 35-row inventory. Continue F07 edge-by-edge authority validation, particularly all power relationships, recruiting employer vs regulator vs conducting body. Then finish data/provenance and acceptance gates.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. F07 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 open/unmerged.
