# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23120576 | 19134056 |
| Dustin_humanize | 5309734 | 7143200 | 5515000 |
| Etcdctl | 26891251 | 48916024 | 40898720 |
| Gorm_schema | 10369168 | 18264344 | 15089656 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27113888 | 22428280 |
| Toml | 8195301 | 12125856 | 9831720 |
| Uber_zap | 11005831 | 21714664 | 17764512 |
| XGo | 19565378 | 33852360 | 28027488 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18266640 | 15416768 |
| Dustin_humanize | 3869776 | 5217656 | 4149648 |
| Etcdctl | 20635408 | 38874792 | 32409264 |
| Gorm_schema | 7727992 | 14232144 | 11844040 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21130552 | 17529584 |
| Toml | 6092544 | 9330752 | 7724336 |
| Uber_zap | 8182480 | 16783920 | 13898856 |
| XGo | 14344784 | 26213840 | 22040672 |

4 paired size measurements are missing; excluded from DWARF comparisons.
