## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 313198.2 ms | 302511.0 ms | 10687.3 ms | 184381.2 ms |
| Etcdctl | LLGoNoLTO | 299728.6 ms | 288912.2 ms | 10816.3 ms | 77986.7 ms |
| XGo | LLGoNoLTO | 249622.6 ms | 241138.1 ms | 8484.5 ms | 64703.5 ms |
| XGo | LLGoFullLTO | 238280.2 ms | 229511.2 ms | 8769.0 ms | 134922.0 ms |
| K8s_workqueue | LLGoFullLTO | 184428.3 ms | 177749.8 ms | 6678.5 ms | 106869.6 ms |
| K8s_workqueue | LLGoNoLTO | 171579.6 ms | 165085.3 ms | 6494.3 ms | 44595.5 ms |
| Aws_restjson | LLGoFullLTO | 163408.9 ms | 156718.6 ms | 6690.3 ms | 90327.3 ms |
| Uber_zap | LLGoNoLTO | 162667.8 ms | 156490.0 ms | 6177.8 ms | 42461.6 ms |
| Aws_restjson | LLGoNoLTO | 155113.8 ms | 148683.5 ms | 6430.3 ms | 40356.8 ms |
| Uber_zap | LLGoFullLTO | 150428.5 ms | 144568.8 ms | 5859.7 ms | 83893.0 ms |
| IXGo | Go | 117461.8 ms | 98947.3 ms | 18514.5 ms | 32010.3 ms |
| Gorm_schema | LLGoNoLTO | 117032.5 ms | 112657.0 ms | 4375.5 ms | 30508.4 ms |
| Gorm_schema | LLGoFullLTO | 108670.1 ms | 104347.0 ms | 4323.1 ms | 62268.9 ms |
| Toml | LLGoFullLTO | 85384.7 ms | 81745.2 ms | 3639.6 ms | 46839.8 ms |
| Toml | LLGoNoLTO | 83185.5 ms | 79569.5 ms | 3616.0 ms | 21796.6 ms |
| Dustin_humanize | LLGoNoLTO | 59832.3 ms | 56922.1 ms | 2910.2 ms | 15795.3 ms |
| Etcdctl | Go | 55009.8 ms | 46587.1 ms | 8422.7 ms | 15819.5 ms |
| Dustin_humanize | LLGoFullLTO | 53435.1 ms | 50703.8 ms | 2731.3 ms | 28091.8 ms |
| XGo | Go | 52528.4 ms | 44882.3 ms | 7646.2 ms | 15324.7 ms |
| Aws_restjson | Go | 40680.0 ms | 34635.9 ms | 6044.1 ms | 12468.2 ms |
| Uber_zap | Go | 35635.2 ms | 30212.2 ms | 5423.0 ms | 11228.9 ms |
| K8s_workqueue | Go | 35518.7 ms | 30014.5 ms | 5504.2 ms | 11042.8 ms |
| Gorm_schema | Go | 24230.3 ms | 20650.7 ms | 3579.5 ms | 7439.0 ms |
| Toml | Go | 22260.9 ms | 18751.5 ms | 3509.4 ms | 6956.6 ms |
| Dustin_humanize | Go | 18865.5 ms | 16071.3 ms | 2794.3 ms | 5668.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1298762.7 ms | 338204.5 ms | 8 |
| LLGoFullLTO | 1297234.0 ms | 737593.5 ms | 8 |
| Go | 402190.6 ms | 117958.4 ms | 9 |

Dependency download details are in `download-timings.log`.
