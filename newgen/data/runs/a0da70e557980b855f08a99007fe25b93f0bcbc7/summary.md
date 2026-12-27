# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 56001168 | 29938880 |
| Dustin_humanize | 5309734 | 16964400 | 8028008 |
| Etcdctl | 26891251 | 113383200 | 60662872 |
| Gorm_schema | 10369168 | 45263968 | 23051192 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66169320 | 34424576 |
| Toml | 8195301 | 28927904 | 14840120 |
| Uber_zap | 11005831 | 52578192 | 27106336 |
| XGo | 19565378 | 88140616 | 44507584 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47349064 | 22173816 |
| Dustin_humanize | 3869776 | 13782640 | 5610504 |
| Etcdctl | 20635408 | 95953648 | 43273960 |
| Gorm_schema | 7727992 | 38272536 | 16462416 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55837632 | 24293240 |
| Toml | 6092544 | 24148880 | 10643328 |
| Uber_zap | 8182480 | 44052624 | 19193024 |
| XGo | 14344784 | 74341424 | 31521312 |

4 paired size measurements are missing; excluded from DWARF comparisons.
