## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 968093.4 ms | 946175.1 ms | 21918.3 ms | 577126.0 ms |
| IXGo | LLGoFullLTOGlobalDCE | 919920.1 ms | 897491.3 ms | 22428.8 ms | 553886.0 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 896397.7 ms | 874288.4 ms | 22109.3 ms | 549564.2 ms |
| IXGo | LLGoDeadcodeDrop | 614258.6 ms | 590850.4 ms | 23408.2 ms | 192850.8 ms |
| IXGo | LLGoNoLTO | 594307.9 ms | 574355.3 ms | 19952.6 ms | 180986.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 465761.4 ms | 455582.2 ms | 10179.2 ms | 316559.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 454533.8 ms | 444468.0 ms | 10065.8 ms | 312915.4 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 451366.3 ms | 441606.8 ms | 9759.5 ms | 307983.5 ms |
| XGo | LLGoFullLTONoGlobalDCE | 343893.9 ms | 336373.0 ms | 7520.9 ms | 255988.2 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 333680.8 ms | 327868.0 ms | 5812.8 ms | 212204.1 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 308679.6 ms | 301613.1 ms | 7066.5 ms | 217294.6 ms |
| XGo | LLGoFullLTOGlobalDCE | 308232.3 ms | 301101.9 ms | 7130.5 ms | 218208.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 292518.1 ms | 287043.1 ms | 5475.0 ms | 177320.5 ms |
| Etcdctl | LLGoDeadcodeDrop | 289803.6 ms | 280842.8 ms | 8960.8 ms | 95968.6 ms |
| Etcdctl | LLGoNoLTO | 285829.4 ms | 277536.9 ms | 8292.5 ms | 93766.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 284467.9 ms | 279035.6 ms | 5432.3 ms | 174797.9 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 260005.4 ms | 255289.0 ms | 4716.5 ms | 176745.8 ms |
| Aws_restjson | LLGoNoLTO | 258714.1 ms | 253900.6 ms | 4813.5 ms | 80732.2 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 254530.6 ms | 249754.8 ms | 4775.8 ms | 174351.9 ms |
| Aws_restjson | LLGoDeadcodeDrop | 254403.9 ms | 249432.7 ms | 4971.2 ms | 80984.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 245514.1 ms | 240987.5 ms | 4526.6 ms | 167023.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 235792.3 ms | 231431.0 ms | 4361.3 ms | 153939.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 235653.9 ms | 231235.5 ms | 4418.4 ms | 152496.4 ms |
| Uber_zap | LLGoDeadcodeDrop | 218416.3 ms | 214022.5 ms | 4393.8 ms | 70957.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 215434.1 ms | 210835.5 ms | 4598.6 ms | 136681.1 ms |
| Uber_zap | LLGoNoLTO | 214115.7 ms | 210113.8 ms | 4001.9 ms | 68188.5 ms |
| K8s_workqueue | LLGoNoLTO | 206200.3 ms | 202159.7 ms | 4040.6 ms | 65974.8 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 204442.4 ms | 200294.6 ms | 4147.8 ms | 67470.5 ms |
| XGo | LLGoDeadcodeDrop | 180242.1 ms | 174111.5 ms | 6130.6 ms | 60971.1 ms |
| XGo | LLGoNoLTO | 177870.2 ms | 172330.2 ms | 5540.0 ms | 60961.1 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 152839.0 ms | 149630.6 ms | 3208.4 ms | 103098.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 149451.8 ms | 146247.7 ms | 3204.2 ms | 99943.4 ms |
| Toml | LLGoFullLTONoGlobalDCE | 139121.4 ms | 136062.8 ms | 3058.6 ms | 92953.9 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 129908.0 ms | 126654.9 ms | 3253.1 ms | 79435.5 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 127244.1 ms | 124307.1 ms | 2937.0 ms | 79034.1 ms |
| Toml | LLGoFullLTOGlobalDCE | 126566.9 ms | 123696.3 ms | 2870.6 ms | 78824.3 ms |
| Gorm_schema | LLGoNoLTO | 123810.5 ms | 120968.5 ms | 2841.9 ms | 42538.8 ms |
| Gorm_schema | LLGoDeadcodeDrop | 119056.9 ms | 116073.2 ms | 2983.7 ms | 41538.4 ms |
| Toml | LLGoNoLTO | 113676.5 ms | 111154.9 ms | 2521.5 ms | 38678.4 ms |
| Toml | LLGoDeadcodeDrop | 111871.5 ms | 109236.9 ms | 2634.6 ms | 38479.7 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 100746.3 ms | 98575.4 ms | 2171.0 ms | 70109.4 ms |
| IXGo | Go | 92454.2 ms | 80864.6 ms | 11589.5 ms | 25261.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 81093.5 ms | 79226.4 ms | 1867.2 ms | 51034.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 80839.4 ms | 78817.5 ms | 2021.9 ms | 50896.4 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 77633.6 ms | 75815.6 ms | 1818.1 ms | 28935.7 ms |
| Dustin_humanize | LLGoNoLTO | 75557.7 ms | 73834.2 ms | 1723.5 ms | 27985.1 ms |
| Etcdctl | Go | 37053.8 ms | 32748.6 ms | 4305.2 ms | 11220.3 ms |
| XGo | Go | 20526.4 ms | 18185.1 ms | 2341.3 ms | 6102.5 ms |
| Aws_restjson | Go | 8939.8 ms | 7719.2 ms | 1220.6 ms | 3735.7 ms |
| Gorm_schema | Go | 6285.0 ms | 5535.7 ms | 749.3 ms | 2558.0 ms |
| Uber_zap | Go | 5693.6 ms | 4998.5 ms | 695.1 ms | 2242.9 ms |
| K8s_workqueue | Go | 4955.6 ms | 4289.9 ms | 665.7 ms | 1756.2 ms |
| Toml | Go | 2142.1 ms | 1820.7 ms | 321.3 ms | 1059.0 ms |
| Dustin_humanize | Go | 822.8 ms | 679.4 ms | 143.4 ms | 397.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2935748.9 ms | 1947931.0 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2816081.8 ms | 1784321.6 ms | 9 |
| LLGoFullLTOGlobalDCE | 2810455.5 ms | 1808162.9 ms | 9 |
| LLGoDeadcodeDrop | 2070129.0 ms | 678156.9 ms | 9 |
| LLGoNoLTO | 2050082.3 ms | 659811.3 ms | 9 |
| Go | 178873.2 ms | 54334.2 ms | 9 |

Dependency download details are in `download-timings.log`.
