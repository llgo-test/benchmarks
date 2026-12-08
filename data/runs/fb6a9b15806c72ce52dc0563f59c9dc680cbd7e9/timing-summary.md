## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 719371.6 ms | 701878.1 ms | 17493.5 ms | 467309.8 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 683594.2 ms | 666176.7 ms | 17417.5 ms | 449729.5 ms |
| IXGo | LLGoFullLTOGlobalDCE | 683070.3 ms | 666273.2 ms | 16797.0 ms | 445153.7 ms |
| IXGo | LLGoDeadcodeDrop | 406258.5 ms | 388309.8 ms | 17948.7 ms | 131292.7 ms |
| IXGo | LLGoNoLTO | 383915.0 ms | 369198.9 ms | 14716.1 ms | 119699.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 350992.3 ms | 343189.1 ms | 7803.2 ms | 259861.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 341164.8 ms | 333622.8 ms | 7542.0 ms | 250861.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 336799.9 ms | 329412.3 ms | 7387.6 ms | 248168.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 245439.4 ms | 240362.0 ms | 5077.4 ms | 196926.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 243700.0 ms | 239290.2 ms | 4409.8 ms | 163830.5 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 228243.0 ms | 223125.8 ms | 5117.3 ms | 176676.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 219217.2 ms | 214864.4 ms | 4352.8 ms | 139379.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 216471.4 ms | 211524.0 ms | 4947.4 ms | 166806.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 210086.7 ms | 205924.0 ms | 4162.7 ms | 133914.5 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 203315.0 ms | 199306.7 ms | 4008.3 ms | 143517.9 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 189621.6 ms | 186234.2 ms | 3387.4 ms | 135702.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 187679.1 ms | 184033.4 ms | 3645.7 ms | 134259.4 ms |
| Aws_restjson | LLGoDeadcodeDrop | 185546.6 ms | 181540.5 ms | 4006.0 ms | 59862.7 ms |
| Aws_restjson | LLGoNoLTO | 184210.7 ms | 180498.3 ms | 3712.5 ms | 57898.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 180469.8 ms | 176924.3 ms | 3545.5 ms | 122491.4 ms |
| Etcdctl | LLGoNoLTO | 177797.0 ms | 171818.2 ms | 5978.8 ms | 61183.1 ms |
| Etcdctl | LLGoDeadcodeDrop | 176240.6 ms | 169897.2 ms | 6343.4 ms | 61874.4 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 174688.9 ms | 171205.4 ms | 3483.5 ms | 118174.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 160892.6 ms | 157619.6 ms | 3273.0 ms | 106547.9 ms |
| Uber_zap | LLGoNoLTO | 153740.1 ms | 150474.7 ms | 3265.3 ms | 49586.3 ms |
| Uber_zap | LLGoDeadcodeDrop | 148071.1 ms | 144780.2 ms | 3290.9 ms | 49140.4 ms |
| K8s_workqueue | LLGoNoLTO | 145805.6 ms | 142602.1 ms | 3203.5 ms | 47378.9 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 142950.9 ms | 139649.4 ms | 3301.6 ms | 47811.9 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 114148.1 ms | 111713.2 ms | 2434.9 ms | 80483.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 113124.3 ms | 110585.8 ms | 2538.5 ms | 78870.7 ms |
| Toml | LLGoFullLTONoGlobalDCE | 107206.0 ms | 104722.3 ms | 2483.8 ms | 74925.8 ms |
| XGo | LLGoNoLTO | 101042.1 ms | 97023.7 ms | 4018.4 ms | 37731.7 ms |
| XGo | LLGoDeadcodeDrop | 100015.0 ms | 95700.0 ms | 4315.0 ms | 37088.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 97787.0 ms | 95363.4 ms | 2423.6 ms | 62993.4 ms |
| Toml | LLGoFullLTOGlobalDCE | 94878.9 ms | 92541.3 ms | 2337.6 ms | 61633.2 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 94143.8 ms | 91835.6 ms | 2308.2 ms | 61433.9 ms |
| Gorm_schema | LLGoNoLTO | 84462.1 ms | 82323.9 ms | 2138.2 ms | 29500.5 ms |
| Gorm_schema | LLGoDeadcodeDrop | 84406.6 ms | 82081.0 ms | 2325.7 ms | 30039.3 ms |
| Toml | LLGoDeadcodeDrop | 77875.2 ms | 75818.2 ms | 2056.9 ms | 27566.1 ms |
| Toml | LLGoNoLTO | 76762.4 ms | 74916.9 ms | 1845.5 ms | 26982.1 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 75110.2 ms | 73418.4 ms | 1691.9 ms | 54593.4 ms |
| IXGo | Go | 65614.6 ms | 56922.1 ms | 8692.6 ms | 18105.4 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 60488.2 ms | 58995.5 ms | 1492.7 ms | 39960.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 59865.1 ms | 58299.6 ms | 1565.4 ms | 39097.5 ms |
| Dustin_humanize | LLGoNoLTO | 55742.0 ms | 54241.6 ms | 1500.4 ms | 21119.6 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 54044.2 ms | 52638.7 ms | 1405.5 ms | 20721.8 ms |
| Etcdctl | Go | 25195.8 ms | 22296.7 ms | 2899.1 ms | 7567.6 ms |
| XGo | Go | 14443.9 ms | 12769.1 ms | 1674.7 ms | 4295.3 ms |
| Aws_restjson | Go | 6029.9 ms | 5207.4 ms | 822.5 ms | 2480.7 ms |
| Gorm_schema | Go | 4470.9 ms | 3940.5 ms | 530.4 ms | 1845.2 ms |
| Uber_zap | Go | 4085.0 ms | 3627.8 ms | 457.2 ms | 1645.9 ms |
| K8s_workqueue | Go | 3699.6 ms | 3150.1 ms | 549.5 ms | 1589.1 ms |
| Toml | Go | 1572.7 ms | 1342.5 ms | 230.2 ms | 747.6 ms |
| Dustin_humanize | Go | 636.5 ms | 519.0 ms | 117.5 ms | 324.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2213126.8 ms | 1559569.7 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2095374.1 ms | 1422472.8 ms | 9 |
| LLGoFullLTOGlobalDCE | 2083068.5 ms | 1431258.9 ms | 9 |
| LLGoDeadcodeDrop | 1375408.7 ms | 465397.5 ms | 9 |
| LLGoNoLTO | 1363477.1 ms | 451080.5 ms | 9 |
| Go | 125749.0 ms | 38601.4 ms | 9 |

Dependency download details are in `download-timings.log`.
