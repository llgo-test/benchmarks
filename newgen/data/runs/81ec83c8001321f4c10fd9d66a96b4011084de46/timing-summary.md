## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 322880.9 ms | 314985.1 ms | 7895.7 ms | 202970.1 ms |
| Etcdctl | LLGoNoLTO | 293712.9 ms | 285614.7 ms | 8098.2 ms | 75842.0 ms |
| XGo | LLGoFullLTO | 238352.8 ms | 231706.4 ms | 6646.4 ms | 143069.9 ms |
| XGo | LLGoNoLTO | 221652.5 ms | 215019.7 ms | 6632.8 ms | 57085.1 ms |
| K8s_workqueue | LLGoFullLTO | 170921.8 ms | 166196.6 ms | 4725.2 ms | 103321.1 ms |
| K8s_workqueue | LLGoNoLTO | 156992.9 ms | 152232.5 ms | 4760.4 ms | 40211.9 ms |
| Aws_restjson | LLGoFullLTO | 154059.9 ms | 149200.5 ms | 4859.4 ms | 90041.9 ms |
| Aws_restjson | LLGoNoLTO | 146206.1 ms | 141289.4 ms | 4916.8 ms | 37576.9 ms |
| Uber_zap | LLGoFullLTO | 144259.8 ms | 139748.1 ms | 4511.7 ms | 84292.3 ms |
| Uber_zap | LLGoNoLTO | 137713.1 ms | 133078.3 ms | 4634.9 ms | 35650.6 ms |
| Gorm_schema | LLGoFullLTO | 113607.1 ms | 110418.5 ms | 3188.6 ms | 69888.5 ms |
| Gorm_schema | LLGoNoLTO | 109015.6 ms | 105651.5 ms | 3364.2 ms | 28043.2 ms |
| IXGo | Go | 109010.1 ms | 95621.4 ms | 13388.6 ms | 29153.5 ms |
| Toml | LLGoNoLTO | 79385.5 ms | 76569.4 ms | 2816.1 ms | 20511.3 ms |
| Toml | LLGoFullLTO | 77603.6 ms | 74988.6 ms | 2615.1 ms | 45108.0 ms |
| Etcdctl | Go | 55193.2 ms | 48914.0 ms | 6279.1 ms | 15664.0 ms |
| Dustin_humanize | LLGoNoLTO | 53930.5 ms | 51729.8 ms | 2200.8 ms | 13889.8 ms |
| Dustin_humanize | LLGoFullLTO | 53654.2 ms | 51485.8 ms | 2168.4 ms | 29581.0 ms |
| XGo | Go | 49881.7 ms | 44361.5 ms | 5520.2 ms | 14135.8 ms |
| Aws_restjson | Go | 39115.2 ms | 34568.4 ms | 4546.8 ms | 11762.7 ms |
| Uber_zap | Go | 35255.8 ms | 31387.0 ms | 3868.7 ms | 10859.4 ms |
| K8s_workqueue | Go | 35149.6 ms | 31125.3 ms | 4024.4 ms | 10705.1 ms |
| Gorm_schema | Go | 24245.1 ms | 21606.1 ms | 2639.0 ms | 7597.9 ms |
| Toml | Go | 21978.0 ms | 19433.4 ms | 2544.6 ms | 6591.2 ms |
| Dustin_humanize | Go | 18184.3 ms | 16114.9 ms | 2069.4 ms | 5400.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1275340.1 ms | 768272.8 ms | 8 |
| LLGoNoLTO | 1198609.3 ms | 308810.8 ms | 8 |
| Go | 388012.9 ms | 111869.8 ms | 9 |

Dependency download details are in `download-timings.log`.
