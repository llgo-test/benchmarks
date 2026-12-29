## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 565067.6 ms | 542634.0 ms | 22433.6 ms | 312110.7 ms |
| Etcdctl | LLGoNoLTO | 553255.2 ms | 531031.2 ms | 22224.0 ms | 143211.1 ms |
| XGo | LLGoNoLTO | 445662.5 ms | 427615.9 ms | 18046.6 ms | 115495.1 ms |
| XGo | LLGoFullLTO | 441040.6 ms | 422654.8 ms | 18385.8 ms | 236937.8 ms |
| K8s_workqueue | LLGoNoLTO | 333298.3 ms | 320058.3 ms | 13240.0 ms | 86031.1 ms |
| K8s_workqueue | LLGoFullLTO | 326134.8 ms | 313233.2 ms | 12901.6 ms | 179091.7 ms |
| Aws_restjson | LLGoNoLTO | 286547.2 ms | 274302.4 ms | 12244.8 ms | 74256.6 ms |
| Uber_zap | LLGoNoLTO | 280457.9 ms | 268499.6 ms | 11958.3 ms | 72889.1 ms |
| Aws_restjson | LLGoFullLTO | 276745.8 ms | 264377.8 ms | 12368.0 ms | 144650.3 ms |
| Uber_zap | LLGoFullLTO | 273508.9 ms | 261569.6 ms | 11939.3 ms | 146004.6 ms |
| Gorm_schema | LLGoNoLTO | 219940.0 ms | 210686.0 ms | 9254.0 ms | 56983.9 ms |
| Gorm_schema | LLGoFullLTO | 211524.4 ms | 202141.5 ms | 9382.9 ms | 115544.3 ms |
| IXGo | Go | 154530.2 ms | 134857.2 ms | 19673.0 ms | 41334.0 ms |
| Toml | LLGoNoLTO | 151006.7 ms | 144272.8 ms | 6733.9 ms | 39166.6 ms |
| Toml | LLGoFullLTO | 142342.2 ms | 135527.0 ms | 6815.2 ms | 74843.3 ms |
| Dustin_humanize | LLGoNoLTO | 99205.1 ms | 94076.0 ms | 5129.1 ms | 26050.3 ms |
| Dustin_humanize | LLGoFullLTO | 93113.1 ms | 87996.4 ms | 5116.7 ms | 46646.8 ms |
| Etcdctl | Go | 77867.9 ms | 68625.0 ms | 9242.9 ms | 22064.4 ms |
| XGo | Go | 70666.2 ms | 62727.7 ms | 7938.5 ms | 19931.3 ms |
| Aws_restjson | Go | 54159.4 ms | 47555.2 ms | 6604.2 ms | 16252.7 ms |
| Uber_zap | Go | 49902.3 ms | 44169.4 ms | 5732.9 ms | 15300.2 ms |
| K8s_workqueue | Go | 49216.3 ms | 43403.1 ms | 5813.2 ms | 14849.5 ms |
| Gorm_schema | Go | 33315.0 ms | 29512.9 ms | 3802.1 ms | 10029.0 ms |
| Toml | Go | 31118.2 ms | 27395.4 ms | 3722.7 ms | 9362.0 ms |
| Dustin_humanize | Go | 25697.4 ms | 22624.5 ms | 3072.9 ms | 7584.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2369372.9 ms | 614083.8 ms | 8 |
| LLGoFullLTO | 2329477.3 ms | 1255829.5 ms | 8 |
| Go | 546472.8 ms | 156707.7 ms | 9 |

Dependency download details are in `download-timings.log`.
