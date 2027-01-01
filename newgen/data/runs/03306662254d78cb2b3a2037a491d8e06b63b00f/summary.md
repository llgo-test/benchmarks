# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18283776 | 16093976 |
| Dustin_humanize | 5309734 | 5833288 | 4852280 |
| Etcdctl | 26891251 | 37332200 | 33249840 |
| Gorm_schema | 10369168 | 13406744 | 11869240 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20166592 | 17968424 |
| Toml | 8195301 | 9601200 | 8316240 |
| Uber_zap | 11005831 | 17466376 | 15328456 |
| XGo | 19565378 | 25948592 | 22837200 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14347136 | 12788416 |
| Dustin_humanize | 3869776 | 4204184 | 3534608 |
| Etcdctl | 20635408 | 29498408 | 26358384 |
| Gorm_schema | 7727992 | 10338216 | 9173416 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15664784 | 13903816 |
| Toml | 6092544 | 7319016 | 6406016 |
| Uber_zap | 8182480 | 13464248 | 11884544 |
| XGo | 14344784 | 20073960 | 17843096 |

4 paired size measurements are missing; excluded from DWARF comparisons.
