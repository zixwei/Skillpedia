# 地理与输出质量（Skill 1.48.0 / 算法 0.38.0）

执行前按问题选检查，不把全部昂贵试验设为每次运行的前置条件。具体实现、受控证据和本轮验收范围及边界见 [physical-validation.md](physical-validation.md)。

## 四类结论分别写

| 层面 | 需要回答 | 证据入口 |
|---|---|---|
| 数值与文件 | 是否可读、有限、无环、不上坡，水量与哈希是否一致 | `verify_outputs.py`、`climate_check.json`、`manifest.json.hydrology`、`validation_check.json` |
| 地理与气候 | 地形、能量、水分和流域能否相互解释，是否缺关键过程 | 气候四联图、球面面积统计、迎背风对照、流域横纵剖面、储量变化 |
| 制图 | 河线是否连续、交汇与穿湖关系是否清楚，色彩和比例尺是否误导 | `river_display.json`、主干报告、终态专题图 |
| 浏览器与交付 | 投影、图层、拖动缩放、极区、接缝和离线加载是否可用 | `projection_check.json` 与实际浏览器结果 |

小实验通过不替代正式地图验收；正式地图通过也不自动代表其他种子或浏览器通过。分类可复算、预算闭合、年度循环状态与观测校准四者分开。

## 整体评审与优化顺序

用户要求整个 skill 或整张世界优化时，先覆盖以下方面，再选择有证据的改动。读取已有终态、实际默认图层和报告即可开始；不要为列问题先生成新世界。按当前配置判断模块是否启用，缺某类结构可能来自成因、尺度、显示筛选或明确未启用，不能先以数量不足认定错误。

| 方面 | 先区分的问题 | 证据与后续入口 |
|---|---|---|
| 海陆、岛屿与海底 | 物理海陆拓扑、细海峡/岛屿解析、矢量边缘和艺术配准分别是否成立 | `outline_report.json`、`manifest`、海岸/岛屿报告；[地理过程](geography-processes.md)、[海岸重建](coast-reconstruction.md) |
| 山脉、高原、丘陵、平原与盆地 | 高程、区域起伏、坡度和构造支持能否解释结构；区分高而平与低而崎岖，避免仅凭颜色判断 | 原生高程、同尺度剖面、地壳/地貌账本；[高原](plateau-dynamics.md)、[地理过程](geography-processes.md) |
| 气候、植被与冰雪 | 月/年、初稿/终态、温度/水量/色块是否被混读；纬带、迎背风和储量变化是否合理 | `climate_monthly.npz`、`climate_check.json`、分类图；[气候分类](climate-zones.md)、[水汽反馈](surface-water-coupling.md) |
| 河流、湖泊与河口 | 接收网、地形路径、湖预算、显示中心线与实际笔触是否分别正确 | `manifest.hydrology`、receiver/flow、河湖显示报告、同地点两岸；[矢量显示](vector-display.md) |
| 洋流与海温 | 当前字段是否接入两投影、方向与温度异常语义是否准确，显示与求解结论是否混淆 | `manifest.ocean`、`ocean_display_check.json`；[地理过程](geography-processes.md) |
| 自然制图与终态艺术 | 局部好看是否掩盖全图色带、假山脊、断线、接缝；艺术是否绑定当前世界 | 自然/艺术同坐标、同倍率和全图对照；[艺术分诊](art-triage.md)、[艺术验收](art-and-globe.md) |
| 运行、网页与交付 | 恢复是否重复工作，报告是否过期，图层是否可用，离线包能否自证 | 实际 CLI、缓存、浏览器报告与归档文件；[运行指南](running.md) |

先处理错误结果、假通过和数据丢失风险，再处理可见缺陷与重复耗时，最后考虑新增物理过程。对每项写明当前证据、影响、最小候选和停止条件；已知限制未变化时不反复启动同一种失败试验。优先复用已冻结世界与代表性地点，只在改变物理或需要跨种子结论时扩展重算。程序小测试、地理解释和实际目视结论各自保留，不合成一个无条件“通过”。

## `verify_outputs.py` 报告的机器可读字段

`--json-out` 写出 `verify()` 的结果，并附加 `report_schema`（当前 `worldbuilding-verification-1`）与 `summary`。
`--stage geography` 用于艺术制作前的地理验收，允许有效且绑定当前世界的待回传交接包；`--stage final` 是默认交付门禁，要求已合成的同源艺术图。两者都执行数值、地理、水文与投影检查；缺失或损坏的艺术状态仍失败。
相对旧版的**变化**只有一处是破坏性的：`warnings` 由裸字符串改为结构化记录；`checks`、`passed` 语义未变，
`browser_qa`、`report_schema`、`summary` 均为新增。

| 字段 | 含义 |
|---|---|
| `stage`、`summary.stage` | 本次验收口径：`geography` 或 `final`；地理阶段通过不等于最终交付完成 |
| `browser_qa.status` | `passed`（当前网页 SHA 的 full 与 auxiliary 均通过；存在 viewer.html 时还需其 delivery 检查及对应哈希通过，分别取最新记录）／`available`（preflight 只证明浏览器与 Playwright 可驱动）／`unavailable`（preflight 环境不能执行）／`not_recorded`（没有可用记录） |
| `browser_qa.detail`、`probed_at`、`scopes`、`missing_scopes` | 说明、探测时间和各范围结果；只有 quick/auxiliary 等部分覆盖时为 available，并明确列出缺失范围 |
| `browser_qa.evidence_portable`、`evidence_source` | 是否已在世界内归档可迁移的报告与截图；原路径可读也不等于证据已随包。优先校验便携清单的世界/HTML/报告绑定及 PNG 字节，显式证据损坏不能退回原路径掩盖 |
| `warnings[].code` | 稳定标识（大写下划线）。调用方按 code 判断：措辞可改，code 不可改；未知 code 直接报错，不静默降级 |
| `warnings[].severity` | 封闭词表 `info`／`warning`／`error`。`info` 是模型或机器的既定性质，不影响 `status`；`warning` 表示该 scope 有已知缺口、结果仍可用；`error` 表示该 scope **未能验证**，会列入 `unverified_scopes`，调用方不得当作已检查（它不是失败项——没有可做的检查） |
| `warnings[].scope` | 警告所属对象或阶段：`outline`、`climate`、`climate_stage5`、`hydrology`、`surface_water`、`regional_hydrology`、`browser_qa` 等 |
| `summary.warnings_by_severity`、`summary.warnings_by_scope` | 按严重度与所属范围的计数汇总；`summary.unverified_scopes` 列出 error 级 scope |

severity 与 scope 由 `verify_outputs.WARNING_CATALOG` 按 code 固定，所有警告都经同一个 `make_warning` 构造，
不存在第二条通路。缺少 preflight 记录时 `browser_qa.status=not_recorded`，只算 warning、**不算 failure**：
旧世界不会因此变红。浏览器验收的执行方式见 [running.md](running.md)。

## 按变更选择最小充分验证

| 变更或疑点 | 先做的关联检查 | 何时扩大 |
|---|---|---|
| 入口与来源 | 默认球面入口用 `test_sphere_integration.py`（真的跑 `generate(outline_mode="sphere")`：无 `plateau_*` 字段、陆地不低于基准面、跨度记录、同种子逐位复现、禁用参数附替代方案）；阶段本身用 `test_spherical_lithosphere.py` + `test_sphere_plates.py` | 球面路径改动后**必须**跑端到端那条——阶段测试全过**不代表**接线正确（1.17.0 的两个缺陷都在接缝上）|
| 初始图像轮廓与共同投影（图像路由）| 用 `test_image_outline.py --temp-root D:/worlds --reference-image <你那张原图>`（临时目录须已存在），核验原图 SHA、固定阈值、源组件、一次整体投影与海洋出口；旧几何仅显式选择时用 `test_biscuit_outline.py` | 检查跨分辨率丢失组件；岸线改变后回算地形、气候和河网，数值 seed 不替代新原图 |
| 全球起伏尺度或方向 | `test_terrain_spectrum.py`：球面局部方向、接缝、极区、可复现与未解析频带抑制 | 同种子地形/流域对照，再选少量代表性种子 |
| 距海、海岸热响应或保护距离 | `test_spherical_distances.py`，比较不同纬度和经度平移 | 受影响的海岸地形、月温与分组诊断 |
| 嵌套湖与逐入口水源 | `test_nested_hydrology.py`：未达鞍口、向未满兄弟溢流、父体向第三叶溢流及经正高程外口继续入海；每体E单扣、闭终端净流/毛流分开 | 有部分跨体溢流的流域，再核新全图逐格源重放，不能用全合并场景替代 |
| 等高平地排水 | `test_drainage_flats.py`：出口、双梯度、无环与低平湖区 | 有大量平地的正式流域 |
| 抬升凝结或气候网格 | `test_climate_terrain.py`；必要时复做窄岭宽度/半格相位对照 | 固定海岸/温度/风，比较受影响雨影及总水账 |
| 公转、倾角或温度/PET接线 | `test_orbital_forcing.py` 与 `test_climate_orbit.py` | 若改变实际主流程强迫，再同种子比较月场、分类及产流 |
| 雨雪、土壤或水汽回输 | `test_climate_snow.py`：暖区、季节雪、严寒积累、混合海岸、月年预算 | 同种子气候与河湖全链 |
| 雪与湖面替换 | `test_snow_hydrology.py`：积累/释放/严寒及部分湖面 | 受影响的真实盆地面积、出流与联合预算 |
| 河湖蒸发与大气交换 | `test_surface_water_climate.py`、`test_river_evaporation.py`、`test_surface_water_coupling.py`：有限供水、面积替换、fine乘积重映射、forcing留存、非收敛拒绝 | 固定种子、地形和温度，对照外层残差、沿程供水与降水，再选代表性种子 |
| 分类阈值、区域连通或色板 | `test_climate_zones.py` | 重绘有关专题图与气候球体层 |
| 河线显示 | `test_river_display.py`：相邻不同湿体边保留、同体边隐藏、无ID旧数据回退，核对原 receiver/flow 未被更改 | 受影响河网与浏览器显示，不需无理由重算气候 |
| 仅文档、归档或文字说明 | 技能结构、链接与实际命令核对 | 不重跑物理求解 |

新异常、失败或关联物理参数变化才扩大/重复验证。全套世界自检、全分辨率重跑和多种子回归留给跨模块修改或发布验收；保存命令、源哈希及结果，后续复用可靠证据。

## 水量、时间与收敛

逐格年/月陆柱均核对 `P-ET-R-delta_soil-delta_snow=0`，ET 非负且不超过 PET，SWE 与融雪非负，融雪不超过可用雪水。`rain_mm` 与 `monthly_rain_mm` 是包含降雪的总降水水当量。融雪是内部转移，不能再次加入 P 或整格径流。

大气水账单独核对海洋蒸发、实际干地土壤ET回输、已消费河湖水面E、全部降水及大气储量变化。土壤 `actual_et_mm` 仍是未预乘干地比例的代表性列；实际大气土壤源使用 `soil_actual_recycled_m3`，不能沿用全潜在陆地的旧ET汇总。模型年为 365 天，日历半年为 1–6 与 7–12 月。气候统计可以有未收敛的最后一年储量变化；不能把物理积雪强行清零来通过检查。

查看 `climate_check.json.final` 和 `stage5` 的 `annual_history`、`snow_water_process`、`annual_cycle_not_converged_reasons`、`last_year_budget`。持续严寒 SWE 增长且水账闭合，表示本模型未解析多年冰量平衡：保留 `numerical_annual_cycle_converged=false` 和净积累。它既不自动是数值失败，也不是稳定冰川。NaN、负储量、凭空丢水和排水环路仍是需要定位的错误。

河湖采用保留全潜在陆地雪柱的近似：f为不重叠河湖总水面分数，`L=P-delta_snow`，路由源为 `(1-f)R+fL`。`combined_land_lake_budget` 扣 `(1-f)ET`、`(1-f)delta_soil`、全部 `delta_snow`、河蒸发、湖蒸发与入海量；雪不再乘一次干地比例。实际河湖E按月回输，月河道供水、湖泊蓄泄与湖冰仍未实现。

水文须按`water_body_id`核独立stage和终端，不按潜在`basin_id`强加共同水位。逐外部入口保留接收格/源叶，域内P/E/R保留空间来源；将实际源重放到最终receiver，在各会计hub扣一次本体真实E，核`body_checks`的available与cross_out、闭体净余量和真实入海。`inflow_before_losses_m3s`是毛到水，不能与闭终端的净`flow_m3s`混用。出口可能先到正高程陆格；`geolink=0`不是实际海洋标签。

潜在域内干河段目前河面积/E均为0；不能仅凭跨体receiver正确就宣称全河面蒸发完整。年度湖平衡仍无月蓄水/泄流或填满用时；不同孤立湿区同高本身不是非法供水证据。

外层 `surface_water_coupling` 必须同时满足 `source_mismatch_relative_land_P<=1e-6`、`evaporation_mismatch_relative_actual<=1e-4`、`surface_area_mismatch_relative_actual<=1e-4`。源差以月E绝对差与被替换土壤ET的面积差分别求绝对量后相加，不能用正负抵消。`climate.surface_water_atmosphere` 是大气输入接口报告，`climate.surface_water_coupling` 是外层迭代报告；气候已消费forcing与最终水文实际扣水须分别保存。达到上限却未收敛时保留最后消费值与诊断，修正原因后再验，不把下一轮尚未使用的forcing伪装为当前输入。详见 [surface-water-coupling.md](surface-water-coupling.md)。

月 SWE 是月末状态，不能把 12 个状态相加当年储量。月融雪、产流、ET、PET 和储量变化是月累计或月末减月初；月变化之和才等于年变化。native 月产流不等于已路由月河流量，不能凭其存在就把河段判为常年河。

## 地理与形态检查

按球面格面积统计纬带、迎背风、关键流域和球面距海分组，避免高纬像素数量偏置。全球统计与详细区域报告只提取相关字段，不将大 JSON 全文灌入上下文。地理异常应有位置、尺度和比较基线。

| 现象 | 核对及处理 |
|---|---|
| 纬向一两格尖峰条纹 | 查原始水汽、风换向与凝结中心迁移；宽气候带本可存在，固定网格尖峰需改求解或明确尺度限制，再重绘。 |
| 海岸梳状短河 | 查岸山、总体坡降、分水岭和补充起伏方向；合理平行水系可保留，缺分辨率时局部细化，纯拥挤时按完整小流域筛选。 |
| 临近平行河未合流 | 看横断面和真实分水岭，不仅按距离强制合流。 |
| 窄岭看不出雨影 | 查源地形抬升是否进入粗网格、宽度/网格相位和水汽输送分辨率；子格参数化不能定位格内雨影。 |
| 河线越岭或跨流域 | 回查水面、接收单元及谷地，修数据或保持骨架，曲线美化不能替代地形证据。 |
| 新起伏产生大片填平面 | 查看新旧盆地、保护出口和填方量；当前仍有填洼修整，不能把它称作沉积模拟或已实现切填优化。 |
| 岸边湖点或误连 | 分开检查潜在域与实际水体、入口源叶、真实鞍口路径、各体水位和部分湖面；不要为缩短湖长强制拆湖，也不要只看孤立湿面同高就认定供水错。 |
| 河流纵剖面异常深降 | 确认是否把入海后的海床混入河道高程，单列海洋终点。 |
| 白色区域或积雪量被误读 | 年均温冰冻代理、柯本 ET/EF、季节 SWE、冰川与海冰分别标注，海洋格的潜在陆柱值需遮罩。 |

完整排水路径、显示主干、低流量段与湖内连接分别统计；长度可能重叠，不能无条件相加。`all_mainstem_edges_selected`、`downstream_connections_verified` 应符合选线意图；平滑后的新增交叉应为零。受约束的原骨架回退是有效替代，不冒充新的谷地解析。

第 6–7 步地形变化后回算温度、抬升、气候、产流、分类与河湖，终态图层使用同一份数据。四倍插值剖面与艺术纹理不增加独立 DEM；有界流功率下切仍缺侧蚀、输沙沉积、袭夺及完整地貌演化。

## 气候区与展示

按 [climate-zones.md](climate-zones.md) 验证两阶段月资料、分类复算、区域连通、输入哈希和阈值敏感性。暖冷半年按分类规则定义，不能直接用两个日历半年替代。Am 名称不证明季风动力已经实现。

图册保留八张原图和四张专题图；等待艺术期间提供程序地理草稿，最终网页须包含终态艺术。实际图层清单以 `projection_check.json` 为准，按已声明的功能验收球图与墨卡托。气候层与终态类别母图同源，最近邻纹理及图例需实测。投影与浏览器检查只证明显示环节，不能为地理真实性背书。
