# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 67897368 | 42621096 |
| Dustin_humanize | 5309734 | 20950640 | 11287368 |
| Etcdctl | 26891251 | 135452192 | 85564680 |
| Gorm_schema | 10369168 | 53661328 | 32221424 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 78513448 | 48303680 |
| Toml | 8195301 | 35255584 | 20981096 |
| Uber_zap | 11005831 | 64066664 | 38692752 |
| XGo | 19565378 | — | — |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47873336 | 22706256 |
| Dustin_humanize | 3869776 | 13828976 | 5662120 |
| Etcdctl | 20635408 | 95707496 | 43334960 |
| Gorm_schema | 7727992 | 38092856 | 16491288 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55661896 | 24327896 |
| Toml | 6092544 | 24571664 | 10898152 |
| Uber_zap | 8182480 | 44923400 | 19624984 |
| XGo | 14344784 | — | — |

8 paired size measurements are missing; excluded from DWARF comparisons.
