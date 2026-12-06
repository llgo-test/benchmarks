## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 728070.2 ms | 710512.2 ms | 17558.1 ms | 475844.7 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 719990.5 ms | 701629.4 ms | 18361.1 ms | 462014.7 ms |
| IXGo | LLGoFullLTOGlobalDCE | 714554.2 ms | 696896.4 ms | 17657.7 ms | 466300.7 ms |
| IXGo | LLGoDeadcodeDrop | 447306.8 ms | 428367.2 ms | 18939.5 ms | 142553.7 ms |
| IXGo | LLGoNoLTO | 398710.6 ms | 383391.9 ms | 15318.7 ms | 123463.0 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 346306.7 ms | 338683.5 ms | 7623.1 ms | 255038.2 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 345677.9 ms | 337939.9 ms | 7738.0 ms | 255960.9 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 342180.6 ms | 334718.8 ms | 7461.9 ms | 252107.0 ms |
| XGo | LLGoFullLTONoGlobalDCE | 255504.4 ms | 250209.9 ms | 5294.5 ms | 204873.9 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 250694.3 ms | 246168.6 ms | 4525.7 ms | 168800.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 224726.4 ms | 219703.7 ms | 5022.7 ms | 173794.5 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 221969.7 ms | 217020.5 ms | 4949.2 ms | 171225.4 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 220149.4 ms | 215882.0 ms | 4267.4 ms | 140867.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 214976.7 ms | 210794.5 ms | 4182.2 ms | 137648.5 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 205388.7 ms | 201383.2 ms | 4005.5 ms | 145957.4 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 194979.0 ms | 191085.6 ms | 3893.4 ms | 138973.6 ms |
| Aws_restjson | LLGoDeadcodeDrop | 192615.9 ms | 188431.5 ms | 4184.4 ms | 62240.6 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 191806.6 ms | 188015.0 ms | 3791.6 ms | 137553.5 ms |
| Aws_restjson | LLGoNoLTO | 188812.7 ms | 184969.8 ms | 3842.9 ms | 59396.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 184441.5 ms | 180737.2 ms | 3704.4 ms | 125208.8 ms |
| Etcdctl | LLGoNoLTO | 184233.8 ms | 177975.3 ms | 6258.5 ms | 63009.6 ms |
| Etcdctl | LLGoDeadcodeDrop | 183964.5 ms | 177179.2 ms | 6785.3 ms | 64338.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 183956.7 ms | 180361.2 ms | 3595.5 ms | 124039.7 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 163175.3 ms | 159657.9 ms | 3517.4 ms | 108568.6 ms |
| Uber_zap | LLGoDeadcodeDrop | 158771.8 ms | 155345.3 ms | 3426.5 ms | 52738.1 ms |
| Uber_zap | LLGoNoLTO | 157400.3 ms | 154073.9 ms | 3326.4 ms | 50784.4 ms |
| K8s_workqueue | LLGoNoLTO | 151957.8 ms | 148594.5 ms | 3363.3 ms | 49140.0 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 150162.1 ms | 146643.0 ms | 3519.0 ms | 50526.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 115878.9 ms | 113207.1 ms | 2671.8 ms | 81748.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 115414.9 ms | 112847.3 ms | 2567.6 ms | 80942.4 ms |
| Toml | LLGoFullLTONoGlobalDCE | 108417.3 ms | 105976.8 ms | 2440.5 ms | 76073.9 ms |
| XGo | LLGoNoLTO | 103458.2 ms | 99441.3 ms | 4016.9 ms | 38415.8 ms |
| XGo | LLGoDeadcodeDrop | 102652.8 ms | 97991.9 ms | 4660.9 ms | 38192.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 97793.8 ms | 95236.0 ms | 2557.9 ms | 62687.9 ms |
| Toml | LLGoFullLTOGlobalDCE | 96664.1 ms | 94243.6 ms | 2420.5 ms | 63544.9 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 96619.5 ms | 94204.8 ms | 2414.7 ms | 63384.1 ms |
| Gorm_schema | LLGoDeadcodeDrop | 86262.8 ms | 83810.8 ms | 2452.0 ms | 30707.0 ms |
| Gorm_schema | LLGoNoLTO | 85069.6 ms | 82851.8 ms | 2217.9 ms | 29808.5 ms |
| Toml | LLGoDeadcodeDrop | 79030.5 ms | 77022.8 ms | 2007.7 ms | 27891.6 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 78514.4 ms | 76656.4 ms | 1858.0 ms | 57071.6 ms |
| Toml | LLGoNoLTO | 77871.9 ms | 75876.4 ms | 1995.5 ms | 27382.9 ms |
| IXGo | Go | 64774.6 ms | 56573.4 ms | 8201.2 ms | 17741.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 64113.6 ms | 62461.6 ms | 1652.0 ms | 42066.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 60797.8 ms | 59227.6 ms | 1570.2 ms | 40058.9 ms |
| Dustin_humanize | LLGoNoLTO | 58584.0 ms | 56968.1 ms | 1615.9 ms | 22424.4 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 55422.9 ms | 53889.4 ms | 1533.5 ms | 21161.2 ms |
| Etcdctl | Go | 26001.2 ms | 22923.4 ms | 3077.8 ms | 7893.3 ms |
| XGo | Go | 14928.4 ms | 13102.9 ms | 1825.6 ms | 4658.7 ms |
| Aws_restjson | Go | 6721.2 ms | 5742.0 ms | 979.2 ms | 3097.9 ms |
| Gorm_schema | Go | 4543.8 ms | 3960.4 ms | 583.4 ms | 1765.4 ms |
| Uber_zap | Go | 4309.8 ms | 3765.0 ms | 544.7 ms | 1741.9 ms |
| K8s_workqueue | Go | 3660.7 ms | 3113.2 ms | 547.5 ms | 1294.5 ms |
| Toml | Go | 1642.5 ms | 1404.2 ms | 238.2 ms | 778.7 ms |
| Dustin_humanize | Go | 637.3 ms | 511.9 ms | 125.5 ms | 308.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2271873.0 ms | 1590054.4 ms | 9 |
| LLGoFullLTOGlobalDCE | 2148735.2 ms | 1478579.5 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2122155.0 ms | 1443722.8 ms | 9 |
| LLGoDeadcodeDrop | 1456190.1 ms | 490349.1 ms | 9 |
| LLGoNoLTO | 1406098.8 ms | 463825.2 ms | 9 |
| Go | 127219.6 ms | 39280.3 ms | 9 |

Dependency download details are in `download-timings.log`.
