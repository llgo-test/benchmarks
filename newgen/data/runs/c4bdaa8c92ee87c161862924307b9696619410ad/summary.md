# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 20175304 | 17787480 |
| Dustin_humanize | 5309734 | 6372720 | 5262832 |
| Etcdctl | 26891251 | 42140848 | 37578824 |
| Gorm_schema | 10369168 | 15712472 | 13886128 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 23295560 | 20680832 |
| Toml | 8195301 | 10537144 | 9127480 |
| Uber_zap | 11005831 | 18968800 | 16691920 |
| XGo | 19565378 | 28458272 | 25176712 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 16199448 | 14469888 |
| Dustin_humanize | 3869776 | 4690544 | 3982328 |
| Etcdctl | 20635408 | 33879416 | 30469736 |
| Gorm_schema | 7727992 | 12387368 | 11080584 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 18450872 | 16489224 |
| Toml | 6092544 | 8219200 | 7240688 |
| Uber_zap | 8182480 | 14982248 | 13262664 |
| XGo | 14344784 | 22585760 | 20173064 |

4 paired size measurements are missing; excluded from DWARF comparisons.
