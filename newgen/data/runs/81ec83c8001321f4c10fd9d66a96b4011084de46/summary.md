# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16539408 | 15454952 |
| Dustin_humanize | 5309734 | 5521568 | 4899256 |
| Etcdctl | 26891251 | 34684536 | 32849904 |
| Gorm_schema | 10369168 | 12710192 | 11948976 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17633624 | 16607008 |
| Toml | 8195301 | 9054912 | 8372464 |
| Uber_zap | 11005831 | 14672440 | 13717224 |
| XGo | 19565378 | 23564488 | 22134144 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12951304 | 12113520 |
| Dustin_humanize | 3869776 | 3962616 | 3524824 |
| Etcdctl | 20635408 | 27463496 | 25968720 |
| Gorm_schema | 7727992 | 9776272 | 9138192 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13618384 | 12728416 |
| Toml | 6092544 | 6902000 | 6375456 |
| Uber_zap | 8182480 | 11288320 | 10490792 |
| XGo | 14344784 | 18300560 | 17154200 |

4 paired size measurements are missing; excluded from DWARF comparisons.
