# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 67898584 | 42619256 |
| Dustin_humanize | 5309734 | 20955240 | 11288512 |
| Etcdctl | 26891251 | 135458856 | 85562504 |
| Gorm_schema | 10369168 | 53667824 | 32222488 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 78516152 | 48301744 |
| Toml | 8195301 | 35260200 | 20981848 |
| Uber_zap | 11005831 | 64068816 | 38690400 |
| XGo | 19565378 | 106277608 | 63118744 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47873096 | 22703544 |
| Dustin_humanize | 3869776 | 13832184 | 5662336 |
| Etcdctl | 20635408 | 95711944 | 43332552 |
| Gorm_schema | 7727992 | 38097736 | 16491504 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55662840 | 24325184 |
| Toml | 6092544 | 24574944 | 10898128 |
| Uber_zap | 8182480 | 44923912 | 19621712 |
| XGo | 14344784 | 75016552 | 31905224 |

4 paired size measurements are missing; excluded from DWARF comparisons.
