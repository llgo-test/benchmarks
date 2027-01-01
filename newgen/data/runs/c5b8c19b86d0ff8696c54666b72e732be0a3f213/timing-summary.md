## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 353794.8 ms | 344601.4 ms | 9193.4 ms | 215708.6 ms |
| Etcdctl | LLGoNoLTO | 332697.5 ms | 323659.9 ms | 9037.6 ms | 85617.8 ms |
| XGo | LLGoFullLTO | 262826.4 ms | 255819.2 ms | 7007.2 ms | 152336.4 ms |
| XGo | LLGoNoLTO | 259013.1 ms | 251720.6 ms | 7292.5 ms | 66638.2 ms |
| K8s_workqueue | LLGoFullLTO | 200209.6 ms | 194655.7 ms | 5553.8 ms | 118036.9 ms |
| K8s_workqueue | LLGoNoLTO | 184386.2 ms | 179135.1 ms | 5251.1 ms | 47119.8 ms |
| Aws_restjson | LLGoFullLTO | 173954.7 ms | 168332.7 ms | 5622.1 ms | 97495.7 ms |
| Uber_zap | LLGoFullLTO | 172925.2 ms | 167772.7 ms | 5152.5 ms | 98002.6 ms |
| Aws_restjson | LLGoNoLTO | 167237.4 ms | 161717.0 ms | 5520.4 ms | 42928.0 ms |
| Uber_zap | LLGoNoLTO | 166369.7 ms | 161358.7 ms | 5011.0 ms | 42557.5 ms |
| Gorm_schema | LLGoFullLTO | 126743.1 ms | 123111.6 ms | 3631.6 ms | 75436.6 ms |
| Gorm_schema | LLGoNoLTO | 123242.7 ms | 119630.1 ms | 3612.6 ms | 31613.4 ms |
| IXGo | Go | 113196.9 ms | 98904.9 ms | 14292.0 ms | 30361.0 ms |
| Toml | LLGoFullLTO | 90016.6 ms | 86936.8 ms | 3079.7 ms | 49914.9 ms |
| Toml | LLGoNoLTO | 89072.2 ms | 86096.6 ms | 2975.6 ms | 22941.6 ms |
| Dustin_humanize | LLGoNoLTO | 61793.2 ms | 59234.7 ms | 2558.5 ms | 15947.6 ms |
| Dustin_humanize | LLGoFullLTO | 59752.9 ms | 57259.0 ms | 2493.9 ms | 31400.2 ms |
| Etcdctl | Go | 57099.7 ms | 50426.6 ms | 6673.0 ms | 16217.9 ms |
| XGo | Go | 52410.1 ms | 46478.0 ms | 5932.1 ms | 14941.2 ms |
| Aws_restjson | Go | 39739.3 ms | 34995.9 ms | 4743.4 ms | 11964.8 ms |
| K8s_workqueue | Go | 36957.6 ms | 32537.5 ms | 4420.1 ms | 11300.3 ms |
| Uber_zap | Go | 36620.0 ms | 32371.7 ms | 4248.3 ms | 11400.0 ms |
| Gorm_schema | Go | 24124.5 ms | 21453.7 ms | 2670.8 ms | 7231.1 ms |
| Toml | Go | 23113.4 ms | 20432.6 ms | 2680.8 ms | 7043.8 ms |
| Dustin_humanize | Go | 18824.8 ms | 16819.5 ms | 2005.3 ms | 5553.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1440223.3 ms | 838331.9 ms | 8 |
| LLGoNoLTO | 1383812.0 ms | 355364.0 ms | 8 |
| Go | 402086.3 ms | 116013.6 ms | 9 |

Dependency download details are in `download-timings.log`.
