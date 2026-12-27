# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 56526912 | 30793328 |
| Dustin_humanize | 5309734 | 16964120 | 8101040 |
| Etcdctl | 26891251 | 113070056 | 60965544 |
| Gorm_schema | 10369168 | 45022016 | 23152464 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 65925656 | 34560152 |
| Toml | 8195301 | 29333560 | 15192720 |
| Uber_zap | 11005831 | 53458768 | 27753248 |
| XGo | 19565378 | 88833456 | 45162192 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47873688 | 22703560 |
| Dustin_humanize | 3869776 | 13832776 | 5662352 |
| Etcdctl | 20635408 | 95712552 | 43332568 |
| Gorm_schema | 7727992 | 38098328 | 16491528 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55663432 | 24325208 |
| Toml | 6092544 | 24575520 | 10898144 |
| Uber_zap | 8182480 | 44924488 | 19621736 |
| XGo | 14344784 | 75017112 | 31905248 |

4 paired size measurements are missing; excluded from DWARF comparisons.
