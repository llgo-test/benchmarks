# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18817448 | 16646048 |
| Dustin_humanize | 5309734 | 5884592 | 4916344 |
| Etcdctl | 26891251 | 37751128 | 33690056 |
| Gorm_schema | 10369168 | 13621256 | 12104984 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20342888 | 18177448 |
| Toml | 8195301 | 9777744 | 8512680 |
| Uber_zap | 11005831 | 17714040 | 15611056 |
| XGo | 19565378 | 26675008 | 23573272 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14956304 | 13408000 |
| Dustin_humanize | 3869776 | 4300760 | 3637256 |
| Etcdctl | 20635408 | 30013720 | 26892176 |
| Gorm_schema | 7727992 | 10603488 | 9456760 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15913752 | 14178784 |
| Toml | 6092544 | 7538360 | 6638848 |
| Uber_zap | 8182480 | 13780128 | 12222512 |
| XGo | 14344784 | 20873792 | 18649928 |

4 paired size measurements are missing; excluded from DWARF comparisons.
