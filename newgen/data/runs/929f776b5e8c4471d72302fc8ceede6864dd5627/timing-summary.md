## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 352839.9 ms | 340779.6 ms | 12060.4 ms | 91056.8 ms |
| Etcdctl | LLGoFullLTO | 344371.3 ms | 332232.7 ms | 12138.6 ms | 200072.7 ms |
| XGo | LLGoFullLTO | 282089.9 ms | 272024.0 ms | 10065.9 ms | 155809.6 ms |
| XGo | LLGoNoLTO | 269946.0 ms | 260156.4 ms | 9789.7 ms | 69795.9 ms |
| K8s_workqueue | LLGoFullLTO | 198309.2 ms | 191185.8 ms | 7123.4 ms | 112361.4 ms |
| K8s_workqueue | LLGoNoLTO | 197072.3 ms | 190010.8 ms | 7061.5 ms | 50473.1 ms |
| Uber_zap | LLGoNoLTO | 181736.9 ms | 174873.6 ms | 6863.4 ms | 46608.5 ms |
| Aws_restjson | LLGoFullLTO | 180518.6 ms | 173089.7 ms | 7428.9 ms | 99355.9 ms |
| Aws_restjson | LLGoNoLTO | 178371.4 ms | 170944.2 ms | 7427.2 ms | 45939.0 ms |
| Uber_zap | LLGoFullLTO | 177642.8 ms | 170779.8 ms | 6863.1 ms | 97200.7 ms |
| Gorm_schema | LLGoNoLTO | 132915.3 ms | 127886.7 ms | 5028.6 ms | 34125.5 ms |
| IXGo | Go | 128805.9 ms | 106927.6 ms | 21878.3 ms | 34679.9 ms |
| Gorm_schema | LLGoFullLTO | 128506.6 ms | 123340.7 ms | 5166.0 ms | 72906.3 ms |
| Toml | LLGoFullLTO | 95175.8 ms | 90940.8 ms | 4235.0 ms | 52200.3 ms |
| Toml | LLGoNoLTO | 94951.6 ms | 90859.4 ms | 4092.3 ms | 24532.8 ms |
| Dustin_humanize | LLGoNoLTO | 64168.2 ms | 60930.0 ms | 3238.2 ms | 16595.3 ms |
| Etcdctl | Go | 63104.1 ms | 53203.9 ms | 9900.3 ms | 17949.9 ms |
| Dustin_humanize | LLGoFullLTO | 61217.9 ms | 57979.9 ms | 3238.1 ms | 31225.0 ms |
| XGo | Go | 57716.4 ms | 48688.2 ms | 9028.2 ms | 16452.1 ms |
| Aws_restjson | Go | 44331.8 ms | 37221.2 ms | 7110.6 ms | 13441.3 ms |
| Uber_zap | Go | 40840.5 ms | 34420.9 ms | 6419.6 ms | 12870.4 ms |
| K8s_workqueue | Go | 40777.0 ms | 34149.8 ms | 6627.1 ms | 12768.4 ms |
| Gorm_schema | Go | 27007.9 ms | 22859.6 ms | 4148.2 ms | 8252.3 ms |
| Toml | Go | 25327.4 ms | 21123.5 ms | 4203.9 ms | 7779.8 ms |
| Dustin_humanize | Go | 21851.6 ms | 18511.6 ms | 3340.0 ms | 6582.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1472001.8 ms | 379126.9 ms | 8 |
| LLGoFullLTO | 1467832.2 ms | 821131.9 ms | 8 |
| Go | 449762.7 ms | 130776.7 ms | 9 |

Dependency download details are in `download-timings.log`.
