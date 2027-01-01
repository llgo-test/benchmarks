# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18154952 | 16483672 |
| Dustin_humanize | 5309734 | 5644384 | 4861200 |
| Etcdctl | 26891251 | 36782048 | 33740176 |
| Gorm_schema | 10369168 | 13384312 | 12151864 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18624928 | 16976912 |
| Toml | 8195301 | 9473832 | 8480352 |
| Uber_zap | 11005831 | 17110152 | 15500688 |
| XGo | 19565378 | 25710680 | 23295768 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14352104 | 13206456 |
| Dustin_humanize | 3869776 | 4089064 | 3569168 |
| Etcdctl | 20635408 | 29289184 | 27120880 |
| Gorm_schema | 7727992 | 10392144 | 9498392 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 14490768 | 13259936 |
| Toml | 6092544 | 7284232 | 6594136 |
| Uber_zap | 8182480 | 13292256 | 12146680 |
| XGo | 14344784 | 20038336 | 18391504 |

4 paired size measurements are missing; excluded from DWARF comparisons.
