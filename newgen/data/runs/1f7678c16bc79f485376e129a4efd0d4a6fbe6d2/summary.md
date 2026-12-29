# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 22572160 | 18835920 |
| Dustin_humanize | 5309734 | 6884032 | 5317248 |
| Etcdctl | 26891251 | 47369440 | 39799400 |
| Gorm_schema | 10369168 | 17524376 | 14530312 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 26183672 | 21813736 |
| Toml | 8195301 | 11729176 | 9537160 |
| Uber_zap | 11005831 | 21124864 | 17435672 |
| XGo | 19565378 | 32715128 | 27323928 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 17833864 | 15128152 |
| Dustin_humanize | 3869776 | 5032072 | 4006704 |
| Etcdctl | 20635408 | 37643320 | 31495880 |
| Gorm_schema | 7727992 | 13668624 | 11411552 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 20370568 | 16977192 |
| Toml | 6092544 | 9038752 | 7506504 |
| Uber_zap | 8182480 | 16320712 | 13589416 |
| XGo | 14344784 | 25325128 | 21461536 |

4 paired size measurements are missing; excluded from DWARF comparisons.
