## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 495239.0 ms | 480157.6 ms | 15081.4 ms | 283891.3 ms |
| Etcdctl | LLGoNoLTO | 492905.9 ms | 477911.9 ms | 14994.1 ms | 126952.9 ms |
| XGo | LLGoNoLTO | 396474.7 ms | 384395.6 ms | 12079.2 ms | 102209.9 ms |
| XGo | LLGoFullLTO | 380717.1 ms | 368615.1 ms | 12102.0 ms | 207196.2 ms |
| K8s_workqueue | LLGoNoLTO | 283921.0 ms | 274782.9 ms | 9138.1 ms | 72642.7 ms |
| K8s_workqueue | LLGoFullLTO | 272606.9 ms | 263436.6 ms | 9170.4 ms | 151760.7 ms |
| Aws_restjson | LLGoNoLTO | 264477.8 ms | 255212.3 ms | 9265.5 ms | 67842.5 ms |
| Aws_restjson | LLGoFullLTO | 258433.0 ms | 249048.3 ms | 9384.7 ms | 138480.0 ms |
| Uber_zap | LLGoNoLTO | 251515.1 ms | 242913.3 ms | 8601.9 ms | 64342.1 ms |
| Uber_zap | LLGoFullLTO | 251288.7 ms | 242500.5 ms | 8788.2 ms | 134798.3 ms |
| Gorm_schema | LLGoNoLTO | 184706.9 ms | 178287.6 ms | 6419.3 ms | 47277.6 ms |
| Gorm_schema | LLGoFullLTO | 174501.9 ms | 168039.9 ms | 6462.0 ms | 97222.6 ms |
| IXGo | Go | 173778.2 ms | 147528.5 ms | 26249.7 ms | 46507.5 ms |
| Toml | LLGoNoLTO | 137483.0 ms | 132353.0 ms | 5130.0 ms | 35436.9 ms |
| Toml | LLGoFullLTO | 128811.6 ms | 123518.3 ms | 5293.3 ms | 68754.4 ms |
| Dustin_humanize | LLGoNoLTO | 89681.1 ms | 85627.7 ms | 4053.5 ms | 23092.7 ms |
| Dustin_humanize | LLGoFullLTO | 86733.1 ms | 82695.0 ms | 4038.1 ms | 43652.1 ms |
| Etcdctl | Go | 83697.5 ms | 71967.7 ms | 11729.8 ms | 23727.6 ms |
| XGo | Go | 78991.0 ms | 68082.6 ms | 10908.3 ms | 22473.0 ms |
| Aws_restjson | Go | 60941.2 ms | 52292.7 ms | 8648.5 ms | 18468.7 ms |
| Uber_zap | Go | 55446.5 ms | 47581.7 ms | 7864.8 ms | 17351.1 ms |
| K8s_workqueue | Go | 55190.1 ms | 47045.3 ms | 8144.8 ms | 16919.0 ms |
| Gorm_schema | Go | 36782.7 ms | 31530.1 ms | 5252.6 ms | 11115.2 ms |
| Toml | Go | 34403.7 ms | 29254.9 ms | 5148.8 ms | 10655.1 ms |
| Dustin_humanize | Go | 28489.1 ms | 24660.3 ms | 3828.8 ms | 8541.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2101165.6 ms | 539797.3 ms | 8 |
| LLGoFullLTO | 2048331.3 ms | 1125755.8 ms | 8 |
| Go | 607719.9 ms | 175758.9 ms | 9 |

Dependency download details are in `download-timings.log`.
