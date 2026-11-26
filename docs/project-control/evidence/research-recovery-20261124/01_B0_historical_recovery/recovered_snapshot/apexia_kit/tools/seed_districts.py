#!/usr/bin/env python3
"""
APEXIA · seed_districts.py — curated authority rows, BATCHES 3-4 of 9.

Twenty-three districts. The recruitment path in the third column is copied
verbatim from the corpus table in Test_recruitment__A.txt (PART 9), which is the
only place in the corpus that states these paths. That table gives 23 recruitment
pages, not 36: 21 use /notice_category/recruitment/, North 24 Parganas uses
/notice/recruitment, South 24 Parganas uses /recruitment.

Schema identical to seed_commission.py.
"""

DISTRICTS = [
    ("alipurduar.gov.in", "Alipurduar district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://alipurduar.gov.in/", ["https://alipurduar.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, CMOH and district court posts."),

    ("bankura.gov.in", "Bankura district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://bankura.gov.in/", ["https://bankura.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, CMOH and district court posts."),

    ("birbhum.gov.in", "Birbhum district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://birbhum.gov.in/", ["https://birbhum.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, Zilla Parishad and ICDS posts."),

    ("coochbehar.gov.in", "Cooch Behar district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://coochbehar.gov.in/", ["https://coochbehar.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, NHM and district court posts."),

    ("coochbeharwb.in", "Cooch Behar ICDS recruitment site", True, "districts",
     ["employer", "notices"], "O2", "C", "temp",
     "https://coochbeharwb.in/", [],
     "none", "custom", None, None,
     "The corpus records that Cooch Behar ICDS notices have directed candidates to this "
     "non-government domain. Temporary recruitment site: shown only when a notice names it."),

    ("ddinajpur.nic.in", "Dakshin Dinajpur district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://ddinajpur.nic.in/", ["https://ddinajpur.nic.in/notice_category/recruitment/"],
     "WARM", "nic", None, None,
     "District magistrate, CMOH and ICDS posts. This district's recruitment page is on the "
     "NIC domain, not on dakshindinajpur.gov.in."),

    ("dakshindinajpur.gov.in", "Dakshin Dinajpur district (alternate domain)", False, "districts",
     ["notices"], "O1a", "C", "active",
     "https://dakshindinajpur.gov.in/", [],
     "COOL", "nic", None, None,
     "Second district domain named by one corpus file while another gives ddinajpur.nic.in "
     "as the recruitment host. Both are shown; the .nic.in one is flagged as the "
     "recruitment page."),

    ("darjeeling.gov.in", "Darjeeling district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://darjeeling.gov.in/", ["https://darjeeling.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, Gorkhaland Territorial Administration and CMOH posts."),

    ("hooghly.nic.in", "Hooghly district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://hooghly.nic.in/", ["https://hooghly.nic.in/notice_category/recruitment/"],
     "WARM", "nic", None, None,
     "District magistrate, ICDS and CMOH posts. The corpus gives this .nic.in host as the "
     "district's recruitment page."),

    ("hooghly.gov.in", "Hooghly district (alternate domain)", False, "districts",
     ["notices"], "O1a", "C", "active",
     "https://hooghly.gov.in/", [],
     "COOL", "s3waas", None, None,
     "Second Hooghly domain named by one file. Kept visible; the .nic.in host is the one "
     "the corpus marks as the recruitment page."),

    ("howrah.gov.in", "Howrah district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://howrah.gov.in/", ["https://howrah.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate posts, plus Howrah Municipal Corporation via myhmc.in."),

    ("jalpaiguri.gov.in", "Jalpaiguri district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://jalpaiguri.gov.in/", ["https://jalpaiguri.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate and district court posts."),

    ("jhargram.gov.in", "Jhargram district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://jhargram.gov.in/", ["https://jhargram.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate and NHM posts."),

    ("kalimpong.gov.in", "Kalimpong district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://kalimpong.gov.in/", ["https://kalimpong.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate and district health posts."),

    ("kolkatacollectorate.wb.gov.in", "Kolkata Collectorate", True, "districts",
     ["employer", "notices"], "O1a", "B", "active",
     "https://kolkatacollectorate.wb.gov.in/", [],
     "WARM", "nic", None, None,
     "The corpus records its recruitment notices under Home > Notices rather than a "
     "dedicated recruitment path, so the watchdog must read the notices list."),

    ("kolkata.gov.in", "Kolkata district", True, "districts",
     ["notices"], "O1a", "B", "active",
     "https://kolkata.gov.in/", [],
     "COOL", "nic", None, None,
     "District site for Kolkata. Kolkata Municipal Corporation is kmcgov.in."),

    ("malda.gov.in", "Malda district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://malda.gov.in/", ["https://malda.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, CMOH and district court posts."),

    ("murshidabad.gov.in", "Murshidabad district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://murshidabad.gov.in/", ["https://murshidabad.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, ICDS and district health posts."),

    ("nadia.gov.in", "Nadia district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://nadia.gov.in/", ["https://nadia.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, CMOH and ICDS posts."),

    ("north24parganas.gov.in", "North 24 Parganas district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://north24parganas.gov.in/", ["https://north24parganas.gov.in/notice/recruitment"],
     "WARM", "s3waas", None, None,
     "District magistrate, Zilla Parishad and NHM posts. One of the two districts whose "
     "recruitment path differs from the common pattern."),

    ("north24parganashealth.org", "North 24 Parganas district health recruitment site", False, "health",
     ["employer", "notices"], "O2", "C", "temp",
     "https://north24parganashealth.org/", [],
     "none", "custom", None, None,
     "Named once, beside s24pgs.in, as a district health recruitment site. Non-government "
     "domain: shown only when a notice names it."),

    ("paschimbardhaman.gov.in", "Paschim Bardhaman district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://paschimbardhaman.gov.in/", ["https://paschimbardhaman.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate posts, plus Asansol and Durgapur municipal corporations."),

    ("paschimmedinipur.gov.in", "Paschim Medinipur district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://paschimmedinipur.gov.in/", ["https://paschimmedinipur.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, CMOH and district court posts."),

    ("purbabardhaman.nic.in", "Purba Bardhaman district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://purbabardhaman.nic.in/", ["https://purbabardhaman.nic.in/notice_category/recruitment/"],
     "WARM", "nic", None, None,
     "District magistrate, CMOH and ICDS posts. The corpus gives this .nic.in host as the "
     "district's recruitment page."),

    ("purbabardhaman.gov.in", "Purba Bardhaman district (alternate domain)", False, "districts",
     ["notices"], "O1a", "C", "active",
     "https://purbabardhaman.gov.in/", [],
     "COOL", "s3waas", None, None,
     "Second Purba Bardhaman domain named by one file. Kept; the .nic.in host is the "
     "recruitment page."),

    ("purbamedinipur.gov.in", "Purba Medinipur district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://purbamedinipur.gov.in/", ["https://purbamedinipur.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate posts and Haldia Development Authority."),

    ("purulia.gov.in", "Purulia district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://purulia.gov.in/", ["https://purulia.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, CMOH and Zilla Parishad posts."),

    ("s24pgs.gov.in", "South 24 Parganas district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://s24pgs.gov.in/", ["https://s24pgs.gov.in/recruitment"],
     "WARM", "s3waas", None, None,
     "District magistrate, NHM and district court posts. The second district whose "
     "recruitment path differs from the common pattern."),

    ("s24pgs.in", "South 24 Parganas alternate recruitment site", False, "districts",
     ["employer", "notices"], "O2", "C", "temp",
     "https://s24pgs.in/", [],
     "none", "custom", None, None,
     "Named once beside north24parganashealth.org. Non-government domain: shown only when "
     "an official notice names it."),

    ("uttardinajpur.gov.in", "Uttar Dinajpur district", True, "districts",
     ["employer", "notices"], "O1a", "A", "active",
     "https://uttardinajpur.gov.in/", ["https://uttardinajpur.gov.in/notice_category/recruitment/"],
     "WARM", "s3waas", None, None,
     "District magistrate, CMOH and ICDS posts."),

    ("westbengal.s3waas.gov.in", "West Bengal district portal (S3WaaS)", True, "master",
     ["master"], "O1a", "B", "active",
     "https://westbengal.s3waas.gov.in/", [],
     "COLD", "s3waas", None, None,
     "The state's district-portal index. Its job is discovery: when a district changes its "
     "domain, this portal is how the watchdog notices."),
]
