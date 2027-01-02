## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 309784.1 ms | 301945.7 ms | 7838.4 ms | 192421.8 ms |
| Etcdctl | LLGoNoLTO | 281084.0 ms | 271696.4 ms | 9387.6 ms | 72312.9 ms |
| XGo | LLGoFullLTO | 223128.0 ms | 216807.2 ms | 6320.9 ms | 131203.7 ms |
| XGo | LLGoNoLTO | 213492.4 ms | 206135.6 ms | 7356.8 ms | 54992.3 ms |
| K8s_workqueue | LLGoFullLTO | 161761.6 ms | 157293.9 ms | 4467.8 ms | 96610.9 ms |
| K8s_workqueue | LLGoNoLTO | 155024.1 ms | 149391.7 ms | 5632.4 ms | 39811.7 ms |
| Aws_restjson | LLGoFullLTO | 146419.8 ms | 141809.0 ms | 4610.8 ms | 84244.9 ms |
| Aws_restjson | LLGoNoLTO | 145046.6 ms | 139412.7 ms | 5633.9 ms | 37343.1 ms |
| Uber_zap | LLGoFullLTO | 141626.4 ms | 137177.9 ms | 4448.5 ms | 81090.5 ms |
| Uber_zap | LLGoNoLTO | 133016.3 ms | 128113.2 ms | 4903.1 ms | 34155.7 ms |
| Gorm_schema | LLGoFullLTO | 111304.8 ms | 108032.4 ms | 3272.4 ms | 67564.0 ms |
| Gorm_schema | LLGoNoLTO | 107932.4 ms | 103859.6 ms | 4072.7 ms | 28058.3 ms |
| IXGo | Go | 106587.6 ms | 93876.3 ms | 12711.3 ms | 28469.7 ms |
| Toml | LLGoFullLTO | 76116.4 ms | 73503.4 ms | 2613.0 ms | 43847.1 ms |
| Toml | LLGoNoLTO | 75067.3 ms | 72074.0 ms | 2993.3 ms | 19342.1 ms |
| Etcdctl | Go | 56395.7 ms | 49863.0 ms | 6532.7 ms | 15982.5 ms |
| Dustin_humanize | LLGoNoLTO | 52485.2 ms | 50071.0 ms | 2414.2 ms | 13526.6 ms |
| Dustin_humanize | LLGoFullLTO | 50885.8 ms | 48873.4 ms | 2012.4 ms | 27697.9 ms |
| XGo | Go | 48465.9 ms | 43242.6 ms | 5223.3 ms | 13679.7 ms |
| Aws_restjson | Go | 39018.2 ms | 34511.1 ms | 4507.1 ms | 11661.1 ms |
| Uber_zap | Go | 35111.7 ms | 31283.5 ms | 3828.1 ms | 10821.9 ms |
| K8s_workqueue | Go | 34365.6 ms | 30523.0 ms | 3842.6 ms | 10382.5 ms |
| Gorm_schema | Go | 23173.4 ms | 20711.0 ms | 2462.4 ms | 6942.5 ms |
| Toml | Go | 21452.0 ms | 19105.6 ms | 2346.4 ms | 6434.3 ms |
| Dustin_humanize | Go | 17654.6 ms | 15744.1 ms | 1910.5 ms | 5186.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1221026.9 ms | 724680.8 ms | 8 |
| LLGoNoLTO | 1163148.3 ms | 299542.6 ms | 8 |
| Go | 382224.6 ms | 109560.2 ms | 9 |

Dependency download details are in `download-timings.log`.
