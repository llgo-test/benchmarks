## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 404279.5 ms | 384034.9 ms | 20244.5 ms | 220166.5 ms |
| Etcdctl | LLGoNoLTO | 375134.5 ms | 355065.7 ms | 20068.7 ms | 98030.8 ms |
| XGo | LLGoFullLTO | 335336.0 ms | 317672.4 ms | 17663.6 ms | 179388.1 ms |
| XGo | LLGoNoLTO | 290699.8 ms | 274528.2 ms | 16171.6 ms | 75742.9 ms |
| K8s_workqueue | LLGoFullLTO | 244167.4 ms | 231382.3 ms | 12785.1 ms | 134213.7 ms |
| K8s_workqueue | LLGoNoLTO | 216541.1 ms | 205079.0 ms | 11462.1 ms | 56785.3 ms |
| Aws_restjson | LLGoNoLTO | 197485.8 ms | 186235.6 ms | 11250.1 ms | 51470.1 ms |
| Aws_restjson | LLGoFullLTO | 192744.2 ms | 181670.6 ms | 11073.6 ms | 98904.4 ms |
| Uber_zap | LLGoNoLTO | 191386.2 ms | 180664.6 ms | 10721.6 ms | 50059.5 ms |
| Uber_zap | LLGoFullLTO | 183127.1 ms | 172647.6 ms | 10479.5 ms | 97291.5 ms |
| Gorm_schema | LLGoFullLTO | 150091.2 ms | 141760.9 ms | 8330.3 ms | 81908.8 ms |
| Gorm_schema | LLGoNoLTO | 148354.5 ms | 140029.3 ms | 8325.2 ms | 38757.5 ms |
| Toml | LLGoNoLTO | 106955.3 ms | 100734.0 ms | 6221.4 ms | 27905.0 ms |
| IXGo | Go | 105884.4 ms | 88419.4 ms | 17465.0 ms | 28740.3 ms |
| Toml | LLGoFullLTO | 97381.8 ms | 91224.2 ms | 6157.6 ms | 50244.4 ms |
| Dustin_humanize | LLGoNoLTO | 71871.0 ms | 66970.1 ms | 4900.9 ms | 18913.2 ms |
| Dustin_humanize | LLGoFullLTO | 63552.6 ms | 58961.3 ms | 4591.2 ms | 31998.4 ms |
| Etcdctl | Go | 53144.4 ms | 45017.0 ms | 8127.5 ms | 15313.5 ms |
| XGo | Go | 49365.9 ms | 42105.7 ms | 7260.2 ms | 14152.9 ms |
| Aws_restjson | Go | 37561.2 ms | 31756.6 ms | 5804.5 ms | 11441.7 ms |
| K8s_workqueue | Go | 32923.2 ms | 27800.4 ms | 5122.8 ms | 10163.8 ms |
| Uber_zap | Go | 32691.9 ms | 27765.2 ms | 4926.7 ms | 10244.7 ms |
| Gorm_schema | Go | 24365.6 ms | 20751.6 ms | 3614.0 ms | 7593.7 ms |
| Toml | Go | 21487.8 ms | 18036.9 ms | 3450.9 ms | 6713.9 ms |
| Dustin_humanize | Go | 17156.3 ms | 14548.2 ms | 2608.1 ms | 5170.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1670679.8 ms | 894115.8 ms | 8 |
| LLGoNoLTO | 1598428.2 ms | 417664.3 ms | 8 |
| Go | 374580.7 ms | 109535.2 ms | 9 |

Dependency download details are in `download-timings.log`.
