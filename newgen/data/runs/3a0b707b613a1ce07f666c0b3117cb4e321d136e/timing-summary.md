## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 482503.8 ms | 467494.7 ms | 15009.1 ms | 277684.5 ms |
| Etcdctl | LLGoNoLTO | 472889.7 ms | 458658.1 ms | 14231.6 ms | 122512.7 ms |
| XGo | LLGoNoLTO | 382527.9 ms | 370697.4 ms | 11830.5 ms | 98863.9 ms |
| XGo | LLGoFullLTO | 367616.2 ms | 355971.9 ms | 11644.3 ms | 202260.2 ms |
| K8s_workqueue | LLGoNoLTO | 271587.9 ms | 262695.0 ms | 8892.9 ms | 70304.2 ms |
| K8s_workqueue | LLGoFullLTO | 267619.4 ms | 258999.9 ms | 8619.5 ms | 150776.7 ms |
| Aws_restjson | LLGoNoLTO | 246751.6 ms | 237951.2 ms | 8800.4 ms | 63933.8 ms |
| Uber_zap | LLGoNoLTO | 246276.7 ms | 238092.6 ms | 8184.1 ms | 63872.3 ms |
| Uber_zap | LLGoFullLTO | 240625.0 ms | 232384.0 ms | 8241.0 ms | 131102.5 ms |
| Aws_restjson | LLGoFullLTO | 237349.2 ms | 228456.9 ms | 8892.2 ms | 127128.2 ms |
| Gorm_schema | LLGoNoLTO | 174286.2 ms | 168308.8 ms | 5977.4 ms | 45217.7 ms |
| IXGo | Go | 172812.8 ms | 146735.5 ms | 26077.3 ms | 46278.2 ms |
| Gorm_schema | LLGoFullLTO | 169912.4 ms | 163764.3 ms | 6148.1 ms | 95261.7 ms |
| Toml | LLGoNoLTO | 130462.4 ms | 125519.0 ms | 4943.4 ms | 33976.2 ms |
| Toml | LLGoFullLTO | 124487.3 ms | 119427.0 ms | 5060.3 ms | 66243.8 ms |
| Dustin_humanize | LLGoNoLTO | 87749.1 ms | 83917.1 ms | 3832.0 ms | 23032.5 ms |
| Etcdctl | Go | 85307.7 ms | 73338.5 ms | 11969.2 ms | 24321.1 ms |
| Dustin_humanize | LLGoFullLTO | 82511.4 ms | 78664.4 ms | 3847.1 ms | 41935.4 ms |
| XGo | Go | 80992.3 ms | 69665.0 ms | 11327.3 ms | 23198.0 ms |
| Aws_restjson | Go | 61963.0 ms | 53094.7 ms | 8868.3 ms | 18766.7 ms |
| K8s_workqueue | Go | 56703.4 ms | 48526.9 ms | 8176.5 ms | 17451.6 ms |
| Uber_zap | Go | 54563.0 ms | 46926.0 ms | 7637.1 ms | 17008.6 ms |
| Gorm_schema | Go | 36860.6 ms | 31614.5 ms | 5246.1 ms | 11225.0 ms |
| Toml | Go | 34420.7 ms | 29292.8 ms | 5127.8 ms | 10503.9 ms |
| Dustin_humanize | Go | 28423.5 ms | 24550.2 ms | 3873.3 ms | 8525.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2012531.5 ms | 521713.2 ms | 8 |
| LLGoFullLTO | 1972624.8 ms | 1092393.0 ms | 8 |
| Go | 612047.1 ms | 177278.3 ms | 9 |

Dependency download details are in `download-timings.log`.
