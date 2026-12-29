# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 20173832 | 17788976 |
| Dustin_humanize | 5309734 | 6372032 | 5261480 |
| Etcdctl | 26891251 | 42143136 | 37579544 |
| Gorm_schema | 10369168 | 15710160 | 13885048 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 23310360 | 20693576 |
| Toml | 8195301 | 10537016 | 9127280 |
| Uber_zap | 11005831 | 18970520 | 16694040 |
| XGo | 19565378 | 28455616 | 25174200 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 16198032 | 14471152 |
| Dustin_humanize | 3869776 | 4689888 | 3980992 |
| Etcdctl | 20635408 | 33881144 | 30470760 |
| Gorm_schema | 7727992 | 12385240 | 11079408 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 18463344 | 16500408 |
| Toml | 6092544 | 8219048 | 7240488 |
| Uber_zap | 8182480 | 14983808 | 13264000 |
| XGo | 14344784 | 22583896 | 20171424 |

4 paired size measurements are missing; excluded from DWARF comparisons.
