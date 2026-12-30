## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 767242.3 ms | 739922.8 ms | 27319.5 ms | 492027.3 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 712354.3 ms | 686173.6 ms | 26180.7 ms | 454752.9 ms |
| IXGo | LLGoFullLTOGlobalDCE | 711627.8 ms | 685174.8 ms | 26453.1 ms | 456608.4 ms |
| IXGo | LLGoDeadcodeDrop | 445865.2 ms | 420030.6 ms | 25834.6 ms | 149254.0 ms |
| IXGo | LLGoNoLTO | 433414.1 ms | 411099.1 ms | 22315.0 ms | 138023.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 382762.9 ms | 370768.4 ms | 11994.4 ms | 270501.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 375680.0 ms | 363925.1 ms | 11754.9 ms | 262881.8 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 373946.8 ms | 362154.8 ms | 11792.0 ms | 265333.7 ms |
| XGo | LLGoFullLTONoGlobalDCE | 281808.4 ms | 273413.1 ms | 8395.3 ms | 212870.9 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 253689.1 ms | 247333.0 ms | 6356.1 ms | 168798.6 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 246614.9 ms | 238467.5 ms | 8147.4 ms | 178174.4 ms |
| XGo | LLGoFullLTOGlobalDCE | 245836.5 ms | 238031.3 ms | 7805.2 ms | 176502.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 241788.7 ms | 235545.5 ms | 6243.2 ms | 151950.7 ms |
| Aws_restjson | LLGoDeadcodeDrop | 238440.6 ms | 231993.4 ms | 6447.3 ms | 78396.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 232911.7 ms | 226492.1 ms | 6419.6 ms | 147661.2 ms |
| Etcdctl | LLGoDeadcodeDrop | 225004.9 ms | 214808.2 ms | 10196.7 ms | 77202.7 ms |
| Etcdctl | LLGoNoLTO | 223587.7 ms | 214121.5 ms | 9466.1 ms | 74306.9 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 204558.6 ms | 198891.8 ms | 5666.8 ms | 143365.7 ms |
| Aws_restjson | LLGoNoLTO | 203344.5 ms | 197579.6 ms | 5764.8 ms | 65083.8 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 202859.1 ms | 197297.1 ms | 5562.0 ms | 144764.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 200677.5 ms | 195289.7 ms | 5387.8 ms | 140381.4 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 195941.9 ms | 190536.1 ms | 5405.8 ms | 132034.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 189566.1 ms | 184211.3 ms | 5354.8 ms | 126161.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 180489.5 ms | 175093.8 ms | 5395.7 ms | 61620.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 178728.5 ms | 173695.1 ms | 5033.4 ms | 116997.6 ms |
| Uber_zap | LLGoNoLTO | 173377.6 ms | 168587.0 ms | 4790.6 ms | 56497.1 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 162310.4 ms | 157226.5 ms | 5083.9 ms | 55595.2 ms |
| K8s_workqueue | LLGoNoLTO | 161236.7 ms | 156268.6 ms | 4968.1 ms | 53845.8 ms |
| XGo | LLGoNoLTO | 139606.1 ms | 133120.0 ms | 6486.1 ms | 49675.9 ms |
| XGo | LLGoDeadcodeDrop | 137099.9 ms | 129984.5 ms | 7115.4 ms | 48171.7 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 130092.1 ms | 126076.4 ms | 4015.7 ms | 90614.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 123024.2 ms | 119298.7 ms | 3725.5 ms | 84348.8 ms |
| Toml | LLGoFullLTONoGlobalDCE | 110294.7 ms | 106833.1 ms | 3461.7 ms | 75814.9 ms |
| Toml | LLGoFullLTOGlobalDCE | 99046.5 ms | 95741.4 ms | 3305.1 ms | 63379.5 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 98837.6 ms | 95282.3 ms | 3555.3 ms | 62291.2 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 97029.9 ms | 93825.5 ms | 3204.4 ms | 61622.7 ms |
| Gorm_schema | LLGoNoLTO | 91012.5 ms | 87778.6 ms | 3233.8 ms | 32958.7 ms |
| Gorm_schema | LLGoDeadcodeDrop | 88840.5 ms | 85381.2 ms | 3459.4 ms | 32093.8 ms |
| Toml | LLGoDeadcodeDrop | 83655.8 ms | 80550.5 ms | 3105.2 ms | 29839.3 ms |
| Toml | LLGoNoLTO | 83454.0 ms | 80706.1 ms | 2747.9 ms | 29436.2 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 80754.2 ms | 78291.1 ms | 2463.1 ms | 57618.1 ms |
| IXGo | Go | 78411.5 ms | 64900.6 ms | 13510.9 ms | 24316.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 66092.4 ms | 63760.3 ms | 2332.0 ms | 42766.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 64470.0 ms | 62211.2 ms | 2258.9 ms | 41875.3 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 59873.6 ms | 57601.1 ms | 2272.5 ms | 23416.4 ms |
| Dustin_humanize | LLGoNoLTO | 56733.4 ms | 54755.4 ms | 1978.0 ms | 22160.2 ms |
| Etcdctl | Go | 30693.1 ms | 25889.8 ms | 4803.3 ms | 9430.8 ms |
| XGo | Go | 17666.5 ms | 14859.5 ms | 2807.0 ms | 5454.9 ms |
| Aws_restjson | Go | 7075.3 ms | 5722.5 ms | 1352.8 ms | 3620.6 ms |
| Gorm_schema | Go | 5013.3 ms | 4180.4 ms | 832.9 ms | 2011.8 ms |
| Uber_zap | Go | 4610.2 ms | 3815.6 ms | 794.6 ms | 1928.2 ms |
| K8s_workqueue | Go | 4040.4 ms | 3250.2 ms | 790.1 ms | 1491.5 ms |
| Toml | Go | 1759.8 ms | 1438.4 ms | 321.4 ms | 884.3 ms |
| Dustin_humanize | Go | 657.9 ms | 496.8 ms | 161.1 ms | 342.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2350357.3 ms | 1613932.7 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2267040.9 ms | 1501602.0 ms | 9 |
| LLGoFullLTOGlobalDCE | 2250838.6 ms | 1506563.9 ms | 9 |
| LLGoDeadcodeDrop | 1621580.3 ms | 555590.2 ms | 9 |
| LLGoNoLTO | 1565766.5 ms | 521987.7 ms | 9 |
| Go | 149927.9 ms | 49480.6 ms | 9 |

Dependency download details are in `download-timings.log`.
