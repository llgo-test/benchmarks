## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCE | 970693.0 ms | 938712.6 ms | 31980.4 ms | 598426.1 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 893308.6 ms | 862181.1 ms | 31127.5 ms | 566350.6 ms |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 877232.3 ms | 845870.7 ms | 31361.6 ms | 566009.9 ms |
| IXGo | LLGoDeadcodeDrop | 573161.4 ms | 541315.1 ms | 31846.4 ms | 182783.4 ms |
| IXGo | LLGoNoLTO | 501715.7 ms | 474737.6 ms | 26978.1 ms | 157348.5 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 435089.7 ms | 421569.1 ms | 13520.6 ms | 319219.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 433503.3 ms | 419406.5 ms | 14096.8 ms | 311779.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 431686.0 ms | 417610.2 ms | 14075.7 ms | 309569.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 328354.1 ms | 320618.8 ms | 7735.3 ms | 219026.6 ms |
| XGo | LLGoFullLTONoGlobalDCE | 314814.3 ms | 305180.0 ms | 9634.3 ms | 248539.5 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 304223.4 ms | 296492.9 ms | 7730.5 ms | 190154.2 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 290889.8 ms | 281732.6 ms | 9157.2 ms | 220275.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 287387.0 ms | 279747.8 ms | 7639.2 ms | 176871.2 ms |
| XGo | LLGoFullLTOGlobalDCE | 277776.5 ms | 268532.9 ms | 9243.5 ms | 209538.2 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 271456.6 ms | 264757.4 ms | 6699.1 ms | 188412.9 ms |
| Aws_restjson | LLGoDeadcodeDrop | 266817.4 ms | 259558.5 ms | 7258.9 ms | 86049.4 ms |
| Aws_restjson | LLGoNoLTO | 266112.4 ms | 259239.8 ms | 6872.7 ms | 84392.8 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 251737.2 ms | 245154.9 ms | 6582.3 ms | 176284.6 ms |
| Etcdctl | LLGoNoLTO | 251731.5 ms | 240439.3 ms | 11292.2 ms | 86398.4 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 250420.2 ms | 243754.6 ms | 6665.7 ms | 175165.0 ms |
| Etcdctl | LLGoDeadcodeDrop | 244269.7 ms | 231949.4 ms | 12320.4 ms | 85374.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 233731.2 ms | 227091.2 ms | 6640.0 ms | 156803.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 230661.6 ms | 224319.2 ms | 6342.4 ms | 152294.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 218906.2 ms | 212370.2 ms | 6536.0 ms | 142537.1 ms |
| Uber_zap | LLGoNoLTO | 209280.3 ms | 203310.3 ms | 5970.0 ms | 67669.1 ms |
| Uber_zap | LLGoDeadcodeDrop | 209115.6 ms | 202728.0 ms | 6387.6 ms | 69361.4 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 197463.9 ms | 191102.1 ms | 6361.8 ms | 66054.8 ms |
| K8s_workqueue | LLGoNoLTO | 195378.5 ms | 189364.1 ms | 6014.4 ms | 63477.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 152029.8 ms | 147445.7 ms | 4584.1 ms | 104201.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 149790.5 ms | 145245.0 ms | 4545.5 ms | 103793.7 ms |
| Toml | LLGoFullLTONoGlobalDCE | 142227.5 ms | 137848.5 ms | 4379.0 ms | 97193.9 ms |
| XGo | LLGoDeadcodeDrop | 140643.8 ms | 131880.7 ms | 8763.1 ms | 51479.4 ms |
| XGo | LLGoNoLTO | 138790.9 ms | 131508.2 ms | 7282.8 ms | 51468.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 135369.5 ms | 130908.4 ms | 4461.0 ms | 85277.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 128543.2 ms | 124470.1 ms | 4073.1 ms | 82609.9 ms |
| Toml | LLGoFullLTOGlobalDCE | 123494.2 ms | 119324.6 ms | 4169.5 ms | 78317.2 ms |
| Gorm_schema | LLGoNoLTO | 115338.0 ms | 111484.1 ms | 3853.9 ms | 40499.1 ms |
| Gorm_schema | LLGoDeadcodeDrop | 114219.0 ms | 109861.5 ms | 4357.6 ms | 40685.2 ms |
| Toml | LLGoNoLTO | 110867.4 ms | 107193.0 ms | 3674.4 ms | 38688.7 ms |
| Toml | LLGoDeadcodeDrop | 108585.2 ms | 105011.6 ms | 3573.6 ms | 37973.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 98230.9 ms | 95198.3 ms | 3032.6 ms | 70081.9 ms |
| IXGo | Go | 97110.6 ms | 80457.4 ms | 16653.2 ms | 26669.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 79313.9 ms | 76513.5 ms | 2800.4 ms | 51039.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 79265.2 ms | 76497.9 ms | 2767.3 ms | 50885.8 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 77572.6 ms | 74974.7 ms | 2597.8 ms | 29901.1 ms |
| Dustin_humanize | LLGoNoLTO | 72670.7 ms | 70183.8 ms | 2486.9 ms | 27728.5 ms |
| Etcdctl | Go | 38672.0 ms | 32496.2 ms | 6175.8 ms | 11852.6 ms |
| XGo | Go | 21781.2 ms | 18326.9 ms | 3454.3 ms | 6551.6 ms |
| Aws_restjson | Go | 9670.6 ms | 7978.0 ms | 1692.5 ms | 4191.9 ms |
| Gorm_schema | Go | 6500.2 ms | 5377.2 ms | 1123.0 ms | 2680.3 ms |
| Uber_zap | Go | 5807.8 ms | 4817.9 ms | 989.8 ms | 2337.8 ms |
| K8s_workqueue | Go | 5170.6 ms | 4203.5 ms | 967.1 ms | 1881.4 ms |
| Toml | Go | 2298.8 ms | 1846.7 ms | 452.0 ms | 1110.9 ms |
| Dustin_humanize | Go | 915.5 ms | 679.6 ms | 235.9 ms | 454.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2883692.4 ms | 1987783.3 ms | 9 |
| LLGoFullLTOGlobalDCE | 2824685.2 ms | 1874334.0 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2681758.0 ms | 1788540.4 ms | 9 |
| LLGoDeadcodeDrop | 1931848.7 ms | 649662.4 ms | 9 |
| LLGoNoLTO | 1861885.5 ms | 617670.5 ms | 9 |
| Go | 187927.3 ms | 57730.0 ms | 9 |

Dependency download details are in `download-timings.log`.
