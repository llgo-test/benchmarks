# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18590968 | 16408360 |
| Dustin_humanize | 5309734 | 5834728 | 4859104 |
| Etcdctl | 26891251 | 37973568 | 33903776 |
| Gorm_schema | 10369168 | 13727744 | 12197536 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20530504 | 18346656 |
| Toml | 8195301 | 9789040 | 8512880 |
| Uber_zap | 11005831 | 17799296 | 15683304 |
| XGo | 19565378 | 26686864 | 23575928 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14709472 | 13155136 |
| Dustin_humanize | 3869776 | 4248672 | 3578568 |
| Etcdctl | 20635408 | 30223416 | 27091496 |
| Gorm_schema | 7727992 | 10699880 | 9539840 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16086128 | 14333928 |
| Toml | 6092544 | 7545360 | 6635936 |
| Uber_zap | 8182480 | 13848536 | 12279720 |
| XGo | 14344784 | 20857496 | 18626472 |

4 paired size measurements are missing; excluded from DWARF comparisons.
