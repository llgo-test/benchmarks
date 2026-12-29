# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23110752 | 19119056 |
| Dustin_humanize | 5309734 | 7133568 | 5498488 |
| Etcdctl | 26891251 | 48905864 | 40883232 |
| Gorm_schema | 10369168 | 18254560 | 15075256 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27104104 | 22414816 |
| Toml | 8195301 | 12116248 | 9816680 |
| Uber_zap | 11005831 | 21705016 | 17751208 |
| XGo | 19565378 | 33842360 | 28012104 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18260376 | 15407096 |
| Dustin_humanize | 3869776 | 5211408 | 4139648 |
| Etcdctl | 20635408 | 38868544 | 32399856 |
| Gorm_schema | 7727992 | 14225880 | 11834632 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21124280 | 17520168 |
| Toml | 6092544 | 9324496 | 7714664 |
| Uber_zap | 8182480 | 16777672 | 13889152 |
| XGo | 14344784 | 26207192 | 22030648 |

4 paired size measurements are missing; excluded from DWARF comparisons.
