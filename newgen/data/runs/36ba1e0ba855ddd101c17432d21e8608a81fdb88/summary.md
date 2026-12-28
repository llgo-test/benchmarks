# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 55994504 | 29947336 |
| Dustin_humanize | 5309734 | 16966288 | 8033576 |
| Etcdctl | 26891251 | 113563648 | 60749056 |
| Gorm_schema | 10369168 | 45633248 | 23218320 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66392736 | 34531752 |
| Toml | 8195301 | 28916304 | 14844720 |
| Uber_zap | 11005831 | 52578192 | 27126784 |
| XGo | 19565378 | 88258816 | 44573584 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47318176 | 22176920 |
| Dustin_humanize | 3869776 | 13776496 | 5613728 |
| Etcdctl | 20635408 | 96095712 | 43351608 |
| Gorm_schema | 7727992 | 38601576 | 16607576 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 56028296 | 24388632 |
| Toml | 6092544 | 24126240 | 10650248 |
| Uber_zap | 8182480 | 44040752 | 19208624 |
| XGo | 14344784 | 74426568 | 31581792 |

4 paired size measurements are missing; excluded from DWARF comparisons.
