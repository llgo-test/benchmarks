# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16189704 | 14894128 |
| Dustin_humanize | 5309734 | 5471424 | 4799040 |
| Etcdctl | 26891251 | 33634256 | 31440368 |
| Gorm_schema | 10369168 | 12407720 | 11490848 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17351528 | 16089352 |
| Toml | 8195301 | 8961152 | 8173424 |
| Uber_zap | 11005831 | 14476224 | 13304032 |
| XGo | 19565378 | 23203864 | 21424320 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12590504 | 11671720 |
| Dustin_humanize | 3869776 | 3927584 | 3471048 |
| Etcdctl | 20635408 | 26449184 | 24908224 |
| Gorm_schema | 7727992 | 9494928 | 8809952 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13330888 | 12357336 |
| Toml | 6092544 | 6824664 | 6257104 |
| Uber_zap | 8182480 | 11104216 | 10217288 |
| XGo | 14344784 | 17937544 | 16654920 |

4 paired size measurements are missing; excluded from DWARF comparisons.
