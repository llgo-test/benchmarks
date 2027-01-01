# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18825248 | 16665704 |
| Dustin_humanize | 5309734 | 5887056 | 4925720 |
| Etcdctl | 26891251 | 37776904 | 33834416 |
| Gorm_schema | 10369168 | 13585104 | 12112888 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20324688 | 18188728 |
| Toml | 8195301 | 9775720 | 8522584 |
| Uber_zap | 11005831 | 17715232 | 15628392 |
| XGo | 19565378 | 26742648 | 23658592 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14977296 | 13430120 |
| Dustin_humanize | 3869776 | 4307968 | 3645608 |
| Etcdctl | 20635408 | 30112392 | 26996984 |
| Gorm_schema | 7727992 | 10607448 | 9463160 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15924488 | 14193936 |
| Toml | 6092544 | 7545240 | 6647640 |
| Uber_zap | 8182480 | 13796432 | 12241528 |
| XGo | 14344784 | 20950064 | 18726240 |

4 paired size measurements are missing; excluded from DWARF comparisons.
