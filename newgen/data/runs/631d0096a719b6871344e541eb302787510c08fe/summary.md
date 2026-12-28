# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 52907272 | 28607544 |
| Dustin_humanize | 5309734 | 15606000 | 7471752 |
| Etcdctl | 26891251 | 108540168 | 58574864 |
| Gorm_schema | 10369168 | 43296736 | 22254600 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 63150448 | 33135848 |
| Toml | 8195301 | 27151696 | 14105384 |
| Uber_zap | 11005831 | 49526864 | 25791432 |
| XGo | 19565378 | 83735520 | 42615552 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 44551240 | 21177512 |
| Dustin_humanize | 3869776 | 12562432 | 5207760 |
| Etcdctl | 20635408 | 91511512 | 41726248 |
| Gorm_schema | 7727992 | 36476152 | 15897888 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 53105688 | 23354104 |
| Toml | 6092544 | 22546720 | 10105144 |
| Uber_zap | 8182480 | 41314640 | 18241888 |
| XGo | 14344784 | 70362184 | 30104968 |

4 paired size measurements are missing; excluded from DWARF comparisons.
