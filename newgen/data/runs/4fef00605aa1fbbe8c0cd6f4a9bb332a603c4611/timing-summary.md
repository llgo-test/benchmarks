## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 406913.8 ms | 396813.6 ms | 10100.2 ms | 242059.2 ms |
| Etcdctl | LLGoNoLTO | 388460.0 ms | 378471.1 ms | 9988.9 ms | 102150.8 ms |
| XGo | LLGoFullLTO | 309815.9 ms | 301367.9 ms | 8448.1 ms | 180519.7 ms |
| XGo | LLGoNoLTO | 300704.7 ms | 292333.6 ms | 8371.0 ms | 84111.2 ms |
| K8s_workqueue | LLGoFullLTO | 242049.5 ms | 235819.2 ms | 6230.2 ms | 140241.9 ms |
| K8s_workqueue | LLGoNoLTO | 228829.9 ms | 222694.0 ms | 6135.9 ms | 59610.5 ms |
| Aws_restjson | LLGoNoLTO | 201671.1 ms | 195514.2 ms | 6156.9 ms | 53738.3 ms |
| Aws_restjson | LLGoFullLTO | 198192.9 ms | 192184.3 ms | 6008.6 ms | 110401.4 ms |
| Uber_zap | LLGoNoLTO | 195535.3 ms | 189761.9 ms | 5773.4 ms | 51304.1 ms |
| Uber_zap | LLGoFullLTO | 193349.4 ms | 187775.6 ms | 5573.8 ms | 109069.1 ms |
| Gorm_schema | LLGoNoLTO | 149223.8 ms | 144894.2 ms | 4329.6 ms | 41209.8 ms |
| Gorm_schema | LLGoFullLTO | 149217.1 ms | 145054.8 ms | 4162.2 ms | 88304.4 ms |
| IXGo | Go | 113284.9 ms | 99132.8 ms | 14152.1 ms | 30350.1 ms |
| Toml | LLGoNoLTO | 100695.3 ms | 97520.2 ms | 3175.1 ms | 26784.6 ms |
| Toml | LLGoFullLTO | 97807.9 ms | 94552.4 ms | 3255.4 ms | 54788.3 ms |
| Dustin_humanize | LLGoNoLTO | 68771.8 ms | 66210.6 ms | 2561.2 ms | 17969.0 ms |
| Dustin_humanize | LLGoFullLTO | 66079.6 ms | 63484.5 ms | 2595.0 ms | 34891.5 ms |
| Etcdctl | Go | 57647.1 ms | 50832.9 ms | 6814.2 ms | 16450.8 ms |
| XGo | Go | 51188.4 ms | 45359.8 ms | 5828.6 ms | 14558.0 ms |
| Aws_restjson | Go | 39281.0 ms | 34794.0 ms | 4487.1 ms | 11776.6 ms |
| Uber_zap | Go | 36117.5 ms | 31976.7 ms | 4140.8 ms | 11199.9 ms |
| K8s_workqueue | Go | 35652.3 ms | 31545.4 ms | 4106.9 ms | 10938.1 ms |
| Gorm_schema | Go | 23903.5 ms | 21208.6 ms | 2694.9 ms | 7250.5 ms |
| Toml | Go | 23088.0 ms | 20395.4 ms | 2692.6 ms | 7014.7 ms |
| Dustin_humanize | Go | 18770.2 ms | 16631.0 ms | 2139.1 ms | 5621.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1663426.1 ms | 960275.3 ms | 8 |
| LLGoNoLTO | 1633891.9 ms | 436878.3 ms | 8 |
| Go | 398932.7 ms | 115160.2 ms | 9 |

Dependency download details are in `download-timings.log`.
