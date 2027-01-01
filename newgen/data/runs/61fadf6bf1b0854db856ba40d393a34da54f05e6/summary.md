# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 17578704 | 15932384 |
| Dustin_humanize | 5309734 | 5486616 | 4712424 |
| Etcdctl | 26891251 | 35158936 | 32171784 |
| Gorm_schema | 10369168 | 12939312 | 11723840 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18001304 | 16373920 |
| Toml | 8195301 | 9198584 | 8215992 |
| Uber_zap | 11005831 | 16537944 | 14944672 |
| XGo | 19565378 | 24844088 | 22478064 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 13799840 | 12636464 |
| Dustin_humanize | 3869776 | 3952096 | 3430136 |
| Etcdctl | 20635408 | 27697992 | 25504488 |
| Gorm_schema | 7727992 | 9969640 | 9063496 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13891856 | 12638072 |
| Toml | 6092544 | 7031552 | 6330328 |
| Uber_zap | 8182480 | 12745208 | 11576744 |
| XGo | 14344784 | 19204832 | 17529712 |

4 paired size measurements are missing; excluded from DWARF comparisons.
