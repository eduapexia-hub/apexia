# STATE TABLE — 214 corpus hosts, after P2/P3/P4

Replaces the M0 table whose `TLS_PROBLEM` row (90) was a fact about my client.
Every row below is a measured capability. Sum check is asserted in code.

```
$ python3 apexia_kit/tools/p3_state.py
```

| state | hosts | what it means |
|---|---:|---|
| `READABLE-AND-PARSEABLE` | 62 | answers on my route and a listing was parsed with sample items |
| `READABLE-NO-LISTING` | 21 | answers, but no notice/recruitment listing is linked from the home page |
| `READABLE-NEEDS-BROWSER` | 16 | listing found, content rendered by JavaScript |
| `READS-VIA-READER` | 4 | a server-side reader (r.jina.ai) returned the page; measured |
| `READS-FROM-ARCHIVE` | 89 | no live server-side read possible; an archived copy exists |
| `NO-LIVE-ROUTE-LEFT` | 4 | no server-side client reads it and no archive copy exists; the reader's own browser opens it |
| `READABLE-LEGACY-CLIENT` | 3 | reads with a legacy-enabled client on my own route |
| `NAME-NOT-RESOLVING` | 15 | the corpus name itself does not resolve; alternate routes recorded |
| **total** | **214** | |

## Per host

| host | state | evidence |
|---|---|---|
| `adibasikalyan.gov.in` | READS-FROM-ARCHIVE | wayback 20260601195318 |
| `agrimarketing.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20251118100659 |
| `alipurduar.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `amc.wb.gov.in` | NO-LIVE-ROUTE-LEFT | no server-side client reads it; a browser does |
| `anagrasarkalyan.gov.in` | READABLE-AND-PARSEABLE | p4 wordpress |
| `anandadhara.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260512194356 |
| `applythrunet.co.in` | READS-FROM-ARCHIVE | wayback 20251118004512 |
| `ard.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260513182130 |
| `banglarbhumi.gov.in` | READS-FROM-ARCHIVE | wayback 20260831160321 |
| `banglarshiksha.gov.in` | READS-FROM-ARCHIVE | wayback 20250615020827 |
| `banglarshiksha.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260514071744 |
| `banglaruchchashiksha.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260731221119 |
| `bankura.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `birbhum.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `bmcwbgov.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `calcuttahighcourt.gov.in` | READS-FROM-ARCHIVE | wayback 20260824232147 |
| `calcuttatramways.com` | READABLE-AND-PARSEABLE | p4 wordpress |
| `chandernagoremunicipalcorporation.in` | READS-FROM-ARCHIVE | wayback 20250911045419 |
| `chandernagoremunicipalcorporation.org.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `chc.formflix.org` | READS-FROM-ARCHIVE | wayback 20260511055944 |
| `chdsw.gov.in` | READS-FROM-ARCHIVE | wayback 20230816193323 |
| `citycivilcourtcalcutta.dcourts.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `coochbehar.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `coochbeharwb.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `cooperation.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260611162445 |
| `dakshindinajpur.gov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `darjeeling.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `dcourts.gov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `ddinajpur.nic.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `districts.ecourts.gov.in` | READS-FROM-ARCHIVE | wayback 20240913125103 |
| `dlsasouth24pgns.org` | READABLE-AND-PARSEABLE | p4 custom-html |
| `dpl.net.in` | READABLE-AND-PARSEABLE | p4 custom-html |
| `dstbt.bangla.gov.in` | READS-FROM-ARCHIVE | wayback 20260820060339 |
| `durgapurmunicipalcorporation.org` | READABLE-NEEDS-BROWSER | p4 |
| `ecourts.gov.in` | READABLE-AND-PARSEABLE | p4 nic-portal |
| `employmentbankwb.gov.in` | READS-FROM-ARCHIVE | wayback 20260720160012 |
| `excise.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20180902004225 |
| `finance.wb.gov.in` | NO-LIVE-ROUTE-LEFT | no server-side client reads it; a browser does |
| `food.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260813062921 |
| `forest.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260617063211 |
| `hda.gov.in` | READS-FROM-ARCHIVE | wayback 20260809201759 |
| `hmcgov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `home.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260618144858 |
| `hooghly.gov.in` | READS-FROM-ARCHIVE | wayback 20220628113203 |
| `hooghly.nic.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `housing.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260812052652 |
| `howrah.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `hr.wbhealth.gov.in` | READABLE-NO-LISTING | p4 |
| `hrb.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20250430004411 |
| `icad.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260710235754 |
| `icdspsbdn.in` | READABLE-LEGACY-CLIENT | ladder 2, my own route |
| `icdsrecruitmentpsbdn.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `icdswbportal.org` | READABLE-NEEDS-BROWSER | p4 |
| `igod.gov.in` | READABLE-NEEDS-BROWSER | p4 |
| `itewb.gov.in` | READS-FROM-ARCHIVE | wayback 20260808010927 |
| `jalpaiguri.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `jhargram.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `kalimpong.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `kmcgov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `kmda.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260831060406 |
| `kolkata.gov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `kolkatacollectorate.wb.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `kolkatapolice.gov.in` | READS-FROM-ARCHIVE | wayback 20260911170912 |
| `labour.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260810191154 |
| `law.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260609055045 |
| `malda.gov.in` | READS-FROM-ARCHIVE | wayback 20261103061624 |
| `meels.wb.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `mscwb.org` | READABLE-NEEDS-BROWSER | p4 |
| `mscwbonline.applythrunet.co.in` | READABLE-NO-LISTING | p4 |
| `msduniv.ac.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `msme.gov.in` | READS-FROM-ARCHIVE | wayback 20261017125846 |
| `murshidabad.gov.in` | READS-FROM-ARCHIVE | wayback 20261017010427 |
| `myhmc.in` | READS-FROM-ARCHIVE | wayback 20260219230826 |
| `nadia.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `nbstc.in` | READABLE-NEEDS-BROWSER | p4 |
| `north24parganas.gov.in` | READS-VIA-READER | reader route (r.jina.ai), measured |
| `north24parganashealth.org` | READABLE-NEEDS-BROWSER | p4 |
| `nres.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260415104901 |
| `old.westbengalssc.com` | READABLE-NO-LISTING | p4 |
| `par.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260614075628 |
| `paschimbardhaman.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `paschimmedinipur.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `peir.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260810174202 |
| `portal.wbme.org` | READABLE-NO-LISTING | p4 |
| `portal.wbsec.org` | READABLE-NO-LISTING | p4 |
| `power.wb.gov.in` | NO-LIVE-ROUTE-LEFT | no server-side client reads it; a browser does |
| `prb.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260910132053 |
| `prd.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260819054036 |
| `psc.wb.gov.in` | READS-VIA-READER | reader route (r.jina.ai), measured |
| `pscwbapplication.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `purbabardhaman.gov.in` | READS-FROM-ARCHIVE | wayback 20260322011611 |
| `purbabardhaman.nic.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `purbamedinipur.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `purulia.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `rhe.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260613150424 |
| `s24pgs.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `s24pgs.in` | READABLE-NO-LISTING | p4 |
| `sbstconline.co.in` | READABLE-NO-LISTING | p4 |
| `scertwb.org` | READABLE-AND-PARSEABLE | p4 wordpress |
| `sctvesd.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260504075944 |
| `shg.wbscl.in` | READABLE-AND-PARSEABLE | p4 custom-html |
| `siligurismc.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `silpasathi.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260818052920 |
| `srlmmis.in` | READABLE-NO-LISTING | p4 |
| `sudawb.org` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `sundarbanaffairswb.in` | READABLE-NEEDS-BROWSER | p4 |
| `tetsd.wb.gov.in` | NO-LIVE-ROUTE-LEFT | no server-side client reads it; a browser does |
| `textilesdirectorate.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260211001558 |
| `transport.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260815170933 |
| `udma.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260613001929 |
| `ulbhrms.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260812113823 |
| `uttardinajpur.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `warehousingwb.com` | READABLE-AND-PARSEABLE | p4 wordpress |
| `wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260911185000 |
| `wbagrimarketingboard.gov.in` | READS-FROM-ARCHIVE | wayback 20260109035057 |
| `wbbeprimary.org` | READABLE-NEEDS-BROWSER | p4 |
| `wbbme.org` | READABLE-NEEDS-BROWSER | p4 |
| `wbbpe.org` | READS-FROM-ARCHIVE | wayback 20261103193251 |
| `wbbpe.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260519115957 |
| `wbbpeonline.com` | READABLE-NEEDS-BROWSER | p4 |
| `wbbprimaryeducation.org` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `wbbse.wb.gov.in` | READS-VIA-READER | reader route (r.jina.ai), measured |
| `wbcadb.com` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `wbcdwdsw.gov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `wbceo.in` | READABLE-LEGACY-CLIENT | ladder 2, my own route |
| `wbchse.ac.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `wbchse.nic.in` | READS-FROM-ARCHIVE | wayback 20240921101853 |
| `wbconsumers.gov.in` | READS-FROM-ARCHIVE | wayback 20260808121746 |
| `wbcorrectionalservices.gov.in` | READS-FROM-ARCHIVE | wayback 20250212204237 |
| `wbcsc.org.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `wbcsconline.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `wbdmd.gov.in` | READS-FROM-ARCHIVE | wayback 20180924141943 |
| `wberc.gov.in` | READS-FROM-ARCHIVE | wayback 20260423015601 |
| `wbfdc.com` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `wbfdc.net` | READABLE-NO-LISTING | p4 |
| `wbfes.gov.in` | READS-FROM-ARCHIVE | wayback 20260422225219 |
| `wbfisheries.wb.gov.in` | READS-VIA-READER | reader route (r.jina.ai), measured |
| `wbfpih.gov.in` | READS-FROM-ARCHIVE | wayback 20231213132839 |
| `wbgdrb.applythrunet.co.in` | READABLE-NO-LISTING | p4 |
| `wbgdrb.in` | READABLE-AND-PARSEABLE | p4 wordpress |
| `wbgdrb.org` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbhealth.gov.in` | READS-FROM-ARCHIVE | wayback 20230830223636 |
| `wbhealthprotal.org` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbhed.gov.in` | READS-FROM-ARCHIVE | wayback 20230515175149 |
| `wbhidcoltd.com` | READABLE-NEEDS-BROWSER | p4 |
| `wbhousingboard.in` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbhrb.in` | READS-FROM-ARCHIVE | wayback 20251003232859 |
| `wbhrc.wb.gov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `wbic.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260612180632 |
| `wbidc.com` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbindustries.gov.in` | READS-FROM-ARCHIVE | wayback 20260812235355 |
| `wbiwd.gov.in` | READS-FROM-ARCHIVE | wayback 20260519184728 |
| `wbiwd.magicoweb.com` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbja.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260609172314 |
| `wbjeeb.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `wbjeeb.nic.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `wblabour.gov.in` | READS-FROM-ARCHIVE | wayback 20250502132827 |
| `wbldc.in` | READABLE-NEEDS-BROWSER | p4 |
| `wbllroa.in` | READABLE-AND-PARSEABLE | p4 wordpress |
| `wbmdfc.org` | READABLE-NO-LISTING | p4 |
| `wbminorityaffairs.in` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbmsc.co.in` | READABLE-NO-LISTING | p4 |
| `wbmsc.com` | READABLE-NEEDS-BROWSER | p4 |
| `wbmsc.gov.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `wbmsclrecruitment.in` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbnorthbengaldev.gov.in` | READS-FROM-ARCHIVE | wayback 20250502043720 |
| `wbpad.gov.in` | READS-FROM-ARCHIVE | wayback 20250419041920 |
| `wbpcb.gov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `wbpdcl.co.in` | READS-FROM-ARCHIVE | wayback 20250423114215 |
| `wbphed.gov.in` | READABLE-NO-LISTING | p4 |
| `wbpolice.gov.in` | READS-FROM-ARCHIVE | wayback 20260911064949 |
| `wbprb.applythrunet.co.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `wbprd.gov.in` | READS-FROM-ARCHIVE | wayback 20250426181645 |
| `wbprd.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260809130317 |
| `wbprms.in` | READABLE-NEEDS-BROWSER | p4 |
| `wbpsc.gov.in` | READS-FROM-ARCHIVE | wayback 20240625190628 |
| `wbpspm.gov.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `wbpwd.gov.in` | READS-FROM-ARCHIVE | wayback 20260411040450 |
| `wbsapcs.wbhealth.gov.in` | READABLE-NO-LISTING | p4 |
| `wbsedcl.in` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbsetcl.in` | READABLE-AND-PARSEABLE | p4 nic-portal |
| `wbsfdcltd.com` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbsidcl.in` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbslsa.bangla.gov.in` | READS-FROM-ARCHIVE | wayback 20250915133133 |
| `wbspmg.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20251206095441 |
| `wbsschelpdesk.com` | READABLE-LEGACY-CLIENT | ladder 2, my own route |
| `wbstcb.bank.in` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `wbswc.in` | READS-FROM-ARCHIVE | wayback 20250327205908 |
| `wbtc.co.in` | READS-FROM-ARCHIVE | wayback 20231213195537 |
| `wbtconline.in` | READABLE-NO-LISTING | p4 |
| `wbtdcc.org` | READABLE-AND-PARSEABLE | p4 custom-html |
| `wbtdcl.com` | READS-FROM-ARCHIVE | wayback 20241214014803 |
| `wbtdcl.wbtourismgov.in` | READABLE-NO-LISTING | p4 |
| `wbtenders.gov.in` | READABLE-NO-LISTING | p4 |
| `wbtidcl.com` | READABLE-AND-PARSEABLE | p4 wordpress |
| `wbtourism.gov.in` | READS-FROM-ARCHIVE | wayback 20260911052944 |
| `wburbanservices.org` | READABLE-NO-LISTING | p4 |
| `wbwridd.gov.in` | READS-FROM-ARCHIVE | wayback 20260521200230 |
| `wbxpress.com` | READABLE-NO-LISTING | p4 |
| `wbyouthservices.gov.in` | READS-FROM-ARCHIVE | wayback 20251217053325 |
| `wcdsw.wb.gov.in` | READS-FROM-ARCHIVE | wayback 20260701110456 |
| `webcsc.org` | READS-FROM-ARCHIVE | wayback 20220901182858 |
| `webcsc.org.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `webel-india.com` | READS-FROM-ARCHIVE | wayback 20230401134933 |
| `webel.in` | READS-FROM-ARCHIVE | wayback 20260809104200 |
| `webeltechnology.co.in` | NAME-NOT-RESOLVING | LISTED-AS-GIVEN-WITH-ALTERNATE-ROUTES |
| `webscte.co.in` | READABLE-NEEDS-BROWSER | p4 |
| `westbengal.nalsa.gov.in` | READABLE-AND-PARSEABLE | p4 s3waas |
| `westbengal.s3waas.gov.in` | READABLE-NO-LISTING | p4 |
| `westbengalforest.gov.in` | READS-FROM-ARCHIVE | wayback 20250420072608 |
| `westbengalssc.com` | READABLE-AND-PARSEABLE | p4 custom-asp-jsp |
| `westbengalssc.org` | READABLE-NO-LISTING | p4 |
| `wsmscsl.com` | READABLE-NEEDS-BROWSER | p4 |
| `wtl.co.in` | READS-FROM-ARCHIVE | wayback 20260715185825 |

