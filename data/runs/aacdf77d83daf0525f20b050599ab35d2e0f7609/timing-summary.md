## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 704472.6 ms | 678483.6 ms | 25988.9 ms | 450676.0 ms |
| IXGo | LLGoFullLTOGlobalDCE | 687219.6 ms | 661473.3 ms | 25746.3 ms | 437614.2 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 675300.5 ms | 649574.9 ms | 25725.6 ms | 432042.6 ms |
| IXGo | LLGoDeadcodeDrop | 439214.0 ms | 413652.3 ms | 25561.7 ms | 143938.6 ms |
| IXGo | LLGoNoLTO | 410031.2 ms | 388969.6 ms | 21061.6 ms | 127934.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 366630.9 ms | 355141.6 ms | 11489.3 ms | 256383.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 359449.0 ms | 348297.1 ms | 11151.9 ms | 253459.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 351471.7 ms | 339900.5 ms | 11571.2 ms | 244872.4 ms |
| XGo | LLGoFullLTONoGlobalDCE | 262029.3 ms | 253966.9 ms | 8062.4 ms | 197191.8 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 243324.8 ms | 236776.5 ms | 6548.3 ms | 164483.0 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 240662.4 ms | 232567.2 ms | 8095.2 ms | 173969.4 ms |
| XGo | LLGoFullLTOGlobalDCE | 236607.3 ms | 228757.1 ms | 7850.2 ms | 169708.8 ms |
| Etcdctl | LLGoDeadcodeDrop | 225762.5 ms | 215263.3 ms | 10499.3 ms | 76903.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 215505.9 ms | 209370.3 ms | 6135.7 ms | 139545.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 214743.0 ms | 208722.6 ms | 6020.3 ms | 138391.7 ms |
| Etcdctl | LLGoNoLTO | 212747.7 ms | 203478.6 ms | 9269.1 ms | 70963.8 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 207413.4 ms | 201985.4 ms | 5428.0 ms | 144749.9 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 205716.8 ms | 200146.9 ms | 5569.9 ms | 145048.2 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 200635.0 ms | 195238.3 ms | 5396.6 ms | 140477.5 ms |
| Aws_restjson | LLGoNoLTO | 194292.3 ms | 188800.4 ms | 5491.9 ms | 61914.4 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 188974.4 ms | 183581.1 ms | 5393.4 ms | 126907.7 ms |
| Aws_restjson | LLGoDeadcodeDrop | 188629.1 ms | 182912.1 ms | 5717.0 ms | 62196.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 188465.5 ms | 183072.6 ms | 5392.9 ms | 125834.5 ms |
| Uber_zap | LLGoDeadcodeDrop | 167745.9 ms | 162643.8 ms | 5102.1 ms | 56649.3 ms |
| Uber_zap | LLGoNoLTO | 165547.8 ms | 160800.4 ms | 4747.4 ms | 53686.9 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 165239.4 ms | 160208.7 ms | 5030.8 ms | 109368.5 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 160648.1 ms | 155551.0 ms | 5097.1 ms | 54896.9 ms |
| K8s_workqueue | LLGoNoLTO | 151809.5 ms | 147156.5 ms | 4653.0 ms | 49524.3 ms |
| XGo | LLGoNoLTO | 133330.0 ms | 127083.5 ms | 6246.5 ms | 46659.6 ms |
| XGo | LLGoDeadcodeDrop | 131975.5 ms | 125055.4 ms | 6920.1 ms | 46438.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 122154.7 ms | 118429.2 ms | 3725.5 ms | 84003.0 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 115331.3 ms | 111616.5 ms | 3714.8 ms | 79934.3 ms |
| Toml | LLGoFullLTONoGlobalDCE | 106885.6 ms | 103564.2 ms | 3321.4 ms | 73643.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 96565.3 ms | 93073.1 ms | 3492.2 ms | 60425.3 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 93651.9 ms | 90449.1 ms | 3202.8 ms | 58896.4 ms |
| Toml | LLGoFullLTOGlobalDCE | 92459.8 ms | 89307.9 ms | 3151.9 ms | 58503.6 ms |
| Gorm_schema | LLGoDeadcodeDrop | 90843.8 ms | 87293.8 ms | 3550.0 ms | 32867.7 ms |
| Gorm_schema | LLGoNoLTO | 86641.9 ms | 83581.1 ms | 3060.9 ms | 30803.4 ms |
| Toml | LLGoNoLTO | 81364.9 ms | 78546.6 ms | 2818.3 ms | 28824.4 ms |
| Toml | LLGoDeadcodeDrop | 81163.6 ms | 78261.5 ms | 2902.1 ms | 28927.8 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 77133.7 ms | 74735.5 ms | 2398.2 ms | 55100.2 ms |
| IXGo | Go | 74382.5 ms | 61353.0 ms | 13029.5 ms | 20645.1 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 65626.2 ms | 63290.4 ms | 2335.9 ms | 42370.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 61369.2 ms | 59107.3 ms | 2261.9 ms | 39759.2 ms |
| Dustin_humanize | LLGoNoLTO | 58008.9 ms | 56028.4 ms | 1980.5 ms | 22362.9 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 57278.1 ms | 55095.1 ms | 2183.0 ms | 22217.0 ms |
| Etcdctl | Go | 30379.8 ms | 25527.6 ms | 4852.3 ms | 9712.2 ms |
| XGo | Go | 17157.9 ms | 14370.1 ms | 2787.8 ms | 5167.7 ms |
| Aws_restjson | Go | 7103.2 ms | 5722.6 ms | 1380.6 ms | 3194.8 ms |
| Gorm_schema | Go | 5211.9 ms | 4330.4 ms | 881.6 ms | 2234.5 ms |
| Uber_zap | Go | 4584.4 ms | 3783.4 ms | 800.9 ms | 1894.6 ms |
| K8s_workqueue | Go | 4230.5 ms | 3427.9 ms | 802.6 ms | 1569.2 ms |
| Toml | Go | 1765.0 ms | 1438.6 ms | 326.4 ms | 1030.7 ms |
| Dustin_humanize | Go | 713.4 ms | 532.4 ms | 181.1 ms | 353.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2247502.5 ms | 1541081.8 ms | 9 |
| LLGoFullLTOGlobalDCE | 2161479.5 ms | 1445962.7 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2136057.1 ms | 1416316.1 ms | 9 |
| LLGoDeadcodeDrop | 1543260.6 ms | 525035.0 ms | 9 |
| LLGoNoLTO | 1493774.1 ms | 492673.8 ms | 9 |
| Go | 145528.6 ms | 45802.3 ms | 9 |

Dependency download details are in `download-timings.log`.
