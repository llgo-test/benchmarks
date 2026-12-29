## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| XGo | LLGoFullLTO | 292758.7 ms | 281356.2 ms | 11402.5 ms | 167175.7 ms |
| XGo | LLGoNoLTO | 291067.5 ms | 279378.0 ms | 11689.5 ms | 78462.0 ms |
| K8s_workqueue | LLGoFullLTO | 226909.8 ms | 217996.1 ms | 8913.8 ms | 129133.0 ms |
| K8s_workqueue | LLGoNoLTO | 215606.6 ms | 206719.4 ms | 8887.2 ms | 55927.7 ms |
| Uber_zap | LLGoFullLTO | 198628.1 ms | 190071.1 ms | 8557.0 ms | 109968.2 ms |
| Aws_restjson | LLGoNoLTO | 198175.1 ms | 188746.3 ms | 9428.8 ms | 52226.0 ms |
| Uber_zap | LLGoNoLTO | 195678.1 ms | 187388.0 ms | 8290.1 ms | 50814.0 ms |
| Aws_restjson | LLGoFullLTO | 191925.2 ms | 183121.4 ms | 8803.8 ms | 104700.4 ms |
| Gorm_schema | LLGoNoLTO | 140440.8 ms | 134693.0 ms | 5747.8 ms | 36557.6 ms |
| Gorm_schema | LLGoFullLTO | 140208.8 ms | 134461.0 ms | 5747.7 ms | 80067.6 ms |
| IXGo | Go | 136918.6 ms | 114059.1 ms | 22859.5 ms | 36985.7 ms |
| Toml | LLGoNoLTO | 105018.2 ms | 100108.1 ms | 4910.2 ms | 27507.9 ms |
| Toml | LLGoFullLTO | 100805.2 ms | 95860.4 ms | 4944.7 ms | 54169.5 ms |
| Dustin_humanize | LLGoNoLTO | 69996.6 ms | 66193.1 ms | 3803.5 ms | 18470.3 ms |
| Dustin_humanize | LLGoFullLTO | 68815.9 ms | 64899.9 ms | 3916.0 ms | 35363.3 ms |
| Etcdctl | Go | 65786.0 ms | 55330.0 ms | 10456.0 ms | 18805.5 ms |
| XGo | Go | 61831.8 ms | 52448.4 ms | 9383.5 ms | 17972.0 ms |
| Aws_restjson | Go | 48408.9 ms | 40692.9 ms | 7716.0 ms | 14931.7 ms |
| Uber_zap | Go | 44110.4 ms | 37195.4 ms | 6915.0 ms | 14271.7 ms |
| K8s_workqueue | Go | 43338.8 ms | 36388.4 ms | 6950.3 ms | 13578.4 ms |
| Gorm_schema | Go | 29372.2 ms | 24840.2 ms | 4532.0 ms | 9059.8 ms |
| Toml | Go | 26320.3 ms | 21882.9 ms | 4437.4 ms | 8159.1 ms |
| Dustin_humanize | Go | 22625.7 ms | 19186.2 ms | 3439.4 ms | 6854.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1220051.7 ms | 680577.7 ms | 7 |
| LLGoNoLTO | 1215982.9 ms | 319965.5 ms | 7 |
| Go | 478712.6 ms | 140618.6 ms | 9 |

Dependency download details are in `download-timings.log`.
