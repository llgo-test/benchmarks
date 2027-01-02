# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 17113752 | 16069784 |
| Dustin_humanize | 5309734 | 5653688 | 5043248 |
| Etcdctl | 26891251 | 36146392 | 34406392 |
| Gorm_schema | 10369168 | 13253424 | 12523784 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18474480 | 17488800 |
| Toml | 8195301 | 9348104 | 8686064 |
| Uber_zap | 11005831 | 15205112 | 14285008 |
| XGo | 19565378 | 24672816 | 23318240 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 13479320 | 12665320 |
| Dustin_humanize | 3869776 | 4086880 | 3654992 |
| Etcdctl | 20635408 | 28784296 | 27351904 |
| Gorm_schema | 7727992 | 10280984 | 9659384 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 14388992 | 13527248 |
| Toml | 6092544 | 7174824 | 6659232 |
| Uber_zap | 8182480 | 11773616 | 10999088 |
| XGo | 14344784 | 19316504 | 18217752 |

4 paired size measurements are missing; excluded from DWARF comparisons.
