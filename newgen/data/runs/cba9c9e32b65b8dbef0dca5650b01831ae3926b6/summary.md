# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16481296 | 15164872 |
| Dustin_humanize | 5309734 | 5549464 | 4870248 |
| Etcdctl | 26891251 | 34441576 | 32159536 |
| Gorm_schema | 10369168 | 12620800 | 11687696 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17663944 | 16373560 |
| Toml | 8195301 | 9106528 | 8304096 |
| Uber_zap | 11005831 | 14728624 | 13538464 |
| XGo | 19565378 | 23781952 | 21944216 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12589656 | 11671800 |
| Dustin_humanize | 3869776 | 3926968 | 3471256 |
| Etcdctl | 20635408 | 26466760 | 24906944 |
| Gorm_schema | 7727992 | 9493424 | 8809560 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13329432 | 12356984 |
| Toml | 6092544 | 6823440 | 6256976 |
| Uber_zap | 8182480 | 11102536 | 10216832 |
| XGo | 14344784 | 17942056 | 16653328 |

4 paired size measurements are missing; excluded from DWARF comparisons.
