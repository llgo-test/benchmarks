# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 42239096 | 23466136 |
| Dustin_humanize | 5309734 | 13580816 | 6614864 |
| Etcdctl | 26891251 | 92051640 | 50773016 |
| Gorm_schema | 10369168 | 36211352 | 19027376 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 52800424 | 28271696 |
| Toml | 8195301 | 22746768 | 12077904 |
| Uber_zap | 11005831 | 41351688 | 21993976 |
| XGo | 19565378 | 66756440 | 34918280 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 35958872 | 17344792 |
| Dustin_humanize | 3869776 | 11106360 | 4606144 |
| Etcdctl | 20635408 | 78937992 | 36577016 |
| Gorm_schema | 7727992 | 30896104 | 13707488 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 45030224 | 20115088 |
| Toml | 6092544 | 19131432 | 8690024 |
| Uber_zap | 8182480 | 35006488 | 15627072 |
| XGo | 14344784 | 56811120 | 24830072 |

4 paired size measurements are missing; excluded from DWARF comparisons.
