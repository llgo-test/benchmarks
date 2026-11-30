## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 450675.3 ms | 438036.2 ms | 12639.0 ms | 319450.1 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 445963.8 ms | 432633.2 ms | 13330.7 ms | 319064.9 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 438938.6 ms | 426580.5 ms | 12358.1 ms | 311796.4 ms |
| XGo | LLGoFullLTONoGlobalDCE | 321043.7 ms | 312160.9 ms | 8882.7 ms | 250345.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 318807.7 ms | 311433.8 ms | 7373.9 ms | 210863.5 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 299342.5 ms | 290774.5 ms | 8567.9 ms | 225965.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 295075.5 ms | 287976.4 ms | 7099.1 ms | 180636.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 288280.0 ms | 281048.7 ms | 7231.3 ms | 177949.0 ms |
| XGo | LLGoFullLTOGlobalDCE | 288008.6 ms | 279686.8 ms | 8321.8 ms | 214722.1 ms |
| Aws_restjson | LLGoDeadcodeDrop | 279700.5 ms | 272472.4 ms | 7228.1 ms | 89393.7 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 270845.2 ms | 264783.9 ms | 6061.3 ms | 186642.1 ms |
| Etcdctl | LLGoDeadcodeDrop | 269173.2 ms | 257135.5 ms | 12037.8 ms | 92559.3 ms |
| Aws_restjson | LLGoNoLTO | 262197.1 ms | 255869.7 ms | 6327.4 ms | 82195.0 ms |
| Etcdctl | LLGoNoLTO | 260473.9 ms | 249987.4 ms | 10486.5 ms | 88586.6 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 258830.0 ms | 252791.9 ms | 6038.2 ms | 177440.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 256504.6 ms | 250391.8 ms | 6112.8 ms | 167621.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 253444.4 ms | 247482.2 ms | 5962.3 ms | 172476.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 239305.9 ms | 233388.3 ms | 5917.7 ms | 154394.2 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 225137.5 ms | 219271.7 ms | 5865.8 ms | 142350.3 ms |
| Uber_zap | LLGoDeadcodeDrop | 224028.9 ms | 218113.5 ms | 5915.4 ms | 72950.0 ms |
| Uber_zap | LLGoNoLTO | 221020.6 ms | 215577.4 ms | 5443.2 ms | 70586.6 ms |
| K8s_workqueue | LLGoNoLTO | 209408.2 ms | 204208.2 ms | 5199.9 ms | 66769.6 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 209055.4 ms | 203155.6 ms | 5899.7 ms | 68380.1 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 159660.0 ms | 155442.3 ms | 4217.8 ms | 108114.9 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 156555.5 ms | 152295.4 ms | 4260.1 ms | 104648.4 ms |
| Toml | LLGoFullLTONoGlobalDCE | 145108.6 ms | 141075.2 ms | 4033.3 ms | 97011.8 ms |
| XGo | LLGoNoLTO | 144447.6 ms | 137467.5 ms | 6980.2 ms | 52659.3 ms |
| XGo | LLGoDeadcodeDrop | 144265.5 ms | 136336.9 ms | 7928.6 ms | 51924.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 133195.2 ms | 129142.3 ms | 4052.9 ms | 81294.9 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 128654.6 ms | 124909.3 ms | 3745.3 ms | 79727.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 128159.8 ms | 124313.0 ms | 3846.7 ms | 79570.1 ms |
| Gorm_schema | LLGoDeadcodeDrop | 123775.0 ms | 119799.0 ms | 3976.0 ms | 43198.5 ms |
| Gorm_schema | LLGoNoLTO | 121649.4 ms | 117956.3 ms | 3693.1 ms | 41924.1 ms |
| Toml | LLGoDeadcodeDrop | 115910.1 ms | 112479.6 ms | 3430.5 ms | 39931.2 ms |
| Toml | LLGoNoLTO | 114390.1 ms | 111201.8 ms | 3188.3 ms | 39121.1 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 104016.8 ms | 101179.3 ms | 2837.5 ms | 72851.7 ms |
| IXGo | Go | 96565.2 ms | 81579.7 ms | 14985.5 ms | 26326.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 84967.1 ms | 82434.7 ms | 2532.4 ms | 53349.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 84845.0 ms | 82244.3 ms | 2600.7 ms | 53400.6 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 80235.9 ms | 77594.9 ms | 2641.0 ms | 30093.0 ms |
| Dustin_humanize | LLGoNoLTO | 79522.4 ms | 77249.7 ms | 2272.6 ms | 29446.2 ms |
| Etcdctl | Go | 38221.3 ms | 32840.2 ms | 5381.1 ms | 11740.5 ms |
| XGo | Go | 21824.3 ms | 18667.2 ms | 3157.1 ms | 6474.4 ms |
| Aws_restjson | Go | 9365.2 ms | 7779.2 ms | 1586.0 ms | 3863.5 ms |
| Gorm_schema | Go | 6588.7 ms | 5589.8 ms | 998.9 ms | 2562.7 ms |
| Uber_zap | Go | 6051.6 ms | 5082.0 ms | 969.6 ms | 2491.9 ms |
| K8s_workqueue | Go | 5355.1 ms | 4483.8 ms | 871.3 ms | 1930.2 ms |
| Toml | Go | 2236.8 ms | 1817.5 ms | 419.3 ms | 1045.5 ms |
| Dustin_humanize | Go | 911.8 ms | 703.6 ms | 208.2 ms | 441.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2024275.8 ms | 1422334.4 ms | 8 |
| LLGoFullLTOGlobalDCE | 1894858.6 ms | 1282133.0 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1856231.4 ms | 1237219.7 ms | 8 |
| LLGoDeadcodeDrop | 1446144.5 ms | 488430.2 ms | 8 |
| LLGoNoLTO | 1413109.2 ms | 471288.5 ms | 8 |
| Go | 187120.0 ms | 56876.5 ms | 9 |

Dependency download details are in `download-timings.log`.
