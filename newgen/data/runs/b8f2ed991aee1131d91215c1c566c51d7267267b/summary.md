# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 56553576 | 31528200 |
| Dustin_humanize | 5309734 | 17003888 | 8472528 |
| Etcdctl | 26891251 | 113075288 | 63716440 |
| Gorm_schema | 10369168 | 45011424 | 24152336 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 65911240 | 36012416 |
| Toml | 8195301 | 29301840 | 15861104 |
| Uber_zap | 11005831 | 53437264 | 28806448 |
| XGo | 19565378 | 88852720 | 47720720 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47884544 | 22984008 |
| Dustin_humanize | 3869776 | 13855768 | 5838384 |
| Etcdctl | 20635408 | 95701096 | 44638976 |
| Gorm_schema | 7727992 | 38069384 | 16935088 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55630312 | 24965912 |
| Toml | 6092544 | 24528576 | 11169664 |
| Uber_zap | 8182480 | 44885968 | 20077672 |
| XGo | 14344784 | 75019736 | 33083928 |

4 paired size measurements are missing; excluded from DWARF comparisons.
