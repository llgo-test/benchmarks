# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18830328 | 16689784 |
| Dustin_humanize | 5309734 | 5887016 | 4937464 |
| Etcdctl | 26891251 | 37773456 | 33852456 |
| Gorm_schema | 10369168 | 13589320 | 12115600 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20324272 | 18185800 |
| Toml | 8195301 | 9777040 | 8530992 |
| Uber_zap | 11005831 | 17720800 | 15646056 |
| XGo | 19565378 | 26723688 | 23665544 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15001064 | 13458504 |
| Dustin_humanize | 3869776 | 4318856 | 3666832 |
| Etcdctl | 20635408 | 30129616 | 27023728 |
| Gorm_schema | 7727992 | 10623792 | 9479760 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15942288 | 14204560 |
| Toml | 6092544 | 7559600 | 6668400 |
| Uber_zap | 8182480 | 13821560 | 12267288 |
| XGo | 14344784 | 20957048 | 18744088 |

4 paired size measurements are missing; excluded from DWARF comparisons.
