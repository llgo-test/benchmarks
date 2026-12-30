# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18826408 | 16686664 |
| Dustin_humanize | 5309734 | 5883056 | 4933992 |
| Etcdctl | 26891251 | 37769544 | 33781216 |
| Gorm_schema | 10369168 | 13585520 | 12112464 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20320576 | 18182440 |
| Toml | 8195301 | 9773104 | 8527936 |
| Uber_zap | 11005831 | 17716672 | 15643616 |
| XGo | 19565378 | 26719984 | 23662656 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14998728 | 13456632 |
| Dustin_humanize | 3869776 | 4316496 | 3665024 |
| Etcdctl | 20635408 | 30127200 | 26970984 |
| Gorm_schema | 7727992 | 10621488 | 9477896 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15939912 | 14202712 |
| Toml | 6092544 | 7557248 | 6666536 |
| Uber_zap | 8182480 | 13819264 | 12265416 |
| XGo | 14344784 | 20954712 | 18742224 |

4 paired size measurements are missing; excluded from DWARF comparisons.
