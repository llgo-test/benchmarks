## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 338988.6 ms | 330386.9 ms | 8601.7 ms | 211755.1 ms |
| Etcdctl | LLGoNoLTO | 301397.4 ms | 293027.7 ms | 8369.6 ms | 77895.0 ms |
| XGo | LLGoFullLTO | 232943.0 ms | 226344.9 ms | 6598.2 ms | 139428.6 ms |
| XGo | LLGoNoLTO | 222304.5 ms | 215713.3 ms | 6591.1 ms | 57234.0 ms |
| K8s_workqueue | LLGoFullLTO | 175388.9 ms | 170504.9 ms | 4884.0 ms | 105539.3 ms |
| K8s_workqueue | LLGoNoLTO | 160009.3 ms | 155281.0 ms | 4728.2 ms | 40983.1 ms |
| Aws_restjson | LLGoFullLTO | 157299.7 ms | 152230.7 ms | 5069.0 ms | 91683.1 ms |
| Aws_restjson | LLGoNoLTO | 150892.8 ms | 145660.6 ms | 5232.1 ms | 38832.9 ms |
| Uber_zap | LLGoFullLTO | 144711.0 ms | 140300.6 ms | 4410.3 ms | 84605.6 ms |
| Uber_zap | LLGoNoLTO | 137613.5 ms | 133010.5 ms | 4603.0 ms | 35323.0 ms |
| Gorm_schema | LLGoFullLTO | 114045.3 ms | 110874.4 ms | 3170.8 ms | 70300.2 ms |
| Gorm_schema | LLGoNoLTO | 111353.5 ms | 107697.7 ms | 3655.8 ms | 28603.6 ms |
| IXGo | Go | 110726.3 ms | 97057.6 ms | 13668.6 ms | 29650.4 ms |
| Toml | LLGoFullLTO | 82039.6 ms | 79163.7 ms | 2875.9 ms | 47553.2 ms |
| Toml | LLGoNoLTO | 79846.9 ms | 76968.7 ms | 2878.3 ms | 20692.2 ms |
| Etcdctl | Go | 54597.4 ms | 48424.8 ms | 6172.6 ms | 15384.6 ms |
| Dustin_humanize | LLGoFullLTO | 53211.9 ms | 50934.8 ms | 2277.1 ms | 29334.5 ms |
| Dustin_humanize | LLGoNoLTO | 53092.7 ms | 50909.5 ms | 2183.2 ms | 13722.9 ms |
| XGo | Go | 51283.8 ms | 45631.2 ms | 5652.6 ms | 14702.2 ms |
| Aws_restjson | Go | 39335.5 ms | 34703.4 ms | 4632.2 ms | 11769.8 ms |
| Uber_zap | Go | 34906.1 ms | 30979.6 ms | 3926.5 ms | 10790.0 ms |
| K8s_workqueue | Go | 34440.5 ms | 30489.7 ms | 3950.8 ms | 10423.4 ms |
| Gorm_schema | Go | 23910.5 ms | 21295.5 ms | 2615.1 ms | 7193.0 ms |
| Toml | Go | 22634.1 ms | 19991.8 ms | 2642.3 ms | 6818.4 ms |
| Dustin_humanize | Go | 18771.7 ms | 16666.8 ms | 2105.0 ms | 5592.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1298627.9 ms | 780199.5 ms | 8 |
| LLGoNoLTO | 1216510.4 ms | 313286.8 ms | 8 |
| Go | 390605.9 ms | 112324.4 ms | 9 |

Dependency download details are in `download-timings.log`.
