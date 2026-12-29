## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 381144.1 ms | 364876.3 ms | 16267.8 ms | 218485.0 ms |
| Etcdctl | LLGoNoLTO | 370657.7 ms | 354588.9 ms | 16068.8 ms | 96883.6 ms |
| XGo | LLGoNoLTO | 282405.4 ms | 269586.5 ms | 12818.9 ms | 76544.9 ms |
| XGo | LLGoFullLTO | 281930.7 ms | 269060.1 ms | 12870.6 ms | 158880.1 ms |
| K8s_workqueue | LLGoNoLTO | 224275.6 ms | 214631.4 ms | 9644.1 ms | 58533.3 ms |
| K8s_workqueue | LLGoFullLTO | 223371.4 ms | 213574.7 ms | 9796.8 ms | 126827.2 ms |
| Aws_restjson | LLGoFullLTO | 189467.4 ms | 179578.4 ms | 9889.0 ms | 103772.7 ms |
| Uber_zap | LLGoFullLTO | 188588.4 ms | 179427.4 ms | 9161.0 ms | 103599.7 ms |
| Aws_restjson | LLGoNoLTO | 187074.3 ms | 177475.9 ms | 9598.4 ms | 49459.8 ms |
| Uber_zap | LLGoNoLTO | 182365.7 ms | 173244.4 ms | 9121.3 ms | 47923.3 ms |
| Gorm_schema | LLGoNoLTO | 148872.9 ms | 142599.4 ms | 6273.5 ms | 38939.6 ms |
| Gorm_schema | LLGoFullLTO | 147339.2 ms | 140650.0 ms | 6689.2 ms | 82644.6 ms |
| IXGo | Go | 132773.4 ms | 110587.7 ms | 22185.7 ms | 35821.1 ms |
| Toml | LLGoNoLTO | 101064.6 ms | 95790.9 ms | 5273.7 ms | 26591.7 ms |
| Toml | LLGoFullLTO | 98302.8 ms | 93133.3 ms | 5169.5 ms | 53720.9 ms |
| Dustin_humanize | LLGoNoLTO | 67456.6 ms | 63503.6 ms | 3953.1 ms | 17813.4 ms |
| Etcdctl | Go | 66511.8 ms | 55987.5 ms | 10524.3 ms | 19106.2 ms |
| Dustin_humanize | LLGoFullLTO | 64152.7 ms | 60156.5 ms | 3996.2 ms | 33089.8 ms |
| XGo | Go | 58743.5 ms | 49497.8 ms | 9245.8 ms | 16953.7 ms |
| Aws_restjson | Go | 45700.2 ms | 38350.0 ms | 7350.2 ms | 13841.7 ms |
| K8s_workqueue | Go | 41287.5 ms | 34612.4 ms | 6675.1 ms | 12757.9 ms |
| Uber_zap | Go | 41026.9 ms | 34524.1 ms | 6502.8 ms | 12846.3 ms |
| Gorm_schema | Go | 27761.1 ms | 23432.4 ms | 4328.7 ms | 8535.8 ms |
| Toml | Go | 25950.9 ms | 21601.8 ms | 4349.0 ms | 8045.6 ms |
| Dustin_humanize | Go | 20884.8 ms | 17527.3 ms | 3357.5 ms | 6274.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1574296.7 ms | 881019.9 ms | 8 |
| LLGoNoLTO | 1564172.8 ms | 412689.7 ms | 8 |
| Go | 460640.2 ms | 134182.5 ms | 9 |

Dependency download details are in `download-timings.log`.
