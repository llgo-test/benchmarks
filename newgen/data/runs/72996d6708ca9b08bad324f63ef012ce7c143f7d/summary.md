# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 42238768 | 23465616 |
| Dustin_humanize | 5309734 | 13580544 | 6614672 |
| Etcdctl | 26891251 | 92051128 | 50772392 |
| Gorm_schema | 10369168 | 36211152 | 19027520 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 52799872 | 28271632 |
| Toml | 8195301 | 22746352 | 12077480 |
| Uber_zap | 11005831 | 41351304 | 21993776 |
| XGo | 19565378 | 66756320 | 34918280 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 35958552 | 17344696 |
| Dustin_humanize | 3869776 | 11106040 | 4606048 |
| Etcdctl | 20635408 | 78937672 | 36576936 |
| Gorm_schema | 7727992 | 30895768 | 13707376 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 45029904 | 20114976 |
| Toml | 6092544 | 19131080 | 8689928 |
| Uber_zap | 8182480 | 35006152 | 15626976 |
| XGo | 14344784 | 56810928 | 24830072 |

4 paired size measurements are missing; excluded from DWARF comparisons.
