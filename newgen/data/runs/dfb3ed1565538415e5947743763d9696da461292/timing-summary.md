## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 400189.8 ms | 376420.0 ms | 23769.7 ms | 288391.2 ms |
| XGo | LLGoFullLTO | 308287.8 ms | 288522.6 ms | 19765.2 ms | 219781.7 ms |
| Etcdctl | LLGoNoLTO | 240168.2 ms | 215151.9 ms | 25016.4 ms | 64078.3 ms |
| K8s_workqueue | LLGoFullLTO | 226390.1 ms | 212376.4 ms | 14013.7 ms | 164384.0 ms |
| Aws_restjson | LLGoFullLTO | 211230.7 ms | 198926.3 ms | 12304.4 ms | 150677.0 ms |
| Uber_zap | LLGoFullLTO | 192491.6 ms | 180283.3 ms | 12208.3 ms | 136942.2 ms |
| XGo | LLGoNoLTO | 188590.5 ms | 168658.5 ms | 19932.1 ms | 50204.6 ms |
| Gorm_schema | LLGoFullLTO | 146614.2 ms | 137295.8 ms | 9318.4 ms | 106104.4 ms |
| Aws_restjson | LLGoNoLTO | 140407.3 ms | 126829.6 ms | 13577.7 ms | 42049.7 ms |
| K8s_workqueue | LLGoNoLTO | 136180.6 ms | 121488.1 ms | 14692.5 ms | 36364.6 ms |
| IXGo | Go | 129884.0 ms | 107979.4 ms | 21904.6 ms | 34936.9 ms |
| Uber_zap | LLGoNoLTO | 120474.4 ms | 107531.3 ms | 12943.1 ms | 32626.2 ms |
| Toml | LLGoFullLTO | 99002.0 ms | 91920.7 ms | 7081.3 ms | 69294.3 ms |
| Gorm_schema | LLGoNoLTO | 89082.0 ms | 79377.7 ms | 9704.3 ms | 24859.0 ms |
| Etcdctl | Go | 65050.1 ms | 54806.3 ms | 10243.8 ms | 18737.2 ms |
| Toml | LLGoNoLTO | 64507.5 ms | 57074.0 ms | 7433.5 ms | 17266.8 ms |
| Dustin_humanize | LLGoFullLTO | 62551.0 ms | 57362.5 ms | 5188.5 ms | 41773.2 ms |
| XGo | Go | 58945.4 ms | 49847.3 ms | 9098.1 ms | 16894.4 ms |
| Aws_restjson | Go | 45024.6 ms | 37748.8 ms | 7275.8 ms | 13735.4 ms |
| Dustin_humanize | LLGoNoLTO | 43334.7 ms | 37886.3 ms | 5448.5 ms | 11911.7 ms |
| Uber_zap | Go | 40994.7 ms | 34359.2 ms | 6635.5 ms | 12942.4 ms |
| K8s_workqueue | Go | 40742.0 ms | 34037.5 ms | 6704.5 ms | 12694.2 ms |
| Gorm_schema | Go | 27717.2 ms | 23392.9 ms | 4324.3 ms | 8482.4 ms |
| Toml | Go | 26153.7 ms | 21825.1 ms | 4328.6 ms | 8133.8 ms |
| Dustin_humanize | Go | 21260.6 ms | 17931.8 ms | 3328.8 ms | 6420.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1646757.2 ms | 1177348.0 ms | 8 |
| LLGoNoLTO | 1022745.3 ms | 279360.9 ms | 8 |
| Go | 455772.4 ms | 132977.6 ms | 9 |

Dependency download details are in `download-timings.log`.
