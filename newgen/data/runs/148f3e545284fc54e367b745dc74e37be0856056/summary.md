# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 22527312 | 19430656 |
| Dustin_humanize | 5309734 | 6884784 | 5565992 |
| Etcdctl | 26891251 | 47579248 | 41961064 |
| Gorm_schema | 10369168 | 17660568 | 15355416 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 26185232 | 22823664 |
| Toml | 8195301 | 11746496 | 9961256 |
| Uber_zap | 11005831 | 21016016 | 18015408 |
| XGo | 19565378 | 32873352 | 28424440 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 17817328 | 15751488 |
| Dustin_humanize | 3869776 | 4984104 | 4195160 |
| Etcdctl | 20635408 | 37844320 | 33550768 |
| Gorm_schema | 7727992 | 13734192 | 12127504 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 20394336 | 17977928 |
| Toml | 6092544 | 9015952 | 7858280 |
| Uber_zap | 8182480 | 16243896 | 14200840 |
| XGo | 14344784 | 25577912 | 22550880 |

4 paired size measurements are missing; excluded from DWARF comparisons.
