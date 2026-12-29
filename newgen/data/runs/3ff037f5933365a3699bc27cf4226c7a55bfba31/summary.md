# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23455280 | 19465984 |
| Dustin_humanize | 5309734 | 7208176 | 5578696 |
| Etcdctl | 26891251 | 49715456 | 41682208 |
| Gorm_schema | 10369168 | 18465704 | 15286096 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27497376 | 22823504 |
| Toml | 8195301 | 12279288 | 9998032 |
| Uber_zap | 11005831 | 22031904 | 18080072 |
| XGo | 19565378 | 34276416 | 28484440 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18517008 | 15709576 |
| Dustin_humanize | 3869776 | 5241032 | 4191544 |
| Etcdctl | 20635408 | 39513944 | 33125592 |
| Gorm_schema | 7727992 | 14369928 | 12018296 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21415616 | 17880664 |
| Toml | 6092544 | 9432096 | 7861376 |
| Uber_zap | 8182480 | 17013608 | 14175448 |
| XGo | 14344784 | 26540880 | 22461304 |

4 paired size measurements are missing; excluded from DWARF comparisons.
