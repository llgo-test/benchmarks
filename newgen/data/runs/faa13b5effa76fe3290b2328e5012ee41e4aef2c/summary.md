# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 56005784 | 29949952 |
| Dustin_humanize | 5309734 | 16976128 | 8036248 |
| Etcdctl | 26891251 | 113573240 | 60735688 |
| Gorm_schema | 10369168 | 45643288 | 23220152 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66405160 | 34534392 |
| Toml | 8195301 | 28926680 | 14847568 |
| Uber_zap | 11005831 | 52589328 | 27128160 |
| XGo | 19565378 | 88271720 | 44567392 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47327024 | 22179472 |
| Dustin_humanize | 3869776 | 13783400 | 5615600 |
| Etcdctl | 20635408 | 96104560 | 43349944 |
| Gorm_schema | 7727992 | 38608848 | 16609528 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 56037144 | 24391256 |
| Toml | 6092544 | 24133152 | 10652128 |
| Uber_zap | 8182480 | 44049600 | 19211176 |
| XGo | 14344784 | 74435336 | 31580736 |

4 paired size measurements are missing; excluded from DWARF comparisons.
