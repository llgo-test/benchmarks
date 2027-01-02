# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16537360 | 15453920 |
| Dustin_humanize | 5309734 | 5519200 | 4897496 |
| Etcdctl | 26891251 | 34874064 | 33047392 |
| Gorm_schema | 10369168 | 12785096 | 12027320 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17803320 | 16784448 |
| Toml | 8195301 | 9051904 | 8370720 |
| Uber_zap | 11005831 | 14676712 | 13723024 |
| XGo | 19565378 | 23548512 | 22117192 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12950552 | 12113440 |
| Dustin_humanize | 3869776 | 3961320 | 3524080 |
| Etcdctl | 20635408 | 27637880 | 26150168 |
| Gorm_schema | 7727992 | 9846536 | 9211224 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13776592 | 12893632 |
| Toml | 6092544 | 6900424 | 6374688 |
| Uber_zap | 8182480 | 11292976 | 10497072 |
| XGo | 14344784 | 18285192 | 17137368 |

4 paired size measurements are missing; excluded from DWARF comparisons.
