# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 56518952 | 30790488 |
| Dustin_humanize | 5309734 | 16966608 | 8105752 |
| Etcdctl | 26891251 | 113039208 | 60949136 |
| Gorm_schema | 10369168 | 44972760 | 23117264 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 65872080 | 34520264 |
| Toml | 8195301 | 29265736 | 15130120 |
| Uber_zap | 11005831 | 53400128 | 27707240 |
| XGo | 19565378 | 88811440 | 45145720 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47864632 | 22703096 |
| Dustin_humanize | 3869776 | 13835304 | 5666160 |
| Etcdctl | 20635408 | 95681232 | 43320896 |
| Gorm_schema | 7727992 | 38049232 | 16460376 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55610408 | 24290656 |
| Toml | 6092544 | 24508672 | 10838120 |
| Uber_zap | 8182480 | 44866040 | 19577272 |
| XGo | 14344784 | 74995856 | 31893848 |

4 paired size measurements are missing; excluded from DWARF comparisons.
