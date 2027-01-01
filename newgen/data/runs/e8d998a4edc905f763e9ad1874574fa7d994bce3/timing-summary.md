## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 429824.6 ms | 419220.7 ms | 10603.9 ms | 255033.1 ms |
| Etcdctl | LLGoNoLTO | 425747.8 ms | 415108.8 ms | 10638.9 ms | 109978.1 ms |
| XGo | LLGoNoLTO | 336419.8 ms | 327939.6 ms | 8480.2 ms | 86683.0 ms |
| XGo | LLGoFullLTO | 330266.0 ms | 321605.3 ms | 8660.7 ms | 185920.7 ms |
| K8s_workqueue | LLGoFullLTO | 247507.8 ms | 241102.5 ms | 6405.3 ms | 143713.4 ms |
| K8s_workqueue | LLGoNoLTO | 242884.8 ms | 235888.4 ms | 6996.4 ms | 62941.9 ms |
| Aws_restjson | LLGoNoLTO | 220008.3 ms | 213645.5 ms | 6362.7 ms | 56974.1 ms |
| Uber_zap | LLGoNoLTO | 219265.6 ms | 213228.4 ms | 6037.2 ms | 56823.4 ms |
| Uber_zap | LLGoFullLTO | 217650.3 ms | 211697.8 ms | 5952.5 ms | 122059.9 ms |
| Aws_restjson | LLGoFullLTO | 213568.2 ms | 207208.9 ms | 6359.3 ms | 117771.8 ms |
| Gorm_schema | LLGoNoLTO | 158174.5 ms | 153776.7 ms | 4397.8 ms | 40979.2 ms |
| Gorm_schema | LLGoFullLTO | 157015.0 ms | 152638.7 ms | 4376.3 ms | 91197.8 ms |
| IXGo | Go | 149392.7 ms | 130536.5 ms | 18856.1 ms | 40026.2 ms |
| Toml | LLGoNoLTO | 115077.6 ms | 111564.5 ms | 3513.0 ms | 29964.9 ms |
| Toml | LLGoFullLTO | 112055.1 ms | 108368.4 ms | 3686.7 ms | 61415.8 ms |
| Dustin_humanize | LLGoNoLTO | 78336.1 ms | 75451.8 ms | 2884.3 ms | 20564.1 ms |
| Etcdctl | Go | 76022.5 ms | 67290.8 ms | 8731.7 ms | 21384.7 ms |
| Dustin_humanize | LLGoFullLTO | 74419.2 ms | 71649.7 ms | 2769.5 ms | 39013.9 ms |
| XGo | Go | 69112.8 ms | 61155.3 ms | 7957.6 ms | 19444.6 ms |
| Aws_restjson | Go | 52685.3 ms | 46472.8 ms | 6212.4 ms | 15664.8 ms |
| Uber_zap | Go | 49125.0 ms | 43417.3 ms | 5707.7 ms | 15124.5 ms |
| K8s_workqueue | Go | 48056.9 ms | 42307.9 ms | 5748.9 ms | 14483.3 ms |
| Gorm_schema | Go | 32761.7 ms | 28911.2 ms | 3850.4 ms | 9831.6 ms |
| Toml | Go | 30616.6 ms | 26879.0 ms | 3737.6 ms | 9203.8 ms |
| Dustin_humanize | Go | 24751.8 ms | 21941.9 ms | 2809.9 ms | 7315.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1795914.4 ms | 464908.5 ms | 8 |
| LLGoFullLTO | 1782306.3 ms | 1016126.5 ms | 8 |
| Go | 532525.2 ms | 152479.3 ms | 9 |

Dependency download details are in `download-timings.log`.
