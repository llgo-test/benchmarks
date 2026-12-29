## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 451450.8 ms | 427852.7 ms | 23598.0 ms | 248086.2 ms |
| Etcdctl | LLGoNoLTO | 451066.6 ms | 426821.1 ms | 24245.5 ms | 118074.6 ms |
| XGo | LLGoNoLTO | 361175.9 ms | 342038.9 ms | 19137.0 ms | 94111.0 ms |
| XGo | LLGoFullLTO | 356790.9 ms | 337404.6 ms | 19386.3 ms | 188533.6 ms |
| K8s_workqueue | LLGoNoLTO | 270199.2 ms | 256136.0 ms | 14063.2 ms | 70068.6 ms |
| K8s_workqueue | LLGoFullLTO | 266423.3 ms | 252289.0 ms | 14134.3 ms | 143602.7 ms |
| Aws_restjson | LLGoNoLTO | 233686.9 ms | 220451.9 ms | 13235.0 ms | 60792.4 ms |
| Uber_zap | LLGoNoLTO | 227451.7 ms | 214918.6 ms | 12533.1 ms | 59477.3 ms |
| Aws_restjson | LLGoFullLTO | 224615.0 ms | 210913.0 ms | 13702.0 ms | 115974.7 ms |
| Uber_zap | LLGoFullLTO | 221512.9 ms | 208969.1 ms | 12543.8 ms | 116729.6 ms |
| Gorm_schema | LLGoNoLTO | 178384.8 ms | 168342.7 ms | 10042.1 ms | 46318.6 ms |
| Gorm_schema | LLGoFullLTO | 170903.8 ms | 160676.2 ms | 10227.5 ms | 91695.0 ms |
| IXGo | Go | 126237.6 ms | 104655.5 ms | 21582.1 ms | 33920.2 ms |
| Toml | LLGoNoLTO | 120773.8 ms | 113774.1 ms | 6999.8 ms | 31428.5 ms |
| Toml | LLGoFullLTO | 115231.5 ms | 108015.2 ms | 7216.3 ms | 59620.0 ms |
| Dustin_humanize | LLGoNoLTO | 81953.4 ms | 76322.6 ms | 5630.8 ms | 21491.5 ms |
| Dustin_humanize | LLGoFullLTO | 74986.4 ms | 69585.0 ms | 5401.5 ms | 37004.1 ms |
| Etcdctl | Go | 63168.4 ms | 53181.0 ms | 9987.4 ms | 18011.1 ms |
| XGo | Go | 57626.4 ms | 48741.1 ms | 8885.4 ms | 16489.6 ms |
| Aws_restjson | Go | 44368.1 ms | 37207.9 ms | 7160.3 ms | 13424.2 ms |
| K8s_workqueue | Go | 40411.8 ms | 33837.1 ms | 6574.6 ms | 12808.8 ms |
| Uber_zap | Go | 40304.3 ms | 33924.4 ms | 6379.9 ms | 12552.8 ms |
| Gorm_schema | Go | 27112.5 ms | 22982.0 ms | 4130.5 ms | 8233.1 ms |
| Toml | Go | 25320.8 ms | 21097.6 ms | 4223.2 ms | 7774.7 ms |
| Dustin_humanize | Go | 20836.2 ms | 17538.4 ms | 3297.8 ms | 6223.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1924692.3 ms | 501762.4 ms | 8 |
| LLGoFullLTO | 1881914.7 ms | 1001245.9 ms | 8 |
| Go | 445386.2 ms | 129438.0 ms | 9 |

Dependency download details are in `download-timings.log`.
