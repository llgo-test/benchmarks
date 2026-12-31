# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18826304 | 16688456 |
| Dustin_humanize | 5309734 | 5885360 | 4938296 |
| Etcdctl | 26891251 | 37792824 | 33849200 |
| Gorm_schema | 10369168 | 13579768 | 12111832 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20314760 | 18181896 |
| Toml | 8195301 | 9773512 | 8530416 |
| Uber_zap | 11005831 | 17717456 | 15646536 |
| XGo | 19565378 | 26720272 | 23665568 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14995400 | 13450560 |
| Dustin_humanize | 3869776 | 4315192 | 3661376 |
| Etcdctl | 20635408 | 30140440 | 27012544 |
| Gorm_schema | 7727992 | 10614088 | 9469512 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15932592 | 14194672 |
| Toml | 6092544 | 7553688 | 6661072 |
| Uber_zap | 8182480 | 13816000 | 12260096 |
| XGo | 14344784 | 20951008 | 18735632 |

4 paired size measurements are missing; excluded from DWARF comparisons.
