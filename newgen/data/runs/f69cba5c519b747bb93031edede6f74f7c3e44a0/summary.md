# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 55999368 | 29948408 |
| Dustin_humanize | 5309734 | 16972080 | 8035208 |
| Etcdctl | 26891251 | 113568232 | 60734648 |
| Gorm_schema | 10369168 | 45638096 | 23219704 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66399160 | 34532584 |
| Toml | 8195301 | 28921704 | 14846600 |
| Uber_zap | 11005831 | 52583840 | 27127904 |
| XGo | 19565378 | 88264760 | 44565304 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47322712 | 22178104 |
| Dustin_humanize | 3869776 | 13780680 | 5614848 |
| Etcdctl | 20635408 | 96100280 | 43348576 |
| Gorm_schema | 7727992 | 38606112 | 16608776 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 56032840 | 24389896 |
| Toml | 6092544 | 24130416 | 10651376 |
| Uber_zap | 8182480 | 44045288 | 19209824 |
| XGo | 14344784 | 74431040 | 31579376 |

4 paired size measurements are missing; excluded from DWARF comparisons.
