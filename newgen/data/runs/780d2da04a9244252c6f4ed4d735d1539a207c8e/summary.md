# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 19069560 | 16868656 |
| Dustin_humanize | 5309734 | 5930816 | 4950504 |
| Etcdctl | 26891251 | 38254608 | 34153104 |
| Gorm_schema | 10369168 | 13834936 | 12296600 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20655832 | 18459552 |
| Toml | 8195301 | 9875832 | 8595584 |
| Uber_zap | 11005831 | 17936344 | 15808184 |
| XGo | 19565378 | 26947224 | 23812176 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15180776 | 13609976 |
| Dustin_humanize | 3869776 | 4342944 | 3669888 |
| Etcdctl | 20635408 | 30487248 | 27330720 |
| Gorm_schema | 7727992 | 10805064 | 9639952 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16208592 | 14446840 |
| Toml | 6092544 | 7630624 | 6718888 |
| Uber_zap | 8182480 | 13981608 | 12403808 |
| XGo | 14344784 | 21109984 | 18859288 |

4 paired size measurements are missing; excluded from DWARF comparisons.
