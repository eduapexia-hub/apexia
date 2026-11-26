# P4 — PARSE READINESS: what 'readable now' actually means

Checked **145** hosts that answer from somewhere. A site that answers but
publishes nothing we can find is not readable, whatever the status code said.

| state | hosts |
|---|---:|
| LIST-PARSEABLE | 62 |
| NO-ANSWER-HERE | 46 |
| LIST-NOT-FOUND | 21 |
| NEEDS-BROWSER | 16 |
| **total checked** | **145** |

| family (of the LIST-PARSEABLE ones) | hosts |
|---|---:|
| s3waas | 25 |
| custom-asp-jsp | 14 |
| custom-html | 14 |
| wordpress | 7 |
| nic-portal | 2 |

## Per host

| host | state | family | listing URL | sample items |
|---|---|---|---|--:|
| `hr.wbhealth.gov.in` | LIST-NOT-FOUND | custom-asp-jsp | — | 0 |
| `mscwbonline.applythrunet.co.in` | LIST-NOT-FOUND | custom-html | — | 0 |
| `old.westbengalssc.com` | LIST-NOT-FOUND | custom-asp-jsp | — | 0 |
| `portal.wbme.org` | LIST-NOT-FOUND | nic-portal | — | 0 |
| `portal.wbsec.org` | LIST-NOT-FOUND | nic-portal | — | 0 |
| `s24pgs.in` | LIST-NOT-FOUND | nic-portal | — | 0 |
| `sbstconline.co.in` | LIST-NOT-FOUND | custom-html | — | 0 |
| `srlmmis.in` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wbfdc.net` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wbgdrb.applythrunet.co.in` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wbmdfc.org` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wbmsc.co.in` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wbphed.gov.in` | LIST-NOT-FOUND | nic-portal | — | 0 |
| `wbsapcs.wbhealth.gov.in` | LIST-NOT-FOUND | wordpress | — | 0 |
| `wbtconline.in` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wbtdcl.wbtourismgov.in` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wbtenders.gov.in` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wburbanservices.org` | LIST-NOT-FOUND | custom-html | — | 0 |
| `wbxpress.com` | LIST-NOT-FOUND | wordpress | — | 0 |
| `westbengal.s3waas.gov.in` | LIST-NOT-FOUND | s3waas | — | 0 |
| `westbengalssc.org` | LIST-NOT-FOUND | custom-asp-jsp | — | 0 |
| `alipurduar.gov.in` | LIST-PARSEABLE | s3waas | https://alipurduar.gov.in/notice_category/recruitment/ | 5 |
| `anagrasarkalyan.gov.in` | LIST-PARSEABLE | wordpress | https://anagrasarkalyan.gov.in/side_menu/eyJpdiI6IjRPY0daYldVdUNuTjlaeGhCRGZET0E9PSIsInZhb | 5 |
| `bankura.gov.in` | LIST-PARSEABLE | s3waas | https://bankura.gov.in/notice_category/recruitment/ | 5 |
| `birbhum.gov.in` | LIST-PARSEABLE | s3waas | https://birbhum.gov.in/notice_category/recruitment/ | 5 |
| `bmcwbgov.in` | LIST-PARSEABLE | custom-asp-jsp | https://bmcwbgov.in/index.php/11-hot-news/52-notice | 5 |
| `calcuttatramways.com` | LIST-PARSEABLE | wordpress | https://www.calcuttatramways.com/career/ | 1 |
| `chandernagoremunicipalcorporation.org.in` | LIST-PARSEABLE | custom-asp-jsp | https://chandernagoremunicipalcorporation.org.in/notice.php | 1 |
| `citycivilcourtcalcutta.dcourts.gov.in` | LIST-PARSEABLE | s3waas | https://citycivilcourtcalcutta.dcourts.gov.in/ | 5 |
| `coochbehar.gov.in` | LIST-PARSEABLE | s3waas | https://coochbehar.gov.in/notice_category/recruitment/ | 4 |
| `darjeeling.gov.in` | LIST-PARSEABLE | s3waas | https://darjeeling.gov.in/notice_category/recruitment/ | 5 |
| `ddinajpur.nic.in` | LIST-PARSEABLE | s3waas | https://ddinajpur.nic.in/notice_category/recruitment/ | 5 |
| `dlsasouth24pgns.org` | LIST-PARSEABLE | custom-html | https://dlsasouth24pgns.org/ | 5 |
| `dpl.net.in` | LIST-PARSEABLE | custom-html | https://dpl.net.in/tender-details/eyJpdiI6Im80eDRmY0V3a3ZkQW5jTlJUVEE5ZEE9PSIsInZhbHVlIjoi | 3 |
| `ecourts.gov.in` | LIST-PARSEABLE | nic-portal | https://ecourts.gov.in/ecourts2.0/?p=dist_court/wb | 1 |
| `hooghly.nic.in` | LIST-PARSEABLE | s3waas | https://hooghly.nic.in/notice_category/recruitment/ | 5 |
| `howrah.gov.in` | LIST-PARSEABLE | s3waas | https://howrah.gov.in/notice_category/recruitment/ | 5 |
| `icdsrecruitmentpsbdn.in` | LIST-PARSEABLE | custom-asp-jsp | https://icdsrecruitmentpsbdn.in/notifications.php | 2 |
| `jalpaiguri.gov.in` | LIST-PARSEABLE | s3waas | https://jalpaiguri.gov.in/notice_category/recruitment/ | 5 |
| `jhargram.gov.in` | LIST-PARSEABLE | s3waas | https://jhargram.gov.in/notice_category/recruitment/ | 5 |
| `kalimpong.gov.in` | LIST-PARSEABLE | s3waas | https://kalimpong.gov.in/notice_category/recruitment/ | 5 |
| `kolkatacollectorate.wb.gov.in` | LIST-PARSEABLE | s3waas | https://kolkatacollectorate.wb.gov.in/notices/ | 5 |
| `meels.wb.gov.in` | LIST-PARSEABLE | s3waas | https://meels.wb.gov.in/advertisements/ | 5 |
| `msduniv.ac.in` | LIST-PARSEABLE | custom-asp-jsp | https://msduniv.ac.in/Results-notice.aspx | 5 |
| `nadia.gov.in` | LIST-PARSEABLE | s3waas | https://nadia.gov.in/notice_category/recruitment/ | 5 |
| `paschimbardhaman.gov.in` | LIST-PARSEABLE | s3waas | https://paschimbardhaman.gov.in/notice_category/recruitment/ | 4 |
| `paschimmedinipur.gov.in` | LIST-PARSEABLE | s3waas | https://paschimmedinipur.gov.in/notice_category/recruitment/ | 3 |
| `pscwbapplication.in` | LIST-PARSEABLE | custom-asp-jsp | https://pscwbapplication.in/ | 4 |
| `purbabardhaman.nic.in` | LIST-PARSEABLE | s3waas | https://purbabardhaman.nic.in/notice_category/recruitment/ | 5 |
| `purbamedinipur.gov.in` | LIST-PARSEABLE | s3waas | https://purbamedinipur.gov.in/notice_category/recruitment/ | 5 |
| `purulia.gov.in` | LIST-PARSEABLE | s3waas | https://purulia.gov.in/notice_category/recruitment/ | 5 |
| `s24pgs.gov.in` | LIST-PARSEABLE | s3waas | https://s24pgs.gov.in/recruitment | 5 |
| `scertwb.org` | LIST-PARSEABLE | wordpress | https://scertwb.org/notifications/ | 5 |
| `shg.wbscl.in` | LIST-PARSEABLE | custom-html | https://shg.wbscl.in/home/recruitments | 5 |
| `siligurismc.in` | LIST-PARSEABLE | custom-asp-jsp | https://siligurismc.in/recruitments.php | 5 |
| `sudawb.org` | LIST-PARSEABLE | custom-asp-jsp | https://sudawb.org/Emp-Notice | 1 |
| `uttardinajpur.gov.in` | LIST-PARSEABLE | s3waas | https://uttardinajpur.gov.in/notice_category/recruitment/ | 4 |
| `warehousingwb.com` | LIST-PARSEABLE | wordpress | https://warehousingwb.com/vacancy/ | 3 |
| `wbcsc.org.in` | LIST-PARSEABLE | custom-asp-jsp | https://wbcsc.org.in/wbcsc/NoticeBoard.aspx | 5 |
| `wbcsconline.in` | LIST-PARSEABLE | custom-asp-jsp | https://www.wbcsconline.in/Candidate/Index.aspx | 5 |
| `wbfdc.com` | LIST-PARSEABLE | custom-asp-jsp | https://wbfdc.com/notification.php | 2 |
| `wbgdrb.in` | LIST-PARSEABLE | wordpress | https://www.wbgdrb.in/rrb-ntpc-graduate-recruitment/ | 5 |
| `wbgdrb.org` | LIST-PARSEABLE | custom-html | https://www.wbgdrb.org/ | 2 |
| `wbhealthprotal.org` | LIST-PARSEABLE | custom-html | https://www.wbhealthprotal.org/ | 5 |
| `wbhousingboard.in` | LIST-PARSEABLE | custom-html | https://www.wbhousingboard.in/home/notice_circular_order | 5 |
| `wbidc.com` | LIST-PARSEABLE | custom-html | https://www.wbidc.com/home/recruitment | 5 |
| `wbiwd.magicoweb.com` | LIST-PARSEABLE | custom-html | https://wbiwd.magicoweb.com/Recruitment_Rules?language=en | 5 |
| `wbjeeb.in` | LIST-PARSEABLE | s3waas | https://wbjeeb.in/ | 5 |
| `wbjeeb.nic.in` | LIST-PARSEABLE | s3waas | https://wbjeeb.nic.in/ | 3 |
| `wbllroa.in` | LIST-PARSEABLE | wordpress | https://wbllroa.in/compendium-on-govt-orders-notifications-2/ | 5 |
| `wbminorityaffairs.in` | LIST-PARSEABLE | custom-html | http://wbminorityaffairs.in/ | 2 |
| `wbmsc.gov.in` | LIST-PARSEABLE | custom-asp-jsp | https://wbmsc.gov.in/recruitment-notice.php | 5 |
| `wbmsclrecruitment.in` | LIST-PARSEABLE | custom-html | https://wbmsclrecruitment.in/ | 5 |
| `wbprb.applythrunet.co.in` | LIST-PARSEABLE | custom-asp-jsp | https://wbprb.applythrunet.co.in/ | 5 |
| `wbsedcl.in` | LIST-PARSEABLE | custom-html | https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html | 5 |
| `wbsetcl.in` | LIST-PARSEABLE | nic-portal | https://www.wbsetcl.in/career.php | 5 |
| `wbsfdcltd.com` | LIST-PARSEABLE | custom-html | https://wbsfdcltd.com/recruitments | 5 |
| `wbsidcl.in` | LIST-PARSEABLE | custom-html | https://www.wbsidcl.in/index.php/others/downloads/notice-circular | 5 |
| `wbstcb.bank.in` | LIST-PARSEABLE | custom-asp-jsp | https://wbstcb.bank.in/pages/audited_financial_results_of_wbscb | 5 |
| `wbtdcc.org` | LIST-PARSEABLE | custom-html | https://wbtdcc.org/WBTDCC/Page/notice | 1 |
| `wbtidcl.com` | LIST-PARSEABLE | wordpress | https://wbtidcl.com/careers/ | 5 |
| `westbengal.nalsa.gov.in` | LIST-PARSEABLE | s3waas | https://westbengal.nalsa.gov.in/recruitments/ | 4 |
| `westbengalssc.com` | LIST-PARSEABLE | custom-asp-jsp | https://www.westbengalssc.com/otr/recruitment/ | 5 |
| `durgapurmunicipalcorporation.org` | NEEDS-BROWSER | custom-asp-jsp | https://durgapurmunicipalcorporation.org/news/admin/uploads/02ff1_Recruitment-of-Honorariu | 0 |
| `icdswbportal.org` | NEEDS-BROWSER | nic-portal | https://icdswbportal.org/employment-login | 0 |
| `igod.gov.in` | NEEDS-BROWSER | nic-portal | https://igod.gov.in/sector/11/organizations | 0 |
| `mscwb.org` | NEEDS-BROWSER | custom-html | https://mscwb.org/Recruitment | 0 |
| `nbstc.in` | NEEDS-BROWSER | custom-html | https://nbstc.in/notice.php | 0 |
| `north24parganashealth.org` | NEEDS-BROWSER | nic-portal | https://north24parganashealth.org/uploads/document-upload/17717804628126.pdf | 0 |
| `sundarbanaffairswb.in` | NEEDS-BROWSER | custom-html | https://sundarbanaffairswb.in/home/notice | 0 |
| `wbbeprimary.org` | NEEDS-BROWSER | custom-html | https://wbbeprimary.org/homehtml/WBBPE_NOTICE/Notification%20for%20State%20Wide%20Merit%20 | 0 |
| `wbbme.org` | NEEDS-BROWSER | wordpress | https://wbbme.org/notice/high-madrasah-alim-and-fazil-examination-result-2021/ | 0 |
| `wbbpeonline.com` | NEEDS-BROWSER | custom-html | https://www.wbbpeonline.com/ | 0 |
| `wbhidcoltd.com` | NEEDS-BROWSER | custom-html | https://www.wbhidcoltd.com/assets/frontend/pdf/HIGC_Lottery_Result.pdf | 0 |
| `wbldc.in` | NEEDS-BROWSER | custom-html | https://wbldc.in/employment-initiatives/ | 0 |
| `wbmsc.com` | NEEDS-BROWSER | custom-asp-jsp | https://wbmsc.com/hm7/index.php | 0 |
| `wbprms.in` | NEEDS-BROWSER | custom-html | https://wbprms.in/notice/postlist | 0 |
| `webscte.co.in` | NEEDS-BROWSER | custom-html | https://webscte.co.in/assets/pdf_2020/Counseling%20Notice%20-%20Special%20Online%20Counsel | 0 |
| `wsmscsl.com` | NEEDS-BROWSER | custom-html | https://wsmscsl.com/career | 0 |
| `anandadhara.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `calcuttahighcourt.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `chc.formflix.org` | NO-ANSWER-HERE | — | — | 0 |
| `chdsw.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `coochbeharwb.in` | NO-ANSWER-HERE | — | — | 0 |
| `dakshindinajpur.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `dcourts.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `employmentbankwb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `food.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `hda.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `hmcgov.in` | NO-ANSWER-HERE | — | — | 0 |
| `housing.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `hrb.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `icdspsbdn.in` | NO-ANSWER-HERE | — | — | 0 |
| `kmcgov.in` | NO-ANSWER-HERE | — | — | 0 |
| `kolkata.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `labour.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `msme.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `myhmc.in` | NO-ANSWER-HERE | — | — | 0 |
| `par.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `textilesdirectorate.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbbpe.org` | NO-ANSWER-HERE | — | — | 0 |
| `wbbprimaryeducation.org` | NO-ANSWER-HERE | — | — | 0 |
| `wbcadb.com` | NO-ANSWER-HERE | — | — | 0 |
| `wbcdwdsw.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbceo.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbchse.ac.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbconsumers.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wberc.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbhealth.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbhrb.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbhrc.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbpcb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbpdcl.co.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbpspm.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbpwd.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbspmg.wb.gov.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbsschelpdesk.com` | NO-ANSWER-HERE | — | — | 0 |
| `wbswc.in` | NO-ANSWER-HERE | — | — | 0 |
| `wbtdcl.com` | NO-ANSWER-HERE | — | — | 0 |
| `webcsc.org` | NO-ANSWER-HERE | — | — | 0 |
| `webcsc.org.in` | NO-ANSWER-HERE | — | — | 0 |
| `webel-india.com` | NO-ANSWER-HERE | — | — | 0 |
| `webeltechnology.co.in` | NO-ANSWER-HERE | — | — | 0 |
| `wtl.co.in` | NO-ANSWER-HERE | — | — | 0 |

## Sample items extracted (proof a listing is machine-readable)

**`alipurduar.gov.in`** — https://alipurduar.gov.in/notice_category/recruitment/

* Accommodation `25/06/2025`
* Certified Tourist Guide List `25/06/2025`
* General Election to West Bengal Legislative Assembly, 2026 `26/03/1774`
* New address of the Office of the Chief Electoral Officer, West Bengal `26/03/1774`
* Recruitment `no date text`

**`anagrasarkalyan.gov.in`** — https://anagrasarkalyan.gov.in/side_menu/eyJpdiI6IjRPY0daYldVdUNuTjlaeGhCRGZET0E9PSIsInZhbHVlIjoidG1Qb2RUa2NFRHhaYmpFeU1ZK3gzQT09IiwibWFjIjoiYjE2ZDY5MjUzYWU4YjMyMWZjMzQyNzQzYWUzZDZmNzdkY2M4MzZjNjUwYzNlNjliY2M1Njk4MmJjYmJlY2E3OCIsInRhZyI6IiJ9

* Download `07-07-2017`
* Download `07-07-2017`
* Download `07-07-2017`
* Download `07-07-2017`
* Download `07-07-2017`

**`bankura.gov.in`** — https://bankura.gov.in/notice_category/recruitment/

* বাঁকুড়া BANKURA `26/05/1778`
* RECRUITMENTS `no date text`
* Announcements `26/09/1788`
* District Disaster Management Plan (2026-2027) `26/09/1788`
* District Environment Plan (2026-2027) `26/09/1788`

**`birbhum.gov.in`** — https://birbhum.gov.in/notice_category/recruitment/

* বীরভূম BIRBHUM `26/06/1781`
* Menu Toggle `17/07/2017`
* Election Notice `24/11/2024`
* BLO LIST `24/11/2024`
* MAPS of ACs `24/11/2024`

**`bmcwbgov.in`** — https://bmcwbgov.in/index.php/11-hot-news/52-notice

* Dear Citizens, Property Tax Demand Notice for the financial year 2026-27 has been generated and is made availa `13.04.2026`
* Introduction of online General Permission System `16.04.2026`
* Self Declaration Form for Assessment `13.04.2026`
* 2. Notice in Bengali for Final BYE LAWS 2025 of Bidhannagar Municipal Corporation under Solid Waste Management `no date text`
* 3. Notice in English for Final BYE LAWS 2025 of Bidhannagar Municipal Corporation under Solid Waste Management `no date text`

**`calcuttatramways.com`** — https://www.calcuttatramways.com/career/

* The Company intends to recruit 220 Contractual Bus Drivers (no work, no pay basis) `no date text`

**`chandernagoremunicipalcorporation.org.in`** — https://chandernagoremunicipalcorporation.org.in/notice.php

* Employment Notice Attention ! `no date text`

**`citycivilcourtcalcutta.dcourts.gov.in`** — https://citycivilcourtcalcutta.dcourts.gov.in/

* Circular Notices `no date text`
* Recruitments `no date text`
* Important Notification in connection with personality cum computer ability test for the post of LDA New `01-01-2021`
* Combined Draft Gradation List of Gr.-D staff as 01/01/2021(Now Group-C in view of the Gazette Notification dat `01-01-2021`
* Link for application of Recruitment 2024 `no date text`

**`coochbehar.gov.in`** — https://coochbehar.gov.in/notice_category/recruitment/

* Recruitment `no date text`
* View (2 MB) `27/10/2026`
* National Informatics Centre `19.11.202`
* Ministry of Electronics & Information Technology `19.11.2026`

**`darjeeling.gov.in`** — https://darjeeling.gov.in/notice_category/recruitment/

* দার্জিলিং | दार्जिलिंग Darjeeling `26/05/1778`
* Recruitment `no date text`
* View (294 KB) `16/09/2026`
* HINDI NOTICE _ TRIBAL ONE ACT DRAMA 2026-27 (1) (306 KB) `26/10/1790`
* GUIDELINE -_ TRIBAL ONE ACT DRAMA 2026-27 (1) (2 MB) `26/10/1790`

**`ddinajpur.nic.in`** — https://ddinajpur.nic.in/notice_category/recruitment/

* দক্ষিণ দিনাজপুর Dakshin Dinajpur `26/09/1789`
* Menu Toggle `26/11/1793`
* Recruitment `no date text`
* National Informatics Centre `19.11.202`
* Ministry of Electronics & Information Technology `19.11.2026`

**`dlsasouth24pgns.org`** — https://dlsasouth24pgns.org/

* NOTICE INVITING TENDER FOR PURCHASING A XEROX MACHINE `no date text`
* Advertisement notification with prescribed pro-forma inviting application for contractual engagement as Accoun `no date text`
* Advertisement notification with prescribed pro-forma inviting application for contractual engagement as Accoun `no date text`
* Notice inviting application for engagement as full time Legal Aid Lawyer in the Office of Legal Aid Defense Co `no date text`
* Prayer for displaying Notice inviting application for engagement as full time Legal Aid Lawyer in the Office o `no date text`

**`dpl.net.in`** — https://dpl.net.in/tender-details/eyJpdiI6Im80eDRmY0V3a3ZkQW5jTlJUVEE5ZEE9PSIsInZhbHVlIjoiTGJxbmhHbzdEK1p2V1M2N016VUtQUT09IiwibWFjIjoiMjE5NDEyMWVhOWYzYzY1ZGNiYWFlNzM2ODFmNmRjMWRlYWZlYjQwOWMyMTA0MjA1ZjA5ZTAxZDgzMTkyYWUwYiIsInRhZyI6IiJ9

* Recruitment `no date text`
* Click Here for More Details.... `17/11/2026`
* The Durgapur Projects Ltd `24-06-11`

**`ecourts.gov.in`** — https://ecourts.gov.in/ecourts2.0/?p=dist_court/wb

* National Informatics Centre (NIC) `11 April 2026`

**`hooghly.nic.in`** — https://hooghly.nic.in/notice_category/recruitment/

* হুগলী জেলা District of HOOGHLY `26/05/1778`
* Menu Toggle `21/05/2021`
* Demography `24/08/2024`
* District environment Plan `24/08/2024`
* Handmade in Hooghly `24/08/2024`

**`howrah.gov.in`** — https://howrah.gov.in/notice_category/recruitment/

* হাওড়া Howrah `26/05/1778`
* Recruitment `no date text`
* View (21 KB) `17/11/2026`
* View (207 KB) `06/11/2025`
* View (201 KB) `15/10/2025`

**`icdsrecruitmentpsbdn.in`** — https://icdsrecruitmentpsbdn.in/notifications.php

* Anganwadi Worker (Direct Vacancy) `no date text`
* Anganwadi Helper (Direct Vacancy) `no date text`

**`jalpaiguri.gov.in`** — https://jalpaiguri.gov.in/notice_category/recruitment/

* জলপাইগুড়ি Jalpaiguri `26/05/1778`
* Election `26/03/1774`
* New address of the Office of the Chief Electoral Officer, West Bengal `26/03/1774`
* Election Section Details `26/03/1774`
* Recruitment `no date text`

**`jhargram.gov.in`** — https://jhargram.gov.in/notice_category/recruitment/

* ঝাড়গ্রাম Jhargram `18/04/2018`
* Menu Toggle `19/04/2019`
* Recruitment `no date text`
* Bangla Sahayata Kendra `21/09/2021`
* BSK Directory `21/09/2021`

**`kalimpong.gov.in`** — https://kalimpong.gov.in/notice_category/recruitment/

* कालिम्पोंग जिला Kalimpong District `26/05/1778`
* Menu Toggle `26/10/1791`
* ELECTION INFO `25/05/2025`
* Three New Initiatives by ECI `25/05/2025`
* BLO e-patrika Volume-16 &#8211; Hindi Version `25/05/2025`

**`kolkatacollectorate.wb.gov.in`** — https://kolkatacollectorate.wb.gov.in/notices/

* Cancellation of Proforma A1 in respect of Md. Shahid (239 KB) `26/10/1791`
* Internal Complaint Committee under POSH Act, 2013 (557 KB) `26/10/1791`
* Quotation for supply of 1 no Samsung 5g smartphone (316 kb) `26/08/1787`
* Quotation for AMC of 9 no. CCTV (345 KB) `26/06/1781`
* Notice inviting quotation for items for Yoga day 2026 (244 KB) `26/06/1781`

**`meels.wb.gov.in`** — https://meels.wb.gov.in/advertisements/

* Department of Mass Education Extension and Library Services `26/05/2026`
* Advertisements `no date text`
* Implementation of an Adult Literacy Programme `25/12/2025`
* Notification `25/08/2025`
* Application `25/08/2025`

**`msduniv.ac.in`** — https://msduniv.ac.in/Results-notice.aspx

* General Notice `no date text`
* Examination Notice `no date text`
* Results Notice `no date text`
* Tender Notice `no date text`
* Govt. Notice `no date text`

**`nadia.gov.in`** — https://nadia.gov.in/notice_category/recruitment/

* নদীয়া Nadia `26/06/1782`
* Menu Toggle `26/05/1778`
* Recruitment `no date text`
* Notice Board `no date text`
* View (259 KB) `04/12/2024`

**`paschimbardhaman.gov.in`** — https://paschimbardhaman.gov.in/notice_category/recruitment/

* পশ্চিম বর্ধমান Paschim Bardhaman `26/05/1778`
* Recruitment `no date text`
* National Informatics Centre `13.11.202`
* Ministry of Electronics & Information Technology `13.11.2026`

**`paschimmedinipur.gov.in`** — https://paschimmedinipur.gov.in/notice_category/recruitment/

* Recruitment `no date text`
* National Informatics Centre `17.11.202`
* Ministry of Electronics & Information Technology `17.11.2026`

**`pscwbapplication.in`** — https://pscwbapplication.in/

* GEO-PHYSICAL ASSISTANT,WATER RESOURCES INVESTIGATION AND DEVELOPMENT,STATE WATER INVESTIGATION, GOVT. OF W.B.( `no date text`
* MISCELLANEOUS SERVICES RECRUITMENT EXAMINATION, 2018(ADVT NO. 29/2017) `no date text`
* Competitive Examination for Recruitment to the post of Sub-Inspector in the Subordinate Food & Supplies Servic `no date text`
* FOR LATEST ADVERTISMENT OR ANNOUNCEMENT PLEASE VISIT MAIN WEBSITE. `no date text`

**`purbabardhaman.nic.in`** — https://purbabardhaman.nic.in/notice_category/recruitment/

* Menu Toggle `26/06/1781`
* Recruitment `no date text`
* Notice Board `no date text`
* View (4 MB) `02/11/2026`
* National Informatics Centre `19.11.202`

**`purbamedinipur.gov.in`** — https://purbamedinipur.gov.in/notice_category/recruitment/

* Recruitment `no date text`
* View (2 MB) `07/11/2026`
* View (4 MB) `03/11/2026`
* View (1 MB) `03/11/2026`
* View (789 KB) `6.11.2025`

**`purulia.gov.in`** — https://purulia.gov.in/notice_category/recruitment/

* পুরুলিয়া Purulia `26/05/1778`
* Menu Toggle `26/05/1778`
* Recruitment `no date text`
* View (1 MB) `17.11.2026`
* View (2 MB) `26.11.2026`

**`s24pgs.gov.in`** — https://s24pgs.gov.in/recruitment

* দক্ষিণ চব্বিশ পরগণা জেলা South 24 Parganas `26/05/1778`
* Menu Toggle `23/08/2023`
* Recruitment `no date text`
* View (1,001 KB) `23/01/2026`
* National Informatics Centre `21.01.202`

**`scertwb.org`** — https://scertwb.org/notifications/

* Recruitment Rules `no date text`
* E-Library `25.22.75`
* Our Publications `25.22.75`
* Tender Notice NEW `17.11.2025`
* Notice Inviting Quotation NEW `17.11.2025`

**`shg.wbscl.in`** — https://shg.wbscl.in/home/recruitments

* Recruitment Notice `no date text`
* Notice for New Empanelment `no date text`
* Notice for New Empanelment `no date text`
* Corrigendum Notice in respect of E-Tender for Selection of agency for Social Media Management (Facebook, Insta `no date text`
* 3 (Three) nos. of E-Tender and 1 (One) no. of Normal Tender are invited for selection of eligible agency havin `20.01.2023`

**`siligurismc.in`** — https://siligurismc.in/recruitments.php

* Public Notices `no date text`
* Recruitments `no date text`
* Recruitments `no date text`
* Admit cards of the eligible candidates to the post of SAE CIVIL under Siliguri Municipal Corporation ( Intervi `22-09-2025`
* Read More `22-09-2025`

**`sudawb.org`** — https://sudawb.org/Emp-Notice

* Admin Login `19-11-2026`

**`uttardinajpur.gov.in`** — https://uttardinajpur.gov.in/notice_category/recruitment/

* Recruitment `no date text`
* Govt. Notices `no date text`
* National Informatics Centre `04.11.202`
* Ministry of Electronics & Information Technology `04.11.2026`

**`warehousingwb.com`** — https://warehousingwb.com/vacancy/

* List of candidates called for appearing in the Mains Examination of recruitment for the post of Clerk cum DEO, `no date text`
* List of candidates called for computer test of the recruitment examination for Clerk cum DEO, 2018-19 `no date text`
* List of candidates called for computer test of the recruitment examination for Godown Incharge/Superintendent, `no date text`

**`wbcsc.org.in`** — https://wbcsc.org.in/wbcsc/NoticeBoard.aspx

* NOTICE : REQUISITION FOR THE POST OF ASSISTANT PROFESSOR IN GOVT.-AIDED GENERAL DEGREE & TEACHERS' TRAINING CO `14/07/2026`
* REVISED REQUISITION FOR THE POST OF ASSISTANT PROFESSOR `15/01/2026`
* NOTICE : REQUISITION FOR THE POST OF ASSISTANT PROFESSOR `07/01/2026`
* FEEDBACK NOTICE ON VACANCY STATUS FOR THE POST OF LIBRARIAN (ADVT. NO. 1/2024) `17/01/2025`
* NOTICE : REQUISITION FOR THE POST OF PRINCIPAL `10/06/2024`

**`wbcsconline.in`** — https://www.wbcsconline.in/Candidate/Index.aspx

* NOTIFICATIONS FOR QUESTION PAPERS, ANSWER KEYS & JUMBLING FORMULA (SET 2018), DATED: 20.12.2018 -Click here to `20.12.2018`
* Download `31.12.2021`
* Download `01.07.2026`
* Download `20.06.2026`
* Download `18.06.2026`

**`wbfdc.com`** — https://wbfdc.com/notification.php

* PDF Download `30-04-202`
* PDF Download `23-02-2024`

**`wbgdrb.in`** — https://www.wbgdrb.in/rrb-ntpc-graduate-recruitment/

* NICL AO Recruitment 2026: Applications Open for 321 Posts, Apply by October 28 `no date text`
* MPHC Stenographer Recruitment 2026: Notification Out for 418 Posts, Apply by October 27 `1 January 2027`
* Punjab Court Clerk Recruitment 2026 for 1270 Posts, Apply Online before 4 November `26 for 1270`
* CEN 06/2026 `86-4.687`
* Goods Train Manager `87-12.284`

**`wbgdrb.org`** — https://www.wbgdrb.org/

* Advertisement `no date text`
* Revised Recruitment Rule `no date text`

**`wbhealthprotal.org`** — https://www.wbhealthprotal.org/

* Notice (Memo No.: 1162/HFW-25017(11)/3/2022-MA SEC-Dept. of H&FW Dated: 10.07.2024) for the post of Medical Of `10.07.2024`
* NOTICE (Memo No.: 1126/HFW-53024/40/2023-HRB SEC-Dept. of H&FW Date: 05.07.2024) for the post of Senior Lectur `10.07.2024`
* NOTICE (Memo No.: 1124/HFW-53024/39/2023-HRB SEC-Dept. of H&FW Date: 05.07.2024) for the post of Reader, Govt. `29.12.2023`
* NOTICE (Memo No.: 1122/HFW-53024/38/2023-HRB SEC-Dept. of H&FW Date: 05.07.2024) for the post of Professor, Go `05.07.2024`
* NOTICE (Memo No.: 1120/HFW-53024/11/2024-HRB SEC-Dept. of H&FW Dated 05.07.2024) for the post of Homoeopathic  `29.12.2023`

**`wbhousingboard.in`** — https://www.wbhousingboard.in/home/notice_circular_order

* Feedback `16.03.2026`
* Contacts `16.03.2026`
* Notice/Order/Circular `no date text`
* Notice/Order/Circular `no date text`
* Notification for Cancellation of Notification No. 172/HC/HB-2E-26/ 2020 Dated - 09.09.2020 `11/03/24`

**`wbidc.com`** — https://www.wbidc.com/home/recruitment

* Recruitment `no date text`
* View PDF `23.06.2017`
* View PDF `23.06.2017`
* View PDF `06.11.2015`
* View PDF `06.11.2015`

**`wbiwd.magicoweb.com`** — https://wbiwd.magicoweb.com/Recruitment_Rules?language=en

* Annual Flood Report `82.72.180`
* e-Library `82.72.180`
* Guidelines `82.72.180`
* Irrigation Code `82.72.180`
* Recruitment Rules `no date text`

**`wbjeeb.in`** — https://wbjeeb.in/

* --> Notifications as issued by various Institutions regarding the filling up of residual vacancies of UG cours `26/10/2026`
* --> Seat Allotment Result of Round 3 for JECA Counselling 2026 `12.10.2026`
* --> Notification on Special Vacancy Allocation by Upgradation(R5) under DCAP–2026 `26/09/2026`
* --> Revised Schedule of JECA-2026 Counselling `26/09/2026`
* --> Counselling Notification of JECA-2026 `26/09/2026`

**`wbjeeb.nic.in`** — https://wbjeeb.nic.in/

* / --> West Bengal Joint Entrance Examinations Board Examinations, Admission and eCounselling Services for Sess `22/02/2022`
* National Informatics Centre `12.11.2026`
* Ministry of Electronics & Information Technology `12.11.2026`

**`wbllroa.in`** — https://wbllroa.in/compendium-on-govt-orders-notifications-2/

* Gradation List of RO `01.04.2022`
* Gradation List of RO as on 01.04.2022 `01.04.2022`
* SRO-I GL as on 01.01.2019 `01.04.2022`
* Gradation List of S.R.O II as on 1.1.18 `01.01.2019`
* Gradation List SRO I 2022 `1.1.18`

**`wbminorityaffairs.in`** — http://wbminorityaffairs.in/

* View All Notices → `01 Oct 2026`
* Notices &amp; Notifications `no date text`

**`wbmsc.gov.in`** — https://wbmsc.gov.in/recruitment-notice.php

* Recruitment Notice `no date text`
* Recruitment Notice for Various Post. `no date text`
* Interview Call list for the post of AE(Civil), SAE(Civil),SAE(Electrical) `07/22/1192`
* Notice regarding recruitment test for AE/SAE `07/22/1192`
* List of selected candidates for the post of Bio-Medical Engineer `07/22/1192`

**`wbmsclrecruitment.in`** — https://wbmsclrecruitment.in/

* Apply for DEO posts `20.06.2024`
* Apply for DEO posts [Notification No: No . HFW-27011/247/2021-NHM SEC-Dept. of H&FW/3775 ] `20.06.2024`
* Apply for BME posts `20.06.2024`
* Call letter for BIO MEDICAL ENGINEER (FIRST PHASE ) `29.10.2025`
* Recruitment Notice for Bio Medical Engineers in WBMSCL `29.10.2025`

**`wbprb.applythrunet.co.in`** — https://wbprb.applythrunet.co.in/

* Click here to Download Admit Card FOR PRELIMINARY EXAMINATION FOR THE POST OF SUB-INSPECTOR/LADY SUB-INSPECTOR `28/09/2025`
* Willing candidates who appeared in the Preliminary Examination for recruitment to the post of Sub-Inspector (U `28/09/2025`
* Click here to Download Admit Card FOR PHYSICAL MEASUREMENT TEST (PMT) & PHYSICAL EFFICIENCY TEST (PET) FOR THE `30/10/2025`
* Willing candidates who appeared in the Written Examination for recruitment to the post of CONSTABLES IN WEST B `30.11.2025`
* Click here to Download Admit Card FOR FINAL COMBINED COMPETITIVE EXAMINATION FOR THE POST OF SUB-INSPECTOR/SUB `12/12/2025`

**`wbsedcl.in`** — https://www.wbsedcl.in/irj/go/km/docs/internet/new_website/careers.html

* RECRUITMENT OF DIRECTOR (GENERATION) `no date text`
* Notice for Go-Live of Score Card and Final Answer Key w.r.t Computer Based Test (CBT) conducted on 27.01.2026 `27.01.2026`
* Online Application Portal Login/Re-login `27.01.2026`
* Notice for Go-Live of Objection Management Link w.r.t Computer Based Test conducted on 27.01.2026 `27.01.2026`
* Notice for Mock Test Link for Computer Based Test under Notification No. MPP/2025/04 Dt. 24/11/2025 `27.01.2026`

**`wbsetcl.in`** — https://www.wbsetcl.in/career.php

* Circular/Notice `no date text`
* Shutdown Notices `no date text`
* Detailed Notification `09.06.2026`
* Click here for the Application Format for Chief Medical Officer `09.06.2026`
* Click here for the Application Format for the post of Special Officer (Security) `09.06.2026`

**`wbsfdcltd.com`** — https://wbsfdcltd.com/recruitments

* Recruitments `no date text`
* PUBLIC NOTICE `no date text`
* Download `18/02/2026`
* Download `29/01/2026`
* Download `07/01/2026`

**`wbsidcl.in`** — https://www.wbsidcl.in/index.php/others/downloads/notice-circular

* Notice / Circular `no date text`
* Recruitment `no date text`
* NIQ for Printer Cartridge Rate contract `11 May 2026`
* Rate contract on it peripherals `11 May 2026`
* RFP for SHG Mall at Pascim Burdwan 2nd Call `21 April 2026`

**`wbstcb.bank.in`** — https://wbstcb.bank.in/pages/audited_financial_results_of_wbscb

* E-Auction Sale Notice and the Terms &amp; Conditions of E-Auction Sale under the SARFAESI Act, 2002 and the Se `no date text`
* E-Auction Sale Notice and the Terms &amp; Conditions of E-Auction Sale under the SARFAESI Act, 2002 and the Se `no date text`
* E-Auction Sale Notice and the Terms &amp; Conditions of E-Auction Sale under the SARFAESI Act, 2002 and the Se `no date text`
* Audited Annual Accounts 2024-25 `10-06-2024`
* Abridged Financial Position of 2024-25 `10-06-2024`

**`wbtdcc.org`** — https://wbtdcc.org/WBTDCC/Page/notice

* Notices & Circulars `no date text`

**`wbtidcl.com`** — https://wbtidcl.com/careers/

* 033 2442-9081 `33 2422 9082`
* 033 2442-9082 `33 2422 9082`
* 033-2422-9082 `33 2422 9082`
* wbtidc@gmail.com `33 2422 9082`
* Download PDF `27/08/2026`

**`westbengal.nalsa.gov.in`** — https://westbengal.nalsa.gov.in/recruitments/

* পশ্চিমবঙ্গ রাজ্য আইনি পরিষেবা কর্তৃপক্ষ West Bengal State Legal Services Authority `25/09/2025`
* Recruitments `no date text`
* Share on Facebook `0-3.24`
* Share on Linkedin `04-0.896`

**`westbengalssc.com`** — https://www.westbengalssc.com/otr/recruitment/

* Online Payment Without Login for NTS `09.03.2026`
* Download Admit Card Without Login (For Group-D Only) `09.03.2026`
* NOTICE dated 07.03.2026 on debarring from appearing in exam dated 08.03.2026 icw 1st SLST(NTS), 2025. `07.03.2026`
* Notice dated 12.10.2026 regarding Publication of Revised Priliminary List of candidates for Interview for sele `21.01.2026`
* Substitute vacancy for ARABIC(PG) and SOCIOLOGY(PG) for 1st Phase(Part-III) Counselling to be held on 20.04.26 `17.04.2026`

