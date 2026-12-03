## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 417363.8 ms | 405203.5 ms | 12160.3 ms | 295855.9 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 416446.5 ms | 404171.4 ms | 12275.1 ms | 298236.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 415069.0 ms | 403019.7 ms | 12049.3 ms | 294191.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 304782.5 ms | 296508.3 ms | 8274.3 ms | 236470.2 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 294639.8 ms | 287786.4 ms | 6853.4 ms | 194951.3 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 269846.1 ms | 261669.6 ms | 8176.5 ms | 200534.7 ms |
| XGo | LLGoFullLTOGlobalDCE | 269498.3 ms | 261567.6 ms | 7930.8 ms | 200401.4 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 267655.7 ms | 260886.5 ms | 6769.3 ms | 165424.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 267626.8 ms | 261090.0 ms | 6536.8 ms | 167339.0 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 252124.6 ms | 246145.4 ms | 5979.3 ms | 170832.2 ms |
| Aws_restjson | LLGoDeadcodeDrop | 248253.2 ms | 241887.1 ms | 6366.2 ms | 79050.8 ms |
| Aws_restjson | LLGoNoLTO | 248220.9 ms | 241931.1 ms | 6289.9 ms | 78279.7 ms |
| Etcdctl | LLGoDeadcodeDrop | 243793.0 ms | 232697.3 ms | 11095.8 ms | 84536.6 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 242393.9 ms | 236626.0 ms | 5767.9 ms | 164944.9 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 241819.7 ms | 236119.6 ms | 5700.2 ms | 163637.3 ms |
| Etcdctl | LLGoNoLTO | 241052.8 ms | 231228.7 ms | 9824.0 ms | 82472.0 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 232225.9 ms | 226540.7 ms | 5685.3 ms | 150612.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 228017.4 ms | 222378.4 ms | 5639.0 ms | 146167.6 ms |
| Uber_zap | LLGoNoLTO | 211235.5 ms | 206219.2 ms | 5016.4 ms | 67310.8 ms |
| Uber_zap | LLGoDeadcodeDrop | 210887.2 ms | 205478.2 ms | 5409.0 ms | 68251.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 209274.1 ms | 203740.0 ms | 5534.0 ms | 132142.5 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 201091.4 ms | 195625.2 ms | 5466.2 ms | 65709.8 ms |
| K8s_workqueue | LLGoNoLTO | 200965.4 ms | 196116.7 ms | 4848.7 ms | 64271.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 148566.5 ms | 144682.9 ms | 3883.6 ms | 100162.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 147394.1 ms | 143341.7 ms | 4052.5 ms | 98185.1 ms |
| XGo | LLGoNoLTO | 138372.1 ms | 131919.4 ms | 6452.7 ms | 50612.4 ms |
| XGo | LLGoDeadcodeDrop | 137981.6 ms | 130275.0 ms | 7706.5 ms | 49819.4 ms |
| Toml | LLGoFullLTONoGlobalDCE | 136756.4 ms | 132977.4 ms | 3779.0 ms | 91223.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 125605.5 ms | 121901.9 ms | 3703.5 ms | 76153.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 122647.5 ms | 118961.7 ms | 3685.7 ms | 75591.3 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 122586.1 ms | 118809.6 ms | 3776.6 ms | 75542.0 ms |
| Gorm_schema | LLGoDeadcodeDrop | 118557.6 ms | 114662.6 ms | 3895.0 ms | 41273.3 ms |
| Gorm_schema | LLGoNoLTO | 116944.3 ms | 113518.6 ms | 3425.7 ms | 40279.5 ms |
| Toml | LLGoDeadcodeDrop | 110177.8 ms | 106898.3 ms | 3279.5 ms | 37907.8 ms |
| Toml | LLGoNoLTO | 109813.7 ms | 106746.8 ms | 3066.9 ms | 37470.6 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 97136.8 ms | 94481.4 ms | 2655.4 ms | 67607.9 ms |
| IXGo | Go | 94571.4 ms | 79699.7 ms | 14871.7 ms | 25814.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 79738.0 ms | 77145.1 ms | 2592.9 ms | 49617.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 79348.0 ms | 76965.0 ms | 2383.0 ms | 49568.2 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 75891.8 ms | 73495.0 ms | 2396.8 ms | 28183.3 ms |
| Dustin_humanize | LLGoNoLTO | 75277.8 ms | 73042.2 ms | 2235.7 ms | 27837.3 ms |
| Etcdctl | Go | 36882.5 ms | 31792.3 ms | 5090.2 ms | 11086.5 ms |
| XGo | Go | 21050.8 ms | 18017.9 ms | 3032.9 ms | 6189.3 ms |
| Aws_restjson | Go | 8687.5 ms | 7192.5 ms | 1495.0 ms | 3547.1 ms |
| Gorm_schema | Go | 6380.4 ms | 5403.1 ms | 977.3 ms | 2486.9 ms |
| Uber_zap | Go | 5813.6 ms | 4926.0 ms | 887.6 ms | 2426.0 ms |
| K8s_workqueue | Go | 5178.1 ms | 4336.8 ms | 841.2 ms | 1834.4 ms |
| Toml | Go | 2259.0 ms | 1857.7 ms | 401.2 ms | 1145.7 ms |
| Dustin_humanize | Go | 884.9 ms | 676.6 ms | 208.3 ms | 425.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1892847.1 ms | 1324428.3 ms | 8 |
| LLGoFullLTOGlobalDCE | 1775629.3 ms | 1199526.5 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1720086.6 ms | 1141438.6 ms | 8 |
| LLGoDeadcodeDrop | 1346633.6 ms | 454732.4 ms | 8 |
| LLGoNoLTO | 1341882.5 ms | 448533.7 ms | 8 |
| Go | 181708.3 ms | 54955.9 ms | 9 |

Dependency download details are in `download-timings.log`.
