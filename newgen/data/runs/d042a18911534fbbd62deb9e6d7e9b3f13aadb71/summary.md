# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 42229104 | 23464296 |
| Dustin_humanize | 5309734 | 13573320 | 6610688 |
| Etcdctl | 26891251 | 92037752 | 50773264 |
| Gorm_schema | 10369168 | 36201336 | 19025288 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 52788480 | 28272792 |
| Toml | 8195301 | 22737920 | 12075096 |
| Uber_zap | 11005831 | 41340968 | 21993560 |
| XGo | 19565378 | 66745056 | 34919120 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 35949336 | 17344040 |
| Dustin_humanize | 3869776 | 11098920 | 4602664 |
| Etcdctl | 20635408 | 78924696 | 36580360 |
| Gorm_schema | 7727992 | 30886160 | 13707336 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 45018736 | 20117864 |
| Toml | 6092544 | 19123248 | 8688336 |
| Uber_zap | 8182480 | 34996168 | 15627728 |
| XGo | 14344784 | 56800040 | 24832704 |

4 paired size measurements are missing; excluded from DWARF comparisons.
