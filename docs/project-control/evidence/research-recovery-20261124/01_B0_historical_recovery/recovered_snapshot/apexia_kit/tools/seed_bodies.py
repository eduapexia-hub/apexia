#!/usr/bin/env python3
"""
APEXIA · seed_bodies.py — curated authority rows, BATCHES 7-9 of 9.

Everything that is not a commission, a district or a department: police, judiciary,
health societies, education portals, municipal bodies, panchayat bodies, state
undertakings, transport, power, Webel, and the handful of hosts the corpus lists
without ever explaining them.

Two rows deserve a warning for whoever reads this file next:
  * wbmsc.com  is the Madrasah Service Commission; wbmsc.gov.in is the Medical
    Services Corporation Ltd. They are completely different bodies with almost the
    same acronym. The UI must always print the full name.
  * westbengalssc.com is the School Service Commission. The dissolved "West Bengal
    Staff Selection Commission" also used WBSSC. Full names, always.
"""
from __future__ import annotations

BODIES = [
    # ------------------------------------------------------------------ police
    ("wbpolice.gov.in", "West Bengal Police", True, "police",
     ["employer", "notices"], "O1a", "A", "active",
     "https://wbpolice.gov.in/",
     ["https://wbpolice.gov.in/wbp/common/WBP_RecruitmentNew.aspx"],
     "WARM", "custom", None, None,
     "The police force itself, which republishes the recruitment board's notices and "
     "posts its own civilian vacancies."),

    ("kolkatapolice.gov.in", "Kolkata Police", True, "police",
     ["employer", "notices"], "O1a", "A", "active",
     "https://kolkatapolice.gov.in/",
     ["https://kolkatapolice.gov.in/Recruitment"],
     "WARM", "custom", None, None,
     "Kolkata Police runs its own recruitment alongside WBPRB for constable and "
     "sub-inspector posts. Different employer, different cycle."),

    # --------------------------------------------------------------- judiciary
    ("calcuttahighcourt.gov.in", "High Court at Calcutta", True, "judiciary",
     ["employer", "notices"], "O1a", "A", "active",
     "https://calcuttahighcourt.gov.in/",
     ["https://calcuttahighcourt.gov.in/Notices/recruiment-notice",
      "https://calcuttahighcourt.gov.in/index.php/Notices/district-recruiment-notice"],
     "WARM", "custom", None, None,
     "High Court Assistants, LDC, Stenographers and the district-court recruitments it "
     "administers. The recruitment path is spelled 'recruiment' on the live site, which "
     "is not a typo in this table."),

    ("ecourts.gov.in", "eCourts Services — West Bengal", True, "judiciary",
     ["notices"], "O1a", "B", "active",
     "https://ecourts.gov.in/ecourts2.0/?p=dist_court/wb",
     ["https://ecourts.gov.in/ecourts2.0/?p=dist_court/wb"],
     "COOL", "custom", None, None,
     "The national eCourts service, entered through the West Bengal district selector."),

    ("districts.ecourts.gov.in", "District Courts — West Bengal district selector", True, "judiciary",
     ["notices"], "O1a", "C", "active",
     "https://districts.ecourts.gov.in/westbengal",
     ["https://districts.ecourts.gov.in/westbengal"],
     "COOL", "custom", None, None,
     "An older route into the same district-court estate. Kept because the corpus names "
     "both it and ecourts.gov.in."),

    ("dcourts.gov.in", "District Courts of West Bengal (new domain)", True, "judiciary",
     ["notices"], "O1a", "B", "active",
     "https://dcourts.gov.in/",
     ["https://dcourts.gov.in/"],
     "WARM", "custom", None, None,
     "A Calcutta High Court notice states that the old district-court URLs were "
     "discontinued and replaced by dcourts.gov.in sites. This is the replacement."),

    ("citycivilcourtcalcutta.dcourts.gov.in", "City Civil Court, Calcutta", True, "judiciary",
     ["employer", "notices"], "O1a", "C", "active",
     "https://citycivilcourtcalcutta.dcourts.gov.in/",
     ["https://citycivilcourtcalcutta.dcourts.gov.in/"],
     "COOL", "custom", None, None,
     "One of the new dcourts.gov.in district sites: the City Civil Court at Calcutta."),

    ("dlsasouth24pgns.org", "District Legal Services Authority, South 24 Parganas", True, "judiciary",
     ["employer", "notices"], "O1b", "C", "active",
     "https://dlsasouth24pgns.org/",
     ["https://dlsasouth24pgns.org/"],
     "COOL", "custom", None, None,
     "The corpus cites it as the example of a district legal services authority site. "
     "Each district has its own; this is the one the corpus names, and the row is marked "
     "so nobody assumes it covers the whole state."),

    # ------------------------------------------------------------ health society
    # (the health department and HRB rows live in seed_commission / seed_departments)

    # ----------------------------------------------------------------- education
    ("banglarshiksha.gov.in", "School Education Department", True, "education",
     ["notices"], "O1a", "C", "active",
     "https://banglarshiksha.gov.in/", [], "COOL", "nic", None, None,
     "Department portal named in the corpus as School Education."),

    ("banglarshiksha.wb.gov.in", "Banglar Shiksha — school education portal", False, "education",
     ["notices"], "O1a", "C", "active",
     "https://banglarshiksha.wb.gov.in/", [], "COOL", "nic", None, None,
     "Second school-education host. Listed by the corpus as a URL; the relationship "
     "between it and banglarshiksha.gov.in is not stated."),

    ("banglaruchchashiksha.wb.gov.in", "Banglar Uchchashiksha — higher education portal", False, "education",
     ["notices"], "O1a", "C", "active",
     "https://banglaruchchashiksha.wb.gov.in/", [], "COOL", "nic", None, None,
     "Higher-education portal. Name expanded from the domain."),

    ("wbhed.gov.in", "Department of Higher Education", True, "education",
     ["notices"], "O1a", "C", "active",
     "https://wbhed.gov.in/", [], "COOL", "nic", None, None,
     "Departmental notices and special hirings."),

    ("msduniv.ac.in", "Maulana Abul Kalam Azad University of Technology (formerly WBUT)", False, "education",
     ["employer"], "O1b", "C", "active",
     "https://msduniv.ac.in/", [], "COOL", "custom", None, None,
     "Listed in the corpus by domain alone. The expansion is derived and marked for owner "
     "confirmation; it is a university, so it recruits its own staff only."),

    ("textilesdirectorate.wb.gov.in", "Directorate of Textiles", True, "departments",
     ["notices"], "O1a", "C", "active",
     "https://textilesdirectorate.wb.gov.in/", [], "COOL", "nic", None, None,
     "Directorate-level vacancies under the MSME and Textiles department."),

    # ---------------------------------------------------------------- municipal
    ("kmcgov.in", "Kolkata Municipal Corporation", True, "municipal",
     ["employer", "notices"], "O1b", "A", "active",
     "https://www.kmcgov.in/",
     ["https://www.kmcgov.in/KMCPortal/jsp/KMCRecruitment",
      "https://www.kmcgov.in/KMCPortal/jsp/Recruitment2015"],
     "WARM", "custom", None, None,
     "KMC advertises directly as well as through the Municipal Service Commission."),

    ("amc.wb.gov.in", "Asansol Municipal Corporation", True, "municipal",
     ["employer", "notices"], "O1a", "C", "active",
     "https://amc.wb.gov.in/Portal_Home.aspx", [], "COOL", "custom", None, None,
     "Asansol's civic body."),

    ("bmcwbgov.in", "Bidhannagar Municipal Corporation", True, "municipal",
     ["employer", "notices"], "O1b", "C", "active",
     "https://bmcwbgov.in/", [], "COOL", "custom", None, None,
     "Bidhannagar's civic body."),

    ("chandernagoremunicipalcorporation.in", "Chandernagore Municipal Corporation", True, "municipal",
     ["employer", "notices"], "O1b", "C", "active",
     "https://chandernagoremunicipalcorporation.in/", [], "COOL", "custom", None, None,
     "Chandernagore's civic body."),

    ("chandernagoremunicipalcorporation.org.in", "Chandernagore Municipal Corporation notice page", True, "municipal",
     ["notices"], "O1b", "C", "unverified",
     "https://chandernagoremunicipalcorporation.org.in/notice.php",
     ["https://chandernagoremunicipalcorporation.org.in/notice.php"],
     "none", "custom", None, None,
     "The corpus records this second host as a notice page seen online. It is kept "
     "separate from the .in domain rather than merged, and is marked unverified."),

    ("durgapurmunicipalcorporation.org", "Durgapur Municipal Corporation", True, "municipal",
     ["employer", "notices"], "O1b", "C", "active",
     "https://durgapurmunicipalcorporation.org/", [], "COOL", "custom", None, None,
     "Durgapur's civic body."),

    ("hmcgov.in", "Howrah Municipal Corporation (older site)", True, "municipal",
     ["employer", "notices"], "O1b", "C", "legacy",
     "https://hmcgov.in/", [], "none", "custom", None, None,
     "The corpus labels it the older/alternate official site; myhmc.in is the current one."),

    ("myhmc.in", "Howrah Municipal Corporation", True, "municipal",
     ["employer", "notices"], "O1b", "B", "active",
     "https://myhmc.in/", [], "COOL", "custom", None, None,
     "Howrah's civic body, named in the corpus's district table."),

    ("siligurismc.in", "Siliguri Municipal Corporation", True, "municipal",
     ["employer", "notices"], "O1b", "C", "active",
     "https://siligurismc.in/recruitments.php",
     ["https://siligurismc.in/recruitments.php"],
     "COOL", "custom", None, None,
     "Siliguri's civic body, with a dedicated recruitment page."),

    ("kmda.wb.gov.in", "Kolkata Metropolitan Development Authority", True, "municipal",
     ["employer", "notices"], "O1a", "B", "active",
     "https://kmda.wb.gov.in/", [], "COOL", "nic", None, None,
     "Hires engineers, architects and planners."),

    ("hda.gov.in", "Haldia Development Authority", False, "municipal",
     ["employer"], "O1a", "C", "active",
     "https://www.hda.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus among state corporations/undertakings; the district table also "
     "names a 'Haldia Dev Authority' for Purba Medinipur. Name derived, marked for "
     "confirmation."),

    ("sudawb.org", "State Urban Development Agency, West Bengal", True, "municipal",
     ["employer", "notices"], "O1b", "A", "active",
     "https://sudawb.org/",
     ["https://sudawb.org/Emp-Notice", "https://sudawb.org/Emp-Archive"],
     "WARM", "custom", None, None,
     "SUDA runs urban employment schemes and advertises contractual posts with a real "
     "notice archive."),

    ("wburbanservices.org", "Urban Development & Municipal Affairs Department portal", True, "municipal",
     ["notices"], "O1b", "C", "active",
     "https://wburbanservices.org/", [], "COOL", "custom", None, None,
     "The corpus names it as the UD&MA department portal beside udma.wb.gov.in."),

    ("udma.wb.gov.in", "Urban Development & Municipal Affairs Department", True, "municipal",
     ["notices"], "O1a", "B", "active",
     "https://udma.wb.gov.in/public/recruitment",
     ["https://udma.wb.gov.in/public/recruitment",
      "https://udma.wb.gov.in/Main/urban_local_bodies"],
     "WARM", "nic", None, None,
     "Municipal Engineers, Clerks and Town Planners; the parent department of the "
     "Municipal Service Commission."),

    ("ulbhrms.wb.gov.in", "Urban Local Bodies HRMS portal", True, "municipal",
     ["employer"], "O1a", "C", "active",
     "https://ulbhrms.wb.gov.in/", [], "COOL", "nic", None, None,
     "The salary and HR portal for urban local bodies. Not a vacancy feed, but it "
     "confirms which body employs whom."),

    # ---------------------------------------------------------------- panchayat
    ("anandadhara.wb.gov.in", "Anandadhara — West Bengal State Rural Livelihoods Mission", True, "panchayat",
     ["employer", "notices"], "O1a", "B", "active",
     "https://anandadhara.wb.gov.in/", [], "COOL", "nic", None, None,
     "WBSRLM, the rural livelihoods mission. Block-level contractual posts appear here."),

    ("srlmmis.in", "State Rural Livelihoods Mission MIS", False, "panchayat",
     ["employer"], "O1b", "C", "unverified",
     "https://www.srlmmis.in/", [], "none", "custom", None, None,
     "Listed by the corpus by domain only. The expansion is derived and the site is "
     "marked unverified."),

    ("sundarbanaffairswb.in", "Sundarban Affairs Department", False, "departments",
     ["notices"], "O1b", "C", "active",
     "https://www.sundarbanaffairswb.in/", [], "COOL", "custom", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    # --------------------------------------------------------------------- PSU
    ("wbswc.in", "West Bengal State Warehousing Corporation", True, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://wbswc.in/", [], "COOL", "custom", None, None,
     "The corporation's own host, named beside warehousingwb.com."),

    ("warehousingwb.com", "West Bengal State Warehousing Corporation (site)", True, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://warehousingwb.com/vacancy/",
     ["https://warehousingwb.com/vacancy/",
      "https://warehousingwb.com/documents/job-opportunities/"],
     "COOL", "custom", None, None,
     "Carries a real vacancy page and a job-opportunities document library."),

    ("wbfdc.com", "West Bengal Forest Development Corporation Ltd", True, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://www.wbfdc.com/", [], "COOL", "custom", None, None,
     "Forest development corporation."),

    ("wbfdc.net", "West Bengal Forest Development Corporation Ltd (alternate domain)", True, "psu",
     ["employer"], "O1b", "C", "unverified",
     "https://wbfdc.net/", [], "none", "custom", None, None,
     "Second host named by the same corpus row. Kept distinct; unverified."),

    ("wbhidcoltd.com", "West Bengal Housing Infrastructure Development Corporation (HIDCO)", True, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://www.wbhidcoltd.com/", [], "COOL", "custom", None, None,
     "HIDCO, the New Town development corporation."),

    ("wbidc.com", "West Bengal Industrial Development Corporation", False, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://www.wbidc.com/home/recruitment",
     ["https://www.wbidc.com/home/recruitment"],
     "COOL", "custom", None, None,
     "Has a dedicated recruitment page. Name derived from the domain and the corpus's "
     "corporation list."),

    ("wbsidcl.in", "West Bengal Small Industries Development Corporation", False, "psu",
     ["employer", "notices"], "O1b", "C", "active",
     "https://www.wbsidcl.in/",
     ["https://www.wbsidcl.in/index.php/others/downloads/notice-circular"],
     "COOL", "custom", None, None,
     "Name derived from the domain; the corpus gives the notice-circular path."),

    ("wbtidcl.com", "West Bengal Transport Infrastructure Development Corporation", True, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://wbtidcl.com/careers/", ["https://wbtidcl.com/careers/"],
     "COOL", "custom", None, None,
     "Transport infrastructure corporation, with a careers page."),

    ("wbmdfc.org", "West Bengal Minorities Development & Finance Corporation", False, "psu",
     ["employer"], "O1b", "C", "active",
     "https://www.wbmdfc.org/", [], "COOL", "custom", None, None,
     "Listed in the corpus among corporations. Name derived and marked for confirmation."),

    ("wbtdcc.org", "West Bengal Tribal Development Co-operative Corporation Ltd", True, "psu",
     ["employer"], "O1b", "C", "active",
     "https://wbtdcc.org/", [], "COOL", "custom", None, None,
     "Tribal development co-operative corporation."),

    ("wbcadb.com", "West Bengal Co-operative Agriculture & Rural Development Bank", True, "psu",
     ["employer"], "O1b", "C", "active",
     "https://wbcadb.com/", [], "COOL", "custom", None, None,
     "Co-operative agriculture and rural development bank."),

    ("wbstcb.bank.in", "West Bengal State Co-operative Bank Ltd", True, "psu",
     ["employer", "notices"], "O1b", "C", "active",
     "https://wbstcb.bank.in/", [], "COOL", "custom", None, None,
     "The state co-operative bank. Banking recruitment runs on its own cycle."),

    ("wbsfdcltd.com", "West Bengal State Food & Dairy Development Corporation", False, "psu",
     ["employer", "notices"], "O1b", "C", "active",
     "https://wbsfdcltd.com/recruitments", ["https://wbsfdcltd.com/recruitments"],
     "COOL", "custom", None, None,
     "The corpus gives only the domain and a /recruitments path. Name derived, marked for "
     "confirmation."),

    ("wbllroa.in", "West Bengal land and land reforms host named by the corpus", False, "other",
     ["notices"], "O1b", "C", "unverified",
     "https://wbllroa.in/", [], "none", "custom", None, None,
     "The corpus lists this host with no name and no description. It is kept so nothing "
     "is dropped, and it is marked unverified and for owner confirmation."),

    ("shg.wbscl.in", "Self-Help Group / Swanirbhar (WBSCL)", True, "psu",
     ["employer"], "O1b", "C", "active",
     "https://shg.wbscl.in/", [], "COOL", "custom", None, None,
     "The corpus files it under the self-help-group and Swanirbhar programme."),

    # ------------------------------------------------------------------- Webel
    ("webel.in", "Webel — West Bengal Electronics Industry Development Corporation", True, "psu",
     ["employer", "notices"], "O1b", "C", "active",
     "https://webel.in/", [], "COOL", "custom", None, None,
     "IT and technology staff for government projects."),

    ("webel-india.com", "Webel (alternate domain)", False, "psu",
     ["employer"], "O1b", "C", "active",
     "https://webel-india.com/", [], "COOL", "custom", None, None,
     "Second Webel host, listed among state corporations in the corpus."),

    ("webeltechnology.co.in", "Webel Technology Ltd (career menu site)", True, "psu",
     ["employer", "notices"], "O1b", "C", "active",
     "https://webeltechnology.co.in/", [], "COOL", "custom", None, None,
     "The corpus calls it Webel Technology's old/current career menu site."),

    ("wtl.co.in", "Webel Technology Ltd", True, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://www.wtl.co.in/", [], "COOL", "custom", None, None,
     "Hires IT personnel, data entry operators and support staff for state projects."),

    ("wsmscsl.com", "Webel Support / manpower support portal", True, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://wsmscsl.com/", [], "COOL", "custom", None, None,
     "The manpower and support arm cited beside WTL in the corpus."),

    # ----------------------------------------------------------------- transport
    ("nbstc.in", "North Bengal State Transport Corporation", True, "transport",
     ["employer", "notices"], "O1b", "C", "active",
     "https://nbstc.in/", [], "COOL", "custom", None, None,
     "North Bengal's state transport corporation."),

    ("sbstconline.co.in", "South Bengal State Transport Corporation", True, "transport",
     ["employer", "notices"], "O1b", "C", "active",
     "https://sbstconline.co.in/", [], "COOL", "custom", None, None,
     "South Bengal's state transport corporation."),

    ("calcuttatramways.com", "Calcutta Tramways Company", True, "transport",
     ["employer", "notices"], "O1b", "B", "active",
     "https://www.calcuttatramways.com/career/",
     ["https://www.calcuttatramways.com/career/"],
     "COOL", "custom", None, None,
     "The corpus gives CTC and WBTC together; both are kept, with the careers path."),

    ("wbtc.co.in", "West Bengal Transport Corporation", True, "transport",
     ["employer", "notices"], "O1b", "C", "active",
     "https://wbtc.co.in/", [], "COOL", "custom", None, None,
     "West Bengal Transport Corporation."),

    ("wbtconline.in", "West Bengal Transport Corporation (online portal)", False, "transport",
     ["employer"], "O1b", "C", "active",
     "https://www.wbtconline.in/", [], "COOL", "custom", None, None,
     "Second transport host named by the corpus. Expansion derived."),

    ("wbtdcl.com", "West Bengal Tourism Development Corporation Ltd", True, "transport",
     ["employer", "notices"], "O1b", "B", "active",
     "https://www.wbtdcl.com/", [], "COOL", "custom", None, None,
     "Tourism development corporation."),

    ("wbtdcl.wbtourismgov.in", "West Bengal Tourism Development Corporation (tourism domain)", False, "transport",
     ["employer"], "O1a", "C", "active",
     "https://wbtdcl.wbtourismgov.in/", [], "COOL", "nic", None, None,
     "A second WBTDCL host inside the tourism department's domain."),

    # --------------------------------------------------------------------- power
    ("wbsedcl.in", "West Bengal State Electricity Distribution Company Ltd", True, "power",
     ["employer", "notices"], "O1b", "A", "active",
     "https://www.wbsedcl.in/",
     ["https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html"],
     "WARM", "custom", None, None,
     "Office Executives and Junior Engineers. One of the largest non-government recruiters "
     "in the state."),

    ("wbsetcl.in", "West Bengal State Electricity Transmission Company Ltd", True, "power",
     ["employer", "notices"], "O1b", "A", "active",
     "https://www.wbsetcl.in/",
     ["https://www.wbsetcl.in/career.php"],
     "WARM", "custom", None, None,
     "Transmission company recruitment."),

    ("wbpdcl.co.in", "West Bengal Power Development Corporation Ltd", True, "power",
     ["employer", "notices"], "O1b", "A", "active",
     "https://wbpdcl.co.in/careers",
     ["https://wbpdcl.co.in/careers"],
     "WARM", "custom", None, None,
     "Generation company; publishes career notifications and results."),

    ("dpl.net.in", "Durgapur Projects Ltd", False, "power",
     ["employer"], "O1b", "C", "active",
     "https://dpl.net.in/", [], "COOL", "custom", None, None,
     "Listed by the corpus among state corporations/undertakings. Name derived from the "
     "domain and marked for owner confirmation."),

    ("power.wb.gov.in", "Power Department", True, "power",
     ["notices"], "O1a", "C", "active",
     "https://power.wb.gov.in/recruitment/",
     ["https://power.wb.gov.in/recruitment/"],
     "COOL", "nic", None, None,
     "The department page that aggregates power-sector recruitment across the three "
     "companies above."),

    # ------------------------------------------------------------------- excise
    ("excise.wb.gov.in", "State Excise Directorate", True, "departments",
     ["notices"], "O1a", "C", "active",
     "https://excise.wb.gov.in/", [], "COOL", "nic", None, None,
     "Excise constable posts run through WBPRB; the directorate publishes the notices."),

    # ---------------------------------------------------------- psc application
    ("pscwbapplication.in", "WBPSC online application portal", True, "commissions",
     ["apply"], "O1b", "B", "active",
     "https://pscwbapplication.in/", ["https://pscwbapplication.in/"],
     "none", "custom", None, None,
     "Where WBPSC applications are actually submitted. Named in the corpus as the "
     "commission's own application route."),

    ("wbcsconline.in", "WBCSC online application portal", True, "education",
     ["apply", "notices"], "O1b", "A", "active",
     "https://www.wbcsconline.in/Candidate/Index.aspx",
     ["https://www.wbcsconline.in/Candidate/Index.aspx"],
     "WARM", "custom", None, None,
     "The College Service Commission's candidate portal."),

    # -------------------------------------------------------- unexplained hosts
    ("nres.wb.gov.in", "Name not stated in the corpus (nres.wb.gov.in)", False, "other",
     ["notices"], "O1a", "C", "unverified",
     "https://nres.wb.gov.in/", [], "none", "nic", None, None,
     "The corpus lists this government host and never explains it. Shown so nothing is "
     "dropped; flagged for owner confirmation and never auto-published from."),

    ("par.wb.gov.in", "Name not stated in the corpus (par.wb.gov.in)", False, "other",
     ["notices"], "O1a", "B", "unverified",
     "https://par.wb.gov.in/", [], "none", "nic", None, None,
     "Named twice without explanation. Same handling as nres.wb.gov.in."),

    ("peir.wb.gov.in", "Name not stated in the corpus (peir.wb.gov.in)", False, "other",
     ["notices"], "O1a", "C", "unverified",
     "https://peir.wb.gov.in/", [], "none", "nic", None, None,
     "Named once without explanation. Same handling as nres.wb.gov.in."),

    ("icad.wb.gov.in", "Name not stated in the corpus (icad.wb.gov.in)", False, "other",
     ["notices"], "O1a", "C", "unverified",
     "https://icad.wb.gov.in/", [], "none", "nic", None, None,
     "Named once without explanation. Same handling as nres.wb.gov.in."),

    ("meels.wb.gov.in", "Name not stated in the corpus (meels.wb.gov.in)", False, "other",
     ["notices"], "O1a", "C", "unverified",
     "https://meels.wb.gov.in/", [], "none", "nic", None, None,
     "Named once without explanation. Same handling as nres.wb.gov.in."),

    ("wbpad.gov.in", "Name not stated in the corpus (wbpad.gov.in)", False, "other",
     ["notices"], "O1a", "C", "unverified",
     "https://wbpad.gov.in/", [], "none", "nic", None, None,
     "Named once without explanation. Same handling as nres.wb.gov.in."),

    ("wbpspm.gov.in", "Name not stated in the corpus (wbpspm.gov.in)", False, "other",
     ["notices"], "O1a", "C", "unverified",
     "https://www.wbpspm.gov.in/", [], "none", "nic", None, None,
     "Named once without explanation. Same handling as nres.wb.gov.in."),

    ("wbfpih.gov.in", "Name not stated in the corpus (wbfpih.gov.in)", False, "other",
     ["notices"], "O1a", "C", "unverified",
     "https://www.wbfpih.gov.in/", [], "none", "nic", None, None,
     "Named once without explanation. Same handling as nres.wb.gov.in."),

    ("dstbt.bangla.gov.in", "Name not stated in the corpus (dstbt.bangla.gov.in)", False, "other",
     ["notices"], "O1a", "B", "unverified",
     "https://dstbt.bangla.gov.in/", ["https://dstbt.bangla.gov.in/st_coun.php"],
     "none", "nic", None, None,
     "Named twice, with a page path but no description. Same handling as nres.wb.gov.in."),

    ("wbldc.in", "Name not stated in the corpus (wbldc.in)", False, "other",
     ["employer"], "O1b", "C", "unverified",
     "https://wbldc.in/employment-initiatives/",
     ["https://wbldc.in/employment-initiatives/"],
     "none", "custom", None, None,
     "The corpus gives the domain and an employment-initiatives path but no name. "
     "Same handling as nres.wb.gov.in."),

    ("msme.gov.in", "Ministry of Micro, Small and Medium Enterprises, Government of India", False, "other",
     ["notices"], "O1a", "C", "active",
     "https://msme.gov.in/", [], "COOL", "nic", None, None,
     "A central ministry, not a West Bengal body. The corpus lists it, so it is listed "
     "here, but it never appears in a West Bengal A-Z result without a filter."),

    ("chc.formflix.org", "Unexplained host named once in the corpus", False, "other",
     ["notices"], "X", "C", "unverified",
     None, [], "none", "custom", None, None,
     "Named once, inside a bracket, with no name and no description, on a non-government "
     "domain. It is listed so the corpus is not silently pruned, and it is marked as the "
     "least trustworthy row in the entire universe."),

    ("wcdsw.wb.gov.in", "Women & Child Development & Social Welfare recruitment notices", True, "departments",
     ["notices", "employer"], "O1a", "C", "active",
     "https://wcdsw.wb.gov.in/notice/recruitment_notice",
     ["https://wcdsw.wb.gov.in/notice/recruitment_notice"],
     "WARM", "nic", None, None,
     "A dedicated recruitment-notice page, which is why it is watched rather than its "
     "dashboards."),

    ("banglarbhumi.gov.in", "Banglarbhumi — land records portal", True, "departments",
     ["notices"], "O1a", "B", "active",
     "https://banglarbhumi.gov.in/", [], "COOL", "nic", None, None,
     "Land records and mutation. The corpus files it under WB e-Governance; departmental "
     "and district land-office posts surface around it."),

    ("wbwridd.gov.in", "Water Resources Investigation & Development Department", False, "departments",
     ["notices"], "O1a", "B", "active",
     "https://www.wbwridd.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("forest.wb.gov.in", "Forest Department (department domain)", True, "departments",
     ["notices"], "O1a", "B", "active",
     "https://forest.wb.gov.in/", [], "COOL", "nic", None, None,
     "A second Forest Department host. Both it and westbengalforest.gov.in are named by "
     "the corpus, so both are kept rather than merged."),

    ("wbhousingboard.in", "West Bengal Housing Board", True, "psu",
     ["employer", "notices"], "O1b", "B", "active",
     "https://www.wbhousingboard.in/",
     ["https://www.wbhousingboard.in/home/notice_circular_order"],
     "COOL", "custom", None, None,
     "The housing board's notice and circular page."),

    ("wbmsc.gov.in", "West Bengal Medical Services Corporation Ltd", True, "health",
     ["employer", "notices"], "O1a", "B", "active",
     "https://wbmsc.gov.in/", [], "COOL", "nic", None, None,
     "NOT the Madrasah Service Commission. WBMSC Ltd procures for the health department "
     "and hires on its own account. The UI must print the full name for both bodies."),

    ("wbmsclrecruitment.in", "West Bengal Medical Services Corporation Ltd — recruitment", True, "health",
     ["employer", "notices"], "O1b", "C", "active",
     "https://wbmsclrecruitment.in/", ["https://wbmsclrecruitment.in/"],
     "COOL", "custom", None, None,
     "The Medical Services Corporation's dedicated recruitment host."),
]
