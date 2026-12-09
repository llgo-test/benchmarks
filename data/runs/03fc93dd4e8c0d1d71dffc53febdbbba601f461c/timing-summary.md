## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 654603.0 ms | 638794.3 ms | 15808.7 ms | 423281.2 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 647128.9 ms | 630870.1 ms | 16258.7 ms | 420571.9 ms |
| IXGo | LLGoFullLTOGlobalDCE | 642143.1 ms | 626108.1 ms | 16035.1 ms | 413288.4 ms |
| IXGo | LLGoDeadcodeDrop | 413742.4 ms | 395590.3 ms | 18152.1 ms | 132003.2 ms |
| IXGo | LLGoNoLTO | 370158.0 ms | 356663.0 ms | 13495.0 ms | 115403.7 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 327221.1 ms | 320198.8 ms | 7022.3 ms | 241777.4 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 326482.4 ms | 319248.8 ms | 7233.5 ms | 241110.9 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 324667.1 ms | 317352.2 ms | 7314.9 ms | 239469.8 ms |
| XGo | LLGoFullLTONoGlobalDCE | 244192.4 ms | 239174.8 ms | 5017.5 ms | 195635.2 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 224951.1 ms | 219838.2 ms | 5112.9 ms | 173101.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 223783.7 ms | 219831.9 ms | 3951.9 ms | 150460.6 ms |
| XGo | LLGoFullLTOGlobalDCE | 215144.6 ms | 210299.3 ms | 4845.3 ms | 166148.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 211252.6 ms | 207201.8 ms | 4050.8 ms | 135024.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 204041.0 ms | 200038.0 ms | 4003.1 ms | 129092.0 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 188546.7 ms | 184998.3 ms | 3548.3 ms | 133480.3 ms |
| Aws_restjson | LLGoNoLTO | 183668.8 ms | 180069.5 ms | 3599.3 ms | 57820.3 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 180405.3 ms | 176943.2 ms | 3462.2 ms | 128272.4 ms |
| Aws_restjson | LLGoDeadcodeDrop | 178504.8 ms | 174827.9 ms | 3676.9 ms | 57446.8 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 175737.2 ms | 172470.8 ms | 3266.4 ms | 124049.1 ms |
| Etcdctl | LLGoDeadcodeDrop | 172117.4 ms | 166108.5 ms | 6009.0 ms | 59876.5 ms |
| Etcdctl | LLGoNoLTO | 171126.0 ms | 165575.8 ms | 5550.2 ms | 58969.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 169519.7 ms | 166195.5 ms | 3324.1 ms | 114041.4 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 169023.3 ms | 165682.2 ms | 3341.1 ms | 113141.4 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 160121.6 ms | 156689.1 ms | 3432.5 ms | 105753.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 147519.7 ms | 144264.4 ms | 3255.3 ms | 48720.7 ms |
| K8s_workqueue | LLGoNoLTO | 147106.1 ms | 143977.9 ms | 3128.2 ms | 47770.5 ms |
| Uber_zap | LLGoNoLTO | 146602.9 ms | 143734.5 ms | 2868.3 ms | 47116.0 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 140256.0 ms | 137138.6 ms | 3117.4 ms | 46787.2 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 108706.6 ms | 106222.5 ms | 2484.1 ms | 76159.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 108143.7 ms | 105792.0 ms | 2351.7 ms | 74813.5 ms |
| Toml | LLGoFullLTONoGlobalDCE | 101034.6 ms | 98771.8 ms | 2262.8 ms | 70090.8 ms |
| XGo | LLGoNoLTO | 99489.3 ms | 95557.7 ms | 3931.6 ms | 36723.2 ms |
| XGo | LLGoDeadcodeDrop | 98065.1 ms | 93750.6 ms | 4314.5 ms | 36061.9 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 97839.3 ms | 95334.4 ms | 2504.9 ms | 63785.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 90434.8 ms | 88177.0 ms | 2257.8 ms | 57082.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 87305.1 ms | 85228.8 ms | 2076.3 ms | 56306.4 ms |
| Gorm_schema | LLGoDeadcodeDrop | 82877.3 ms | 80637.6 ms | 2239.7 ms | 29280.5 ms |
| Gorm_schema | LLGoNoLTO | 81847.3 ms | 79908.8 ms | 1938.5 ms | 28461.3 ms |
| Toml | LLGoNoLTO | 77414.6 ms | 75549.8 ms | 1864.8 ms | 27012.6 ms |
| Toml | LLGoDeadcodeDrop | 76697.9 ms | 74706.7 ms | 1991.2 ms | 26960.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 70778.3 ms | 69207.4 ms | 1570.9 ms | 50843.0 ms |
| IXGo | Go | 62032.6 ms | 54392.8 ms | 7639.8 ms | 16944.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 55874.4 ms | 54438.5 ms | 1435.9 ms | 35966.1 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 55869.9 ms | 54408.8 ms | 1461.1 ms | 36115.4 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 53294.0 ms | 51917.3 ms | 1376.7 ms | 20242.9 ms |
| Dustin_humanize | LLGoNoLTO | 52478.9 ms | 51187.4 ms | 1291.5 ms | 19790.7 ms |
| Etcdctl | Go | 24525.5 ms | 21774.6 ms | 2750.8 ms | 7360.6 ms |
| XGo | Go | 14215.8 ms | 12525.2 ms | 1690.5 ms | 4351.8 ms |
| Aws_restjson | Go | 5754.4 ms | 4956.2 ms | 798.3 ms | 2381.2 ms |
| Gorm_schema | Go | 4389.0 ms | 3877.5 ms | 511.5 ms | 1734.4 ms |
| Uber_zap | Go | 4057.4 ms | 3597.4 ms | 459.9 ms | 1599.3 ms |
| K8s_workqueue | Go | 3471.7 ms | 3004.1 ms | 467.6 ms | 1228.8 ms |
| Toml | Go | 1563.8 ms | 1316.0 ms | 247.8 ms | 789.9 ms |
| Dustin_humanize | Go | 606.4 ms | 501.6 ms | 104.8 ms | 295.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2089243.6 ms | 1464983.2 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 1990578.1 ms | 1348395.3 ms | 9 |
| LLGoFullLTOGlobalDCE | 1985129.8 ms | 1355482.3 ms | 9 |
| LLGoDeadcodeDrop | 1363074.7 ms | 457380.2 ms | 9 |
| LLGoNoLTO | 1329891.8 ms | 439067.8 ms | 9 |
| Go | 120616.5 ms | 36685.2 ms | 9 |

Dependency download details are in `download-timings.log`.
