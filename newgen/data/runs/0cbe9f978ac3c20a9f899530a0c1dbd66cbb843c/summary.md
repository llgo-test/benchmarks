# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 55988144 | 29944536 |
| Dustin_humanize | 5309734 | 16960072 | 8031320 |
| Etcdctl | 26891251 | 113557880 | 60748360 |
| Gorm_schema | 10369168 | 45627064 | 23214368 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66385688 | 34527936 |
| Toml | 8195301 | 28910560 | 14842280 |
| Uber_zap | 11005831 | 52571624 | 27124144 |
| XGo | 19565378 | 88254312 | 44570728 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47313368 | 22174944 |
| Dustin_humanize | 3869776 | 13771688 | 5611784 |
| Etcdctl | 20635408 | 96090904 | 43349704 |
| Gorm_schema | 7727992 | 38596752 | 16605616 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 56023472 | 24386656 |
| Toml | 6092544 | 24121432 | 10648288 |
| Uber_zap | 8182480 | 44035928 | 19206648 |
| XGo | 14344784 | 74421744 | 31579912 |

4 paired size measurements are missing; excluded from DWARF comparisons.
