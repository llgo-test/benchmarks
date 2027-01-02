## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 315246.3 ms | 304014.0 ms | 11232.3 ms | 190829.7 ms |
| Etcdctl | LLGoNoLTO | 283032.8 ms | 272262.1 ms | 10770.7 ms | 73446.4 ms |
| XGo | LLGoFullLTO | 228528.2 ms | 219879.6 ms | 8648.6 ms | 136612.6 ms |
| XGo | LLGoNoLTO | 215554.6 ms | 207332.8 ms | 8221.8 ms | 55741.8 ms |
| K8s_workqueue | LLGoFullLTO | 175682.0 ms | 168824.6 ms | 6857.4 ms | 103138.4 ms |
| Aws_restjson | LLGoFullLTO | 151261.7 ms | 144690.0 ms | 6571.7 ms | 84848.5 ms |
| Aws_restjson | LLGoNoLTO | 151209.2 ms | 144370.6 ms | 6838.6 ms | 39047.9 ms |
| K8s_workqueue | LLGoNoLTO | 149540.6 ms | 143285.1 ms | 6255.6 ms | 38440.3 ms |
| Uber_zap | LLGoFullLTO | 132255.1 ms | 126412.7 ms | 5842.4 ms | 74488.3 ms |
| Uber_zap | LLGoNoLTO | 127625.5 ms | 121945.1 ms | 5680.5 ms | 32828.4 ms |
| Gorm_schema | LLGoFullLTO | 107063.7 ms | 102635.4 ms | 4428.2 ms | 64412.5 ms |
| IXGo | Go | 106901.0 ms | 89138.0 ms | 17763.0 ms | 28780.9 ms |
| Gorm_schema | LLGoNoLTO | 100930.1 ms | 96606.3 ms | 4323.7 ms | 26080.1 ms |
| Toml | LLGoNoLTO | 75827.7 ms | 72358.9 ms | 3468.8 ms | 19605.8 ms |
| Toml | LLGoFullLTO | 75194.8 ms | 71646.9 ms | 3547.9 ms | 43210.4 ms |
| Etcdctl | Go | 53928.5 ms | 45835.6 ms | 8093.0 ms | 15397.3 ms |
| Dustin_humanize | LLGoNoLTO | 52827.8 ms | 49867.6 ms | 2960.1 ms | 13704.7 ms |
| XGo | Go | 50809.0 ms | 43224.6 ms | 7584.4 ms | 14667.4 ms |
| Dustin_humanize | LLGoFullLTO | 46651.9 ms | 43986.4 ms | 2665.5 ms | 25010.0 ms |
| Aws_restjson | Go | 39819.0 ms | 33580.0 ms | 6239.0 ms | 12113.5 ms |
| K8s_workqueue | Go | 35820.6 ms | 30233.9 ms | 5586.8 ms | 11132.2 ms |
| Uber_zap | Go | 34482.8 ms | 29122.9 ms | 5359.8 ms | 10756.9 ms |
| Toml | Go | 22707.5 ms | 19096.9 ms | 3610.7 ms | 7054.0 ms |
| Gorm_schema | Go | 21594.7 ms | 18334.9 ms | 3259.9 ms | 6595.7 ms |
| Dustin_humanize | Go | 17654.9 ms | 14986.9 ms | 2668.0 ms | 5351.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1231883.7 ms | 722550.4 ms | 8 |
| LLGoNoLTO | 1156548.3 ms | 298895.4 ms | 8 |
| Go | 383718.0 ms | 111849.0 ms | 9 |

Dependency download details are in `download-timings.log`.
