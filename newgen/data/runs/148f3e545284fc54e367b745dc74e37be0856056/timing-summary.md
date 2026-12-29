## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 584180.8 ms | 566630.2 ms | 17550.6 ms | 155245.4 ms |
| Etcdctl | LLGoFullLTO | 571598.3 ms | 554042.5 ms | 17555.8 ms | 322303.0 ms |
| XGo | LLGoNoLTO | 452826.3 ms | 438906.9 ms | 13919.3 ms | 126877.8 ms |
| XGo | LLGoFullLTO | 442940.2 ms | 428468.2 ms | 14472.0 ms | 246374.4 ms |
| K8s_workqueue | LLGoNoLTO | 352567.0 ms | 341795.6 ms | 10771.4 ms | 92389.9 ms |
| K8s_workqueue | LLGoFullLTO | 343369.2 ms | 332333.5 ms | 11035.7 ms | 190253.4 ms |
| Aws_restjson | LLGoNoLTO | 298797.5 ms | 288272.0 ms | 10525.5 ms | 79576.1 ms |
| Uber_zap | LLGoNoLTO | 293771.6 ms | 283736.4 ms | 10035.2 ms | 77690.5 ms |
| Uber_zap | LLGoFullLTO | 283420.0 ms | 273626.3 ms | 9793.8 ms | 152936.1 ms |
| Aws_restjson | LLGoFullLTO | 281839.3 ms | 271650.7 ms | 10188.5 ms | 150217.1 ms |
| Gorm_schema | LLGoNoLTO | 225292.7 ms | 217992.9 ms | 7299.8 ms | 62699.5 ms |
| Gorm_schema | LLGoFullLTO | 214669.9 ms | 207142.4 ms | 7527.6 ms | 120413.8 ms |
| IXGo | Go | 173576.3 ms | 147299.7 ms | 26276.6 ms | 46501.6 ms |
| Toml | LLGoNoLTO | 156762.6 ms | 150774.6 ms | 5988.0 ms | 41776.2 ms |
| Toml | LLGoFullLTO | 144639.2 ms | 138854.3 ms | 5784.9 ms | 77089.4 ms |
| Dustin_humanize | LLGoNoLTO | 105496.6 ms | 100873.4 ms | 4623.2 ms | 27605.1 ms |
| Dustin_humanize | LLGoFullLTO | 95793.5 ms | 91134.7 ms | 4658.8 ms | 47841.5 ms |
| Etcdctl | Go | 85864.4 ms | 73642.3 ms | 12222.1 ms | 24327.0 ms |
| XGo | Go | 77616.5 ms | 66741.9 ms | 10874.6 ms | 22160.4 ms |
| Aws_restjson | Go | 61091.0 ms | 52038.6 ms | 9052.4 ms | 18606.0 ms |
| Uber_zap | Go | 54604.5 ms | 46905.9 ms | 7698.6 ms | 16934.6 ms |
| K8s_workqueue | Go | 54479.8 ms | 46596.0 ms | 7883.8 ms | 16642.7 ms |
| Gorm_schema | Go | 36624.1 ms | 31602.6 ms | 5021.5 ms | 11093.0 ms |
| Toml | Go | 34383.3 ms | 29300.1 ms | 5083.2 ms | 10547.4 ms |
| Dustin_humanize | Go | 28015.2 ms | 24106.2 ms | 3909.0 ms | 8350.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2469695.1 ms | 663860.5 ms | 8 |
| LLGoFullLTO | 2378269.6 ms | 1307428.6 ms | 8 |
| Go | 606255.1 ms | 175162.7 ms | 9 |

Dependency download details are in `download-timings.log`.
