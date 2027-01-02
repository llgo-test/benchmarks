# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 17770624 | 16595256 |
| Dustin_humanize | 5309734 | 5816904 | 5189344 |
| Etcdctl | 26891251 | 38002184 | 35887536 |
| Gorm_schema | 10369168 | 13810392 | 12956528 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 19237880 | 18111368 |
| Toml | 8195301 | 9666088 | 8947856 |
| Uber_zap | 11005831 | 15789456 | 14754872 |
| XGo | 19565378 | 25695408 | 24087640 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14040032 | 13132960 |
| Dustin_humanize | 3869776 | 4227784 | 3784784 |
| Etcdctl | 20635408 | 30387024 | 28656840 |
| Gorm_schema | 7727992 | 10755880 | 10042024 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15033048 | 14054816 |
| Toml | 6092544 | 7443776 | 6887456 |
| Uber_zap | 8182480 | 12264696 | 11407336 |
| XGo | 14344784 | 20159272 | 18885184 |

4 paired size measurements are missing; excluded from DWARF comparisons.
