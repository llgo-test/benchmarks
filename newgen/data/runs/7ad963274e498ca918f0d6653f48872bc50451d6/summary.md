# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 20277936 | 17836232 |
| Dustin_humanize | 5309734 | 6382224 | 5260760 |
| Etcdctl | 26891251 | 42319096 | 37596064 |
| Gorm_schema | 10369168 | 15740144 | 13864792 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 23308464 | 20600800 |
| Toml | 8195301 | 10568408 | 9130880 |
| Uber_zap | 11005831 | 19030080 | 16685040 |
| XGo | 19565378 | 28617040 | 25234776 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 16217808 | 14523440 |
| Dustin_humanize | 3869776 | 4673448 | 3973288 |
| Etcdctl | 20635408 | 33895792 | 30528776 |
| Gorm_schema | 7727992 | 12359056 | 11067328 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 18380416 | 16438256 |
| Toml | 6092544 | 8208016 | 7243704 |
| Uber_zap | 8182480 | 14966672 | 13275552 |
| XGo | 14344784 | 22599960 | 20229856 |

4 paired size measurements are missing; excluded from DWARF comparisons.
