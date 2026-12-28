# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 55983080 | 29942816 |
| Dustin_humanize | 5309734 | 16951968 | 8026568 |
| Etcdctl | 26891251 | 113568720 | 60746848 |
| Gorm_schema | 10369168 | 45622232 | 23213192 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66387368 | 34527416 |
| Toml | 8195301 | 28903888 | 14838136 |
| Uber_zap | 11005831 | 52566392 | 27120440 |
| XGo | 19565378 | 88251344 | 44566840 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47309800 | 22173480 |
| Dustin_humanize | 3869776 | 13765456 | 5609216 |
| Etcdctl | 20635408 | 96102552 | 43351832 |
| Gorm_schema | 7727992 | 38594224 | 16604944 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 56026208 | 24387224 |
| Toml | 6092544 | 24116512 | 10645992 |
| Uber_zap | 8182480 | 44032928 | 19205336 |
| XGo | 14344784 | 74421216 | 31578896 |

4 paired size measurements are missing; excluded from DWARF comparisons.
