# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 67899352 | 42619272 |
| Dustin_humanize | 5309734 | 20956016 | 11288528 |
| Etcdctl | 26891251 | 135459648 | 85562528 |
| Gorm_schema | 10369168 | 53668608 | 32222512 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 78516920 | 48301760 |
| Toml | 8195301 | 35260960 | 20981872 |
| Uber_zap | 11005831 | 64069584 | 38690416 |
| XGo | 19565378 | 106278360 | 63118768 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47873104 | 22703560 |
| Dustin_humanize | 3869776 | 13832200 | 5662352 |
| Etcdctl | 20635408 | 95711968 | 43332568 |
| Gorm_schema | 7727992 | 38097760 | 16491528 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55662848 | 24325208 |
| Toml | 6092544 | 24574944 | 10898144 |
| Uber_zap | 8182480 | 44923920 | 19621736 |
| XGo | 14344784 | 75016544 | 31905248 |

4 paired size measurements are missing; excluded from DWARF comparisons.
