## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 289929.4 ms | 279571.1 ms | 10358.3 ms | 175396.0 ms |
| Etcdctl | LLGoNoLTO | 266672.7 ms | 256415.7 ms | 10257.0 ms | 69615.0 ms |
| XGo | LLGoFullLTO | 207321.6 ms | 199176.6 ms | 8145.0 ms | 118934.9 ms |
| XGo | LLGoNoLTO | 205215.4 ms | 196712.2 ms | 8503.2 ms | 53220.2 ms |
| K8s_workqueue | LLGoFullLTO | 154672.8 ms | 148509.9 ms | 6162.9 ms | 90458.8 ms |
| K8s_workqueue | LLGoNoLTO | 147633.3 ms | 141359.1 ms | 6274.2 ms | 38103.0 ms |
| Aws_restjson | LLGoFullLTO | 137161.5 ms | 131015.8 ms | 6145.7 ms | 76975.7 ms |
| Aws_restjson | LLGoNoLTO | 136597.5 ms | 130169.8 ms | 6427.7 ms | 35347.0 ms |
| Uber_zap | LLGoFullLTO | 129742.8 ms | 124047.1 ms | 5695.7 ms | 73124.3 ms |
| Uber_zap | LLGoNoLTO | 125959.0 ms | 120148.6 ms | 5810.3 ms | 32412.0 ms |
| IXGo | Go | 110542.8 ms | 92587.2 ms | 17955.6 ms | 29961.0 ms |
| Gorm_schema | LLGoFullLTO | 101488.9 ms | 97226.9 ms | 4262.1 ms | 60028.9 ms |
| Gorm_schema | LLGoNoLTO | 99267.7 ms | 94874.5 ms | 4393.2 ms | 25711.7 ms |
| Toml | LLGoFullLTO | 74721.4 ms | 71186.9 ms | 3534.4 ms | 41664.4 ms |
| Toml | LLGoNoLTO | 72904.4 ms | 69256.0 ms | 3648.4 ms | 18867.7 ms |
| Etcdctl | Go | 54832.4 ms | 46459.4 ms | 8373.0 ms | 15962.6 ms |
| XGo | Go | 51392.5 ms | 43893.2 ms | 7499.3 ms | 14856.9 ms |
| Dustin_humanize | LLGoFullLTO | 49552.0 ms | 46675.5 ms | 2876.5 ms | 26418.5 ms |
| Dustin_humanize | LLGoNoLTO | 48562.3 ms | 45818.4 ms | 2743.9 ms | 12626.1 ms |
| Aws_restjson | Go | 38271.0 ms | 32213.6 ms | 6057.4 ms | 11808.5 ms |
| Uber_zap | Go | 34881.3 ms | 29551.1 ms | 5330.1 ms | 11147.5 ms |
| K8s_workqueue | Go | 34544.1 ms | 29089.1 ms | 5455.0 ms | 10668.3 ms |
| Gorm_schema | Go | 23718.2 ms | 20226.3 ms | 3491.9 ms | 7326.2 ms |
| Toml | Go | 21784.6 ms | 18301.8 ms | 3482.8 ms | 6768.3 ms |
| Dustin_humanize | Go | 17931.3 ms | 15398.0 ms | 2533.3 ms | 5439.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1144590.4 ms | 663001.5 ms | 8 |
| LLGoNoLTO | 1102812.2 ms | 285902.7 ms | 8 |
| Go | 387898.2 ms | 113938.4 ms | 9 |

Dependency download details are in `download-timings.log`.
