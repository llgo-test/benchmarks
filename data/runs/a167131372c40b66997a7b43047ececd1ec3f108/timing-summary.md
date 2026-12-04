## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTONoGlobalDCE | 438950.7 ms | 426027.8 ms | 12922.9 ms | 313975.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 436100.3 ms | 423636.9 ms | 12463.4 ms | 309169.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 434900.6 ms | 422262.9 ms | 12637.6 ms | 307774.0 ms |
| XGo | LLGoFullLTONoGlobalDCE | 317000.1 ms | 308262.7 ms | 8737.4 ms | 246357.1 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 311081.6 ms | 303887.4 ms | 7194.2 ms | 204614.2 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 283056.2 ms | 274685.4 ms | 8370.8 ms | 210687.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 281509.6 ms | 274427.4 ms | 7082.2 ms | 174444.9 ms |
| XGo | LLGoFullLTOGlobalDCE | 280934.3 ms | 272711.1 ms | 8223.2 ms | 208871.4 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 278998.1 ms | 272095.1 ms | 6903.0 ms | 173396.8 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 265374.5 ms | 259065.4 ms | 6309.1 ms | 180091.0 ms |
| Aws_restjson | LLGoDeadcodeDrop | 263285.6 ms | 256076.2 ms | 7209.4 ms | 84424.2 ms |
| Aws_restjson | LLGoNoLTO | 261430.7 ms | 255126.8 ms | 6304.0 ms | 81751.3 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 252771.1 ms | 246676.8 ms | 6094.3 ms | 173276.5 ms |
| Etcdctl | LLGoDeadcodeDrop | 252388.8 ms | 240960.9 ms | 11427.9 ms | 86638.4 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 252223.0 ms | 246050.4 ms | 6172.6 ms | 171954.4 ms |
| Etcdctl | LLGoNoLTO | 250328.6 ms | 239938.9 ms | 10389.7 ms | 85762.9 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 243857.2 ms | 237686.3 ms | 6170.9 ms | 158451.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 239550.1 ms | 233440.3 ms | 6109.9 ms | 153673.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 218887.5 ms | 213207.6 ms | 5679.9 ms | 138789.3 ms |
| Uber_zap | LLGoNoLTO | 218358.4 ms | 213114.7 ms | 5243.6 ms | 70094.5 ms |
| Uber_zap | LLGoDeadcodeDrop | 216751.2 ms | 211017.4 ms | 5733.8 ms | 70523.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 208575.3 ms | 202773.5 ms | 5801.8 ms | 68368.2 ms |
| K8s_workqueue | LLGoNoLTO | 207712.9 ms | 202005.5 ms | 5707.4 ms | 66603.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 156353.3 ms | 152070.6 ms | 4282.6 ms | 104546.6 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 154479.4 ms | 150409.6 ms | 4069.8 ms | 104381.0 ms |
| XGo | LLGoNoLTO | 143405.2 ms | 136567.3 ms | 6837.9 ms | 52259.1 ms |
| XGo | LLGoDeadcodeDrop | 142946.5 ms | 135209.1 ms | 7737.5 ms | 51446.5 ms |
| Toml | LLGoFullLTONoGlobalDCE | 142792.0 ms | 138924.0 ms | 3867.9 ms | 95005.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 130193.4 ms | 126296.4 ms | 3897.0 ms | 79385.0 ms |
| Toml | LLGoFullLTOGlobalDCE | 128582.5 ms | 124607.6 ms | 3974.9 ms | 79769.8 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 126291.1 ms | 122602.6 ms | 3688.5 ms | 78315.6 ms |
| Gorm_schema | LLGoDeadcodeDrop | 123584.8 ms | 119556.7 ms | 4028.1 ms | 43304.9 ms |
| Gorm_schema | LLGoNoLTO | 120551.7 ms | 116992.6 ms | 3559.1 ms | 41586.7 ms |
| Toml | LLGoDeadcodeDrop | 114634.3 ms | 111133.2 ms | 3501.1 ms | 39425.7 ms |
| Toml | LLGoNoLTO | 112918.1 ms | 109587.7 ms | 3330.4 ms | 38671.1 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 101747.1 ms | 98872.5 ms | 2874.6 ms | 70992.7 ms |
| IXGo | Go | 97282.7 ms | 81974.9 ms | 15307.8 ms | 27599.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 83469.3 ms | 80806.7 ms | 2662.6 ms | 52233.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 83073.7 ms | 80506.7 ms | 2567.0 ms | 52039.1 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 79660.8 ms | 77087.2 ms | 2573.5 ms | 30044.8 ms |
| Dustin_humanize | LLGoNoLTO | 77492.5 ms | 75318.7 ms | 2173.9 ms | 28835.0 ms |
| Etcdctl | Go | 37923.1 ms | 32308.4 ms | 5614.7 ms | 11755.4 ms |
| XGo | Go | 21738.1 ms | 18635.9 ms | 3102.2 ms | 6339.9 ms |
| Aws_restjson | Go | 9094.0 ms | 7507.1 ms | 1586.9 ms | 3707.4 ms |
| Gorm_schema | Go | 6572.3 ms | 5654.7 ms | 917.6 ms | 2561.5 ms |
| Uber_zap | Go | 5978.1 ms | 5058.5 ms | 919.6 ms | 2401.6 ms |
| K8s_workqueue | Go | 5299.8 ms | 4402.8 ms | 896.9 ms | 1916.5 ms |
| Toml | Go | 2279.4 ms | 1892.8 ms | 386.6 ms | 1086.2 ms |
| Dustin_humanize | Go | 931.6 ms | 696.2 ms | 235.4 ms | 456.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1984196.5 ms | 1388692.8 ms | 8 |
| LLGoFullLTOGlobalDCE | 1858922.5 ms | 1256803.1 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1799057.6 ms | 1196698.9 ms | 8 |
| LLGoDeadcodeDrop | 1401827.2 ms | 474175.9 ms | 8 |
| LLGoNoLTO | 1392198.2 ms | 465563.9 ms | 8 |
| Go | 187098.9 ms | 57824.4 ms | 9 |

Dependency download details are in `download-timings.log`.
