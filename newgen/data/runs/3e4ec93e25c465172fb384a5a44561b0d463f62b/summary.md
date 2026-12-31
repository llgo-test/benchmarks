# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18826280 | 16688536 |
| Dustin_humanize | 5309734 | 5885280 | 4938312 |
| Etcdctl | 26891251 | 37779808 | 33824560 |
| Gorm_schema | 10369168 | 13579736 | 12111832 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20314736 | 18181824 |
| Toml | 8195301 | 9773488 | 8530376 |
| Uber_zap | 11005831 | 17717448 | 15646520 |
| XGo | 19565378 | 26720264 | 23665464 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14995400 | 13450560 |
| Dustin_humanize | 3869776 | 4315160 | 3661360 |
| Etcdctl | 20635408 | 30132840 | 26996616 |
| Gorm_schema | 7727992 | 10614072 | 9469512 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15932592 | 14194656 |
| Toml | 6092544 | 7553688 | 6661056 |
| Uber_zap | 8182480 | 13816000 | 12260080 |
| XGo | 14344784 | 20951008 | 18735632 |

4 paired size measurements are missing; excluded from DWARF comparisons.
