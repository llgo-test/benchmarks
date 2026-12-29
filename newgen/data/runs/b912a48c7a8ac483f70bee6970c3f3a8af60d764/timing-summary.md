## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 362536.8 ms | 347487.8 ms | 15049.0 ms | 206972.1 ms |
| Etcdctl | LLGoNoLTO | 341182.6 ms | 326703.0 ms | 14479.7 ms | 88798.7 ms |
| XGo | LLGoNoLTO | 268664.9 ms | 256667.1 ms | 11997.8 ms | 72595.0 ms |
| XGo | LLGoFullLTO | 260994.5 ms | 248844.0 ms | 12150.5 ms | 148812.7 ms |
| K8s_workqueue | LLGoNoLTO | 190524.8 ms | 182070.3 ms | 8454.6 ms | 49390.4 ms |
| K8s_workqueue | LLGoFullLTO | 183059.6 ms | 174905.7 ms | 8153.9 ms | 103830.3 ms |
| Uber_zap | LLGoFullLTO | 172888.0 ms | 164770.7 ms | 8117.3 ms | 96298.0 ms |
| Aws_restjson | LLGoFullLTO | 162457.1 ms | 153922.1 ms | 8535.1 ms | 87809.0 ms |
| Aws_restjson | LLGoNoLTO | 162245.5 ms | 153766.7 ms | 8478.9 ms | 42371.3 ms |
| Uber_zap | LLGoNoLTO | 156359.1 ms | 148794.9 ms | 7564.1 ms | 40853.5 ms |
| Gorm_schema | LLGoNoLTO | 136046.5 ms | 130417.8 ms | 5628.7 ms | 35453.4 ms |
| Gorm_schema | LLGoFullLTO | 134521.9 ms | 128542.3 ms | 5979.5 ms | 75014.8 ms |
| IXGo | Go | 114606.5 ms | 96139.3 ms | 18467.2 ms | 30918.8 ms |
| Toml | LLGoNoLTO | 93992.9 ms | 89298.0 ms | 4694.9 ms | 24596.7 ms |
| Toml | LLGoFullLTO | 86939.6 ms | 82410.6 ms | 4529.1 ms | 47149.4 ms |
| Dustin_humanize | LLGoNoLTO | 66754.8 ms | 62791.0 ms | 3963.7 ms | 17624.0 ms |
| Dustin_humanize | LLGoFullLTO | 59544.0 ms | 56040.1 ms | 3503.9 ms | 31049.8 ms |
| Etcdctl | Go | 56238.7 ms | 47695.7 ms | 8543.0 ms | 16141.4 ms |
| XGo | Go | 54242.5 ms | 46221.3 ms | 8021.3 ms | 15641.5 ms |
| Aws_restjson | Go | 39016.9 ms | 32948.9 ms | 6068.0 ms | 11725.7 ms |
| Uber_zap | Go | 37548.2 ms | 31807.5 ms | 5740.6 ms | 11878.1 ms |
| K8s_workqueue | Go | 36293.3 ms | 30613.8 ms | 5679.5 ms | 11304.1 ms |
| Gorm_schema | Go | 24466.0 ms | 20823.0 ms | 3643.0 ms | 7549.6 ms |
| Toml | Go | 24372.5 ms | 20514.8 ms | 3857.7 ms | 7602.5 ms |
| Dustin_humanize | Go | 18613.8 ms | 15983.5 ms | 2630.3 ms | 5569.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1422941.5 ms | 796936.0 ms | 8 |
| LLGoNoLTO | 1415771.2 ms | 371682.9 ms | 8 |
| Go | 405398.3 ms | 118331.0 ms | 9 |

Dependency download details are in `download-timings.log`.
