## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCE | 674129.4 ms | 654374.7 ms | 19754.7 ms | 443306.7 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 590878.0 ms | 571518.3 ms | 19359.7 ms | 390558.5 ms |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 578357.2 ms | 559745.2 ms | 18612.0 ms | 391978.2 ms |
| IXGo | LLGoDeadcodeDrop | 369152.2 ms | 348989.0 ms | 20163.2 ms | 118680.3 ms |
| IXGo | LLGoNoLTO | 365091.2 ms | 348185.1 ms | 16906.1 ms | 113410.6 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 332004.5 ms | 322858.6 ms | 9145.9 ms | 248005.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 317939.0 ms | 308716.9 ms | 9222.1 ms | 231502.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 309351.7 ms | 300503.4 ms | 8848.2 ms | 229493.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 238587.7 ms | 232184.5 ms | 6403.2 ms | 192254.5 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 220646.4 ms | 215363.4 ms | 5283.0 ms | 153008.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 213156.1 ms | 208207.1 ms | 4949.0 ms | 136838.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 206307.7 ms | 200142.8 ms | 6164.8 ms | 157522.4 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 193739.7 ms | 188201.9 ms | 5537.8 ms | 149692.5 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 193072.2 ms | 188491.1 ms | 4581.1 ms | 138021.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 190694.3 ms | 186084.1 ms | 4610.1 ms | 138191.9 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 190463.1 ms | 185901.8 ms | 4561.2 ms | 136228.8 ms |
| Aws_restjson | LLGoNoLTO | 188064.1 ms | 183464.6 ms | 4599.6 ms | 58869.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 183143.1 ms | 178479.4 ms | 4663.7 ms | 119370.3 ms |
| Etcdctl | LLGoDeadcodeDrop | 182506.5 ms | 174342.8 ms | 8163.7 ms | 63569.2 ms |
| Aws_restjson | LLGoDeadcodeDrop | 161884.1 ms | 157198.1 ms | 4685.9 ms | 52938.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 161322.6 ms | 157196.1 ms | 4126.5 ms | 109467.8 ms |
| Etcdctl | LLGoNoLTO | 159124.3 ms | 152130.0 ms | 6994.3 ms | 55218.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 151195.8 ms | 147324.4 ms | 3871.3 ms | 102309.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 143699.2 ms | 139801.8 ms | 3897.4 ms | 95802.7 ms |
| Uber_zap | LLGoNoLTO | 143399.0 ms | 139586.9 ms | 3812.2 ms | 47177.6 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 135205.6 ms | 131082.6 ms | 4123.0 ms | 45175.0 ms |
| K8s_workqueue | LLGoNoLTO | 131455.1 ms | 127855.6 ms | 3599.5 ms | 42675.1 ms |
| Uber_zap | LLGoDeadcodeDrop | 131116.3 ms | 127291.2 ms | 3825.1 ms | 43881.9 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 108797.3 ms | 105707.6 ms | 3089.7 ms | 76397.0 ms |
| Toml | LLGoFullLTONoGlobalDCE | 104914.6 ms | 101944.2 ms | 2970.4 ms | 74306.3 ms |
| XGo | LLGoDeadcodeDrop | 98456.8 ms | 92846.1 ms | 5610.7 ms | 36431.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 96846.8 ms | 93989.1 ms | 2857.6 ms | 68301.2 ms |
| XGo | LLGoNoLTO | 92664.1 ms | 88097.4 ms | 4566.7 ms | 34622.5 ms |
| Gorm_schema | LLGoDeadcodeDrop | 84580.1 ms | 81496.7 ms | 3083.4 ms | 30451.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 83934.5 ms | 81164.0 ms | 2770.5 ms | 53489.2 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 81256.2 ms | 78704.1 ms | 2552.0 ms | 52341.5 ms |
| Toml | LLGoFullLTOGlobalDCE | 79249.1 ms | 76616.4 ms | 2632.8 ms | 51158.8 ms |
| Gorm_schema | LLGoNoLTO | 75828.3 ms | 73412.1 ms | 2416.2 ms | 26591.3 ms |
| Toml | LLGoDeadcodeDrop | 70680.3 ms | 68266.0 ms | 2414.3 ms | 25283.4 ms |
| Toml | LLGoNoLTO | 68567.3 ms | 66289.7 ms | 2277.6 ms | 23819.0 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 66866.4 ms | 64779.6 ms | 2086.9 ms | 48410.1 ms |
| IXGo | Go | 61839.8 ms | 51258.0 ms | 10581.8 ms | 17124.1 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 53256.8 ms | 51310.3 ms | 1946.5 ms | 34773.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 52545.5 ms | 50706.0 ms | 1839.5 ms | 34170.5 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 49219.2 ms | 47598.6 ms | 1620.7 ms | 19094.0 ms |
| Dustin_humanize | LLGoNoLTO | 47312.2 ms | 45788.9 ms | 1523.3 ms | 17942.3 ms |
| Etcdctl | Go | 24940.5 ms | 21078.8 ms | 3861.7 ms | 8024.1 ms |
| XGo | Go | 14395.7 ms | 12175.9 ms | 2219.8 ms | 4276.5 ms |
| Aws_restjson | Go | 6288.8 ms | 5112.9 ms | 1175.9 ms | 2697.2 ms |
| Gorm_schema | Go | 4096.0 ms | 3400.1 ms | 695.9 ms | 1857.5 ms |
| Uber_zap | Go | 3797.3 ms | 3193.1 ms | 604.2 ms | 1593.0 ms |
| K8s_workqueue | Go | 3491.5 ms | 2841.7 ms | 649.7 ms | 1303.2 ms |
| Toml | Go | 1512.7 ms | 1214.7 ms | 298.1 ms | 750.7 ms |
| Dustin_humanize | Go | 629.3 ms | 466.5 ms | 162.8 ms | 322.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTOGlobalDCE | 2018206.4 ms | 1395058.3 ms | 9 |
| LLGoFullLTONoGlobalDCE | 2011626.8 ms | 1430582.9 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 1786521.4 ms | 1231260.4 ms | 9 |
| LLGoDeadcodeDrop | 1282801.0 ms | 435505.2 ms | 9 |
| LLGoNoLTO | 1271505.7 ms | 420326.2 ms | 9 |
| Go | 120991.6 ms | 37948.9 ms | 9 |

Dependency download details are in `download-timings.log`.
