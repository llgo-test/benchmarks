# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18806856 | 16632552 |
| Dustin_humanize | 5309734 | 5879264 | 4913176 |
| Etcdctl | 26891251 | 37743224 | 33679680 |
| Gorm_schema | 10369168 | 13602720 | 12094512 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20331568 | 18166504 |
| Toml | 8195301 | 9769272 | 8508744 |
| Uber_zap | 11005831 | 17699328 | 15597848 |
| XGo | 19565378 | 26652640 | 23549792 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14952920 | 13404648 |
| Dustin_humanize | 3869776 | 4298896 | 3636040 |
| Etcdctl | 20635408 | 30009552 | 26888744 |
| Gorm_schema | 7727992 | 10596728 | 9451264 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15910280 | 14176160 |
| Toml | 6092544 | 7534832 | 6637088 |
| Uber_zap | 8182480 | 13775672 | 12219488 |
| XGo | 14344784 | 20861512 | 18639680 |

4 paired size measurements are missing; excluded from DWARF comparisons.
