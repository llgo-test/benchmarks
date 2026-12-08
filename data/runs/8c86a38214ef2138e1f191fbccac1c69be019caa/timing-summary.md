## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 846692.5 ms | 818978.3 ms | 27714.1 ms | 531649.9 ms |
| IXGo | LLGoFullLTOGlobalDCE | 835017.0 ms | 806166.5 ms | 28850.5 ms | 522523.6 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 818181.7 ms | 790597.5 ms | 27584.2 ms | 514522.0 ms |
| IXGo | LLGoDeadcodeDrop | 530028.2 ms | 500154.4 ms | 29873.8 ms | 171364.5 ms |
| IXGo | LLGoNoLTO | 509705.9 ms | 485502.2 ms | 24203.7 ms | 159039.1 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 425937.5 ms | 413463.1 ms | 12474.4 ms | 303231.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 422822.0 ms | 409933.7 ms | 12888.4 ms | 298826.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 419633.6 ms | 407441.5 ms | 12192.1 ms | 296827.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 307870.6 ms | 299552.3 ms | 8318.3 ms | 239179.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 297876.6 ms | 290932.0 ms | 6944.6 ms | 197597.4 ms |
| XGo | LLGoFullLTOGlobalDCE | 273496.5 ms | 265132.7 ms | 8363.8 ms | 202921.9 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 273283.8 ms | 265151.2 ms | 8132.6 ms | 202805.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 270249.9 ms | 263400.5 ms | 6849.4 ms | 167941.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 269982.5 ms | 263128.9 ms | 6853.6 ms | 168266.2 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 255423.5 ms | 249384.2 ms | 6039.3 ms | 172732.6 ms |
| Aws_restjson | LLGoNoLTO | 251898.7 ms | 245791.7 ms | 6107.0 ms | 78970.9 ms |
| Aws_restjson | LLGoDeadcodeDrop | 250886.5 ms | 244175.3 ms | 6711.2 ms | 80043.7 ms |
| Etcdctl | LLGoDeadcodeDrop | 249560.5 ms | 237983.6 ms | 11576.9 ms | 86166.8 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 244554.9 ms | 238420.9 ms | 6134.0 ms | 166676.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 244161.0 ms | 238277.9 ms | 5883.1 ms | 164928.9 ms |
| Etcdctl | LLGoNoLTO | 244011.5 ms | 233737.9 ms | 10273.6 ms | 83556.0 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 234796.5 ms | 229131.0 ms | 5665.4 ms | 151992.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 230889.8 ms | 225266.4 ms | 5623.4 ms | 147813.6 ms |
| Uber_zap | LLGoDeadcodeDrop | 214283.5 ms | 208544.7 ms | 5738.8 ms | 69431.8 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 213177.9 ms | 207539.3 ms | 5638.6 ms | 134356.7 ms |
| Uber_zap | LLGoNoLTO | 212395.0 ms | 207213.4 ms | 5181.6 ms | 67920.4 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 204241.5 ms | 198588.2 ms | 5653.3 ms | 66755.6 ms |
| K8s_workqueue | LLGoNoLTO | 203462.6 ms | 198304.1 ms | 5158.5 ms | 65016.2 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 150677.7 ms | 146511.7 ms | 4166.0 ms | 101452.8 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 149237.3 ms | 145213.2 ms | 4024.1 ms | 99805.4 ms |
| XGo | LLGoNoLTO | 142132.5 ms | 135370.0 ms | 6762.5 ms | 51939.7 ms |
| Toml | LLGoFullLTONoGlobalDCE | 140231.9 ms | 136321.8 ms | 3910.1 ms | 93534.0 ms |
| XGo | LLGoDeadcodeDrop | 139257.4 ms | 131554.5 ms | 7702.8 ms | 50318.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 127507.2 ms | 123705.6 ms | 3801.6 ms | 77374.7 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 124345.2 ms | 120531.7 ms | 3813.6 ms | 77058.2 ms |
| Toml | LLGoFullLTOGlobalDCE | 123868.9 ms | 120204.2 ms | 3664.6 ms | 76685.3 ms |
| Gorm_schema | LLGoDeadcodeDrop | 119765.9 ms | 115986.7 ms | 3779.2 ms | 41843.9 ms |
| Gorm_schema | LLGoNoLTO | 119081.0 ms | 115584.2 ms | 3496.8 ms | 40937.8 ms |
| Toml | LLGoDeadcodeDrop | 112134.0 ms | 108687.5 ms | 3446.6 ms | 38528.6 ms |
| Toml | LLGoNoLTO | 111138.5 ms | 108028.4 ms | 3110.2 ms | 38109.9 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 98334.0 ms | 95684.1 ms | 2649.9 ms | 68515.1 ms |
| IXGo | Go | 98319.6 ms | 82905.7 ms | 15413.9 ms | 26927.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 80636.0 ms | 78188.7 ms | 2447.4 ms | 50335.5 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 80413.5 ms | 77933.3 ms | 2480.2 ms | 50174.8 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 76552.7 ms | 74153.4 ms | 2399.3 ms | 28582.8 ms |
| Dustin_humanize | LLGoNoLTO | 76373.6 ms | 74063.9 ms | 2309.7 ms | 28277.5 ms |
| Etcdctl | Go | 37342.3 ms | 32010.8 ms | 5331.5 ms | 11212.2 ms |
| XGo | Go | 21368.6 ms | 18280.3 ms | 3088.3 ms | 6270.3 ms |
| Aws_restjson | Go | 8990.3 ms | 7379.9 ms | 1610.4 ms | 3871.9 ms |
| Gorm_schema | Go | 6478.4 ms | 5518.6 ms | 959.8 ms | 2492.4 ms |
| Uber_zap | Go | 5858.4 ms | 4998.5 ms | 859.9 ms | 2364.6 ms |
| K8s_workqueue | Go | 5240.6 ms | 4364.5 ms | 876.1 ms | 1946.3 ms |
| Toml | Go | 2231.3 ms | 1821.3 ms | 410.0 ms | 1052.7 ms |
| Dustin_humanize | Go | 889.1 ms | 682.8 ms | 206.3 ms | 424.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2739088.4 ms | 1857441.2 ms | 9 |
| LLGoFullLTOGlobalDCE | 2631096.7 ms | 1733962.1 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2589114.4 ms | 1688326.7 ms | 9 |
| LLGoDeadcodeDrop | 1896710.2 ms | 633036.0 ms | 9 |
| LLGoNoLTO | 1870199.4 ms | 613767.4 ms | 9 |
| Go | 186718.6 ms | 56562.4 ms | 9 |

Dependency download details are in `download-timings.log`.
