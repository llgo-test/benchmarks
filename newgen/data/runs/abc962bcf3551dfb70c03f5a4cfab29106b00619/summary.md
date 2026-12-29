# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 22844304 | 19552536 |
| Dustin_humanize | 5309734 | 6991104 | 5607544 |
| Etcdctl | 26891251 | 48268600 | 42280216 |
| Gorm_schema | 10369168 | 17951088 | 15466136 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 26595096 | 22989320 |
| Toml | 8195301 | 11918360 | 10025808 |
| Uber_zap | 11005831 | 21356672 | 18159848 |
| XGo | 19565378 | 33488448 | 28677352 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 17882976 | 15777016 |
| Dustin_humanize | 3869776 | 5016304 | 4212928 |
| Etcdctl | 20635408 | 37930856 | 33595648 |
| Gorm_schema | 7727992 | 13807368 | 12157624 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 20473216 | 18011000 |
| Toml | 6092544 | 9062560 | 7881816 |
| Uber_zap | 8182480 | 16317600 | 14238128 |
| XGo | 14344784 | 25694016 | 22607456 |

4 paired size measurements are missing; excluded from DWARF comparisons.
