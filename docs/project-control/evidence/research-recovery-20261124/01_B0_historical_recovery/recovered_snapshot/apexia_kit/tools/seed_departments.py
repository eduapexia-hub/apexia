#!/usr/bin/env python3
"""
APEXIA · seed_departments.py — curated authority rows, BATCHES 5-6 of 9.

Departments of the Government of West Bengal, plus the women & child / ICDS family
and the health department portals.

IMPORTANT HONESTY POINT
The corpus lists most of these as a bare ```text``` block of URLs (Nice §7 and §8)
without a name. For those, nameVerified=False and the name is an expansion of the
domain, which is what the note says. Where the corpus states the name in a table
cell, nameVerified=True. Where the domain is opaque, the row says so plainly
instead of inventing a body.
"""
from __future__ import annotations

DEPARTMENTS = [
    ("wb.gov.in", "Government of West Bengal — state portal", True, "master",
     ["master", "notices"], "O1a", "A", "active",
     "https://wb.gov.in/",
     ["https://wb.gov.in/government-directories.aspx",
      "https://wb.gov.in/documents-notification.aspx"],
     "COLD", "nic", None, None,
     "The state portal and the two pages worth watching: the all-government-sites "
     "directory and the notifications page."),

    ("igod.gov.in", "National Integrated Government Online Directory — West Bengal", True, "master",
     ["master"], "O1a", "A", "active",
     "https://igod.gov.in/sg/WB/categories", [], "COLD", "nic", None, None,
     "The Government of India directory of West Bengal bodies. Used to confirm that a "
     "body is real and to find its authentic domain."),

    ("silpasathi.wb.gov.in", "Silpa Sathi — state single-window portal", True, "master",
     ["master"], "O1a", "C", "active",
     "https://silpasathi.wb.gov.in/", [], "COLD", "nic", None, None,
     "The corpus names it as one of the routes into the department list."),

    ("wbxpress.com", "WBXpress — West Bengal government news portal", True, "other",
     ["master"], "X", "C", "active",
     "https://wbxpress.com/", [], "none", "custom", None, None,
     "A non-government news site that the corpus uses as a route to department "
     "notification PDFs. Useful as a wire, never as an authority: it can corroborate, "
     "it can never publish a vacancy on its own."),

    ("wbtenders.gov.in", "West Bengal eProcurement (tenders) portal", True, "master",
     ["master"], "O1a", "C", "active",
     "https://wbtenders.gov.in/", [], "COOL", "nic", None, None,
     "Tender notices, not staff vacancies. Kept because the corpus lists it and because "
     "some contractual engagements are advertised there."),

    ("employmentbankwb.gov.in", "Employment Bank, West Bengal", True, "departments",
     ["employer", "notices"], "O1a", "A", "active",
     "https://www.employmentbankwb.gov.in/",
     ["https://employmentbankwb.gov.in/view_advertisement.php"],
     "WARM", "custom", None, None,
     "The state's own job portal under the Labour Department, including Yuvasree "
     "placements. Its advertisement page is a real vacancy feed."),

    ("agrimarketing.wb.gov.in", "Agricultural Marketing Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://agrimarketing.wb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a department URL. Name expanded from the domain."),

    ("wbagrimarketingboard.gov.in", "West Bengal Agricultural Marketing Board", False, "departments",
     ["employer"], "O1a", "C", "active",
     "https://wbagrimarketingboard.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("ard.wb.gov.in", "Animal Resources Development Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://ard.wb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("anagrasarkalyan.gov.in", "Backward Classes Welfare Department", True, "departments",
     ["notices", "employer"], "O1a", "B", "active",
     "https://anagrasarkalyan.gov.in/", [], "COOL", "nic", None, None,
     "Carries ad-hoc and contractual notices for the department."),

    ("adibasikalyan.gov.in", "Adibasi Kalyan (tribal welfare) portal", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://adibasikalyan.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL only. The name is expanded from the Bengali domain "
     "name and is marked for owner confirmation."),

    ("wbconsumers.gov.in", "Consumer Affairs Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://wbconsumers.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("cooperation.wb.gov.in", "Co-operation Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://cooperation.wb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("wbcorrectionalservices.gov.in", "Directorate of Correctional Services (Prisons)", True, "departments",
     ["employer", "notices"], "O1a", "B", "active",
     "https://wbcorrectionalservices.gov.in/", [], "COOL", "nic", None, None,
     "Prisons and correctional administration. Warder posts usually run through WBPRB, "
     "but the directorate advertises its own civilian posts."),

    ("wbdmd.gov.in", "Civil Defence, West Bengal (Disaster Management Department)", True, "departments",
     ["notices"], "O1a", "B", "active",
     "https://wbdmd.gov.in/", [], "COOL", "nic", None, None,
     "Civil Defence recruitment and departmental notices."),

    ("finance.wb.gov.in", "Finance Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://finance.wb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("wbfes.gov.in", "West Bengal Fire & Emergency Services", True, "departments",
     ["employer", "notices"], "O1a", "B", "active",
     "https://wbfes.gov.in/", [], "COOL", "nic", None, None,
     "Fire-service recruitment often runs through WBPRB or PSC; the department publishes "
     "the notices and the physical standards."),

    ("wbfisheries.wb.gov.in", "Department of Fisheries", True, "departments",
     ["notices"], "O1a", "B", "active",
     "https://wbfisheries.wb.gov.in/", [], "COOL", "nic", None, None,
     "Departmental and field-staff vacancies."),

    ("food.wb.gov.in", "Food & Supplies Department", True, "departments",
     ["notices"], "O1a", "B", "active",
     "https://food.wb.gov.in/fsr/home.aspx", [], "WARM", "custom", None, None,
     "Its Sub-Inspector of Food posts are recruited through WBPSC; the department site "
     "carries the notices and the ration-dealer material."),

    ("westbengalforest.gov.in", "Forest Department, West Bengal", True, "departments",
     ["notices"], "O1a", "B", "active",
     "https://www.westbengalforest.gov.in/", [], "COOL", "nic", None, None,
     "Forest-guard and Beat Officer recruitment notices."),

    ("home.wb.gov.in", "Home Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://home.wb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("housing.wb.gov.in", "Housing Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://housing.wb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("rhe.wb.gov.in", "Housing Department (RHE wing)", True, "departments",
     ["notices"], "O1a", "C", "active",
     "https://rhe.wb.gov.in/", [], "COOL", "nic", None, None,
     "The corpus lists it under Housing Department, WB. Kept as a separate row because it "
     "is a separate host."),

    ("wbindustries.gov.in", "Industries Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://wbindustries.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("itewb.gov.in", "Department of Information Technology and Electronics", False, "departments",
     ["notices"], "O1a", "B", "active",
     "https://www.itewb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("wbiwd.gov.in", "Irrigation & Waterways Department", True, "departments",
     ["notices"], "O1a", "B", "active",
     "https://www.wbiwd.gov.in/", [], "COOL", "nic", None, None,
     "Junior Engineer and field posts."),

    ("wbiwd.magicoweb.com", "Irrigation & Waterways Department recruitment rules (vendor host)", False, "departments",
     ["notices"], "O2", "C", "unverified",
     "https://wbiwd.magicoweb.com/Recruitment_Rules", [], "none", "custom", None, None,
     "A vendor-hosted copy of the department's recruitment rules, named in the corpus. "
     "Treated as O2: informative, never an authority."),

    ("wblabour.gov.in", "Labour Department", True, "departments",
     ["notices"], "O1a", "C", "active",
     "https://www.wblabour.gov.in/", [], "COOL", "nic", None, None,
     "Parent department of the Employment Bank."),

    ("labour.wb.gov.in", "Labour Department (alternate domain)", True, "departments",
     ["notices"], "O1a", "C", "active",
     "https://labour.wb.gov.in/", [], "COOL", "nic", None, None,
     "Second Labour host named by the corpus. Both are kept; neither is merged away."),

    ("law.wb.gov.in", "Law Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://law.wb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("wbminorityaffairs.in", "Minority Affairs and Madrasah Education Department", False, "departments",
     ["notices"], "O1b", "C", "active",
     "https://www.wbminorityaffairs.in/", [], "COOL", "custom", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("wbnorthbengaldev.gov.in", "North Bengal Development Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://wbnorthbengaldev.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("prd.wb.gov.in", "Panchayats & Rural Development Department", True, "panchayat",
     ["notices", "employer"], "O1a", "A", "active",
     "https://prd.wb.gov.in/", [], "WARM", "nic", None, None,
     "Parent department of the Panchayat Recruitment Management System. Gram Panchayat, "
     "Panchayat Samiti and Zilla Parishad posts."),

    ("wbprd.gov.in", "Panchayats & Rural Development Department (alternate domain)", True, "panchayat",
     ["notices"], "O1a", "B", "active",
     "https://wbprd.gov.in/", [], "COOL", "nic", None, None,
     "A second P&RD host named by the corpus."),

    ("wbprd.wb.gov.in", "Panchayats & Rural Development Department (older site)", True, "panchayat",
     ["notices"], "O1a", "B", "active",
     "https://wbprd.wb.gov.in/Recruitment", ["https://wbprd.wb.gov.in/Recruitment"],
     "COOL", "nic", None, None,
     "The corpus calls it the old/alternate site and gives it a /Recruitment path."),

    ("wbcdwdsw.gov.in", "Women and Child Development & Social Welfare Department", True, "departments",
     ["notices", "employer"], "O1a", "B", "active",
     "https://www.wbcdwdsw.gov.in/", [], "COOL", "nic", None, None,
     "ICDS, Anganwadi supervisors and welfare officers."),

    ("icdswbportal.org", "Directorate of ICDS, West Bengal", True, "departments",
     ["employer", "notices"], "O1b", "B", "active",
     "https://icdswbportal.org/", [], "WARM", "custom", None, None,
     "The ICDS directorate portal. Anganwadi Worker and Helper recruitment is district-"
     "level, so watch this together with the district pages."),

    ("icdspsbdn.in", "Paschim Bardhaman ICDS recruitment site", True, "departments",
     ["employer", "notices"], "O2", "B", "temp",
     "https://icdspsbdn.in/", [], "none", "custom", None, None,
     "The corpus records that Paschim Bardhaman ICDS notices have used this non-government "
     "domain. Temporary: shown only when the district notice names it."),

    ("icdsrecruitmentpsbdn.in", "Paschim Bardhaman ICDS recruitment site (second host)", False, "departments",
     ["employer", "notices"], "O2", "C", "temp",
     "https://icdsrecruitmentpsbdn.in/", [], "none", "custom", None, None,
     "A second Paschim Bardhaman ICDS host named by the same file. Kept distinct so that "
     "neither is lost."),

    ("wbhealth.gov.in", "Department of Health & Family Welfare", True, "health",
     ["notices", "employer"], "O1a", "A", "active",
     "https://www.wbhealth.gov.in/",
     ["https://www.wbhealth.gov.in/Inner/RecruitmentsDetails"],
     "HOT", "nic", None, None,
     "The department's own recruitment list, which sits beside the Health Recruitment "
     "Board. Not every department post goes through the board."),

    ("hr.wbhealth.gov.in", "Health Department online application portal", True, "health",
     ["apply", "notices"], "O1a", "A", "active",
     "https://hr.wbhealth.gov.in/", ["https://hr.wbhealth.gov.in/Posts"],
     "WARM", "custom", None, None,
     "Lists live application windows for district and scheme posts and takes the "
     "applications."),

    ("wbsapcs.wbhealth.gov.in", "West Bengal State AIDS Prevention & Control Society", True, "health",
     ["employer"], "O1a", "C", "active",
     "https://wbsapcs.wbhealth.gov.in/", [], "COOL", "nic", None, None,
     "Society post recruitment on the health department's infrastructure."),

    ("chdsw.gov.in", "Child Development and Social Welfare host", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://chdsw.gov.in/", [], "COOL", "nic", None, None,
     "The corpus pairs it with wbcdwdsw.gov.in in a single line. The expansion is not "
     "stated, so the row is marked for owner confirmation."),

    ("tetsd.wb.gov.in", "Technical Education, Training & Skill Development Department", True, "departments",
     ["notices", "employer"], "O1a", "C", "active",
     "https://tetsd.wb.gov.in/",
     ["https://tetsd.wb.gov.in/rojgar_sewa/", "https://tetsd.wb.gov.in/tetsd/"],
     "COOL", "nic", None, None,
     "Rojgar Sewa is the department's own placement programme."),

    ("wbtourism.gov.in", "Tourism Department", True, "departments",
     ["notices"], "O1a", "C", "active",
     "https://www.wbtourism.gov.in/", [], "COOL", "nic", None, None,
     "Departmental vacancies and contracts."),

    ("transport.wb.gov.in", "Transport Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://transport.wb.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("wbphed.gov.in", "Public Health Engineering Department", True, "departments",
     ["notices", "employer"], "O1a", "B", "active",
     "https://www.wbphed.gov.in/", [], "COOL", "nic", None, None,
     "Water supply infrastructure; hires engineers and field staff."),

    ("wbpwd.gov.in", "Public Works Department", False, "departments",
     ["notices", "employer"], "O1a", "C", "active",
     "https://wbpwd.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("wbyouthservices.gov.in", "Youth Services Department", False, "departments",
     ["notices"], "O1a", "C", "active",
     "https://www.wbyouthservices.gov.in/", [], "COOL", "nic", None, None,
     "Listed in the corpus as a URL. Name expanded from the domain."),

    ("wbspmg.wb.gov.in", "State Mission for Clean Ganga, West Bengal", True, "departments",
     ["employer", "notices"], "O1a", "C", "active",
     "https://wbspmg.wb.gov.in/SiteController/content/recruitment",
     ["https://wbspmg.wb.gov.in/SiteController/content/recruitment"],
     "COOL", "nic", None, None,
     "Contractual project posts under the Clean Ganga mission."),

]
