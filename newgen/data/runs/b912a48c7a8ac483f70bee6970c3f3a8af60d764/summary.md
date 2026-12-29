# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 20278864 | 17837184 |
| Dustin_humanize | 5309734 | 6383048 | 5261640 |
| Etcdctl | 26891251 | 42320128 | 37596192 |
| Gorm_schema | 10369168 | 15741072 | 13865240 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 23309184 | 20601240 |
| Toml | 8195301 | 10569240 | 9131256 |
| Uber_zap | 11005831 | 19030856 | 16685728 |
| XGo | 19565378 | 28617816 | 25235152 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 16218272 | 14523952 |
| Dustin_humanize | 3869776 | 4673912 | 3973784 |
| Etcdctl | 20635408 | 33896288 | 30529032 |
| Gorm_schema | 7727992 | 12359520 | 11067568 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 18380880 | 16438512 |
| Toml | 6092544 | 8208496 | 7243944 |
| Uber_zap | 8182480 | 14967136 | 13275808 |
| XGo | 14344784 | 22600424 | 20230048 |

4 paired size measurements are missing; excluded from DWARF comparisons.
