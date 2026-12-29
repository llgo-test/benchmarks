## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 630950.0 ms | 613104.0 ms | 17846.0 ms | 411126.3 ms |
| IXGo | LLGoFullLTOGlobalDCE | 614267.7 ms | 596979.4 ms | 17288.3 ms | 399092.0 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 605796.2 ms | 589013.5 ms | 16782.7 ms | 398214.3 ms |
| IXGo | LLGoDeadcodeDrop | 379824.0 ms | 363249.6 ms | 16574.4 ms | 122662.8 ms |
| IXGo | LLGoNoLTO | 367359.5 ms | 353632.2 ms | 13727.3 ms | 114650.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 327343.4 ms | 319899.4 ms | 7444.0 ms | 231739.9 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 323263.0 ms | 315640.6 ms | 7622.4 ms | 231668.6 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 320384.6 ms | 312990.1 ms | 7394.5 ms | 227299.6 ms |
| XGo | LLGoFullLTONoGlobalDCE | 242451.9 ms | 237081.7 ms | 5370.2 ms | 185033.9 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 218975.6 ms | 214632.1 ms | 4343.5 ms | 149496.2 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 212493.8 ms | 207531.0 ms | 4962.8 ms | 154538.8 ms |
| XGo | LLGoFullLTOGlobalDCE | 210903.4 ms | 205795.3 ms | 5108.0 ms | 153549.5 ms |
| Etcdctl | LLGoDeadcodeDrop | 194410.8 ms | 187904.2 ms | 6506.6 ms | 66029.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 192900.3 ms | 188846.2 ms | 4054.1 ms | 123177.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 192732.8 ms | 188723.2 ms | 4009.6 ms | 121903.5 ms |
| Etcdctl | LLGoNoLTO | 190860.3 ms | 184832.5 ms | 6027.8 ms | 63623.0 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 176817.2 ms | 173317.5 ms | 3499.6 ms | 125182.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 175251.1 ms | 171698.7 ms | 3552.4 ms | 124837.2 ms |
| Aws_restjson | LLGoNoLTO | 173462.1 ms | 169893.5 ms | 3568.6 ms | 54654.0 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 171254.6 ms | 167833.0 ms | 3421.6 ms | 121982.4 ms |
| Aws_restjson | LLGoDeadcodeDrop | 170294.7 ms | 166486.0 ms | 3808.6 ms | 55445.7 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 160899.0 ms | 157561.5 ms | 3337.5 ms | 108814.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 160030.3 ms | 156649.7 ms | 3380.6 ms | 107332.2 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 147650.3 ms | 144504.8 ms | 3145.5 ms | 97116.7 ms |
| Uber_zap | LLGoNoLTO | 141299.6 ms | 138263.1 ms | 3036.4 ms | 45726.2 ms |
| Uber_zap | LLGoDeadcodeDrop | 140032.7 ms | 136866.1 ms | 3166.5 ms | 46767.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 135842.7 ms | 132680.9 ms | 3161.8 ms | 45713.7 ms |
| K8s_workqueue | LLGoNoLTO | 134582.8 ms | 131557.2 ms | 3025.6 ms | 43556.0 ms |
| XGo | LLGoNoLTO | 119190.0 ms | 115087.3 ms | 4102.7 ms | 41415.3 ms |
| XGo | LLGoDeadcodeDrop | 118125.1 ms | 113777.0 ms | 4348.1 ms | 40762.6 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 103239.0 ms | 100836.0 ms | 2403.0 ms | 71460.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 101362.6 ms | 98962.3 ms | 2400.3 ms | 69646.7 ms |
| Toml | LLGoFullLTONoGlobalDCE | 92052.0 ms | 89810.0 ms | 2242.0 ms | 63073.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 87067.5 ms | 84660.6 ms | 2406.9 ms | 54842.2 ms |
| Toml | LLGoFullLTOGlobalDCE | 80307.1 ms | 78215.8 ms | 2091.2 ms | 51062.7 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 80047.6 ms | 77947.9 ms | 2099.7 ms | 50909.5 ms |
| Gorm_schema | LLGoDeadcodeDrop | 78998.6 ms | 76782.2 ms | 2216.5 ms | 28168.9 ms |
| Gorm_schema | LLGoNoLTO | 78076.0 ms | 75985.8 ms | 2090.2 ms | 27353.8 ms |
| Toml | LLGoDeadcodeDrop | 72197.8 ms | 70351.6 ms | 1846.2 ms | 25609.9 ms |
| Toml | LLGoNoLTO | 71454.2 ms | 69599.6 ms | 1854.7 ms | 25049.0 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 66701.8 ms | 65175.8 ms | 1526.0 ms | 47786.4 ms |
| IXGo | Go | 61876.9 ms | 54344.5 ms | 7532.4 ms | 16959.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 53802.3 ms | 52324.5 ms | 1477.7 ms | 34520.4 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 53734.0 ms | 52275.3 ms | 1458.6 ms | 34264.6 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 50520.5 ms | 49098.1 ms | 1422.4 ms | 19342.7 ms |
| Dustin_humanize | LLGoNoLTO | 50014.7 ms | 48772.0 ms | 1242.7 ms | 18794.4 ms |
| Etcdctl | Go | 24268.4 ms | 21520.2 ms | 2748.2 ms | 7244.8 ms |
| XGo | Go | 13912.1 ms | 12396.2 ms | 1515.9 ms | 4084.0 ms |
| Aws_restjson | Go | 5991.3 ms | 5124.8 ms | 866.5 ms | 2433.5 ms |
| Gorm_schema | Go | 4372.9 ms | 3831.1 ms | 541.8 ms | 1766.3 ms |
| Uber_zap | Go | 3955.7 ms | 3519.8 ms | 435.9 ms | 1547.7 ms |
| K8s_workqueue | Go | 3467.6 ms | 3006.5 ms | 461.1 ms | 1453.7 ms |
| Toml | Go | 1503.0 ms | 1313.9 ms | 189.0 ms | 688.9 ms |
| Dustin_humanize | Go | 634.3 ms | 472.5 ms | 161.8 ms | 434.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2000551.3 ms | 1393898.1 ms | 9 |
| LLGoFullLTOGlobalDCE | 1910009.8 ms | 1291743.9 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 1892117.8 ms | 1264029.5 ms | 9 |
| LLGoDeadcodeDrop | 1340246.9 ms | 450503.1 ms | 9 |
| LLGoNoLTO | 1326299.2 ms | 434821.9 ms | 9 |
| Go | 119982.1 ms | 36613.5 ms | 9 |

Dependency download details are in `download-timings.log`.
