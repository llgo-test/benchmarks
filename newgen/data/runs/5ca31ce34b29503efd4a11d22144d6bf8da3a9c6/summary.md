# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 25055224 | 20956128 |
| Dustin_humanize | 5309734 | 7579632 | 5879400 |
| Etcdctl | 26891251 | 53100512 | 44687856 |
| Gorm_schema | 10369168 | 19556952 | 16265528 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 28963744 | 24193488 |
| Toml | 8195301 | 12967920 | 10580624 |
| Uber_zap | 11005831 | 23507552 | 19467400 |
| XGo | 19565378 | 36913792 | 30856808 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 19128992 | 16316624 |
| Dustin_humanize | 3869776 | 5329200 | 4282864 |
| Etcdctl | 20635408 | 40497120 | 33970256 |
| Gorm_schema | 7727992 | 14682952 | 12314696 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21665744 | 18128224 |
| Toml | 6092544 | 9629592 | 8041936 |
| Uber_zap | 8182480 | 17470240 | 14632864 |
| XGo | 14344784 | 27381328 | 23273320 |

4 paired size measurements are missing; excluded from DWARF comparisons.
