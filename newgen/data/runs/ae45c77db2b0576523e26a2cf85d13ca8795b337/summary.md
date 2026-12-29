# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23099776 | 19109592 |
| Dustin_humanize | 5309734 | 7122576 | 5488096 |
| Etcdctl | 26891251 | 48894920 | 40872480 |
| Gorm_schema | 10369168 | 18243680 | 15066240 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27092624 | 22404800 |
| Toml | 8195301 | 12105376 | 9806768 |
| Uber_zap | 11005831 | 21693592 | 17741952 |
| XGo | 19565378 | 33831704 | 28003952 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18253616 | 15401360 |
| Dustin_humanize | 3869776 | 5204792 | 4133928 |
| Etcdctl | 20635408 | 38861704 | 32393640 |
| Gorm_schema | 7727992 | 14219040 | 11828400 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21117440 | 17513952 |
| Toml | 6092544 | 9317864 | 7708944 |
| Uber_zap | 8182480 | 16770912 | 13883416 |
| XGo | 14344784 | 26200472 | 22025120 |

4 paired size measurements are missing; excluded from DWARF comparisons.
