## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 289721.0 ms | 279425.6 ms | 10295.4 ms | 75416.5 ms |
| Etcdctl | LLGoFullLTO | 288247.9 ms | 278397.1 ms | 9850.7 ms | 170526.0 ms |
| XGo | LLGoNoLTO | 224508.4 ms | 216550.0 ms | 7958.4 ms | 58186.2 ms |
| XGo | LLGoFullLTO | 214717.2 ms | 206815.8 ms | 7901.4 ms | 121099.5 ms |
| K8s_workqueue | LLGoFullLTO | 164014.3 ms | 157779.6 ms | 6234.7 ms | 94957.4 ms |
| Uber_zap | LLGoNoLTO | 161422.0 ms | 155016.1 ms | 6405.9 ms | 42022.5 ms |
| Uber_zap | LLGoFullLTO | 159340.4 ms | 152928.6 ms | 6411.7 ms | 88643.3 ms |
| K8s_workqueue | LLGoNoLTO | 157603.1 ms | 151697.9 ms | 5905.1 ms | 40872.6 ms |
| Aws_restjson | LLGoNoLTO | 147343.1 ms | 140906.8 ms | 6436.3 ms | 38338.5 ms |
| Aws_restjson | LLGoFullLTO | 144750.4 ms | 138409.1 ms | 6341.3 ms | 79336.9 ms |
| Gorm_schema | LLGoFullLTO | 105186.1 ms | 101054.6 ms | 4131.5 ms | 60661.9 ms |
| Gorm_schema | LLGoNoLTO | 104921.9 ms | 100785.9 ms | 4135.9 ms | 27294.0 ms |
| IXGo | Go | 104341.5 ms | 87217.2 ms | 17124.3 ms | 28171.6 ms |
| Toml | LLGoNoLTO | 79981.7 ms | 76389.6 ms | 3592.1 ms | 20912.3 ms |
| Toml | LLGoFullLTO | 78372.5 ms | 74830.9 ms | 3541.6 ms | 43008.6 ms |
| Dustin_humanize | LLGoNoLTO | 54603.5 ms | 51874.6 ms | 2729.0 ms | 14393.7 ms |
| Etcdctl | Go | 53315.3 ms | 45156.4 ms | 8159.0 ms | 15285.9 ms |
| Dustin_humanize | LLGoFullLTO | 51984.1 ms | 49323.1 ms | 2660.9 ms | 27112.7 ms |
| XGo | Go | 48915.7 ms | 41384.2 ms | 7531.5 ms | 14176.1 ms |
| Aws_restjson | Go | 38646.2 ms | 32492.7 ms | 6153.5 ms | 11827.5 ms |
| Uber_zap | Go | 33233.8 ms | 27950.2 ms | 5283.6 ms | 10443.5 ms |
| K8s_workqueue | Go | 32305.8 ms | 27249.9 ms | 5055.9 ms | 9970.7 ms |
| Gorm_schema | Go | 25355.6 ms | 21573.5 ms | 3782.1 ms | 7720.6 ms |
| Toml | Go | 21754.2 ms | 18293.8 ms | 3460.4 ms | 6712.9 ms |
| Dustin_humanize | Go | 17215.1 ms | 14716.3 ms | 2498.8 ms | 5149.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1220104.7 ms | 317436.4 ms | 8 |
| LLGoFullLTO | 1206612.9 ms | 685346.2 ms | 8 |
| Go | 375083.2 ms | 109458.2 ms | 9 |

Dependency download details are in `download-timings.log`.
