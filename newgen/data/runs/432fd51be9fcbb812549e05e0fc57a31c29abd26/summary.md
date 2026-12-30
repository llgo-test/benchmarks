# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18828264 | 16688504 |
| Dustin_humanize | 5309734 | 5885144 | 4936016 |
| Etcdctl | 26891251 | 37771520 | 33844216 |
| Gorm_schema | 10369168 | 13587496 | 12114336 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20322576 | 18184744 |
| Toml | 8195301 | 9775000 | 8529944 |
| Uber_zap | 11005831 | 17718680 | 15645200 |
| XGo | 19565378 | 26721864 | 23665368 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15000344 | 13458264 |
| Dustin_humanize | 3869776 | 4318144 | 3666688 |
| Etcdctl | 20635408 | 30128800 | 27016808 |
| Gorm_schema | 7727992 | 10623104 | 9479560 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15941528 | 14204344 |
| Toml | 6092544 | 7558864 | 6668200 |
| Uber_zap | 8182480 | 13820864 | 12267064 |
| XGo | 14344784 | 20956312 | 18743872 |

4 paired size measurements are missing; excluded from DWARF comparisons.
