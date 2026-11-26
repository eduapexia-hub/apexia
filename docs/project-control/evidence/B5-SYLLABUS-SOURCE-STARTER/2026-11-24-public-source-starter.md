# B5 — Public syllabus source starter register from recovery package

**Source submission:** `work/junior-m5-J-SOURCE-003@9405dd946a91817b1274475d127448eba754c621`  
**Senior review date:** 27 November 2026 (Asia/Kolkata)  
**Disposition:** accepted as public-source discovery leads only; not a completed syllabus corpus.

## 1. Inventory

The package's CSV contains 21 syllabus-source rows. It includes official material from WBCHSE, Bidhan Chandra Krishi Viswavidyalaya (BCKV), Uttar Banga Krishi Viswavidyalaya (UBKV), West Bengal University of Animal & Fishery Sciences (WBUAFS), West Bengal University of Health Sciences (WBUHS), West Bengal State Council of Technical & Vocational Education and Skill Development, WBNUJS, and Aliah University.

The rows cover a mixture of:
- full syllabus PDFs;
- semester-wise curriculum pages;
- course/programme indexes;
- theory/practical outlines;
- old academic-year material;
- syllabus revision notices (which are deltas, not complete replacement syllabi).

The 21 rows are not 21 distinct institutions and not 21 complete exam syllabi. Some rows contain multiple source URLs; preserve each as an individual source record when imported into a future evidence ledger.

## 2. Required metadata before any syllabus content is treated as current

For each file/page, record:
- issuing authority and official domain;
- programme, qualification, level, department and course code;
- applicable academic session / examination cycle;
- publication or effective date and any superseding notice;
- source URL, retrieval timestamp and final redirect URL;
- document type: base syllabus, semester update, corrigendum/revision delta, prospectus, course list, regulation or guidance;
- page number / section and extraction method;
- file SHA-256 and raw file preservation location;
- hierarchy exactly as published (stage/semester → paper/course → unit → topic → subtopic → chapter);
- theory, practical, project, marks and contact-hour fields kept separately.

An institutional web page proving an institution's identity does not prove that every linked syllabus file is current or official for a particular cohort. Never infer an omitted topic, chapter or paper.

## 3. Current WBCHSE verification note

The official WBSCHE universities directory lists the State University, Private University, Deemed University and departmental-purview groups separately. For current syllabus context, the official WBCHSE curriculum-and-syllabus page provides higher-secondary syllabus categories, while the Council's Annual Working Plan publishes the 2026/27 semester calendar. The Council's official site also carries 2026 notifications and an academic calendar; therefore each document in the starter CSV must be tied to an exact session and checked for later revisions before use.

Sources:
- WBCHSE curriculum & syllabus: `https://wbchse.wb.gov.in/student/curriculum-syllabus/`
- WBCHSE Annual Working Plan: `https://wbchse.wb.gov.in/annual-working-plan/`
- WBCHSE latest notifications: `https://wbchse.wb.gov.in/home/`
- WBSCHE universities directory (useful to verify institutional population, not syllabus content): `https://wbsche.wb.gov.in/universities`

## 4. Boundary

B5 remains OPEN. The 21 source rows do not cover all 35 current exam records, do not provide a complete stage-paper-subject-topic crosswalk, and do not prove topic completeness for any exam unless its applicable official syllabus version is fully extracted and reviewed. This is starter evidence for B5, not M6 implementation and not canonical syllabus data.
