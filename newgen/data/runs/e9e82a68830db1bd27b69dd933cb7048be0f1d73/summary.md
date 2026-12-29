# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23458104 | 19435256 |
| Dustin_humanize | 5309734 | 7207008 | 5568464 |
| Etcdctl | 26891251 | 49722648 | 41633336 |
| Gorm_schema | 10369168 | 18542000 | 15328808 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27571264 | 22837776 |
| Toml | 8195301 | 12306264 | 9994624 |
| Uber_zap | 11005831 | 22083224 | 18094200 |
| XGo | 19565378 | 34455608 | 28600776 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18537400 | 15687656 |
| Dustin_humanize | 3869776 | 5261520 | 4192488 |
| Etcdctl | 20635408 | 39549960 | 33092632 |
| Gorm_schema | 7727992 | 14456320 | 12059032 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21504232 | 17905000 |
| Toml | 6092544 | 9478608 | 7870600 |
| Uber_zap | 8182480 | 17083664 | 14200080 |
| XGo | 14344784 | 26726024 | 22571232 |

4 paired size measurements are missing; excluded from DWARF comparisons.
