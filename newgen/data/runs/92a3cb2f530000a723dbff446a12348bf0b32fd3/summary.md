# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18736304 | 17544912 |
| Dustin_humanize | 5309734 | 5835784 | 5210024 |
| Etcdctl | 26891251 | 38022560 | 35934688 |
| Gorm_schema | 10369168 | 13820008 | 12980328 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 19258672 | 18159056 |
| Toml | 8195301 | 9793664 | 9089992 |
| Uber_zap | 11005831 | 17678176 | 16601520 |
| XGo | 19565378 | 26457952 | 24830392 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14880312 | 13953392 |
| Dustin_humanize | 3869776 | 4247408 | 3803552 |
| Etcdctl | 20635408 | 30420056 | 28687808 |
| Gorm_schema | 7727992 | 10775992 | 10060976 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15068384 | 14086088 |
| Toml | 6092544 | 7562408 | 7004656 |
| Uber_zap | 8182480 | 13814968 | 12903720 |
| XGo | 14344784 | 20762680 | 19463792 |

4 paired size measurements are missing; excluded from DWARF comparisons.
