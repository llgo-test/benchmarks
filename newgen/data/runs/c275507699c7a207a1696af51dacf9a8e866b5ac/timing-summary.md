## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 489119.8 ms | 474347.7 ms | 14772.1 ms | 125928.5 ms |
| Etcdctl | LLGoFullLTO | 483888.4 ms | 468636.9 ms | 15251.5 ms | 276470.6 ms |
| XGo | LLGoNoLTO | 384768.7 ms | 372879.3 ms | 11889.4 ms | 99092.7 ms |
| XGo | LLGoFullLTO | 378506.5 ms | 366232.9 ms | 12273.7 ms | 207374.6 ms |
| K8s_workqueue | LLGoFullLTO | 280716.1 ms | 271435.5 ms | 9280.5 ms | 156874.0 ms |
| K8s_workqueue | LLGoNoLTO | 279237.2 ms | 270101.8 ms | 9135.4 ms | 71432.5 ms |
| Aws_restjson | LLGoNoLTO | 260812.5 ms | 251416.8 ms | 9395.8 ms | 66894.5 ms |
| Uber_zap | LLGoNoLTO | 253648.9 ms | 245078.5 ms | 8570.4 ms | 64903.5 ms |
| Aws_restjson | LLGoFullLTO | 245723.6 ms | 236787.4 ms | 8936.2 ms | 130909.0 ms |
| Uber_zap | LLGoFullLTO | 245113.9 ms | 236659.5 ms | 8454.4 ms | 131681.3 ms |
| Gorm_schema | LLGoNoLTO | 184049.1 ms | 177810.4 ms | 6238.7 ms | 47112.9 ms |
| Gorm_schema | LLGoFullLTO | 180048.7 ms | 173691.5 ms | 6357.2 ms | 100544.8 ms |
| IXGo | Go | 174257.4 ms | 148332.7 ms | 25924.7 ms | 46707.8 ms |
| Toml | LLGoNoLTO | 133535.9 ms | 128432.5 ms | 5103.4 ms | 34328.9 ms |
| Toml | LLGoFullLTO | 128807.7 ms | 123508.7 ms | 5299.0 ms | 67918.7 ms |
| Dustin_humanize | LLGoNoLTO | 90589.0 ms | 86420.7 ms | 4168.3 ms | 23459.1 ms |
| Etcdctl | Go | 85427.9 ms | 73358.8 ms | 12069.2 ms | 24348.5 ms |
| Dustin_humanize | LLGoFullLTO | 84382.1 ms | 80405.4 ms | 3976.7 ms | 42424.7 ms |
| XGo | Go | 78129.3 ms | 67330.1 ms | 10799.2 ms | 22590.4 ms |
| Aws_restjson | Go | 60480.8 ms | 51798.1 ms | 8682.7 ms | 18185.0 ms |
| K8s_workqueue | Go | 54933.2 ms | 46904.9 ms | 8028.2 ms | 16869.4 ms |
| Uber_zap | Go | 54869.8 ms | 47194.9 ms | 7674.9 ms | 17083.6 ms |
| Gorm_schema | Go | 36870.7 ms | 31766.5 ms | 5104.2 ms | 11158.5 ms |
| Toml | Go | 34683.1 ms | 29584.5 ms | 5098.7 ms | 10601.7 ms |
| Dustin_humanize | Go | 28309.5 ms | 24397.8 ms | 3911.8 ms | 8403.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2075761.1 ms | 533152.5 ms | 8 |
| LLGoFullLTO | 2027187.1 ms | 1114197.6 ms | 8 |
| Go | 607961.9 ms | 175948.3 ms | 9 |

Dependency download details are in `download-timings.log`.
