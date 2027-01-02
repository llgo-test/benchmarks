## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 319262.6 ms | 310847.9 ms | 8414.7 ms | 197797.0 ms |
| Etcdctl | LLGoNoLTO | 297912.2 ms | 287279.8 ms | 10632.4 ms | 76651.9 ms |
| XGo | LLGoFullLTO | 232769.3 ms | 226036.2 ms | 6733.1 ms | 137190.7 ms |
| XGo | LLGoNoLTO | 219648.3 ms | 211671.0 ms | 7977.3 ms | 56613.4 ms |
| K8s_workqueue | LLGoFullLTO | 172604.7 ms | 167655.9 ms | 4948.8 ms | 102385.2 ms |
| K8s_workqueue | LLGoNoLTO | 164542.3 ms | 158417.4 ms | 6124.8 ms | 42223.9 ms |
| Aws_restjson | LLGoFullLTO | 156186.1 ms | 151089.7 ms | 5096.4 ms | 89584.1 ms |
| Aws_restjson | LLGoNoLTO | 149790.3 ms | 143711.9 ms | 6078.4 ms | 38616.3 ms |
| Uber_zap | LLGoFullLTO | 145423.6 ms | 140840.5 ms | 4583.2 ms | 83462.4 ms |
| Uber_zap | LLGoNoLTO | 138884.4 ms | 133552.1 ms | 5332.3 ms | 35654.0 ms |
| Gorm_schema | LLGoFullLTO | 115779.6 ms | 112241.2 ms | 3538.4 ms | 70170.1 ms |
| IXGo | Go | 110419.4 ms | 96677.6 ms | 13741.8 ms | 29627.3 ms |
| Gorm_schema | LLGoNoLTO | 109650.8 ms | 105484.9 ms | 4165.9 ms | 28204.5 ms |
| Toml | LLGoNoLTO | 80769.2 ms | 77337.3 ms | 3432.0 ms | 20773.5 ms |
| Toml | LLGoFullLTO | 80668.7 ms | 77849.0 ms | 2819.7 ms | 46198.6 ms |
| Etcdctl | Go | 57444.4 ms | 50791.0 ms | 6653.4 ms | 16357.6 ms |
| Dustin_humanize | LLGoNoLTO | 55410.1 ms | 52848.5 ms | 2561.5 ms | 14348.3 ms |
| Dustin_humanize | LLGoFullLTO | 54480.2 ms | 52138.0 ms | 2342.1 ms | 29692.0 ms |
| XGo | Go | 52148.8 ms | 46395.0 ms | 5753.8 ms | 15101.8 ms |
| Aws_restjson | Go | 40001.0 ms | 35217.6 ms | 4783.4 ms | 11975.5 ms |
| Uber_zap | Go | 36099.6 ms | 32004.9 ms | 4094.7 ms | 11123.7 ms |
| K8s_workqueue | Go | 36025.4 ms | 31771.7 ms | 4253.7 ms | 10990.0 ms |
| Gorm_schema | Go | 24549.8 ms | 21779.5 ms | 2770.3 ms | 7421.6 ms |
| Toml | Go | 22645.1 ms | 19941.4 ms | 2703.7 ms | 6906.4 ms |
| Dustin_humanize | Go | 19358.2 ms | 17181.8 ms | 2176.3 ms | 5801.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1277174.9 ms | 756480.1 ms | 8 |
| LLGoNoLTO | 1216607.6 ms | 313085.7 ms | 8 |
| Go | 398691.7 ms | 115304.8 ms | 9 |

Dependency download details are in `download-timings.log`.
