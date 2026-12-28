## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 380761.1 ms | 364123.1 ms | 16638.0 ms | 278222.7 ms |
| XGo | LLGoFullLTO | 296341.9 ms | 282085.3 ms | 14256.6 ms | 215214.6 ms |
| K8s_workqueue | LLGoFullLTO | 215578.0 ms | 205602.2 ms | 9975.8 ms | 159688.0 ms |
| Etcdctl | LLGoNoLTO | 207600.0 ms | 190254.6 ms | 17345.5 ms | 54870.6 ms |
| Aws_restjson | LLGoFullLTO | 198061.0 ms | 189013.6 ms | 9047.4 ms | 143463.2 ms |
| Uber_zap | LLGoFullLTO | 172477.8 ms | 164438.5 ms | 8039.3 ms | 126920.6 ms |
| XGo | LLGoNoLTO | 166625.8 ms | 152507.4 ms | 14118.4 ms | 44072.7 ms |
| Gorm_schema | LLGoFullLTO | 137805.1 ms | 131340.1 ms | 6465.0 ms | 101967.0 ms |
| Aws_restjson | LLGoNoLTO | 125920.5 ms | 116300.5 ms | 9619.9 ms | 37121.2 ms |
| K8s_workqueue | LLGoNoLTO | 115536.2 ms | 106048.8 ms | 9487.4 ms | 30590.3 ms |
| IXGo | Go | 107495.7 ms | 94544.9 ms | 12950.8 ms | 28774.1 ms |
| Uber_zap | LLGoNoLTO | 100907.8 ms | 92316.4 ms | 8591.4 ms | 26901.5 ms |
| Toml | LLGoFullLTO | 91443.5 ms | 86844.7 ms | 4598.8 ms | 65480.4 ms |
| Gorm_schema | LLGoNoLTO | 78104.2 ms | 71195.3 ms | 6908.9 ms | 20790.4 ms |
| Dustin_humanize | LLGoFullLTO | 59894.4 ms | 56344.4 ms | 3550.1 ms | 40823.4 ms |
| Etcdctl | Go | 54449.9 ms | 48354.7 ms | 6095.2 ms | 15374.7 ms |
| Toml | LLGoNoLTO | 54252.6 ms | 49428.0 ms | 4824.6 ms | 14492.7 ms |
| XGo | Go | 50664.8 ms | 44998.9 ms | 5666.0 ms | 14398.9 ms |
| Aws_restjson | Go | 38065.8 ms | 33868.2 ms | 4197.6 ms | 11437.7 ms |
| Dustin_humanize | LLGoNoLTO | 37361.6 ms | 33759.5 ms | 3602.1 ms | 10087.1 ms |
| Uber_zap | Go | 35127.0 ms | 31126.1 ms | 4001.0 ms | 10883.9 ms |
| K8s_workqueue | Go | 34708.5 ms | 30783.7 ms | 3924.8 ms | 10522.9 ms |
| Gorm_schema | Go | 23424.8 ms | 20801.5 ms | 2623.3 ms | 7058.8 ms |
| Toml | Go | 22326.9 ms | 19686.1 ms | 2640.8 ms | 6730.5 ms |
| Dustin_humanize | Go | 18004.0 ms | 15995.2 ms | 2008.8 ms | 5312.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1552362.7 ms | 1131779.8 ms | 8 |
| LLGoNoLTO | 886308.7 ms | 238926.6 ms | 8 |
| Go | 384267.4 ms | 110493.9 ms | 9 |

Dependency download details are in `download-timings.log`.
