## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTONoGlobalDCE | 440834.2 ms | 428090.0 ms | 12744.2 ms | 316519.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 434747.8 ms | 422337.8 ms | 12409.9 ms | 307689.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 430309.7 ms | 417638.3 ms | 12671.5 ms | 303914.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 318468.3 ms | 309556.0 ms | 8912.2 ms | 246322.0 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 307966.8 ms | 300740.4 ms | 7226.4 ms | 205044.2 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 293643.4 ms | 284726.3 ms | 8917.1 ms | 219650.9 ms |
| XGo | LLGoFullLTOGlobalDCE | 278103.6 ms | 269778.2 ms | 8325.5 ms | 207562.5 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 278063.5 ms | 271202.0 ms | 6861.4 ms | 171636.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 274481.3 ms | 267507.2 ms | 6974.1 ms | 170304.3 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 263205.6 ms | 256784.7 ms | 6420.9 ms | 178530.2 ms |
| Aws_restjson | LLGoNoLTO | 255620.1 ms | 248975.7 ms | 6644.4 ms | 80929.0 ms |
| Aws_restjson | LLGoDeadcodeDrop | 255495.0 ms | 248326.3 ms | 7168.7 ms | 82156.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 250404.1 ms | 244343.1 ms | 6061.0 ms | 170561.0 ms |
| Etcdctl | LLGoDeadcodeDrop | 250383.4 ms | 239006.4 ms | 11377.0 ms | 86441.0 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 248409.4 ms | 242199.4 ms | 6210.0 ms | 168782.3 ms |
| Etcdctl | LLGoNoLTO | 246559.9 ms | 236072.9 ms | 10487.0 ms | 84841.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 241452.7 ms | 235660.7 ms | 5792.0 ms | 156985.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 234897.0 ms | 228941.7 ms | 5955.3 ms | 151289.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 218212.3 ms | 212326.2 ms | 5886.0 ms | 138372.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 216055.4 ms | 210210.7 ms | 5844.7 ms | 70226.4 ms |
| Uber_zap | LLGoNoLTO | 214635.1 ms | 209235.4 ms | 5399.7 ms | 68674.1 ms |
| K8s_workqueue | LLGoNoLTO | 208713.9 ms | 203335.7 ms | 5378.2 ms | 66577.9 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 206636.3 ms | 200732.8 ms | 5903.5 ms | 67768.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 155781.0 ms | 151691.8 ms | 4089.2 ms | 105595.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 150595.9 ms | 146323.7 ms | 4272.2 ms | 100457.3 ms |
| XGo | LLGoNoLTO | 145815.6 ms | 138801.6 ms | 7014.0 ms | 53217.4 ms |
| XGo | LLGoDeadcodeDrop | 145362.1 ms | 137319.1 ms | 8043.1 ms | 52598.2 ms |
| Toml | LLGoFullLTONoGlobalDCE | 141522.9 ms | 137478.6 ms | 4044.4 ms | 94139.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 137963.9 ms | 133856.6 ms | 4107.3 ms | 84860.6 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 127881.7 ms | 124113.9 ms | 3767.9 ms | 79320.1 ms |
| Toml | LLGoFullLTOGlobalDCE | 125309.8 ms | 121471.4 ms | 3838.4 ms | 77717.6 ms |
| Gorm_schema | LLGoDeadcodeDrop | 122976.7 ms | 118826.7 ms | 4150.0 ms | 42845.0 ms |
| Gorm_schema | LLGoNoLTO | 119828.0 ms | 116334.7 ms | 3493.3 ms | 41345.3 ms |
| Toml | LLGoDeadcodeDrop | 113026.2 ms | 109454.4 ms | 3571.7 ms | 39019.4 ms |
| Toml | LLGoNoLTO | 111919.7 ms | 108424.5 ms | 3495.2 ms | 38526.3 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 99909.6 ms | 97093.2 ms | 2816.4 ms | 69778.2 ms |
| IXGo | Go | 96855.9 ms | 81616.8 ms | 15239.1 ms | 26701.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 83233.9 ms | 80613.5 ms | 2620.4 ms | 52197.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 81831.9 ms | 79195.8 ms | 2636.0 ms | 51177.0 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 77519.6 ms | 74909.9 ms | 2609.7 ms | 29081.9 ms |
| Dustin_humanize | LLGoNoLTO | 76920.7 ms | 74624.7 ms | 2296.0 ms | 28571.9 ms |
| Etcdctl | Go | 37646.6 ms | 32249.7 ms | 5396.9 ms | 12038.6 ms |
| XGo | Go | 21600.0 ms | 18443.8 ms | 3156.2 ms | 6584.0 ms |
| Aws_restjson | Go | 8786.8 ms | 7266.8 ms | 1520.0 ms | 3617.3 ms |
| Gorm_schema | Go | 6488.0 ms | 5527.7 ms | 960.3 ms | 2503.9 ms |
| Uber_zap | Go | 5869.9 ms | 4997.2 ms | 872.8 ms | 2340.4 ms |
| K8s_workqueue | Go | 5222.6 ms | 4294.7 ms | 927.9 ms | 1839.9 ms |
| Toml | Go | 2219.0 ms | 1843.4 ms | 375.6 ms | 1040.0 ms |
| Dustin_humanize | Go | 888.8 ms | 652.5 ms | 236.3 ms | 434.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1976097.7 ms | 1384711.1 ms | 8 |
| LLGoFullLTOGlobalDCE | 1838329.0 ms | 1243474.7 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1802803.3 ms | 1200221.7 ms | 8 |
| LLGoDeadcodeDrop | 1387454.6 ms | 470136.2 ms | 8 |
| LLGoNoLTO | 1380012.9 ms | 462683.0 ms | 8 |
| Go | 185577.5 ms | 57100.5 ms | 9 |

Dependency download details are in `download-timings.log`.
