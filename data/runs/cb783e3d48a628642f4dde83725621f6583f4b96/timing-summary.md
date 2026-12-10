## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCE | 823023.0 ms | 795819.0 ms | 27204.0 ms | 499586.7 ms |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 812841.8 ms | 787015.9 ms | 25825.9 ms | 512951.8 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 681741.8 ms | 657381.1 ms | 24360.7 ms | 432335.0 ms |
| IXGo | LLGoNoLTO | 519243.8 ms | 496487.9 ms | 22755.9 ms | 157169.9 ms |
| IXGo | LLGoDeadcodeDrop | 448041.5 ms | 422573.2 ms | 25468.3 ms | 147567.1 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 419464.7 ms | 406824.0 ms | 12640.7 ms | 294881.9 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 415629.3 ms | 403461.9 ms | 12167.4 ms | 292939.0 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 375681.6 ms | 363951.1 ms | 11730.5 ms | 264950.6 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 302237.4 ms | 295515.6 ms | 6721.8 ms | 201610.3 ms |
| XGo | LLGoFullLTONoGlobalDCE | 272455.8 ms | 264326.9 ms | 8128.8 ms | 207079.6 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 239212.8 ms | 231451.8 ms | 7761.0 ms | 175186.4 ms |
| XGo | LLGoFullLTOGlobalDCE | 236397.1 ms | 228693.0 ms | 7704.1 ms | 171747.4 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 227724.7 ms | 221529.3 ms | 6195.3 ms | 146170.8 ms |
| Etcdctl | LLGoNoLTO | 223688.8 ms | 214105.1 ms | 9583.7 ms | 75993.4 ms |
| Etcdctl | LLGoDeadcodeDrop | 221865.0 ms | 211603.2 ms | 10261.8 ms | 76633.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 220072.0 ms | 213842.8 ms | 6229.2 ms | 142340.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 213107.1 ms | 207712.1 ms | 5395.0 ms | 140750.4 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 207828.8 ms | 202575.1 ms | 5253.7 ms | 145754.8 ms |
| Aws_restjson | LLGoDeadcodeDrop | 202271.0 ms | 196229.7 ms | 6041.3 ms | 66029.6 ms |
| Aws_restjson | LLGoNoLTO | 199217.3 ms | 193602.6 ms | 5614.8 ms | 63674.8 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 196328.6 ms | 191064.6 ms | 5263.9 ms | 136770.4 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 190485.9 ms | 185314.7 ms | 5171.2 ms | 133729.4 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 188994.4 ms | 183928.6 ms | 5065.8 ms | 127228.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 177622.6 ms | 172372.8 ms | 5249.8 ms | 117141.1 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 168723.1 ms | 163712.2 ms | 5010.9 ms | 56458.9 ms |
| Uber_zap | LLGoDeadcodeDrop | 160884.7 ms | 155809.4 ms | 5075.3 ms | 53447.9 ms |
| Uber_zap | LLGoNoLTO | 160369.9 ms | 155827.0 ms | 4542.9 ms | 52188.0 ms |
| K8s_workqueue | LLGoNoLTO | 157597.9 ms | 152896.3 ms | 4701.6 ms | 51948.0 ms |
| XGo | LLGoDeadcodeDrop | 135938.2 ms | 129053.5 ms | 6884.7 ms | 47521.5 ms |
| XGo | LLGoNoLTO | 135493.4 ms | 129217.7 ms | 6275.7 ms | 47931.6 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 120000.9 ms | 116294.2 ms | 3706.6 ms | 83434.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 117284.2 ms | 113734.0 ms | 3550.1 ms | 80508.5 ms |
| Toml | LLGoFullLTONoGlobalDCE | 108001.4 ms | 104641.6 ms | 3359.9 ms | 73736.2 ms |
| Gorm_schema | LLGoDeadcodeDrop | 106592.0 ms | 102773.5 ms | 3818.5 ms | 38802.6 ms |
| Toml | LLGoFullLTOGlobalDCE | 103101.9 ms | 99602.8 ms | 3499.1 ms | 65120.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 101513.6 ms | 98157.0 ms | 3356.6 ms | 65186.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 97888.8 ms | 94341.3 ms | 3547.5 ms | 61759.0 ms |
| Gorm_schema | LLGoNoLTO | 94774.8 ms | 91309.6 ms | 3465.2 ms | 33864.9 ms |
| Toml | LLGoNoLTO | 90251.5 ms | 87210.9 ms | 3040.6 ms | 31549.6 ms |
| Toml | LLGoDeadcodeDrop | 83673.8 ms | 80706.5 ms | 2967.3 ms | 29598.0 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 78243.1 ms | 75870.5 ms | 2372.6 ms | 55945.9 ms |
| IXGo | Go | 73439.5 ms | 60427.9 ms | 13011.7 ms | 20911.1 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 70642.9 ms | 68227.2 ms | 2415.7 ms | 46322.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 62023.2 ms | 59761.1 ms | 2262.1 ms | 40149.7 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 58970.4 ms | 56883.8 ms | 2086.5 ms | 22809.3 ms |
| Dustin_humanize | LLGoNoLTO | 57086.1 ms | 55170.2 ms | 1916.0 ms | 21908.4 ms |
| Etcdctl | Go | 28497.4 ms | 23969.4 ms | 4528.0 ms | 8647.9 ms |
| XGo | Go | 16443.7 ms | 13772.1 ms | 2671.6 ms | 5346.0 ms |
| Aws_restjson | Go | 7321.6 ms | 5867.2 ms | 1454.4 ms | 3289.7 ms |
| Gorm_schema | Go | 5000.0 ms | 4128.0 ms | 872.0 ms | 1972.8 ms |
| Uber_zap | Go | 4542.7 ms | 3716.9 ms | 825.8 ms | 2247.4 ms |
| K8s_workqueue | Go | 3925.3 ms | 3121.9 ms | 803.4 ms | 1444.9 ms |
| Toml | Go | 1880.6 ms | 1503.5 ms | 377.1 ms | 920.8 ms |
| Dustin_humanize | Go | 702.5 ms | 514.0 ms | 188.5 ms | 353.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2380459.7 ms | 1628507.2 ms | 9 |
| LLGoFullLTOGlobalDCE | 2370506.2 ms | 1560220.5 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2308583.3 ms | 1526588.5 ms | 9 |
| LLGoNoLTO | 1637723.6 ms | 536228.7 ms | 9 |
| LLGoDeadcodeDrop | 1586959.6 ms | 538868.4 ms | 9 |
| Go | 141753.2 ms | 45133.9 ms | 9 |

Dependency download details are in `download-timings.log`.
