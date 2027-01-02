# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16184416 | 14890544 |
| Dustin_humanize | 5309734 | 5466352 | 4795368 |
| Etcdctl | 26891251 | 33628864 | 31436328 |
| Gorm_schema | 10369168 | 12402776 | 11486888 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17346472 | 16085856 |
| Toml | 8195301 | 8956080 | 8169808 |
| Uber_zap | 11005831 | 14471344 | 13300544 |
| XGo | 19565378 | 23198504 | 21420928 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12587680 | 11670008 |
| Dustin_humanize | 3869776 | 3924776 | 3469328 |
| Etcdctl | 20635408 | 26446360 | 24906504 |
| Gorm_schema | 7727992 | 9492096 | 8808208 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13328048 | 12355616 |
| Toml | 6092544 | 6821768 | 6255384 |
| Uber_zap | 8182480 | 11101392 | 10215576 |
| XGo | 14344784 | 17934736 | 16653232 |

4 paired size measurements are missing; excluded from DWARF comparisons.
