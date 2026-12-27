# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 55847360 | 29850272 |
| Dustin_humanize | 5309734 | 16806448 | 7940992 |
| Etcdctl | 26891251 | 113226288 | 60582840 |
| Gorm_schema | 10369168 | 45106448 | 22961864 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66010288 | 34334616 |
| Toml | 8195301 | 28768656 | 14754408 |
| Uber_zap | 11005831 | 52418920 | 27017296 |
| XGo | 19565378 | 87977656 | 44430544 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47225936 | 22123160 |
| Dustin_humanize | 3869776 | 13660248 | 5560168 |
| Etcdctl | 20635408 | 95831712 | 43230752 |
| Gorm_schema | 7727992 | 38149296 | 16411616 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55714680 | 24242848 |
| Toml | 6092544 | 24025240 | 10592504 |
| Uber_zap | 8182480 | 43928952 | 19142288 |
| XGo | 14344784 | 74214264 | 31477048 |

4 paired size measurements are missing; excluded from DWARF comparisons.
