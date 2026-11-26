# M1 — IS IT COMPLETE?

Twelve requirements of the M1 milestone, checked against the live system. **12/12 PASS.**

| # | requirement | verdict | evidence |
|---|---|---|---|
| 1 | every authority is a row with roles, label, origin and a corpus id | PASS | `{"total": 265, "corpus": 214, "named": 49, "added": 2, "with_host": 216, "no_roles": 0, "no_label": 0, "no_id": 0}` |
| 2 | four registers, every named body is a member, the shortfall is recorded | PASS | `{"registers": 4, "named": 57, "total": 70, "members": 57, "short": 0}` |
| 3 | one watch row per host, every one with a method order | PASS | `{"rows_": 216, "empty": 0, "with_listing": 78, "unassigned": 32} hosts=216` |
| 4 | 35 exams, 99 posts, 23 departments, 7 windows, and no exam without an authority or a post | PASS | `{"exams": 35, "posts": 99, "departments": 23, "vacancies": 7, "exam_authority": 59, "exam_post": 109, "authority_post": 183, "exams_no_authority": 0, ` |
| 5 | every authority answers the contact question, published or Not published | PASS | `{"total": 265, "empty": 0, "published": 72}` |
| 6 | search answers a public query | PASS | `clerk → 6 results` |
| 7 | the four database-backed downloads exist and are non-empty | PASS | `{"authorities.csv": 51881, "exams.csv": 13298, "posts.csv": 5323, "registers.csv": 1955}` |
| 8 | the live page carries all six sections | PASS | `HTTP 200, 20276 B, missing []` |
| 9 | every entity row records where it came from and when it was read | PASS | `{"auth_bad": 0, "exam_bad": 0, "post_bad": 0}` |
| 10 | a visitor reads the views, not the tables, and never an internal column | PASS | `view 200, table 401, internal column 400` |
| 11 | the state table still sums to 214 | PASS | `| **total** | **214** | |` |
| 12 | additions are within the cap of ten and are listed in ADDITIONS.md | PASS | `{"added": 2}` |

## Raw output

**authorities**

```
HTTP 201
[{"origin":"corpus","count":214},{"origin":"named-no-URL","count":49},{"origin":"added","count":2}]
```

**watch method sets**

```
HTTP 201
[{"methods":"[\"direct\"]","count":101},{"methods":"[\"archive\", \"browser-link\"]","count":89},{"methods":"[\"none-listed\"]","count":15},{"methods":"[\"browser-link\"]","count":4},{"methods":"[\"reader-relay\", \"archive\"]","count":4},{"methods":"[\"legacy-tls\", \"direct\"]","count":3}]
```

**registers**

```
HTTP 201
[{"key":"WB-DA","total":21,"named":8},{"key":"WB-MUN","total":7,"named":7},{"key":"WB-REC","total":11,"named":11},{"key":"WB-UNI","total":31,"named":31}]
```

**entities**

```
HTTP 201
[{"exams":35,"posts":99,"departments":23,"vacancies":7}]
```

