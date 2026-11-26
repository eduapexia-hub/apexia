#!/usr/bin/env python3
"""
APEXIA · seed_commission.py — curated authority rows, BATCHES 1-2 of 9.

SCHEMA (one tuple per host, exactly as consumed by gen_authorities.py):
  host          normalised host, key into universe.json
  name          display name. nameVerified=True only when the corpus literally
                states it; otherwise the name is an acronym expansion and is marked
                derived so the owner can confirm it.
  nameVerified  bool
  category      one of CATEGORIES in gen_authorities.py
  roles         subset of: conducts notices employer apply master
  auth          O1a = *.gov.in / *.nic.in / *.bank.in (state infrastructure)
                O1b = statutory body's own domain, evidenced by the corpus naming it
                      as the authority's site (parent-link confirmation deferred to M6)
                O2  = vendor / temporary application domain named in official notices
                X   = unverified or suspected illegitimate
  conf          A (3+ corpus files) / B (2) / C (1) / legacy
  status        active | legacy | dissolved | merger-pending | temp | unverified
  entry         the single URL a user should open first, or None
  watch         list of URLs the watchdog polls (empty if none known)
  cadence       HOT | WARM | COOL | COLD | none
  parser        s3waas | nic | wordpress | custom | none
  address       postal address VERBATIM from the corpus, or None
  addrSrc       corpus file the address came from, or None
  note          one honest line of context
"""
from __future__ import annotations

# ---------------------------------------------------------------- BATCH 1/9
# Statutory recruitment commissions, boards and their application portals.
COMMISSION = [
    ("psc.wb.gov.in", "Public Service Commission, West Bengal", True, "commissions",
     ["conducts", "notices", "apply"], "O1a", "A", "active",
     "https://psc.wb.gov.in/",
     ["https://psc.wb.gov.in/advertisement.jsp",
      "https://psc.wb.gov.in/notification_announcement.jsp",
      "https://psc.wb.gov.in/syllabus.jsp"],
     "HOT", "nic", None, None,
     "Runs WBCS, Clerkship, Miscellaneous, Judicial, Food SI and departmental posts. "
     "Migrated from the legacy wbpsc.gov.in domain."),

    ("prb.wb.gov.in", "West Bengal Police Recruitment Board", True, "police",
     ["conducts", "notices", "apply"], "O1a", "A", "active",
     "https://prb.wb.gov.in/",
     ["https://prb.wb.gov.in/recruitments"],
     "HOT", "nic", None, None,
     "Recruits Sub-Inspectors, Constables, Excise Constables and Warders for WB Police "
     "and Kolkata Police."),

    ("hrb.wb.gov.in", "West Bengal Health Recruitment Board", True, "health",
     ["conducts", "notices", "apply"], "O1a", "A", "active",
     "https://www.hrb.wb.gov.in/",
     ["https://www.hrb.wb.gov.in/"],
     "HOT", "nic", None, None,
     "Statutory board under the Health & Family Welfare Department. Medical Officers, "
     "Staff Nurses, Technologists."),

    ("mscwb.org", "West Bengal Municipal Service Commission", True, "commissions",
     ["conducts", "notices", "apply"], "O1b", "A", "active",
     "https://www.mscwb.org/",
     ["https://mscwb.org/Recruitment",
      "https://mscwb.org/home/emp_notice",
      "https://mscwb.org/home/examination"],
     "HOT", "custom", None, None,
     "Statutory commission under UD&MA. Recruits for Kolkata Municipal Corporation and "
     "other urban local bodies."),

    ("westbengalssc.com", "West Bengal Central School Service Commission", True, "education",
     ["conducts", "notices", "apply"], "O1b", "A", "active",
     "https://www.westbengalssc.com/",
     ["https://www.westbengalssc.com/otr/recruitment/",
      "https://www.westbengalssc.com/grpcd/recruitment/"],
     "HOT", "custom", None, None,
     "The live School Service Commission: SLST IX-X and XI-XII, Group C and Group D "
     "school posts. Do not confuse it with the dissolved West Bengal Staff Selection "
     "Commission, which also abbreviated itself WBSSC."),

    ("wbcsc.org.in", "West Bengal College Service Commission", True, "education",
     ["conducts", "notices", "apply"], "O1b", "A", "active",
     "https://wbcsc.org.in/wbcsc/Default.aspx",
     ["https://wbcsc.org.in/wbcsc/NoticeBoard.aspx",
      "https://wbcsc.org.in/Recruitment"],
     "HOT", "custom", None, None,
     "Assistant Professors, Librarians, Principals and the State Eligibility Test."),

    ("wbbpe.wb.gov.in", "West Bengal Board of Primary Education", True, "education",
     ["conducts", "notices"], "O1a", "A", "active",
     "https://wbbpe.wb.gov.in/",
     ["https://wbbpe.wb.gov.in/Notice",
      "https://wbbpe.wb.gov.in/pages/notice.aspx"],
     "HOT", "nic", None, None,
     "Primary TET and primary-teacher recruitment. Formally replaced the old wbbpe.org "
     "and wbbprimaryeducation.org sites on 26 May 2025."),

    ("wbmsc.com", "West Bengal Madrasah Service Commission", True, "education",
     ["conducts", "notices"], "O1b", "B", "merger-pending",
     "https://www.wbmsc.com/",
     ["https://wbmsc.com/hm7/index.php"],
     "HOT", "custom", None, None,
     "Teachers in state-aided Madrasahs. Official statements in October 2026 say it is "
     "to be merged into the School Service Commission; shown as merger-pending, never "
     "as closed."),

    ("wbgdrb.org", "West Bengal Group-D Recruitment Board", True, "commissions",
     ["conducts", "notices"], "O1b", "B", "active",
     "https://www.wbgdrb.org/",
     ["https://www.wbgdrb.org/"],
     "HOT", "custom", None, None,
     "Group-D posts across state government departments. Absent from every earlier build "
     "of this section, present in the owner's corpus."),

    ("webcsc.org", "West Bengal Co-operative Service Commission", True, "commissions",
     ["conducts", "notices"], "O1b", "A", "active",
     "https://webcsc.org/",
     ["https://webcsc.org/"],
     "HOT", "custom", None, None,
     "Recruits for co-operative banks and co-operative societies in West Bengal. The corpus "
     "files this body as its own unresolved candidate UNR-001: the commission is statutory, but "
     "the live portal could not be conclusively confirmed, so it is watched, not trusted."),

    ("wbprms.in", "West Bengal Panchayat Recruitment Management System", True, "panchayat",
     ["apply", "notices", "conducts"], "O1b", "A", "active",
     "https://wbprms.in/notice/postlist",
     ["https://wbprms.in/notice/postlist",
      "https://wbprms.in/authentication/signup"],
     "HOT", "custom", None, None,
     "The application system for Panchayat & Rural Development posts: Executive "
     "Assistant, Secretary and Sahayak. Also watch the parent department, prd.wb.gov.in."),

    # --- application sub-portals run by vendors for the bodies above
    ("wbprb.applythrunet.co.in", "WBPRB online application portal (ApplyThruNet)", True, "police",
     ["apply"], "O2", "B", "temp",
     "https://wbprb.applythrunet.co.in/",
     ["https://wbprb.applythrunet.co.in/"],
     "none", "custom", None, None,
     "Vendor domain that WBPRB uses to accept applications. It is not the authority and "
     "never decides a result. Shown only as an apply link inside a WBPRB notice."),

    ("mscwbonline.applythrunet.co.in", "WBMSC online application portal (ApplyThruNet)", True, "commissions",
     ["apply"], "O2", "B", "temp",
     "https://mscwbonline.applythrunet.co.in/",
     ["https://mscwbonline.applythrunet.co.in/"],
     "none", "custom", None, None,
     "Application sub-portal for the Municipal Service Commission. Vendor domain, not "
     "the authority."),

    ("wbgdrb.applythrunet.co.in", "WBGDRB online application portal (ApplyThruNet)", False, "commissions",
     ["apply"], "O2", "C", "temp",
     "https://www.wbgdrb.applythrunet.co.in/",
     ["https://www.wbgdrb.applythrunet.co.in/"],
     "none", "custom", None, None,
     "Named once in the corpus as the Group-D board's application route. Vendor domain."),

    ("wbbpeonline.com", "WBBPE online application portal", True, "education",
     ["apply"], "O2", "B", "temp",
     "https://www.wbbpeonline.com/",
     ["https://www.wbbpeonline.com/"],
     "none", "custom", None, None,
     "Carries Primary TET application rules and forms for the Board of Primary Education. "
     "Vendor domain."),

    ("applythrunet.co.in", "ApplyThruNet (vendor platform used by WBPRB, WBMSC and WBGDRB)", True, "other",
     ["apply"], "O2", "B", "temp",
     None, [], "none", "custom", None, None,
     "The base domain behind the three apply sub-portals above. Kept in the universe so "
     "nothing is merged away silently, but never shown as a destination of its own."),

    ("wbhrb.in", "West Bengal Health Recruitment Board (alternate domain)", True, "health",
     ["notices"], "O1b", "B", "unverified",
     "https://wbhrb.in/",
     ["https://wbhrb.in/"],
     "WARM", "custom", None, None,
     "Named by five corpus files as the Health Recruitment Board's site, but it is not a "
     "government domain and the primary official site is hrb.wb.gov.in. Shown as an "
     "alternate, never as primary."),

    ("wbhealthprotal.org", "WBHRB public site seen online (unusual spelling)", True, "health",
     ["notices"], "X", "B", "unverified",
     "https://www.wbhealthprotal.org/",
     ["https://www.wbhealthprotal.org/"],
     "none", "custom", None, None,
     "The corpus flags the spelling as unusual, and the domain is not government-owned. "
     "Listed because the corpus lists it, marked unverified, and it never auto-publishes."),

    ("old.westbengalssc.com", "West Bengal Central School Service Commission (old site)", True, "education",
     ["notices"], "O1b", "B", "legacy",
     "https://old.westbengalssc.com/",
     [], "none", "custom", None, None,
     "Older WBSSC site still cited in notices and results. Reference only."),

    ("wbsschelpdesk.com", "WBSSC candidate helpdesk", True, "education",
     ["notices"], "O2", "B", "unverified",
     "https://wbsschelpdesk.com/",
     [], "none", "custom", None, None,
     "Helpdesk site cited in WBSSC notices and results. Not the commission; support only."),

    ("westbengalssc.org", "WBSSC domain variant seen in the corpus", False, "education",
     ["notices"], "X", "C", "unverified",
     "https://westbengalssc.org/",
     [], "none", "custom", None, None,
     "The .org twin of the commission's .com domain. The corpus names it once and never "
     "explains it. Listed, marked unverified, not linked as primary."),

    ("wbmsc.co.in", "Madrasah Service Commission domain variant", False, "education",
     ["notices"], "X", "C", "unverified",
     None, [], "none", "custom", None, None,
     "A variant domain named once, without a path. Not treated as the commission's site."),

    ("webcsc.org.in", "Co-operative Service Commission domain variant", False, "commissions",
     ["notices"], "X", "C", "unverified",
     "https://www.webcsc.org.in/",
     [], "none", "custom", None, None,
     "Named once in the corpus. The working site is webcsc.org; this variant is recorded "
     "so no corpus host is dropped."),

    ("wbgdrb.in", "Group-D Recruitment Board domain variant", False, "commissions",
     ["notices"], "X", "C", "unverified",
     None, [], "none", "custom", None, None,
     "Named once as an alternate form. Not the board's site."),

    ("wbpsc.gov.in", "Public Service Commission, West Bengal (legacy domain)", True, "commissions",
     ["notices"], "O1a", "B", "legacy",
     "http://wbpsc.gov.in/",
     [], "none", "nic", None, None,
     "The commission's old domain before migration to psc.wb.gov.in. The corpus warns it "
     "can be used for phishing, so it is labelled legacy and never offered as the place "
     "to apply."),

    ("wbbpe.org", "West Bengal Board of Primary Education (legacy domain)", True, "education",
     ["notices"], "O1b", "A", "legacy",
     "https://www.wbbpe.org/",
     [], "none", "custom", None, None,
     "Discontinued on 26 May 2025 and replaced by wbbpe.wb.gov.in. Kept visible so that a "
     "candidate searching an old printout lands on the truth."),

    ("wbbprimaryeducation.org", "West Bengal Board of Primary Education (legacy domain)", True, "education",
     ["notices"], "O1b", "B", "legacy",
     "https://www.wbbprimaryeducation.org/",
     [], "none", "custom", None, None,
     "Second legacy domain of the primary board, discontinued with wbbpe.org."),

    ("wbbeprimary.org", "West Bengal Board of Primary Education (alternate domain)", True, "education",
     ["notices"], "O1b", "C", "legacy",
     "https://wbbeprimary.org/Recruitment",
     [], "none", "custom", None, None,
     "Named by the corpus alongside the two legacy domains, with a /Recruitment path."),

    # ------------------------------------------------------------ BATCH 2/9
    # Examination-conducting councils and statutory bodies that are not recruiters
    # of staff but do publish notices and run selection tests.
    ("wbjeeb.in", "West Bengal Joint Entrance Examinations Board", True, "education",
     ["conducts"], "O1b", "C", "active",
     "https://wbjeeb.in/",
     ["https://wbjeeb.in/"],
     "COOL", "custom", None, None,
     "Runs state entrance examinations (engineering, medical and others). Listed under "
     "exam bodies, not under staff recruiters."),

    ("wbjeeb.nic.in", "West Bengal Joint Entrance Examinations Board (NIC domain)", True, "education",
     ["conducts"], "O1a", "C", "active",
     "https://wbjeeb.nic.in/",
     ["https://wbjeeb.nic.in/"],
     "COOL", "nic", None, None,
     "The board's NIC-hosted twin. Both are real; the corpus names both."),

    ("wbchse.ac.in", "West Bengal Council of Higher Secondary Education", True, "education",
     ["conducts"], "O1b", "C", "active",
     "https://wbchse.ac.in/",
     [], "COOL", "custom", None, None,
     "Class XI-XII examination council. Publishes exam notices and occasional recruitment "
     "for its own staff."),

    ("wbchse.nic.in", "West Bengal Council of Higher Secondary Education (NIC domain)", False, "education",
     ["conducts"], "O1a", "C", "active",
     "https://wbchse.nic.in/",
     [], "COOL", "nic", None, None,
     "NIC-hosted twin of the Higher Secondary council."),

    ("wbbse.wb.gov.in", "West Bengal Board of Secondary Education", True, "education",
     ["conducts"], "O1a", "B", "active",
     "https://wbbse.wb.gov.in/",
     [], "COOL", "nic", None, None,
     "Class X board. Publishes examination notices and its own staff vacancies."),

    ("wbbme.org", "West Bengal Board of Madrasah Education", True, "education",
     ["conducts"], "O1b", "C", "active",
     "https://wbbme.org/",
     [], "COOL", "custom", None, None,
     "Madrasah education board. Distinct from the Madrasah Service Commission, which "
     "recruits the teachers."),

    ("scertwb.org", "State Council of Educational Research and Training, West Bengal", True, "education",
     ["employer", "notices"], "O1b", "B", "active",
     "https://scertwb.org/",
     [], "COOL", "custom", None, None,
     "Curriculum and teacher-training body; advertises its own posts."),

    ("webscte.co.in", "West Bengal State Council of Technical and Vocational Education and Skill Development", True, "education",
     ["conducts", "notices"], "O1b", "B", "active",
     "https://webscte.co.in/",
     [], "COOL", "custom", None, None,
     "Polytechnic and vocational education council."),

    ("sctvesd.wb.gov.in", "Technical and Vocational Education and Skill Development Department", False, "education",
     ["notices"], "O1a", "C", "active",
     "https://sctvesd.wb.gov.in/",
     [], "COOL", "nic", None, None,
     "Department counterpart of the technical education council above."),

    ("wbhrc.wb.gov.in", "West Bengal Human Rights Commission", True, "commissions",
     ["employer"], "O1a", "C", "active",
     "https://wbhrc.wb.gov.in/",
     [], "COOL", "nic", None, None,
     "Statutory commission that advertises its own staff posts."),

    ("wbic.wb.gov.in", "West Bengal Information Commission", True, "commissions",
     ["employer"], "O1a", "C", "active",
     "https://wbic.wb.gov.in/",
     [], "COOL", "nic", None, None,
     "Right-to-information commission; advertises its own posts."),

    ("wberc.gov.in", "West Bengal Electricity Regulatory Commission", True, "power",
     ["employer"], "O1a", "C", "active",
     "https://wberc.gov.in/",
     [], "COOL", "nic", None, None,
     "Power regulator; publishes its own vacancies."),

    ("wbpcb.gov.in", "West Bengal Pollution Control Board", True, "commissions",
     ["employer", "notices"], "O1a", "A", "active",
     "https://www.wbpcb.gov.in/",
     ["https://www.wbpcb.gov.in/notices"],
     "COOL", "nic", None, None,
     "Pollution control board; recruits engineers and scientists."),

    ("wbslsa.bangla.gov.in", "West Bengal State Legal Services Authority", False, "judiciary",
     ["employer", "notices"], "O1a", "C", "active",
     "https://www.wbslsa.bangla.gov.in/",
     [], "COOL", "nic", None, None,
     "State legal services authority. Para-legal and support posts."),

    ("westbengal.nalsa.gov.in", "West Bengal State Legal Services Authority (NALSA portal)", True, "judiciary",
     ["employer", "notices"], "O1a", "A", "active",
     "https://westbengal.nalsa.gov.in/recruitments/",
     ["https://westbengal.nalsa.gov.in/recruitments/"],
     "COOL", "nic", None, None,
     "National Legal Services Authority's West Bengal page, which carries the state "
     "authority's recruitment notices."),

    ("wbceo.in", "Chief Electoral Officer, West Bengal", True, "commissions",
     ["employer"], "O1b", "C", "active",
     "https://wbceo.in/",
     [], "COOL", "custom", None, None,
     "Election machinery for the state; publishes its own temporary and permanent posts."),

    ("portal.wbsec.org", "West Bengal State Election Commission", True, "commissions",
     ["employer"], "O1b", "B", "active",
     "https://portal.wbsec.org/",
     [], "COOL", "custom", None, None,
     "Runs panchayat and municipal elections; advertises its own posts."),

    ("portal.wbme.org", "West Bengal State Election Commission (alternate portal name in corpus)", True, "commissions",
     ["employer"], "X", "C", "unverified",
     None, [], "none", "custom", None, None,
     "The corpus pairs this host with the State Election Commission entry but the domain "
     "does not match the authority's own. Listed, unverified, never auto-published."),

    ("wbja.wb.gov.in", "West Bengal Judicial Academy", False, "judiciary",
     ["employer"], "O1a", "C", "active",
     "https://wbja.wb.gov.in/",
     [], "COOL", "nic", None, None,
     "Judicial training academy named once in the corpus by URL only. The name is derived "
     "from the domain and is marked for owner confirmation."),
]
