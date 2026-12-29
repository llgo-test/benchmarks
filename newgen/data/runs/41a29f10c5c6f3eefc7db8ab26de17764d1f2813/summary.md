# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 22848728 | 19556464 |
| Dustin_humanize | 5309734 | 6995128 | 5610856 |
| Etcdctl | 26891251 | 48272280 | 42283960 |
| Gorm_schema | 10369168 | 17955168 | 15469640 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 26599224 | 22993216 |
| Toml | 8195301 | 11922056 | 10029128 |
| Uber_zap | 11005831 | 21360600 | 18163568 |
| XGo | 19565378 | 33492848 | 28680680 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 17885688 | 15778400 |
| Dustin_humanize | 3869776 | 5018904 | 4214264 |
| Etcdctl | 20635408 | 37933504 | 33597064 |
| Gorm_schema | 7727992 | 13810080 | 12158896 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 20475928 | 18012432 |
| Toml | 6092544 | 9065208 | 7883184 |
| Uber_zap | 8182480 | 16320360 | 14239528 |
| XGo | 14344784 | 25696520 | 22608840 |

4 paired size measurements are missing; excluded from DWARF comparisons.
