# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16482440 | 15164376 |
| Dustin_humanize | 5309734 | 5550632 | 4869672 |
| Etcdctl | 26891251 | 34313640 | 32089392 |
| Gorm_schema | 10369168 | 12622592 | 11687832 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17665920 | 16373632 |
| Toml | 8195301 | 9108144 | 8304088 |
| Uber_zap | 11005831 | 14731056 | 13539248 |
| XGo | 19565378 | 23759480 | 21939560 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12591176 | 11672024 |
| Dustin_humanize | 3869776 | 3928304 | 3471336 |
| Etcdctl | 20635408 | 26449896 | 24908184 |
| Gorm_schema | 7727992 | 9495440 | 8810240 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13331456 | 12357624 |
| Toml | 6092544 | 6825216 | 6257408 |
| Uber_zap | 8182480 | 11104776 | 10217576 |
| XGo | 14344784 | 17938080 | 16654896 |

4 paired size measurements are missing; excluded from DWARF comparisons.
