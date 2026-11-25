# Jobs search aliases (provenance)

`x8-search-aliases.json` is a verbatim copy of `apexia_synthesis/data/x8_aliases.json`, the table printed by the M2 X8 search wave
(`apexia_synthesis/M2_WAVE_X1_X13.md`, section "X8"). It is the only source of search aliases and of the Bengali→English
expansion terms in this repository. Nothing in it was written during M4.

Known discrepancy (recorded, not corrected here): the M2 wave text says "123 entries now carry aliases", but the file contains
10 authority entries. Only the 10 entries present in the file are used. Each alias key must match an authority slug in
`public/data/jobs/authorities.json`; keys without a match are reported by the build.
