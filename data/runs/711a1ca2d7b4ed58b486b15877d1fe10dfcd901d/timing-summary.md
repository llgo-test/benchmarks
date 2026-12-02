## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 334394.0 ms | 327096.9 ms | 7297.1 ms | 246306.2 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 332393.9 ms | 325256.7 ms | 7137.2 ms | 246377.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 331455.7 ms | 324421.4 ms | 7034.2 ms | 243083.5 ms |
| XGo | LLGoFullLTONoGlobalDCE | 249078.4 ms | 243896.7 ms | 5181.7 ms | 199354.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 237466.7 ms | 233184.4 ms | 4282.3 ms | 161349.3 ms |
| XGo | LLGoFullLTOGlobalDCE | 224127.9 ms | 218896.8 ms | 5231.1 ms | 172350.0 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 215430.6 ms | 210713.6 ms | 4717.0 ms | 166536.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 212816.4 ms | 208671.4 ms | 4145.0 ms | 135561.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 212501.3 ms | 208238.6 ms | 4262.7 ms | 135781.0 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 200301.1 ms | 196560.9 ms | 3740.3 ms | 142306.7 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 189368.8 ms | 185827.7 ms | 3541.1 ms | 135371.0 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 187761.8 ms | 184077.5 ms | 3684.3 ms | 133858.4 ms |
| Aws_restjson | LLGoNoLTO | 187142.9 ms | 183503.3 ms | 3639.6 ms | 58558.1 ms |
| Aws_restjson | LLGoDeadcodeDrop | 176920.9 ms | 173297.3 ms | 3623.6 ms | 56639.3 ms |
| Etcdctl | LLGoDeadcodeDrop | 176892.3 ms | 170463.6 ms | 6428.6 ms | 61781.7 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 176106.7 ms | 172512.1 ms | 3594.6 ms | 118761.8 ms |
| Etcdctl | LLGoNoLTO | 173187.2 ms | 167496.9 ms | 5690.3 ms | 59529.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 168614.9 ms | 165256.6 ms | 3358.3 ms | 113886.1 ms |
| Uber_zap | LLGoNoLTO | 154582.8 ms | 151443.5 ms | 3139.3 ms | 49854.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 153591.5 ms | 150339.5 ms | 3252.0 ms | 101055.7 ms |
| Uber_zap | LLGoDeadcodeDrop | 150177.0 ms | 146962.1 ms | 3215.0 ms | 49737.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 144018.4 ms | 140793.3 ms | 3225.1 ms | 47949.2 ms |
| K8s_workqueue | LLGoNoLTO | 139035.8 ms | 136058.7 ms | 2977.1 ms | 45127.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 117436.4 ms | 114790.9 ms | 2645.5 ms | 82489.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 113737.6 ms | 111233.5 ms | 2504.1 ms | 78968.0 ms |
| Toml | LLGoFullLTONoGlobalDCE | 108574.9 ms | 106182.4 ms | 2392.5 ms | 75470.7 ms |
| XGo | LLGoDeadcodeDrop | 98932.4 ms | 94724.4 ms | 4207.9 ms | 36684.2 ms |
| XGo | LLGoNoLTO | 98288.3 ms | 94308.3 ms | 3980.0 ms | 36680.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 95598.1 ms | 93266.9 ms | 2331.1 ms | 61971.9 ms |
| Toml | LLGoFullLTOGlobalDCE | 93700.7 ms | 91400.1 ms | 2300.6 ms | 61418.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 88965.1 ms | 86722.1 ms | 2243.0 ms | 55912.5 ms |
| Gorm_schema | LLGoDeadcodeDrop | 84883.8 ms | 82531.7 ms | 2352.1 ms | 30200.6 ms |
| Gorm_schema | LLGoNoLTO | 84233.9 ms | 82101.2 ms | 2132.7 ms | 29393.6 ms |
| Toml | LLGoDeadcodeDrop | 79047.4 ms | 77046.0 ms | 2001.4 ms | 27826.2 ms |
| Toml | LLGoNoLTO | 79007.9 ms | 76993.1 ms | 2014.8 ms | 27687.8 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 74166.1 ms | 72576.9 ms | 1589.2 ms | 53725.8 ms |
| IXGo | Go | 62432.1 ms | 54414.3 ms | 8017.8 ms | 17078.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 59494.6 ms | 58020.9 ms | 1473.7 ms | 38396.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 59048.3 ms | 57575.5 ms | 1472.7 ms | 38304.0 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 55024.4 ms | 53487.0 ms | 1537.4 ms | 21219.7 ms |
| Dustin_humanize | LLGoNoLTO | 53725.9 ms | 52365.4 ms | 1360.4 ms | 20264.3 ms |
| Etcdctl | Go | 25292.4 ms | 22425.1 ms | 2867.3 ms | 7646.2 ms |
| XGo | Go | 14166.2 ms | 12557.8 ms | 1608.4 ms | 4170.0 ms |
| Aws_restjson | Go | 6208.9 ms | 5335.2 ms | 873.7 ms | 2555.1 ms |
| Gorm_schema | Go | 4427.9 ms | 3887.0 ms | 540.9 ms | 1739.1 ms |
| Uber_zap | Go | 4060.7 ms | 3568.4 ms | 492.4 ms | 1608.7 ms |
| K8s_workqueue | Go | 3521.5 ms | 3057.2 ms | 464.3 ms | 1295.4 ms |
| Toml | Go | 1587.6 ms | 1378.2 ms | 209.4 ms | 734.8 ms |
| Dustin_humanize | Go | 629.7 ms | 518.4 ms | 111.2 ms | 331.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1507179.2 ms | 1094931.6 ms | 8 |
| LLGoFullLTOGlobalDCE | 1392870.2 ms | 978942.7 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1336081.9 ms | 924722.0 ms | 8 |
| LLGoNoLTO | 969204.7 ms | 327095.1 ms | 8 |
| LLGoDeadcodeDrop | 965896.6 ms | 332038.1 ms | 8 |
| Go | 122326.9 ms | 37158.5 ms | 9 |

Dependency download details are in `download-timings.log`.
