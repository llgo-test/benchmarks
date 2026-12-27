# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 67902768 | 42624016 |
| Dustin_humanize | 5309734 | 20951224 | 11287368 |
| Etcdctl | 26891251 | 135461664 | 85568704 |
| Gorm_schema | 10369168 | 53661912 | 32221424 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 78526464 | 48308400 |
| Toml | 8195301 | 35256368 | 20981096 |
| Uber_zap | 11005831 | 64072048 | 38695688 |
| XGo | 19565378 | — | — |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47876808 | 22708120 |
| Dustin_humanize | 3869776 | 13828976 | 5662120 |
| Etcdctl | 20635408 | 95712944 | 43337472 |
| Gorm_schema | 7727992 | 38092856 | 16491288 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55668408 | 24330984 |
| Toml | 6092544 | 24571792 | 10898152 |
| Uber_zap | 8182480 | 44926856 | 19626872 |
| XGo | 14344784 | — | — |

8 paired size measurements are missing; excluded from DWARF comparisons.
