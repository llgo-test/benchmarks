# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 42244416 | 23466648 |
| Dustin_humanize | 5309734 | 13585344 | 6616344 |
| Etcdctl | 26891251 | 88866352 | 49501568 |
| Gorm_schema | 10369168 | 34642320 | 18397120 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 50365104 | 27292448 |
| Toml | 8195301 | 22751208 | 12078392 |
| Uber_zap | 11005831 | 41356712 | 21993984 |
| XGo | 19565378 | 66762232 | 34922760 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 35963024 | 17345424 |
| Dustin_humanize | 3869776 | 11110208 | 4606608 |
| Etcdctl | 20635408 | 75972336 | 35582128 |
| Gorm_schema | 7727992 | 29432304 | 13207088 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 42761680 | 19336176 |
| Toml | 6092544 | 19135272 | 8690168 |
| Uber_zap | 8182480 | 35010640 | 15627752 |
| XGo | 14344784 | 56815368 | 24831392 |

4 paired size measurements are missing; excluded from DWARF comparisons.
