# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18817832 | 16646512 |
| Dustin_humanize | 5309734 | 5884824 | 4916544 |
| Etcdctl | 26891251 | 37751368 | 33689640 |
| Gorm_schema | 10369168 | 13621800 | 12105160 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20343272 | 18177584 |
| Toml | 8195301 | 9778072 | 8513224 |
| Uber_zap | 11005831 | 17714344 | 15611232 |
| XGo | 19565378 | 26675168 | 23573176 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14956304 | 13408000 |
| Dustin_humanize | 3869776 | 4300872 | 3637384 |
| Etcdctl | 20635408 | 30013816 | 26892288 |
| Gorm_schema | 7727992 | 10603600 | 9456888 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15913880 | 14178896 |
| Toml | 6092544 | 7538472 | 6638976 |
| Uber_zap | 8182480 | 13780224 | 12222624 |
| XGo | 14344784 | 20873792 | 18649928 |

4 paired size measurements are missing; excluded from DWARF comparisons.
