# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18817608 | 16680848 |
| Dustin_humanize | 5309734 | 5873592 | 4928344 |
| Etcdctl | 26891251 | 37761248 | 33822040 |
| Gorm_schema | 10369168 | 13568904 | 12103096 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20312088 | 18176584 |
| Toml | 8195301 | 9764768 | 8521704 |
| Uber_zap | 11005831 | 17708312 | 15637280 |
| XGo | 19565378 | 26701096 | 23656344 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14994080 | 13454008 |
| Dustin_humanize | 3869776 | 4311144 | 3662432 |
| Etcdctl | 20635408 | 30122584 | 27004440 |
| Gorm_schema | 7727992 | 10612808 | 9473984 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15935264 | 14200072 |
| Toml | 6092544 | 7552600 | 6663960 |
| Uber_zap | 8182480 | 13814584 | 12262808 |
| XGo | 14344784 | 20946240 | 18739768 |

4 paired size measurements are missing; excluded from DWARF comparisons.
