# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18838008 | 16700496 |
| Dustin_humanize | 5309734 | 5888456 | 4940032 |
| Etcdctl | 26891251 | 37816304 | 33816480 |
| Gorm_schema | 10369168 | 13591880 | 12123504 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20337280 | 18207752 |
| Toml | 8195301 | 9782776 | 8540328 |
| Uber_zap | 11005831 | 17731776 | 15662552 |
| XGo | 19565378 | 26758840 | 23706664 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15006408 | 13461568 |
| Dustin_humanize | 3869776 | 4318136 | 3663056 |
| Etcdctl | 20635408 | 30164112 | 26994832 |
| Gorm_schema | 7727992 | 10625600 | 9480232 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15953840 | 14218256 |
| Toml | 6092544 | 7563184 | 6671264 |
| Uber_zap | 8182480 | 13829584 | 12275536 |
| XGo | 14344784 | 20988472 | 18775408 |

4 paired size measurements are missing; excluded from DWARF comparisons.
