# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16537568 | 15453928 |
| Dustin_humanize | 5309734 | 5519888 | 4898496 |
| Etcdctl | 26891251 | 34875272 | 33047416 |
| Gorm_schema | 10369168 | 12786048 | 12028392 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17804376 | 16785400 |
| Toml | 8195301 | 9052976 | 8371720 |
| Uber_zap | 11005831 | 14677512 | 13724168 |
| XGo | 19565378 | 23548936 | 22117248 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12950504 | 12113440 |
| Dustin_humanize | 3869776 | 3961912 | 3524696 |
| Etcdctl | 20635408 | 27638680 | 26150800 |
| Gorm_schema | 7727992 | 9847368 | 9211872 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13777384 | 12894256 |
| Toml | 6092544 | 6901192 | 6375296 |
| Uber_zap | 8182480 | 11293728 | 10497704 |
| XGo | 14344784 | 18285208 | 17137368 |

4 paired size measurements are missing; excluded from DWARF comparisons.
