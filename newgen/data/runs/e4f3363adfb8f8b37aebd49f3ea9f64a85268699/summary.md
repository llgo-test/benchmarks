# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16482312 | 15164128 |
| Dustin_humanize | 5309734 | 5550400 | 4869576 |
| Etcdctl | 26891251 | 34313824 | 32089056 |
| Gorm_schema | 10369168 | 12622544 | 11687680 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17665856 | 16373352 |
| Toml | 8195301 | 9108136 | 8303880 |
| Uber_zap | 11005831 | 14730736 | 13538912 |
| XGo | 19565378 | 23759440 | 21938976 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12591096 | 11672024 |
| Dustin_humanize | 3869776 | 3928096 | 3471336 |
| Etcdctl | 20635408 | 26449848 | 24908184 |
| Gorm_schema | 7727992 | 9495408 | 8810240 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13331392 | 12357624 |
| Toml | 6092544 | 6825136 | 6257408 |
| Uber_zap | 8182480 | 11104696 | 10217576 |
| XGo | 14344784 | 17938032 | 16654896 |

4 paired size measurements are missing; excluded from DWARF comparisons.
