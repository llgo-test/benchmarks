# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18838392 | 16700856 |
| Dustin_humanize | 5309734 | 5888920 | 4940520 |
| Etcdctl | 26891251 | 37787696 | 33870040 |
| Gorm_schema | 10369168 | 13592696 | 12124448 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20338000 | 18208328 |
| Toml | 8195301 | 9783440 | 8540928 |
| Uber_zap | 11005831 | 17732552 | 15662872 |
| XGo | 19565378 | 26759464 | 23707776 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15006632 | 13462000 |
| Dustin_humanize | 3869776 | 4318616 | 3663568 |
| Etcdctl | 20635408 | 30143568 | 27034016 |
| Gorm_schema | 7727992 | 10626408 | 9481208 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15954256 | 14218800 |
| Toml | 6092544 | 7563672 | 6671856 |
| Uber_zap | 8182480 | 13830128 | 12276096 |
| XGo | 14344784 | 20988928 | 18776032 |

4 paired size measurements are missing; excluded from DWARF comparisons.
