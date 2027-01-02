# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 17113960 | 16069952 |
| Dustin_humanize | 5309734 | 5653688 | 5043280 |
| Etcdctl | 26891251 | 36146336 | 34406528 |
| Gorm_schema | 10369168 | 13253416 | 12524056 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18474584 | 17488824 |
| Toml | 8195301 | 9348104 | 8686104 |
| Uber_zap | 11005831 | 15205120 | 14285056 |
| XGo | 19565378 | 24672808 | 23317424 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 13479352 | 12665320 |
| Dustin_humanize | 3869776 | 4086896 | 3654992 |
| Etcdctl | 20635408 | 28784328 | 27351904 |
| Gorm_schema | 7727992 | 10281000 | 9659384 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 14389024 | 13527248 |
| Toml | 6092544 | 7174824 | 6659232 |
| Uber_zap | 8182480 | 11773664 | 10999088 |
| XGo | 14344784 | 19316520 | 18217752 |

4 paired size measurements are missing; excluded from DWARF comparisons.
