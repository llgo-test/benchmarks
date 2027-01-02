## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 324979.7 ms | 316341.8 ms | 8637.9 ms | 201182.0 ms |
| Etcdctl | LLGoNoLTO | 295259.1 ms | 284806.2 ms | 10452.9 ms | 76156.9 ms |
| XGo | LLGoFullLTO | 230096.2 ms | 223660.6 ms | 6435.6 ms | 135816.7 ms |
| XGo | LLGoNoLTO | 222986.4 ms | 214901.1 ms | 8085.4 ms | 57428.9 ms |
| K8s_workqueue | LLGoFullLTO | 170404.0 ms | 165474.5 ms | 4929.5 ms | 101050.5 ms |
| K8s_workqueue | LLGoNoLTO | 160949.6 ms | 155093.4 ms | 5856.3 ms | 41333.8 ms |
| Aws_restjson | LLGoFullLTO | 155376.7 ms | 150324.6 ms | 5052.1 ms | 89796.1 ms |
| Aws_restjson | LLGoNoLTO | 149555.1 ms | 143679.7 ms | 5875.4 ms | 38453.8 ms |
| Uber_zap | LLGoFullLTO | 144257.5 ms | 139736.0 ms | 4521.5 ms | 83283.1 ms |
| Uber_zap | LLGoNoLTO | 136801.1 ms | 131533.9 ms | 5267.2 ms | 35132.0 ms |
| Gorm_schema | LLGoFullLTO | 113457.6 ms | 110073.1 ms | 3384.5 ms | 68996.1 ms |
| IXGo | Go | 110723.4 ms | 96919.5 ms | 13803.9 ms | 29669.6 ms |
| Gorm_schema | LLGoNoLTO | 108518.3 ms | 104334.8 ms | 4183.4 ms | 27863.1 ms |
| Toml | LLGoNoLTO | 80161.3 ms | 76663.6 ms | 3497.7 ms | 20628.8 ms |
| Toml | LLGoFullLTO | 79429.7 ms | 76631.3 ms | 2798.4 ms | 45444.8 ms |
| Etcdctl | Go | 56617.8 ms | 50101.4 ms | 6516.4 ms | 16115.1 ms |
| Dustin_humanize | LLGoNoLTO | 54834.9 ms | 52194.5 ms | 2640.4 ms | 14143.4 ms |
| Dustin_humanize | LLGoFullLTO | 54661.1 ms | 52322.1 ms | 2339.1 ms | 29938.1 ms |
| XGo | Go | 52013.3 ms | 46117.4 ms | 5895.9 ms | 14948.1 ms |
| Aws_restjson | Go | 39715.6 ms | 35013.5 ms | 4702.0 ms | 11901.0 ms |
| Uber_zap | Go | 36473.9 ms | 32343.5 ms | 4130.4 ms | 11306.6 ms |
| K8s_workqueue | Go | 36145.7 ms | 31868.1 ms | 4277.5 ms | 11100.6 ms |
| Gorm_schema | Go | 24520.9 ms | 21760.3 ms | 2760.5 ms | 7389.5 ms |
| Toml | Go | 22527.7 ms | 19849.1 ms | 2678.6 ms | 6793.5 ms |
| Dustin_humanize | Go | 18884.6 ms | 16767.2 ms | 2117.4 ms | 5572.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1272662.6 ms | 755507.4 ms | 8 |
| LLGoNoLTO | 1209065.8 ms | 311140.6 ms | 8 |
| Go | 397622.9 ms | 114796.1 ms | 9 |

Dependency download details are in `download-timings.log`.
