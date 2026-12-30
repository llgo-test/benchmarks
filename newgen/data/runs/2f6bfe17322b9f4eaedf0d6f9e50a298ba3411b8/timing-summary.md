## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 463700.0 ms | 449601.5 ms | 14098.6 ms | 272742.4 ms |
| Etcdctl | LLGoNoLTO | 443122.3 ms | 429720.0 ms | 13402.2 ms | 114443.9 ms |
| XGo | LLGoFullLTO | 356975.7 ms | 345939.2 ms | 11036.5 ms | 201574.6 ms |
| XGo | LLGoNoLTO | 353941.0 ms | 342962.1 ms | 10979.0 ms | 94761.6 ms |
| K8s_workqueue | LLGoFullLTO | 267055.5 ms | 258667.6 ms | 8387.9 ms | 152717.5 ms |
| K8s_workqueue | LLGoNoLTO | 255221.2 ms | 247375.2 ms | 7846.0 ms | 65717.3 ms |
| Aws_restjson | LLGoNoLTO | 237290.5 ms | 229408.3 ms | 7882.2 ms | 61359.3 ms |
| Uber_zap | LLGoFullLTO | 237255.4 ms | 229568.0 ms | 7687.4 ms | 131426.2 ms |
| Uber_zap | LLGoNoLTO | 237056.3 ms | 229333.3 ms | 7723.1 ms | 61326.8 ms |
| Aws_restjson | LLGoFullLTO | 234681.6 ms | 225919.7 ms | 8761.9 ms | 127457.6 ms |
| Gorm_schema | LLGoFullLTO | 170524.9 ms | 165085.4 ms | 5439.4 ms | 97738.6 ms |
| Gorm_schema | LLGoNoLTO | 167984.2 ms | 162519.6 ms | 5464.7 ms | 43515.7 ms |
| IXGo | Go | 156104.9 ms | 136292.6 ms | 19812.3 ms | 41737.6 ms |
| Toml | LLGoNoLTO | 125256.2 ms | 120746.4 ms | 4509.9 ms | 32535.7 ms |
| Toml | LLGoFullLTO | 120018.9 ms | 115555.4 ms | 4463.6 ms | 65410.7 ms |
| Dustin_humanize | LLGoNoLTO | 84777.4 ms | 81337.2 ms | 3440.3 ms | 22297.4 ms |
| Dustin_humanize | LLGoFullLTO | 81106.5 ms | 77603.0 ms | 3503.6 ms | 41896.2 ms |
| Etcdctl | Go | 79545.2 ms | 70301.3 ms | 9243.9 ms | 22549.8 ms |
| XGo | Go | 72128.4 ms | 63941.8 ms | 8186.6 ms | 20469.1 ms |
| Aws_restjson | Go | 55638.5 ms | 49003.9 ms | 6634.7 ms | 16621.0 ms |
| Uber_zap | Go | 50901.2 ms | 44968.3 ms | 5932.9 ms | 15766.0 ms |
| K8s_workqueue | Go | 50633.5 ms | 44598.4 ms | 6035.1 ms | 15344.1 ms |
| Gorm_schema | Go | 34326.2 ms | 30329.2 ms | 3997.0 ms | 10321.7 ms |
| Toml | Go | 32168.2 ms | 28265.7 ms | 3902.5 ms | 9751.1 ms |
| Dustin_humanize | Go | 26218.8 ms | 23184.1 ms | 3034.8 ms | 7715.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1931318.5 ms | 1090963.9 ms | 8 |
| LLGoNoLTO | 1904649.3 ms | 495957.8 ms | 8 |
| Go | 557664.9 ms | 160275.2 ms | 9 |

Dependency download details are in `download-timings.log`.
