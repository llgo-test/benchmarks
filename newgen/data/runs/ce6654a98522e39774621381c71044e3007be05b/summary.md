# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18828032 | 16688168 |
| Dustin_humanize | 5309734 | 5884880 | 4935616 |
| Etcdctl | 26891251 | 37771192 | 33827008 |
| Gorm_schema | 10369168 | 13580168 | 12110688 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20322192 | 18184184 |
| Toml | 8195301 | 9774720 | 8529544 |
| Uber_zap | 11005831 | 17718504 | 15644728 |
| XGo | 19565378 | 26708736 | 23661664 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15000184 | 13458024 |
| Dustin_humanize | 3869776 | 4317984 | 3666432 |
| Etcdctl | 20635408 | 30128656 | 27007368 |
| Gorm_schema | 7727992 | 10619648 | 9478016 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15941368 | 14204088 |
| Toml | 6092544 | 7558704 | 6667960 |
| Uber_zap | 8182480 | 13820704 | 12266840 |
| XGo | 14344784 | 20950856 | 18742648 |

4 paired size measurements are missing; excluded from DWARF comparisons.
