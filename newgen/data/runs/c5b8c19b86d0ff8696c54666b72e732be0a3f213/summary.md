# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18931608 | 16756168 |
| Dustin_humanize | 5309734 | 5912616 | 4940312 |
| Etcdctl | 26891251 | 38040664 | 33975416 |
| Gorm_schema | 10369168 | 13761864 | 12240928 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20546584 | 18376736 |
| Toml | 8195301 | 9844848 | 8577120 |
| Uber_zap | 11005831 | 17827072 | 15719696 |
| XGo | 19565378 | 26746288 | 23640016 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15070920 | 13520608 |
| Dustin_humanize | 3869776 | 4329088 | 3663336 |
| Etcdctl | 20635408 | 30303688 | 27180440 |
| Gorm_schema | 7727992 | 10743736 | 9595104 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16117736 | 14380888 |
| Toml | 6092544 | 7605752 | 6704880 |
| Uber_zap | 8182480 | 13893352 | 12333864 |
| XGo | 14344784 | 20945392 | 18719688 |

4 paired size measurements are missing; excluded from DWARF comparisons.
