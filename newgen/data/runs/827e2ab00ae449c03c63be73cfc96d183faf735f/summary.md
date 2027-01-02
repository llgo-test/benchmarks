# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16131392 | 14899128 |
| Dustin_humanize | 5309734 | 5370584 | 4721416 |
| Etcdctl | 26891251 | 33458488 | 31261728 |
| Gorm_schema | 10369168 | 12307816 | 11438248 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17122592 | 15940008 |
| Toml | 8195301 | 8802880 | 8053248 |
| Uber_zap | 11005831 | 14244976 | 13143208 |
| XGo | 19565378 | 22859144 | 21174160 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12581480 | 11673328 |
| Dustin_humanize | 3869776 | 3837408 | 3390824 |
| Etcdctl | 20635408 | 26337160 | 24669640 |
| Gorm_schema | 7727992 | 9421216 | 8738432 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13161048 | 12200728 |
| Toml | 6092544 | 6689168 | 6134760 |
| Uber_zap | 8182480 | 10914752 | 10052232 |
| XGo | 14344784 | 17663776 | 16400280 |

4 paired size measurements are missing; excluded from DWARF comparisons.
