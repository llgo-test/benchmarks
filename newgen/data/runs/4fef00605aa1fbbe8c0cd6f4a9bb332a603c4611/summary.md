# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 22552624 | 19455664 |
| Dustin_humanize | 5309734 | 6910200 | 5591536 |
| Etcdctl | 26891251 | 47604288 | 41985896 |
| Gorm_schema | 10369168 | 17685752 | 15379768 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 26210672 | 22848424 |
| Toml | 8195301 | 11771480 | 9985896 |
| Uber_zap | 11005831 | 21041328 | 18040112 |
| XGo | 19565378 | 32898752 | 28449536 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 17838792 | 15772472 |
| Dustin_humanize | 3869776 | 5005392 | 4215936 |
| Etcdctl | 20635408 | 37865776 | 33571736 |
| Gorm_schema | 7727992 | 13755536 | 12148248 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 20415824 | 17998888 |
| Toml | 6092544 | 9037272 | 7879056 |
| Uber_zap | 8182480 | 16265328 | 14221832 |
| XGo | 14344784 | 25599400 | 22571864 |

4 paired size measurements are missing; excluded from DWARF comparisons.
