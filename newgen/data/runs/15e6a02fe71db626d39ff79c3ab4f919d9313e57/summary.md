# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18826032 | 16687992 |
| Dustin_humanize | 5309734 | 5884688 | 4937696 |
| Etcdctl | 26891251 | 37791920 | 33732840 |
| Gorm_schema | 10369168 | 13578832 | 12111208 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20314216 | 18181136 |
| Toml | 8195301 | 9772864 | 8529968 |
| Uber_zap | 11005831 | 17716736 | 15645816 |
| XGo | 19565378 | 26719888 | 23664936 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14995032 | 13450256 |
| Dustin_humanize | 3869776 | 4314808 | 3661056 |
| Etcdctl | 20635408 | 30139936 | 26927336 |
| Gorm_schema | 7727992 | 10613528 | 9469072 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15932032 | 14194208 |
| Toml | 6092544 | 7553312 | 6660752 |
| Uber_zap | 8182480 | 13815632 | 12259792 |
| XGo | 14344784 | 20950672 | 18735360 |

4 paired size measurements are missing; excluded from DWARF comparisons.
