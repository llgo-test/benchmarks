## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 348193.2 ms | 339804.6 ms | 8388.6 ms | 214811.1 ms |
| Etcdctl | LLGoNoLTO | 323481.9 ms | 314720.5 ms | 8761.4 ms | 83123.3 ms |
| XGo | LLGoFullLTO | 256978.6 ms | 250264.0 ms | 6714.6 ms | 149967.0 ms |
| XGo | LLGoNoLTO | 249511.9 ms | 242654.9 ms | 6856.9 ms | 64193.5 ms |
| K8s_workqueue | LLGoFullLTO | 195108.7 ms | 189900.5 ms | 5208.2 ms | 116251.0 ms |
| K8s_workqueue | LLGoNoLTO | 181456.5 ms | 176157.2 ms | 5299.3 ms | 46336.8 ms |
| Uber_zap | LLGoFullLTO | 172028.2 ms | 167091.1 ms | 4937.1 ms | 98056.9 ms |
| Aws_restjson | LLGoFullLTO | 170255.6 ms | 165143.9 ms | 5111.7 ms | 96614.9 ms |
| Aws_restjson | LLGoNoLTO | 169999.4 ms | 164696.8 ms | 5302.6 ms | 43608.5 ms |
| Uber_zap | LLGoNoLTO | 165727.0 ms | 160727.2 ms | 4999.8 ms | 42582.2 ms |
| Gorm_schema | LLGoFullLTO | 121706.4 ms | 118442.6 ms | 3263.8 ms | 73443.7 ms |
| Gorm_schema | LLGoNoLTO | 118415.5 ms | 114952.3 ms | 3463.1 ms | 30308.4 ms |
| IXGo | Go | 110237.0 ms | 96582.6 ms | 13654.4 ms | 29425.5 ms |
| Toml | LLGoFullLTO | 88186.3 ms | 85241.1 ms | 2945.2 ms | 49093.9 ms |
| Toml | LLGoNoLTO | 86757.5 ms | 83886.5 ms | 2870.9 ms | 22333.0 ms |
| Dustin_humanize | LLGoNoLTO | 59167.9 ms | 56911.0 ms | 2256.9 ms | 15202.0 ms |
| Dustin_humanize | LLGoFullLTO | 57973.8 ms | 55731.1 ms | 2242.6 ms | 30798.5 ms |
| Etcdctl | Go | 55646.2 ms | 49322.4 ms | 6323.8 ms | 15664.7 ms |
| XGo | Go | 51150.8 ms | 45409.2 ms | 5741.6 ms | 14561.0 ms |
| Aws_restjson | Go | 39184.1 ms | 34675.6 ms | 4508.5 ms | 11679.6 ms |
| K8s_workqueue | Go | 35524.8 ms | 31383.4 ms | 4141.4 ms | 10816.1 ms |
| Uber_zap | Go | 35482.2 ms | 31472.3 ms | 4009.9 ms | 10969.1 ms |
| Gorm_schema | Go | 24362.9 ms | 21600.8 ms | 2762.2 ms | 7338.9 ms |
| Toml | Go | 22755.6 ms | 20074.0 ms | 2681.6 ms | 6910.0 ms |
| Dustin_humanize | Go | 18530.3 ms | 16543.8 ms | 1986.5 ms | 5516.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1410430.8 ms | 829037.1 ms | 8 |
| LLGoNoLTO | 1354517.5 ms | 347687.6 ms | 8 |
| Go | 392873.9 ms | 112881.6 ms | 9 |

Dependency download details are in `download-timings.log`.
