# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16180568 | 14890328 |
| Dustin_humanize | 5309734 | 5464328 | 4795352 |
| Etcdctl | 26891251 | 33623328 | 31436488 |
| Gorm_schema | 10369168 | 12396304 | 11486648 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17340056 | 16085464 |
| Toml | 8195301 | 8953384 | 8169752 |
| Uber_zap | 11005831 | 14467088 | 13300440 |
| XGo | 19565378 | 23193096 | 21420872 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12586344 | 11669960 |
| Dustin_humanize | 3869776 | 3923472 | 3469312 |
| Etcdctl | 20635408 | 26445240 | 24906376 |
| Gorm_schema | 7727992 | 9489608 | 8808096 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13325384 | 12355456 |
| Toml | 6092544 | 6820128 | 6255352 |
| Uber_zap | 8182480 | 11099488 | 10215528 |
| XGo | 14344784 | 17934104 | 16653184 |

4 paired size measurements are missing; excluded from DWARF comparisons.
