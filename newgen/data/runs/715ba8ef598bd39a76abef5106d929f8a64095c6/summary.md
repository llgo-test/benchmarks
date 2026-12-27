# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 55956472 | 29912344 |
| Dustin_humanize | 5309734 | 16917000 | 8003072 |
| Etcdctl | 26891251 | 113335784 | 60645576 |
| Gorm_schema | 10369168 | 45218176 | 23022856 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66120344 | 34398832 |
| Toml | 8195301 | 28879576 | 14814528 |
| Uber_zap | 11005831 | 52534504 | 27078088 |
| XGo | 19565378 | 88088424 | 44494656 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47313168 | 22157840 |
| Dustin_humanize | 3869776 | 13747032 | 5594632 |
| Etcdctl | 20635408 | 95917992 | 43265024 |
| Gorm_schema | 7727992 | 38236616 | 16446416 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55801984 | 24277640 |
| Toml | 6092544 | 24112976 | 10627288 |
| Uber_zap | 8182480 | 44016688 | 19177112 |
| XGo | 14344784 | 74301064 | 31511496 |

4 paired size measurements are missing; excluded from DWARF comparisons.
