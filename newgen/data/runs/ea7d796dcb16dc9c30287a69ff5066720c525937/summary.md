# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23473016 | 19448632 |
| Dustin_humanize | 5309734 | 7209000 | 5570632 |
| Etcdctl | 26891251 | 49745288 | 41659072 |
| Gorm_schema | 10369168 | 18548200 | 15334384 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27581144 | 22848208 |
| Toml | 8195301 | 12308232 | 9998416 |
| Uber_zap | 11005831 | 22091208 | 18102704 |
| XGo | 19565378 | 34467184 | 28618608 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18548120 | 15699168 |
| Dustin_humanize | 3869776 | 5263528 | 4194216 |
| Etcdctl | 20635408 | 39573560 | 33115744 |
| Gorm_schema | 7727992 | 14461424 | 12063856 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21514072 | 17914240 |
| Toml | 6092544 | 9480600 | 7873760 |
| Uber_zap | 8182480 | 17091512 | 14207216 |
| XGo | 14344784 | 26737616 | 22587432 |

4 paired size measurements are missing; excluded from DWARF comparisons.
