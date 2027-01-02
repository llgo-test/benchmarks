# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 17113176 | 16069592 |
| Dustin_humanize | 5309734 | 5653184 | 5042992 |
| Etcdctl | 26891251 | 36145896 | 34405656 |
| Gorm_schema | 10369168 | 13252792 | 12523784 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18474296 | 17488416 |
| Toml | 8195301 | 9347424 | 8685824 |
| Uber_zap | 11005831 | 15204568 | 14285072 |
| XGo | 19565378 | 24672320 | 23317504 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 13479056 | 12665096 |
| Dustin_humanize | 3869776 | 4086568 | 3654824 |
| Etcdctl | 20635408 | 28784032 | 27351768 |
| Gorm_schema | 7727992 | 10280680 | 9659232 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 14388736 | 13527040 |
| Toml | 6092544 | 7174512 | 6659016 |
| Uber_zap | 8182480 | 11773352 | 10998880 |
| XGo | 14344784 | 19316208 | 18217632 |

4 paired size measurements are missing; excluded from DWARF comparisons.
