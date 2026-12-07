# B2G-1 F07 — WBMSC employer and cycle-boundary clarification (Session 130)

**Date:** 2026-12-01  
**Scope:** Read-only authority/employer/portal audit for the West Bengal Municipal Service Commission (mscwb.org) and its municipal/development-authority recruitment families.  
**Disposition:** Evidence refinement only. No canonical authority, exam, post, relationship, or syllabus records changed.

## Findings

### 1. WBMSC's statutory recruitment role is distinct from the employer

UDMA Order No. 127(Law)/UDMA-15011(16)/191/2024-LS-MA, dated 03-03-2025, records that the WB Municipal Service Commission Act, 2018 has been in force since 02-01-2019 and the Commission has been constituted from that date. It describes WBMSC as conducting examinations where necessary for posts in Urban Local Bodies (including industrial township authorities), Development Authorities, and other UDMA organisations. It reiterates that all recruitment in the covered ULB and Development Authority establishments is to be through WBMSC. It also specifies different requisition routes: municipalities/Notified Area Authorities through the Director of Local Bodies; Municipal Corporations and Development Authorities through UDMA.  
Primary source: https://udma.wb.gov.in/public/uploads/circular_pdf/127%28Law%29-UDMA-3_Mar_25.pdf  
Relevant lines: 8–19, 23–36.

**Model implication:** WBMSC is the recruiting/conducting commission for a covered cycle; the named ULB/Development Authority is the employer/establishment. UDMA and DLB are administrative/requisition route actors, not automatically exam conductors or employers. This statutory framework does not justify assigning every municipal vacancy to a single employer or one universal exam scheme.

### 2. Advertisement 09/2025 — Newtown Kolkata Development Authority

The issuer-authored Advertisement No. 09 of 2025 (dated 22-09-2025; WBMSC/web/22/Direct) expressly names Newtown Kolkata Development Authority as the establishment for 11 post categories: AE Civil, SAE Electrical, SAE Mechanical, Accountant, Sanitary Inspector, Work Assistant, Sanitary Assistant, Assessment Inspector, Store Keeper, Surveyor and Draftsman. It identifies WBMSC as the application/recruitment channel. The available notice copy records that method/syllabus details would be published later; do not infer the Ad 12/2025 scheme for these posts.

Copy located: https://www.westbengalcareers.com/wp-content/uploads/2025/09/WBMSC-Recruitment-2025-Apply-for-15-Engineer-Accountant-Posts.pdf  
Qualification: issuer-authored copy hosted by a secondary mirror; first-party mscwb.org source URL not independently recovered in this pass. Treat as cycle evidence with source-host qualification, not as a fully first-party-hosted artifact.

### 3. Advertisement 12/2025 — Changrabandha Development Authority

The issuer-authored Advertisement No. 12 of 2025 (WBMSC/web/33/Direct, dated 24-11-2025) names Changrabandha Development Authority as employer for AE Civil, SAE Civil and Draftsman. It identifies WBMSC as the recruitment commission and calls for applications through its website. The notice specifies OMR written examination (100 MCQs, 200 marks, 90 minutes, −1 for each wrong answer) plus Personality Test (40 marks), with post-specific syllabus: degree-level Civil Engineering, diploma-level Civil Engineering, or Madhyamik-level GK/English/Current Affairs/Maths plus Draftsmanship. It must not be generalized to other WBMSC advertisements or posts.

Issuer-authored PDF copy: https://mscwbonline.applythrunet.co.in/ApplicationDoc/12of2025.pdf  
Relevant pages/lines: PDF page 1 and extracted lines 6–12; 83–100. This is an application portal-hosted copy; retain the host as portal/source route evidence only to the extent supported by the notice itself. Do not conflate it with the Commission's official domain.

### 4. Advertisement 02/2026 — thirteen Development Authorities

The issuer-authored Advertisement No. 02 of 2026 (WBMSC/web/39/Direct, dated 11-03-2026) recruits Computer Assistants under 13 named Development Authorities, including Burdwan, Jaigaon, Sriniketan-Santiniketan, Gangasagar-Bakkhali, Tarapith-Rampurhat, Bakreswar, Patharchapuri, Furfura Sharif, Tarakeswar, Changrabandha, Mukutmanipur, Gazaldoba and Mohabani. The application notice states that recruitment is through the WBMSC official website. This is direct evidence that a single Commission recruitment family may cover multiple distinct employer establishments and must preserve each employer/cycle assignment.

Issuer-authored PDF copy: https://mscwbonline.applythrunet.co.in/ApplicationDoc/02of2026.pdf

### 5. Domain/entity disambiguation

Do not mistake wbmsc.gov.in for the West Bengal Municipal Service Commission. That host's retrieved recruitment page identifies **West Bengal Medical Services Corporation Ltd. (WBMSCL)**, a separate wholly Government-owned medical-services company. The municipal commission evidence identifies itself as West Bengal Municipal Service Commission and uses mscwb.org. Similar acronyms do not establish shared identity, aliases, or authority relationships.

Separate entity source observed: https://www.wbmsc.gov.in/recruitment-notice.php (page identifies West Bengal Medical Services Corporation Ltd. at lines 0–2). This URL is not evidence for the municipal commission.

## F07 disposition refinement

For current F07 rows municipal-fso, municipal-ja, municipal-mazdoor, municipal-sae, and wbmsc-services:

- Retain WBMSC as the Commission-level conducting/recruiting authority only where the specific cycle falls within its statutory remit and the notice names it.
- Model the named municipality/development authority separately as employer/establishment, scoped to the advertisement and post.
- Model ApplyThruNet/application host as an application portal where the exact advertisement uses it; do not label the portal as conducting authority.
- Model UDMA/DLB as requisition/administrative route context where evidenced, not automatically as exam conductor.
- Preserve the separate schemes and source-quality qualifications of Ads 09/2025, 12/2025 and 02/2026. The Ad 09/2025 available copy is mirror-hosted; Ads 12/2025 and 02/2026 are application-portal-hosted issuer-authored copies. First-party mscwb.org hosting remains a source-recovery task.
- Do not infer that all municipal recruitment is a written examination; the statutory order says the Commission conducts an examination “where necessary,” and exact advertisement controls cycle method.
- Do not apply any of these findings to WBMSCL (wbmsc.gov.in).

## Acceptance status and non-actions

This closes no canonical F07 edge. It does not approve role vocabulary, schema, or a before/after diff. No canonical JSON/CSV, generated exports, application code, database/Supabase, production, security/RLS, deployment, secrets, billing, or paid resource changed. No runtime tests/build/CI were run. F07 and F03 remain HIGH / OPEN; B2G-1 remains NOT ACCEPTED / NOT SEALED.
