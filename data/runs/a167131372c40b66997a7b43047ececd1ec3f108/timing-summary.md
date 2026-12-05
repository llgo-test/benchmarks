## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 779250.6 ms | 754390.6 ms | 24860.0 ms | 487135.7 ms |
| IXGo | LLGoFullLTOGlobalDCE | 705545.2 ms | 681279.0 ms | 24266.2 ms | 454888.0 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 673910.9 ms | 650297.5 ms | 23613.5 ms | 435506.6 ms |
| IXGo | LLGoNoLTO | 420475.1 ms | 399565.9 ms | 20909.2 ms | 131358.8 ms |
| IXGo | LLGoDeadcodeDrop | 411419.3 ms | 386594.7 ms | 24824.7 ms | 136002.4 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 350205.8 ms | 339316.6 ms | 10889.1 ms | 253673.7 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 346677.2 ms | 335540.9 ms | 11136.3 ms | 254314.6 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 342835.9 ms | 332019.5 ms | 10816.4 ms | 248894.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 254941.6 ms | 247529.5 ms | 7412.1 ms | 201591.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 242422.3 ms | 236401.2 ms | 6021.1 ms | 164147.0 ms |
| XGo | LLGoFullLTOGlobalDCE | 236941.1 ms | 229667.7 ms | 7273.5 ms | 181731.7 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 225283.4 ms | 218057.7 ms | 7225.7 ms | 171322.5 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 222540.8 ms | 216291.9 ms | 6249.0 ms | 142253.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 218837.7 ms | 212877.3 ms | 5960.4 ms | 139995.9 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 208694.3 ms | 203304.4 ms | 5389.9 ms | 145908.2 ms |
| Aws_restjson | LLGoDeadcodeDrop | 197244.7 ms | 191413.5 ms | 5831.2 ms | 63937.6 ms |
| Aws_restjson | LLGoNoLTO | 197091.3 ms | 191683.4 ms | 5407.9 ms | 62813.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 196744.5 ms | 191460.7 ms | 5283.9 ms | 138724.1 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 195827.8 ms | 190701.6 ms | 5126.3 ms | 137693.6 ms |
| Etcdctl | LLGoDeadcodeDrop | 191841.0 ms | 182334.7 ms | 9506.3 ms | 67408.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 189553.3 ms | 184533.1 ms | 5020.1 ms | 126595.2 ms |
| Etcdctl | LLGoNoLTO | 188608.8 ms | 180033.8 ms | 8574.9 ms | 65777.7 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 185003.8 ms | 179903.0 ms | 5100.8 ms | 122331.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 170711.8 ms | 165812.2 ms | 4899.6 ms | 111947.8 ms |
| Uber_zap | LLGoNoLTO | 164414.8 ms | 159859.8 ms | 4555.0 ms | 53470.6 ms |
| Uber_zap | LLGoDeadcodeDrop | 163060.2 ms | 158382.1 ms | 4678.2 ms | 54125.8 ms |
| K8s_workqueue | LLGoNoLTO | 156868.3 ms | 152425.0 ms | 4443.4 ms | 50822.0 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 155901.3 ms | 151160.5 ms | 4740.8 ms | 52743.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 124115.7 ms | 120470.9 ms | 3644.9 ms | 87046.5 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 119897.4 ms | 116301.3 ms | 3596.1 ms | 82195.3 ms |
| Toml | LLGoFullLTONoGlobalDCE | 110882.3 ms | 107346.1 ms | 3536.3 ms | 75603.1 ms |
| XGo | LLGoNoLTO | 109623.2 ms | 103759.3 ms | 5863.9 ms | 41284.7 ms |
| XGo | LLGoDeadcodeDrop | 107647.2 ms | 101170.4 ms | 6476.9 ms | 39863.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 101879.9 ms | 98451.4 ms | 3428.5 ms | 63835.9 ms |
| Toml | LLGoFullLTOGlobalDCE | 99769.9 ms | 96435.6 ms | 3334.3 ms | 63964.8 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 99160.0 ms | 95938.5 ms | 3221.5 ms | 63430.8 ms |
| Gorm_schema | LLGoDeadcodeDrop | 91217.0 ms | 87765.9 ms | 3451.2 ms | 33064.0 ms |
| Gorm_schema | LLGoNoLTO | 90490.4 ms | 87407.3 ms | 3083.1 ms | 31862.3 ms |
| Toml | LLGoDeadcodeDrop | 85115.6 ms | 82112.9 ms | 3002.7 ms | 30093.3 ms |
| Toml | LLGoNoLTO | 85071.1 ms | 82240.9 ms | 2830.2 ms | 29889.4 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 78632.7 ms | 76116.3 ms | 2516.4 ms | 56184.6 ms |
| IXGo | Go | 74863.8 ms | 61469.7 ms | 13394.1 ms | 20948.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 64804.2 ms | 62511.0 ms | 2293.2 ms | 42013.4 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 63806.4 ms | 61458.3 ms | 2348.1 ms | 41103.0 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 58515.8 ms | 56412.8 ms | 2103.0 ms | 22555.2 ms |
| Dustin_humanize | LLGoNoLTO | 58293.5 ms | 56338.0 ms | 1955.5 ms | 22164.9 ms |
| Etcdctl | Go | 29103.6 ms | 24434.6 ms | 4669.0 ms | 8854.5 ms |
| XGo | Go | 16674.7 ms | 14052.5 ms | 2622.2 ms | 4919.8 ms |
| Aws_restjson | Go | 7019.9 ms | 5686.3 ms | 1333.7 ms | 2956.4 ms |
| Gorm_schema | Go | 4995.7 ms | 4116.3 ms | 879.3 ms | 2001.8 ms |
| Uber_zap | Go | 4524.1 ms | 3732.0 ms | 792.2 ms | 3883.6 ms |
| K8s_workqueue | Go | 4052.0 ms | 3247.9 ms | 804.1 ms | 1477.8 ms |
| Toml | Go | 1748.0 ms | 1410.0 ms | 338.1 ms | 840.1 ms |
| Dustin_humanize | Go | 702.3 ms | 532.6 ms | 169.7 ms | 353.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2236104.9 ms | 1557995.5 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2194139.4 ms | 1454776.3 ms | 9 |
| LLGoFullLTOGlobalDCE | 2178632.4 ms | 1481261.0 ms | 9 |
| LLGoNoLTO | 1470936.5 ms | 489443.6 ms | 9 |
| LLGoDeadcodeDrop | 1461962.2 ms | 499793.6 ms | 9 |
| Go | 143684.1 ms | 46236.3 ms | 9 |

Dependency download details are in `download-timings.log`.
