# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18818864 | 16682744 |
| Dustin_humanize | 5309734 | 5875968 | 4930368 |
| Etcdctl | 26891251 | 37762672 | 33820904 |
| Gorm_schema | 10369168 | 13571440 | 12104928 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20313224 | 18178824 |
| Toml | 8195301 | 9766072 | 8523776 |
| Uber_zap | 11005831 | 17709752 | 15638696 |
| XGo | 19565378 | 26700240 | 23656224 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14994816 | 13455048 |
| Dustin_humanize | 3869776 | 4312608 | 3663472 |
| Etcdctl | 20635408 | 30123328 | 27004296 |
| Gorm_schema | 7727992 | 10614288 | 9475024 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15936008 | 14201112 |
| Toml | 6092544 | 7553352 | 6665016 |
| Uber_zap | 8182480 | 13815328 | 12263848 |
| XGo | 14344784 | 20945536 | 18739608 |

4 paired size measurements are missing; excluded from DWARF comparisons.
