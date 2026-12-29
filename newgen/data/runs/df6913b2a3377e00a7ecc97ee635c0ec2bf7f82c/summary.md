# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23458304 | 19435592 |
| Dustin_humanize | 5309734 | 7207304 | 5568856 |
| Etcdctl | 26891251 | 49722744 | 41633896 |
| Gorm_schema | 10369168 | 18542296 | 15329344 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27571824 | 22838024 |
| Toml | 8195301 | 12306576 | 9995032 |
| Uber_zap | 11005831 | 22083448 | 18094776 |
| XGo | 19565378 | 34456056 | 28600976 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18537784 | 15687832 |
| Dustin_humanize | 3869776 | 5261912 | 4192664 |
| Etcdctl | 20635408 | 39550336 | 33092888 |
| Gorm_schema | 7727992 | 14456696 | 12059208 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21504624 | 17905160 |
| Toml | 6092544 | 9479016 | 7870776 |
| Uber_zap | 8182480 | 17084040 | 14200256 |
| XGo | 14344784 | 26726432 | 22571488 |

4 paired size measurements are missing; excluded from DWARF comparisons.
