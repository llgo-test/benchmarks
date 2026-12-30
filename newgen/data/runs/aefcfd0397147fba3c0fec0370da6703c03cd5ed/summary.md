# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18836840 | 16693792 |
| Dustin_humanize | 5309734 | 5892424 | 4940952 |
| Etcdctl | 26891251 | 37778624 | 33846312 |
| Gorm_schema | 10369168 | 13595336 | 12119448 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20330272 | 18189192 |
| Toml | 8195301 | 9782608 | 8534728 |
| Uber_zap | 11005831 | 17727960 | 15651544 |
| XGo | 19565378 | 26730352 | 23668888 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15002984 | 13457800 |
| Dustin_humanize | 3869776 | 4320264 | 3665968 |
| Etcdctl | 20635408 | 30130504 | 27014968 |
| Gorm_schema | 7727992 | 10625296 | 9478824 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15943672 | 14203608 |
| Toml | 6092544 | 7560960 | 6667640 |
| Uber_zap | 8182480 | 13823640 | 12266872 |
| XGo | 14344784 | 20958536 | 18742344 |

4 paired size measurements are missing; excluded from DWARF comparisons.
