# W2-D — categories, counted

| category | authorities |
|---|---|
| departments | 46 |
| state university | 31 |
| districts | 29 |
| education | 27 |
| psu | 20 |
| commissions | 17 |
| other | 15 |
| municipal | 15 |
| development authority | 13 |
| register member (WB-REC) | 11 |
| judiciary | 9 |
| health | 9 |
| transport | 7 |
| register member (WB-DA) | 6 |
| panchayat | 6 |
| power | 6 |
| master | 5 |
| police | 4 |
| register member (WB-MUN) | 1 |

Total: 277 · distinct: 19 · `identity.categories_sum_to_authorities` PASS.

## The 18 rows that are register members, not bodies

`select slug, name, category from jobs.authority where category like 'register member%' order by 1`

| slug | name | category |
|---|---|---|
| `asansol-durgapur-development-authority` | Asansol Durgapur Development Authority | register member (WB-DA) |
| `burdwan-development-authority` | Burdwan Development Authority | register member (WB-DA) |
| `chandannagore-municipal-corporation` | Chandannagore Municipal Corporation | register member (WB-MUN) |
| `college-service-commission` | College Service Commission | register member (WB-REC) |
| `digha-sankarpur-development-authority` | Digha Sankarpur Development Authority | register member (WB-DA) |
| `high-court-district-judiciary-route` | High Court / district judiciary route | register member (WB-REC) |
| `madrasah-service-commission` | Madrasah Service Commission | register member (WB-REC) |
| `midnapore-kharagpur-development-authority` | Midnapore Kharagpur Development Authority | register member (WB-DA) |
| `newtown-kolkata-development-authority` | Newtown Kolkata Development Authority | register member (WB-DA) |
| `prd-dlsc-wbprms` | PRD / DLSC / WBPRMS | register member (WB-REC) |
| `pscwb` | PSCWB | register member (WB-REC) |
| `siliguri-jalpaiguri-development-authority` | Siliguri Jalpaiguri Development Authority | register member (WB-DA) |
| `wb-municipal-service-commission` | WB Municipal Service Commission | register member (WB-REC) |
| `wbbpe` | WBBPE | register member (WB-REC) |
| `wbcssc` | WBCSSC | register member (WB-REC) |
| `wbhrb` | WBHRB | register member (WB-REC) |
| `wbphidcl-for-its-own-competitive-contract-recruitment` | WBPHIDCL for its own competitive contract recruitment | register member (WB-REC) |
| `wbprb` | WBPRB | register member (WB-REC) |

Each of these has **no host**. Their canonical counterparts are in the directory. Deleting them
blind would break `jobs.register_member.authority_slug`, so the fix is a remap plus a delete, task
`W2-D2`, and it is recorded rather than half-done.
