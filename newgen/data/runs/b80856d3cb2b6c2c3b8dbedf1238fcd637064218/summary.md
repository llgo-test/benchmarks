# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 56526728 | 30793320 |
| Dustin_humanize | 5309734 | 16964200 | 8101048 |
| Etcdctl | 26891251 | 113070136 | 60965544 |
| Gorm_schema | 10369168 | 45022160 | 23152464 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 65925960 | 34560152 |
| Toml | 8195301 | 29333432 | 15192720 |
| Uber_zap | 11005831 | 53458632 | 27753256 |
| XGo | 19565378 | 88833224 | 45162192 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47873688 | 22703560 |
| Dustin_humanize | 3869776 | 13832792 | 5662352 |
| Etcdctl | 20635408 | 95712568 | 43332568 |
| Gorm_schema | 7727992 | 38098344 | 16491528 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55663448 | 24325208 |
| Toml | 6092544 | 24575520 | 10898144 |
| Uber_zap | 8182480 | 44924520 | 19621736 |
| XGo | 14344784 | 75017128 | 31905248 |

4 paired size measurements are missing; excluded from DWARF comparisons.
