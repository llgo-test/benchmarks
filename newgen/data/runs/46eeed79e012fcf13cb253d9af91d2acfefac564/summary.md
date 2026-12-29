# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23069432 | 19209048 |
| Dustin_humanize | 5309734 | 7045376 | 5436152 |
| Etcdctl | 26891251 | 48634704 | 40814504 |
| Gorm_schema | 10369168 | 18101728 | 14977984 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27012352 | 22473616 |
| Toml | 8195301 | 12022144 | 9759248 |
| Uber_zap | 11005831 | 21640272 | 17819424 |
| XGo | 19565378 | 33607168 | 28005848 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18161928 | 15371440 |
| Dustin_humanize | 3869776 | 5132072 | 4077544 |
| Etcdctl | 20635408 | 38533880 | 32201744 |
| Gorm_schema | 7727992 | 14073488 | 11725112 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 20964872 | 17450976 |
| Toml | 6092544 | 9231112 | 7647336 |
| Uber_zap | 8182480 | 16653096 | 13831104 |
| XGo | 14344784 | 25907816 | 21887472 |

4 paired size measurements are missing; excluded from DWARF comparisons.
