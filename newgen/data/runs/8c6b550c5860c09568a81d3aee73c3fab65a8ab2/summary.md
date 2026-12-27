# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 56578016 | 30174808 |
| Dustin_humanize | 5309734 | 17029120 | 8028016 |
| Etcdctl | 26891251 | 113103528 | 60569112 |
| Gorm_schema | 10369168 | 45041880 | 22913984 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 65942072 | 34288688 |
| Toml | 8195301 | 29328464 | 14990512 |
| Uber_zap | 11005831 | 53464536 | 27481864 |
| XGo | 19565378 | 88876080 | 44839032 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47908672 | 22373976 |
| Dustin_humanize | 3869776 | 13879288 | 5639896 |
| Etcdctl | 20635408 | 95728448 | 43180408 |
| Gorm_schema | 7727992 | 38097536 | 16377672 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55658592 | 24204304 |
| Toml | 6092544 | 24553072 | 10785272 |
| Uber_zap | 8182480 | 44911168 | 19497896 |
| XGo | 14344784 | 75043592 | 31775512 |

4 paired size measurements are missing; excluded from DWARF comparisons.
