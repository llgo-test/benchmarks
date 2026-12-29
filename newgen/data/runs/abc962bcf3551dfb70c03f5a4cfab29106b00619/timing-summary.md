## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 439694.7 ms | 416982.5 ms | 22712.2 ms | 246069.3 ms |
| Etcdctl | LLGoNoLTO | 401351.0 ms | 379704.2 ms | 21646.8 ms | 105111.9 ms |
| XGo | LLGoNoLTO | 334792.0 ms | 317177.7 ms | 17614.3 ms | 87302.9 ms |
| XGo | LLGoFullLTO | 297848.9 ms | 281144.5 ms | 16704.4 ms | 159504.7 ms |
| K8s_workqueue | LLGoNoLTO | 255866.8 ms | 242257.5 ms | 13609.3 ms | 66585.0 ms |
| K8s_workqueue | LLGoFullLTO | 250491.7 ms | 237405.2 ms | 13086.5 ms | 137770.2 ms |
| Uber_zap | LLGoFullLTO | 202787.4 ms | 190904.5 ms | 11882.8 ms | 107869.7 ms |
| Uber_zap | LLGoNoLTO | 202535.1 ms | 190901.3 ms | 11633.8 ms | 52924.4 ms |
| Aws_restjson | LLGoNoLTO | 200655.3 ms | 189231.6 ms | 11423.6 ms | 52349.2 ms |
| Aws_restjson | LLGoFullLTO | 193336.2 ms | 181683.0 ms | 11653.1 ms | 100782.4 ms |
| Gorm_schema | LLGoNoLTO | 161570.3 ms | 152102.8 ms | 9467.6 ms | 42094.9 ms |
| Gorm_schema | LLGoFullLTO | 161487.5 ms | 152476.6 ms | 9010.9 ms | 88358.3 ms |
| IXGo | Go | 111691.8 ms | 93311.6 ms | 18380.3 ms | 30232.4 ms |
| Toml | LLGoNoLTO | 108674.4 ms | 102278.7 ms | 6395.7 ms | 28457.7 ms |
| Toml | LLGoFullLTO | 104052.8 ms | 97654.7 ms | 6398.0 ms | 54469.5 ms |
| Dustin_humanize | LLGoNoLTO | 73030.6 ms | 68231.4 ms | 4799.3 ms | 19221.8 ms |
| Dustin_humanize | LLGoFullLTO | 66651.8 ms | 61856.0 ms | 4795.8 ms | 33442.3 ms |
| Etcdctl | Go | 59208.1 ms | 50328.1 ms | 8880.0 ms | 17079.8 ms |
| XGo | Go | 50345.6 ms | 42617.6 ms | 7728.1 ms | 14509.6 ms |
| Aws_restjson | Go | 39725.1 ms | 33482.3 ms | 6242.8 ms | 12012.1 ms |
| Uber_zap | Go | 36546.1 ms | 30885.2 ms | 5661.0 ms | 11539.8 ms |
| K8s_workqueue | Go | 33773.1 ms | 28446.9 ms | 5326.3 ms | 10322.7 ms |
| Gorm_schema | Go | 22850.7 ms | 19410.7 ms | 3439.9 ms | 6967.1 ms |
| Toml | Go | 21388.5 ms | 17853.1 ms | 3535.4 ms | 6616.9 ms |
| Dustin_humanize | Go | 20065.6 ms | 17131.9 ms | 2933.7 ms | 6055.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1738475.6 ms | 454047.8 ms | 8 |
| LLGoFullLTO | 1716350.8 ms | 928266.4 ms | 8 |
| Go | 395594.7 ms | 115335.8 ms | 9 |

Dependency download details are in `download-timings.log`.
