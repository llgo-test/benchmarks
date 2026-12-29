## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 423263.2 ms | 410663.7 ms | 12599.5 ms | 249391.3 ms |
| Etcdctl | LLGoNoLTO | 414512.5 ms | 402330.1 ms | 12182.4 ms | 107437.9 ms |
| XGo | LLGoFullLTO | 317216.3 ms | 307098.3 ms | 10118.0 ms | 182785.6 ms |
| XGo | LLGoNoLTO | 313976.5 ms | 304181.2 ms | 9795.2 ms | 85236.7 ms |
| K8s_workqueue | LLGoFullLTO | 250971.1 ms | 243292.3 ms | 7678.8 ms | 145452.4 ms |
| K8s_workqueue | LLGoNoLTO | 249337.0 ms | 241609.8 ms | 7727.2 ms | 64608.3 ms |
| Uber_zap | LLGoNoLTO | 212424.6 ms | 205373.7 ms | 7050.9 ms | 55417.7 ms |
| Aws_restjson | LLGoNoLTO | 211293.0 ms | 204147.5 ms | 7145.5 ms | 54962.5 ms |
| Uber_zap | LLGoFullLTO | 210485.5 ms | 203661.4 ms | 6824.1 ms | 120124.0 ms |
| Aws_restjson | LLGoFullLTO | 206604.9 ms | 199351.6 ms | 7253.3 ms | 116694.9 ms |
| Gorm_schema | LLGoFullLTO | 159570.5 ms | 154408.4 ms | 5162.1 ms | 93147.8 ms |
| Gorm_schema | LLGoNoLTO | 158295.4 ms | 153119.3 ms | 5176.1 ms | 42361.1 ms |
| IXGo | Go | 146522.3 ms | 127281.3 ms | 19241.0 ms | 39411.0 ms |
| Toml | LLGoNoLTO | 110796.5 ms | 106662.5 ms | 4134.0 ms | 28951.8 ms |
| Toml | LLGoFullLTO | 109761.9 ms | 105513.5 ms | 4248.4 ms | 60723.8 ms |
| Dustin_humanize | LLGoNoLTO | 78572.5 ms | 75291.3 ms | 3281.2 ms | 20704.3 ms |
| Dustin_humanize | LLGoFullLTO | 74661.9 ms | 71285.2 ms | 3376.7 ms | 39501.8 ms |
| Etcdctl | Go | 72730.3 ms | 64015.0 ms | 8715.3 ms | 20926.5 ms |
| XGo | Go | 65584.1 ms | 57785.9 ms | 7798.2 ms | 18597.4 ms |
| Aws_restjson | Go | 52251.9 ms | 45709.6 ms | 6542.3 ms | 15702.6 ms |
| Uber_zap | Go | 47002.2 ms | 41347.2 ms | 5655.1 ms | 14488.6 ms |
| K8s_workqueue | Go | 46694.1 ms | 40935.4 ms | 5758.7 ms | 14145.2 ms |
| Gorm_schema | Go | 31903.0 ms | 28067.8 ms | 3835.2 ms | 9553.2 ms |
| Toml | Go | 29507.3 ms | 25818.2 ms | 3689.2 ms | 8987.4 ms |
| Dustin_humanize | Go | 24271.0 ms | 21358.9 ms | 2912.0 ms | 7171.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1752535.3 ms | 1007821.6 ms | 8 |
| LLGoNoLTO | 1749207.8 ms | 459680.4 ms | 8 |
| Go | 516466.2 ms | 148983.4 ms | 9 |

Dependency download details are in `download-timings.log`.
