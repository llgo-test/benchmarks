# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18823528 | 16685424 |
| Dustin_humanize | 5309734 | 5882456 | 4934328 |
| Etcdctl | 26891251 | 37759808 | 33835128 |
| Gorm_schema | 10369168 | 13576408 | 12107296 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20311816 | 18177240 |
| Toml | 8195301 | 9770344 | 8526408 |
| Uber_zap | 11005831 | 17713984 | 15642632 |
| XGo | 19565378 | 26718392 | 23662272 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14995424 | 13450904 |
| Dustin_humanize | 3869776 | 4314824 | 3661208 |
| Etcdctl | 20635408 | 30118608 | 27005368 |
| Gorm_schema | 7727992 | 10613440 | 9469144 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15931960 | 14193992 |
| Toml | 6092544 | 7553192 | 6660912 |
| Uber_zap | 8182480 | 13815512 | 12259792 |
| XGo | 14344784 | 20951664 | 18735768 |

4 paired size measurements are missing; excluded from DWARF comparisons.
