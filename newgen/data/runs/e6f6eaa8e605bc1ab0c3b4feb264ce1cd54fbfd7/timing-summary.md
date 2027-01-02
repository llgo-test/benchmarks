## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 430196.1 ms | 418598.3 ms | 11597.8 ms | 260478.8 ms |
| Etcdctl | LLGoNoLTO | 409706.2 ms | 395866.7 ms | 13839.5 ms | 105658.1 ms |
| XGo | LLGoFullLTO | 313061.5 ms | 304124.9 ms | 8936.6 ms | 180840.7 ms |
| XGo | LLGoNoLTO | 312064.7 ms | 301563.2 ms | 10501.5 ms | 80325.4 ms |
| K8s_workqueue | LLGoFullLTO | 233536.1 ms | 226573.2 ms | 6962.9 ms | 135735.8 ms |
| K8s_workqueue | LLGoNoLTO | 224134.3 ms | 216289.6 ms | 7844.7 ms | 57643.6 ms |
| Aws_restjson | LLGoFullLTO | 210112.8 ms | 203323.9 ms | 6788.9 ms | 117805.4 ms |
| Aws_restjson | LLGoNoLTO | 208558.6 ms | 200536.9 ms | 8021.7 ms | 53829.5 ms |
| Uber_zap | LLGoFullLTO | 194793.8 ms | 188480.0 ms | 6313.8 ms | 109817.0 ms |
| Uber_zap | LLGoNoLTO | 191997.9 ms | 184856.8 ms | 7141.1 ms | 49299.1 ms |
| IXGo | Go | 157958.6 ms | 137820.9 ms | 20137.8 ms | 42316.4 ms |
| Gorm_schema | LLGoFullLTO | 157145.6 ms | 152343.2 ms | 4802.4 ms | 93858.8 ms |
| Gorm_schema | LLGoNoLTO | 152843.2 ms | 147038.8 ms | 5804.4 ms | 39309.8 ms |
| Toml | LLGoNoLTO | 110704.9 ms | 106093.3 ms | 4611.7 ms | 28513.6 ms |
| Toml | LLGoFullLTO | 108342.9 ms | 104522.4 ms | 3820.5 ms | 60741.3 ms |
| Etcdctl | Go | 79666.2 ms | 70203.2 ms | 9463.0 ms | 22569.2 ms |
| Dustin_humanize | LLGoNoLTO | 77259.3 ms | 73567.5 ms | 3691.8 ms | 19971.7 ms |
| Dustin_humanize | LLGoFullLTO | 73932.9 ms | 70845.8 ms | 3087.1 ms | 39673.7 ms |
| XGo | Go | 73885.4 ms | 65248.5 ms | 8636.9 ms | 20864.9 ms |
| Aws_restjson | Go | 57490.9 ms | 50498.4 ms | 6992.5 ms | 17254.8 ms |
| K8s_workqueue | Go | 52547.7 ms | 46129.3 ms | 6418.4 ms | 15995.4 ms |
| Uber_zap | Go | 51455.0 ms | 45439.9 ms | 6015.1 ms | 15839.3 ms |
| Gorm_schema | Go | 35310.4 ms | 31232.7 ms | 4077.7 ms | 10654.3 ms |
| Toml | Go | 32402.5 ms | 28461.8 ms | 3940.7 ms | 9761.5 ms |
| Dustin_humanize | Go | 26337.1 ms | 23299.2 ms | 3037.9 ms | 7819.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1721121.8 ms | 998951.3 ms | 8 |
| LLGoNoLTO | 1687269.2 ms | 434550.8 ms | 8 |
| Go | 567053.8 ms | 163075.0 ms | 9 |

Dependency download details are in `download-timings.log`.
