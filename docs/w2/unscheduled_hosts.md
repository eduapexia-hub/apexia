# The 44 hosts with no cadence — D36 vs Blueprint v2 §5

Blueprint v2 §5 puts archive-read and quiet bodies on COLD (daily). D36 leaves these hosts with cadence `none`
until W7 measures their routes. Logged in `BLUEPRINT_V2_ERRATA.md`. `identity.cadence_sum` counts them in the
`unscheduled` bucket, so the total still closes at 218.

| # | host | route (watch_config.methods) |
|---|---|---|
| 1 | `alipurduaruniversity.ac.in` | pending-egress |
| 2 | `applythrunet.co.in` | archive + browser-link |
| 3 | `chandernagoremunicipalcorporation.org.in` | direct |
| 4 | `chc.formflix.org` | archive + browser-link |
| 5 | `coochbeharwb.in` | none-listed |
| 6 | `dstbt.bangla.gov.in` | archive + browser-link |
| 7 | `hmcgov.in` | none-listed |
| 8 | `icad.wb.gov.in` | archive + browser-link |
| 9 | `icdspsbdn.in` | legacy-tls + direct |
| 10 | `icdsrecruitmentpsbdn.in` | direct |
| 11 | `meels.wb.gov.in` | direct |
| 12 | `mscwbonline.applythrunet.co.in` | direct |
| 13 | `north24parganashealth.org` | direct |
| 14 | `nres.wb.gov.in` | archive + browser-link |
| 15 | `old.westbengalssc.com` | direct |
| 16 | `par.wb.gov.in` | archive + browser-link |
| 17 | `peir.wb.gov.in` | archive + browser-link |
| 18 | `portal.wbme.org` | direct |
| 19 | `pscwbapplication.in` | direct |
| 20 | `ranirashmonigreenuniversity.ac.in` | pending-egress |
| 21 | `rbu.ac.in` | pending-egress |
| 22 | `s24pgs.in` | direct |
| 23 | `srlmmis.in` | direct |
| 24 | `wbbeprimary.org` | direct |
| 25 | `wbbpe.org` | archive + browser-link |
| 26 | `wbbpeonline.com` | direct |
| 27 | `wbbprimaryeducation.org` | none-listed |
| 28 | `wbfdc.net` | direct |
| 29 | `wbfpih.gov.in` | archive + browser-link |
| 30 | `wbgdrb.applythrunet.co.in` | direct |
| 31 | `wbgdrb.in` | direct |
| 32 | `wbhealthprotal.org` | direct |
| 33 | `wbiwd.magicoweb.com` | direct |
| 34 | `wbldc.in` | direct |
| 35 | `wbllroa.in` | direct |
| 36 | `wbmsc.co.in` | direct |
| 37 | `wbpad.gov.in` | archive + browser-link |
| 38 | `wbprb.applythrunet.co.in` | direct |
| 39 | `wbpsc.gov.in` | archive + browser-link |
| 40 | `wbpspm.gov.in` | none-listed |
| 41 | `wbsschelpdesk.com` | legacy-tls + direct |
| 42 | `wbxpress.com` | direct |
| 43 | `webcsc.org.in` | none-listed |
| 44 | `westbengalssc.org` | direct |
