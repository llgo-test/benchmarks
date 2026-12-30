## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 365832.4 ms | 353834.7 ms | 11997.7 ms | 216246.0 ms |
| Etcdctl | LLGoNoLTO | 352405.3 ms | 340034.8 ms | 12370.6 ms | 91680.5 ms |
| XGo | LLGoFullLTO | 283222.3 ms | 273341.8 ms | 9880.5 ms | 159821.7 ms |
| XGo | LLGoNoLTO | 281930.4 ms | 272279.2 ms | 9651.2 ms | 73080.7 ms |
| K8s_workqueue | LLGoFullLTO | 208426.3 ms | 201030.8 ms | 7395.5 ms | 119949.6 ms |
| K8s_workqueue | LLGoNoLTO | 203471.1 ms | 196169.3 ms | 7301.7 ms | 52757.0 ms |
| Uber_zap | LLGoNoLTO | 186391.3 ms | 179320.5 ms | 7070.7 ms | 48622.8 ms |
| Aws_restjson | LLGoNoLTO | 185361.1 ms | 177909.6 ms | 7451.6 ms | 48219.5 ms |
| Aws_restjson | LLGoFullLTO | 184800.3 ms | 177152.3 ms | 7648.0 ms | 101231.2 ms |
| Uber_zap | LLGoFullLTO | 183299.0 ms | 176337.7 ms | 6961.3 ms | 101360.5 ms |
| Gorm_schema | LLGoFullLTO | 135528.8 ms | 130319.5 ms | 5209.3 ms | 77877.2 ms |
| IXGo | Go | 134046.6 ms | 111718.7 ms | 22327.9 ms | 36556.7 ms |
| Gorm_schema | LLGoNoLTO | 132193.1 ms | 127136.6 ms | 5056.5 ms | 34366.9 ms |
| Toml | LLGoFullLTO | 96034.0 ms | 91800.1 ms | 4233.9 ms | 52467.0 ms |
| Toml | LLGoNoLTO | 94818.0 ms | 90806.8 ms | 4011.2 ms | 24789.7 ms |
| Etcdctl | Go | 66741.6 ms | 56259.7 ms | 10481.9 ms | 19249.5 ms |
| Dustin_humanize | LLGoNoLTO | 65875.3 ms | 62547.3 ms | 3327.9 ms | 17352.4 ms |
| Dustin_humanize | LLGoFullLTO | 64050.5 ms | 60805.5 ms | 3245.0 ms | 33355.0 ms |
| XGo | Go | 60402.2 ms | 50997.9 ms | 9404.3 ms | 17433.8 ms |
| Aws_restjson | Go | 45090.0 ms | 37854.1 ms | 7236.0 ms | 13708.9 ms |
| K8s_workqueue | Go | 42298.9 ms | 35519.8 ms | 6779.1 ms | 13163.6 ms |
| Uber_zap | Go | 41113.0 ms | 34610.5 ms | 6502.6 ms | 12982.4 ms |
| Gorm_schema | Go | 27418.6 ms | 23108.5 ms | 4310.1 ms | 8368.6 ms |
| Toml | Go | 25826.1 ms | 21491.9 ms | 4334.1 ms | 7959.3 ms |
| Dustin_humanize | Go | 21689.6 ms | 18217.5 ms | 3472.1 ms | 6605.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1521193.6 ms | 862308.1 ms | 8 |
| LLGoNoLTO | 1502445.6 ms | 390869.3 ms | 8 |
| Go | 464626.7 ms | 136027.8 ms | 9 |

Dependency download details are in `download-timings.log`.
