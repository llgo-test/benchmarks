# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 42244240 | 23466112 |
| Dustin_humanize | 5309734 | 13585176 | 6615912 |
| Etcdctl | 26891251 | 92057048 | 50772392 |
| Gorm_schema | 10369168 | 36215768 | 19026000 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 52805392 | 28273192 |
| Toml | 8195301 | 22750648 | 12077992 |
| Uber_zap | 11005831 | 41356736 | 21993656 |
| XGo | 19565378 | 66761880 | 34922688 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 35962688 | 17345296 |
| Dustin_humanize | 3869776 | 11109848 | 4606512 |
| Etcdctl | 20635408 | 78942056 | 36577872 |
| Gorm_schema | 7727992 | 30899616 | 13707504 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 45034288 | 20115664 |
| Toml | 6092544 | 19134936 | 8690040 |
| Uber_zap | 8182480 | 35010296 | 15627624 |
| XGo | 14344784 | 56815080 | 24831240 |

4 paired size measurements are missing; excluded from DWARF comparisons.
