## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 314833.5 ms | 306995.9 ms | 7837.6 ms | 198419.6 ms |
| Etcdctl | LLGoNoLTO | 291085.0 ms | 283615.9 ms | 7469.1 ms | 74838.6 ms |
| XGo | LLGoNoLTO | 226097.7 ms | 219804.6 ms | 6293.1 ms | 58229.5 ms |
| XGo | LLGoFullLTO | 224304.9 ms | 218445.6 ms | 5859.2 ms | 132586.1 ms |
| K8s_workqueue | LLGoFullLTO | 171955.1 ms | 167439.5 ms | 4515.7 ms | 104460.0 ms |
| K8s_workqueue | LLGoNoLTO | 165011.2 ms | 160477.9 ms | 4533.3 ms | 42193.5 ms |
| Aws_restjson | LLGoNoLTO | 153457.8 ms | 148703.3 ms | 4754.6 ms | 39364.4 ms |
| Uber_zap | LLGoFullLTO | 152613.5 ms | 148174.7 ms | 4438.8 ms | 88603.9 ms |
| Aws_restjson | LLGoFullLTO | 152325.0 ms | 147697.8 ms | 4627.2 ms | 87572.0 ms |
| Uber_zap | LLGoNoLTO | 148683.6 ms | 144412.6 ms | 4271.0 ms | 38044.4 ms |
| Gorm_schema | LLGoFullLTO | 110323.5 ms | 107270.8 ms | 3052.7 ms | 67445.3 ms |
| Gorm_schema | LLGoNoLTO | 107011.0 ms | 103898.5 ms | 3112.5 ms | 27426.9 ms |
| IXGo | Go | 104789.1 ms | 92778.2 ms | 12011.0 ms | 28028.8 ms |
| Toml | LLGoNoLTO | 78059.8 ms | 75585.9 ms | 2474.0 ms | 20049.7 ms |
| Toml | LLGoFullLTO | 75678.0 ms | 73205.1 ms | 2472.9 ms | 43034.4 ms |
| Dustin_humanize | LLGoNoLTO | 53496.5 ms | 51450.0 ms | 2046.5 ms | 13769.9 ms |
| Etcdctl | Go | 53010.1 ms | 47265.5 ms | 5744.6 ms | 14926.4 ms |
| Dustin_humanize | LLGoFullLTO | 50255.9 ms | 48318.4 ms | 1937.5 ms | 27150.6 ms |
| XGo | Go | 49708.7 ms | 44263.8 ms | 5444.9 ms | 14013.2 ms |
| Aws_restjson | Go | 37746.1 ms | 33640.0 ms | 4106.1 ms | 11172.3 ms |
| Uber_zap | Go | 34432.5 ms | 30676.3 ms | 3756.2 ms | 10554.6 ms |
| K8s_workqueue | Go | 33656.4 ms | 29986.2 ms | 3670.2 ms | 10208.8 ms |
| Gorm_schema | Go | 23085.5 ms | 20654.5 ms | 2431.0 ms | 6874.3 ms |
| Toml | Go | 21618.0 ms | 19163.4 ms | 2454.5 ms | 6478.2 ms |
| Dustin_humanize | Go | 17778.2 ms | 15825.9 ms | 1952.3 ms | 5194.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1252289.3 ms | 749271.9 ms | 8 |
| LLGoNoLTO | 1222902.6 ms | 313916.8 ms | 8 |
| Go | 375824.6 ms | 107451.4 ms | 9 |

Dependency download details are in `download-timings.log`.
