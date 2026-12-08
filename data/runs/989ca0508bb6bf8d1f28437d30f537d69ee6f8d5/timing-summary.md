## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 700403.1 ms | 676402.4 ms | 24000.8 ms | 450112.8 ms |
| IXGo | LLGoFullLTOGlobalDCE | 687541.1 ms | 663534.7 ms | 24006.4 ms | 442406.9 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 681322.5 ms | 657046.7 ms | 24275.7 ms | 441312.1 ms |
| IXGo | LLGoDeadcodeDrop | 412839.1 ms | 388140.9 ms | 24698.1 ms | 135370.7 ms |
| IXGo | LLGoNoLTO | 396413.6 ms | 375237.5 ms | 21176.1 ms | 125722.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 343819.5 ms | 333113.5 ms | 10706.1 ms | 249472.2 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 341681.4 ms | 330762.1 ms | 10919.3 ms | 249904.7 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 341623.9 ms | 330928.3 ms | 10695.6 ms | 247725.8 ms |
| XGo | LLGoFullLTONoGlobalDCE | 250119.3 ms | 242633.6 ms | 7485.7 ms | 198316.9 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 241782.0 ms | 235604.2 ms | 6177.8 ms | 163344.6 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 222576.2 ms | 215479.6 ms | 7096.6 ms | 168648.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 222522.1 ms | 215302.3 ms | 7219.8 ms | 169606.5 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 220193.2 ms | 214205.9 ms | 5987.3 ms | 139583.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 217536.3 ms | 211587.5 ms | 5948.9 ms | 138125.0 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 202619.2 ms | 197214.9 ms | 5404.3 ms | 141706.6 ms |
| Aws_restjson | LLGoNoLTO | 193940.8 ms | 188454.1 ms | 5486.7 ms | 61746.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 193821.5 ms | 188729.2 ms | 5092.3 ms | 135594.3 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 193792.2 ms | 188628.9 ms | 5163.3 ms | 136401.8 ms |
| Aws_restjson | LLGoDeadcodeDrop | 193738.6 ms | 187953.9 ms | 5784.6 ms | 63259.8 ms |
| Etcdctl | LLGoDeadcodeDrop | 187831.9 ms | 178225.7 ms | 9606.2 ms | 66422.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 186696.2 ms | 181636.9 ms | 5059.2 ms | 124884.2 ms |
| Etcdctl | LLGoNoLTO | 186531.2 ms | 177822.0 ms | 8709.2 ms | 64942.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 183473.3 ms | 178358.7 ms | 5114.6 ms | 121331.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 168418.2 ms | 163596.3 ms | 4821.9 ms | 109894.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 162363.7 ms | 157476.8 ms | 4886.8 ms | 53834.2 ms |
| Uber_zap | LLGoNoLTO | 161007.4 ms | 156663.9 ms | 4343.5 ms | 52371.5 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 156641.7 ms | 151649.4 ms | 4992.3 ms | 52488.1 ms |
| K8s_workqueue | LLGoNoLTO | 154308.4 ms | 149688.9 ms | 4619.4 ms | 50220.1 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 119649.4 ms | 115993.4 ms | 3655.9 ms | 83028.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 118780.1 ms | 115150.3 ms | 3629.8 ms | 81720.1 ms |
| Toml | LLGoFullLTONoGlobalDCE | 111501.3 ms | 108024.8 ms | 3476.5 ms | 76490.5 ms |
| XGo | LLGoNoLTO | 106895.8 ms | 101269.5 ms | 5626.3 ms | 39711.8 ms |
| XGo | LLGoDeadcodeDrop | 106277.8 ms | 99646.6 ms | 6631.2 ms | 39442.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 100092.4 ms | 96494.7 ms | 3597.7 ms | 62926.8 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 97528.4 ms | 94181.1 ms | 3347.3 ms | 62360.4 ms |
| Toml | LLGoFullLTOGlobalDCE | 97256.1 ms | 93878.9 ms | 3377.2 ms | 62109.2 ms |
| Gorm_schema | LLGoDeadcodeDrop | 90327.0 ms | 86921.9 ms | 3405.1 ms | 32496.2 ms |
| Gorm_schema | LLGoNoLTO | 89441.8 ms | 86312.8 ms | 3128.9 ms | 31554.6 ms |
| Toml | LLGoDeadcodeDrop | 84094.9 ms | 81165.8 ms | 2929.1 ms | 29647.4 ms |
| Toml | LLGoNoLTO | 82713.9 ms | 80015.4 ms | 2698.5 ms | 29004.9 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 77903.5 ms | 75526.0 ms | 2377.4 ms | 55844.2 ms |
| IXGo | Go | 75065.1 ms | 61900.2 ms | 13164.9 ms | 20875.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 63224.1 ms | 60929.7 ms | 2294.4 ms | 40848.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 62991.8 ms | 60775.0 ms | 2216.8 ms | 40703.3 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 57311.2 ms | 55207.1 ms | 2104.1 ms | 22222.4 ms |
| Dustin_humanize | LLGoNoLTO | 57101.2 ms | 55161.6 ms | 1939.6 ms | 21805.3 ms |
| Etcdctl | Go | 28784.1 ms | 24072.8 ms | 4711.2 ms | 9360.6 ms |
| XGo | Go | 16651.5 ms | 13938.4 ms | 2713.1 ms | 4937.4 ms |
| Aws_restjson | Go | 6977.6 ms | 5640.1 ms | 1337.5 ms | 2945.0 ms |
| Gorm_schema | Go | 4976.4 ms | 4139.9 ms | 836.5 ms | 2002.5 ms |
| Uber_zap | Go | 4575.0 ms | 3816.9 ms | 758.1 ms | 1863.6 ms |
| K8s_workqueue | Go | 4081.5 ms | 3284.3 ms | 797.3 ms | 1485.5 ms |
| Toml | Go | 1752.5 ms | 1407.9 ms | 344.6 ms | 848.6 ms |
| Dustin_humanize | Go | 711.7 ms | 518.5 ms | 193.2 ms | 350.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2220370.7 ms | 1546350.0 ms | 9 |
| LLGoFullLTOGlobalDCE | 2131658.4 ms | 1444479.1 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2096839.2 ms | 1403574.2 ms | 9 |
| LLGoDeadcodeDrop | 1451425.8 ms | 495183.8 ms | 9 |
| LLGoNoLTO | 1428354.0 ms | 477079.6 ms | 9 |
| Go | 143575.4 ms | 44669.8 ms | 9 |

Dependency download details are in `download-timings.log`.
