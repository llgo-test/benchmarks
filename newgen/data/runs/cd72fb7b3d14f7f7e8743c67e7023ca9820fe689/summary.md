# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18590928 | 16408664 |
| Dustin_humanize | 5309734 | 5834808 | 4859168 |
| Etcdctl | 26891251 | 37973608 | 33904152 |
| Gorm_schema | 10369168 | 13727944 | 12197856 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20530416 | 18346280 |
| Toml | 8195301 | 9789320 | 8513040 |
| Uber_zap | 11005831 | 17799480 | 15683480 |
| XGo | 19565378 | 26686752 | 23575600 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14709552 | 13155232 |
| Dustin_humanize | 3869776 | 4248768 | 3578664 |
| Etcdctl | 20635408 | 30223480 | 27091576 |
| Gorm_schema | 7727992 | 10699944 | 9539936 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16086224 | 14334008 |
| Toml | 6092544 | 7545456 | 6636032 |
| Uber_zap | 8182480 | 13848616 | 12279816 |
| XGo | 14344784 | 20857592 | 18626568 |

4 paired size measurements are missing; excluded from DWARF comparisons.
