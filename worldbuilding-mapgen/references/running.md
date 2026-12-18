> 图像阶段按 [图片交接](portable-image-handoff.md) 准备、授权和回传；已有来源或终态数据从所需阶段继续。

# 运行与复现（Skill 1.48.0 / 算法 0.38.0）

**默认入口是 `--outline-mode sphere`，而它默认要一张你画的轮廓图**：`--sphere-prior` 的默认值是
`image`，所以常规流程是**先给图**（`--outline-image`）✓ 图在球面路由里是**形状先验**——初始大陆
占据范围，海岸线仍由地壳状态与水量解出 ✓ 省略图片会报错，消息点名两条无图路线 ✗
不要图的球面世界是 `--sphere-prior biscuit` / `nuclei` ✓
**另一条路是 `--outline-mode image`，那里的图就是海岸线**，需显式指定，此时采用
[两阶段轮廓生图流程](image-tectonic-workflow.md)：原轮廓和板块方向生成漂移后轮廓，重划一次板块后生成含岛屿的最终轮廓，再进入数值地形、气候和水系。旧的算法铺岛流程保留作历史复现，不用于新流程。

**`image` 路由**的最终黑白图必须是完整 2:1 等距圆柱投影。调用 `--outline-mode image` 与 `--outline-projection equirectangular`，固定第二次板块划分的 seed，保持 `--drift-coefficient 0`，不传 `--regenerate-boundaries`。该模式直接读取地理位置，`--land-fraction` 不重新匹配面积。最终海底暂用距岸背景深度，不叠加旧板块分区隆起。

```powershell
python -X utf8 -B scripts/run_world.py --outline-mode image --seed 489210684 --outline-image D:/worlds/input/stage3_islands.png --outline-prompt D:/worlds/input/stage3_prompt.txt --outline-projection equirectangular --drift-coefficient 0 --width 1280 --plates 15 --render-width 3200 --out D:/worlds/image-tectonic-world
```

`--outline-projection` 的默认是 `mercator-fit`：一次整体墨卡托尺度拟合加逆墨卡托采样，两条路由都用它读图（原始碎饼干图与历史复现同理）。`equirectangular` 要求精确 2:1 图、采样是恒等的，只在消费图片时才有意义——程序化先验下传它会报错 ✓ 沿用保存数据重绘时，原 manifest 中的物理生成版本及 data_sha256 保持不变，另存 render-provenance.json 记录显示版本。

## 生成两次条件图

可直接把原始碎饼干 PNG 通过 `mercator-fit` 投影成初始轮廓，无需先运行气候和水系；已有世界也可取原始 `land_stage1`。两种入口都导出完整等距圆柱轮廓和方向/汇聚图。下面的第二条命令只在第一张编辑后的轮廓已由人工转发到自选图像模型 保存后执行；脚本本身不调用生图。

```powershell
# New source image: one whole-image Mercator fit before either image edit.
python -X utf8 -B scripts/image_tectonic_guides.py --image D:/worlds/input/crackers.png --image-projection mercator-fit --land-fraction .32 --phase stage1 --seed 489210683 --plates 15 --width 1280 --out D:/worlds/guides-from-raw-source

# Alternative: reuse the already projected original outline of a saved world.
python -X utf8 -B scripts/image_tectonic_guides.py --world D:/worlds/source/world_data.npz --seed 489210683 --plates 15 --width 1280 --out D:/worlds/guides-stage1
python -X utf8 -B scripts/image_tectonic_guides.py --image D:/worlds/input/stage2_drift.png --seed 489210684 --plates 15 --width 1280 --out D:/worlds/guides-stage2
```

每阶段导出纯轮廓、方向图、相对汇聚强度图和参数 JSON。两张条件图只供参考，最终图片不能残留标注或沿整条分区线机械生岛。第二次板块 seed 明确保存，后续整图使用同一 seed、板块数及网格宽度。

## 环境与路径

使用已有 Python 3.10+ 及 `scripts/requirements.txt` 指定依赖，先核对解释器，不自动修改全局环境。CLI 不依赖特定 agent、桌面应用或模型服务；可在具有这些依赖的平台运行，字体和球体浏览器显示需要按环境验收。安装包只提供 `worldbuilding-mapgen/` 文件夹，不自动安装或修改客户端配置。

以下命令在 skill 根目录执行，从其他目录调用时使用 scripts 的实际绝对路径。每次把 `--out` 放到安装目录外、当前已授权的工作盘；示例 D 盘路径可替换为已授权位置。Windows 新任务默认使用已授权 D 盘输出；跨平台替换为已授权输出目录，不要求 C 盘缓存、.codex 或任何桌面应用。原数值命令的路径约束仍保留，交付到其他位置按当前会话授权执行。

使用 `python -X utf8 -B`，避免安装目录字节码；自检依赖 assert，不加 `-O`。中文字体可用 `WORLDBUILDING_FONT` 指向已有字体，读系统字体不代表写入字体目录。

`run_world.py` 在导入绘图/计算依赖前检查输出路径，并默认把 Matplotlib 与 Numba 缓存放在输出目录同级的 `.worldbuilding-cache/`；已有 `MPLCONFIGDIR`、`NUMBA_CACHE_DIR` 显式设置优先。该缓存与世界分离，不进入世界包，也不占用新世界必须为空的目录。需要限制写入范围时，先将这两个变量指向已授权的缓存目录。

```powershell
python -X utf8 -B -c "import sys,numpy,scipy,PIL,matplotlib; print(sys.executable); print(numpy.__version__,scipy.__version__,PIL.__version__,matplotlib.__version__)"
```

验证脚本在开发机与随包两种布局下共用（开发机 `projects/earth-validation/`，包内 `validation/`），它们**不写死开发机路径**：需要技能包位置的脚本经同目录 `_skill_paths.py` 解析，顺序为环境变量 `WORLDBUILDING_SKILL`（同义名 `WORLDBUILDING_MAPGEN_ROOT`，可指向技能根目录或它的 `scripts/`）→ 同级的 `../worldbuilding-mapgen/`（包内布局）→ 逐级向上寻找 `.dsh/skills/worldbuilding-mapgen` 或任何含 `scripts/worldgen.py` 的 `worldbuilding-mapgen`（开发机布局）→ 都失败时报错并列出设置方法（`python validation/_skill_paths.py --json` 打印实际解析结果）。指向验证目录自身产出的相对路径仍按脚本自身 `__file__` 解析。

技能发布版本由 `SKILL.md` 的版本声明维护，核心版本由 `scripts/worldgen.py` 的 `VERSION` 维护，两者独立；显示或工作流发布不要求重写旧世界的物理版本。修改所属版本后，在验证目录运行 `python -X utf8 -B check_version_titles.py --fix` 同步当前文档标题，再不带 `--fix` 检查。检查器只同步声明为当前的标题，历史档案不改写。开发机的验证目录是 `projects/earth-validation/`，解压包中是技能目录旁的 `validation/`；验证命令须从该目录运行，不能假定它位于 skill 内。

## 当前步骤的参数

先用 `knobs.py --plan` 选择路线、先验和输入状态，再读取当前步骤参数。已确认的世界参数直接沿用，只询问尚未决定且本步会消费的项；“全部默认”是合法选择。控制项如路径、恢复和诊断由任务范围决定。详细规则以 [knobs.md](knobs.md) 为准。

## 按路线生成

新目录必须为空。默认数值 seed 为 `928971619`；`--seed` 覆盖，`--roll` 抽样一次。路线和图片角色以 [SKILL.md](../SKILL.md#新世界的入口) 为准：默认 sphere 的先验仍为 image，无图时显式选择 biscuit 或 nuclei。

```powershell
# Picture-free biscuit prior, then spherical geography.
python -X utf8 -B scripts/run_world.py --sphere-prior biscuit --width 1280 --plates 15 --render-width 3200 --out D:/worlds/new-world
# An existing picture supplies initial continental shape, not the final coast.
python -X utf8 -B scripts/run_world.py --outline-image D:/worlds/input/outline.png --out D:/worlds/image-prior-world
# A frozen image-route coast, after the two image-edit stages.
python -X utf8 -B scripts/run_world.py --outline-mode image --seed 489210684 --outline-image D:/worlds/input/stage3_islands.png --outline-projection equirectangular --drift-coefficient 0 --out D:/worlds/image-coast-world
```

图像路线的 seed 必须沿用实际第二次板块划分；示例值不替代既有记录。程序化先验不读图片；image 路线的完整等距圆柱图直接确定海岸，`--land-fraction` 不重调面积。legacy-biscuit 只供历史复现。

已有选图直接沿用；新轮廓图读取 [outline-image-prompt.txt](outline-image-prompt.txt)，按 [portable-image-handoff.md](portable-image-handoff.md) 准备交接。球面参数解释与历史标定见 [spherical-lithosphere.md](spherical-lithosphere.md)，实时默认值由 `knobs.py` 给出。

生成完成但未回传艺术图时，输出是程序地理草稿、`art_step.json: awaiting_human`；实际图层以 `projection_check.json` 为准。先运行 `verify_outputs.py --stage geography`；完成 [终态艺术流程](art-and-globe.md) 后才可最终验收和打包。

1280×640 数值网格的南北间距约31.3 km，3200是图册页宽；提高图像尺寸不会增加真实谷地或气候信息。年度河湖与气候迭代的成本和限制见 [surface-water-coupling.md](surface-water-coupling.md)。遇到分辨率/水文失败时先诊断，保持已选 seed 与参数；改变量须属于用户已授权范围。

## 恢复与增量收尾

浏览时优先打开 `viewer.html`：引用同目录纹理，按所选图层和视图加载；首开墨卡托不解码极区纹理。`globe.html` 保留完全内嵌的单文件离线版。两者共享交互与地理，均支持折叠说明、全屏和最大无冰陆块取景；地图放大后经度可周期平移。纹理尺寸与取景不改变保存地理。恢复缓存与终态艺术收据同时绑定两个入口。

```powershell
# Finish a reviewed raw or composed target; physical fields are loaded, not regenerated.
python -X utf8 -B scripts/run_world.py --resume --out D:/worlds/new-world --terrain-art D:/worlds/new-world/terrain_art_final/composed.png
# Resume a valid completed archive with no changed inputs.
python -X utf8 -B scripts/run_world.py --resume --out D:/worlds/new-world
```

恢复总是使用归档 seed。不显式传 `--render-width` 时沿用上次图册宽度。`render-provenance.json.step_cache` 分别保存图册与网页的输入/代码/产物哈希：相同输入复用；换艺术图只重建网页；变更图册宽度或参考图需重建受影响图册和网页；纹理损坏只修复其所属产物。首次读取无缓存的旧档会重建显示产物以建立依据，物理数据不重算。

新生成已写出的图册也登记缓存，首次恢复无需重复绘制。恢复时按归档中的实际模块检查诊断产物，缺少相应河湖反馈或轮廓报告会补回。1.44 补全海岸拓扑依赖指纹，旧版网页可能需要一次显示重建；之后相同来源继续复用。这是显示缓存迁移，不能据此宣称重算了物理或沿用旧浏览器验收。

无变化的恢复保持网页、艺术 receipt 与渲染来源记录的字节不变，原浏览器结果仍可复用。网页字节变化后重新做浏览器检查。旧艺术记录缺少受审目标绑定时先显式迁移 review；错误会在网页重建前提示，不能靠恢复绕过审查。`worldgen.py --render-only` 仍是低层重绘工具，完整收尾优先使用 `run_world.py --resume`。

## 因果检查按需选择

不要把下面所有命令固定串成每次任务的前置脚本；按改动选对应行，通过后仅在物理或跨模块变化需要时做同种子全流程和少量代表性种子。

| 涉及内容 | 命令 |
|---|---|
| **闭环演化（F2/F5 抬升→下切→沉积→挠曲）** | `python -X utf8 -B scripts/landscape_cycle.py run --world D:/worlds/new-world --steps 40 --dt-myr 1.0`；`self-test` 自检。产 `landscape_cycle.npz/json`（含逐步 history 与两个账本残差） |
| **参数空间禁区 / 海岸过程缺口** | 见 [参数空间禁区与海岸过程缺口](parameter-space-limits.md)：两类实测禁区、一条已修的伪禁区、以及 0–200 m 低地缺失的波浪/潮汐机制与 C2–C4 路线图条目 |
| **挠曲沉降（F2 荷载响应）** | `python -X utf8 -B scripts/flexural_subsidence.py run --world D:/worlds/new-world [--te-km 20]`；`self-test` 与解析解逐项比对。读 `sediment_column.npz` 的沉积荷载，产 `flexural_subsidence.npz/json` |
| **地形演化（W2 流功率下切 + 抬升）** | `python -X utf8 -B scripts/landscape_evolution.py run --world D:/worlds/new-world`；`self-test` 自检。产 `erosion_m` 作为 `sediment_sink.py` 的供料，**后处理**，默认写 `landscape_evolution.npz/json` |
| **沉积系统（F1 分层柱 + W1 沉积汇）** | `python -X utf8 -B scripts/sediment_sink.py run --world D:/worlds/new-world`；`self-test` 自检。把侵蚀产物接回来并写分层柱，**后处理**，默认写 `sediment_column.npz/json`；契约见 [沉积系统契约](sediment-system.md) |
| **提示词生成（饼干数 / 漂移预算）** | `python -X utf8 -B scripts/outline_prompt.py --crackers N`；`python -X utf8 -B scripts/drift_prompt.py --spec drift_spec.json [--outline-qc outline.json]`。两块时提示词与随包文件逐字节相同（`--verify`） |
| **数值漂移 / 分组补正（面积保持、碰撞报错）** | `python -X utf8 -B scripts/drift_apply.py run --image <mask.png> --out <moved.png> --move 组:方位角:公里`；`self-test` 自检。用它复核的首选是 `handoff_qc.py shift` |
| **水系时间维（月过程线 / 河情 / 传播时间）** | `python -X utf8 -B scripts/monthly_routing.py run --world D:/worlds/new-world`；`self-test` 自检。**收敛后跑一次的后处理**，默认写 `monthly_routing.npz/json`；设计备忘见 [地形演化路线图](landscape-evolution-roadmap.md) |
| **图像阶段交接（源图 / 漂移 / 岛屿 / 艺术图 / 陆地率）** | `python -X utf8 -B scripts/handoff_qc.py {outline,shift,placement,art,land-fraction} …`，`--groups N` 与饼干数对应；另有 `self-test`、`test_handoff_qc.py`、`test_drift_tools.py`。各子命令失败返回非零，判读口径见 [人工图片交接](portable-image-handoff.md) |
| 图像阈值、来源与整体投影 | `python -X utf8 -B scripts/test_image_outline.py --temp-root D:/worlds --reference-image <你那张原图>`；`--temp-root` 必需且目录须已存在，给了原图才包含实图检查 |
| 历史几何碎片与岸线（legacy） | `python -X utf8 -B scripts/test_biscuit_outline.py --seed 984219296 --width 640`；其他图形检查见 [biscuit-outline.md](biscuit-outline.md) |
| 全球起伏 | `python -X utf8 -B scripts/test_terrain_spectrum.py` |
| 球面距海 | `python -X utf8 -B scripts/test_spherical_distances.py` |
| 保留入口位置的嵌套湖 | `python -X utf8 -B scripts/test_nested_hydrology.py`；实际鞍口连接、每体净流/毛流与缓存失效 |
| 双梯度平地 | `python -X utf8 -B scripts/test_drainage_flats.py` |
| 子格抬升 | `python -X utf8 -B scripts/test_climate_terrain.py` |
| 轨道几何与气候接线 | `python -X utf8 -B scripts/test_orbital_forcing.py`；`python -X utf8 -B scripts/test_climate_orbit.py` |
| 雪、大气和重映射 | `python -X utf8 -B scripts/test_climate_snow.py` |
| 河湖水面气候接口 | `python -X utf8 -B scripts/test_surface_water_climate.py` |
| 河蒸发扣水与年度反馈迭代 | `python -X utf8 -B scripts/test_river_evaporation.py`；`python -X utf8 -B scripts/test_surface_water_coupling.py` |
| 湖面雪水账 | `python -X utf8 -B scripts/test_snow_hydrology.py` |
| 分类/连通/颜色 | `python -X utf8 -B scripts/test_climate_zones.py --out D:/worlds/classifier-test`，目录须新建或为空 |
| 河线显示 | `python -X utf8 -B scripts/test_river_display.py` |
| 跨模块基础自检 | `python -X utf8 -B scripts/worldgen.py --self-test` |
| 球体投影 | `python -X utf8 -B scripts/build_globe.py --self-test` |

较昂贵的窄岭参考网格、地形谱扫描、多种子全图等开发实验由实际疑点触发；已有报告可以复用，注明源哈希与适用范围，不能拿旧版本小实验替当前全链背书。

连续显示优化先保留旧版源码与实际输出，复用冻结几何做少量同地点、同倍率候选对照；同时查看正常浏览尺度和放大细节。只有对应缺陷有可见改善、相关约束不退步，才进入正式重绘。性能改动另以固定操作序列实测，不能把路径数或 DOM 更新减少直接称为提速。小候选不必逐轮复制完整世界和生成发布包；本轮采用决定冻结后统一更新来源、浏览器证据并打包，完整交付仍遵循下方验证要求。

## 数据和诊断

```powershell
# Inspect saved physics without resampling a seed or changing terrain.
python -X utf8 -B scripts/diagnose_world.py --out D:/worlds/new-world
```

`surface_water_diagnostics.png` 用于查看河湖水面、实际蒸发与相同终态地形下的降水反馈；水量图以毫米/年标注，不能将该差值归为河流单独作用。`surface_water_coupling.json` 记录外层交换残差。

`climate_diagnostics.png/json` 使用球面面积和球面距海分组。四联图仍显示总降水P、实际ET、陆地产流R和P/PET，雪储与年净变化另有字段/报告。`climate_check.json` 的 `final` 和 `stage5` 是不同阶段，读取当前终态应使用 final。

`world_data.npz` 保存 fine 年字段及月温/总降水，初稿键加 `_stage5`。新水文按`manifest.hydrology_schema=nested-lakes-v1`解释：`basin_id`仅是潜在保护域，`water_body_id`标实际湿体，`source_body_id`标原源格的会计体。`water_body_stage_m`按body ID索引，不能按basin ID索引；新数据不再输出`basin_water_level_m`。各体开闭/hub/出口见`manifest.hydrology.water_bodies`，毛到水用`inflow_before_losses_m3s`，闭终端`flow_m3s`是扣E后的净余量。精确语义见[surface-water-coupling.md](surface-water-coupling.md)。新增 `snow_storage_change_mm`、`snow_water_equivalent_mm`、`snowfall_mm`、`snowmelt_mm`、`liquid_input_mm` 含义见下方雪水字段表；土壤变化仍独立。总降水包含降雪，`liquid_input_mm=P-delta_snow` 不是气候分类降水。

`climate_monthly.npz` 保存原生 `native_monthly_temp_c`、`native_monthly_rain_mm`、月SWE、融雪、产流、ET/PET及土壤/雪变化、坐标、海陆比例、高程，两阶段分别保留。月SWE为月末状态；其他月通量及储量变化分别按月累计/相减。默认新增月水量保持粗网格，避免将每个字段扩成约78.6 MB的1280×640×12 float64数组；展开不增加物理分辨率。

年/月代表性干土列核算 `P=ET+R+delta_soil+delta_snow`，大气、全河湖雪联合水账与外层交换残差另外核验。最终 `world_data.npz` 的 `river_evaporation_mm`/`lake_evaporation_mm` 是实际扣水，`surface_water_feedback_evaporation_mm` 是气候已消费的年forcing，均按总地形格面积；二者在数值容差内接近仍须分别保留。`climate_monthly.npz` 的 `native_monthly_surface_water_evaporation_mm` 为已消费月forcing，`native_monthly_open_water_pet_mm` 为每水面面积月潜在量，`native_surface_water_fraction` 为总格水面比例。`annual_cycle_not_converged_reasons` 可报告持续积雪；预算闭合的严寒积累保留为模型状态，不能强制清零来显示收敛。月产流尚未路由为月河流与湖泊蓄泄，无法直接确定常年河。

第5步的 `05a_thermal_belts.png`、`05b_climate_regions.png` 与终态 `thermal_belts_final.png`、`climate_regions_final.png` 分别保留。`climate_regions.npz/json` 记录分类、连续区、哈希、面积与敏感性；`climate_reference.png` 和 `climate_legend.json` 是球体气候层来源。分类判据见 [climate-zones.md](climate-zones.md)。

## 雪水字段表

| 保存字段 | 时间与含义 |
|---|---|
| `snow_storage_change_mm` | 最后模拟年的雪储净变化；不能合入或改名为土壤变化 |
| `snow_water_equivalent_mm` | 最后模拟年结束的SWE状态；不是年平均，也不是冰川厚度 |
| `snowfall_mm`、`snowmelt_mm`、`liquid_input_mm` | 最后模拟年的累计水量 |
| `native_monthly_snow_water_equivalent_mm` | 原生气候网格月末SWE |
| `native_monthly_snowfall_mm`、`native_monthly_snowmelt_mm`、`native_monthly_liquid_input_mm` | 原生月累计雪、融雪和土壤液态输入 |
| `native_monthly_runoff_mm`、`native_monthly_actual_et_mm`、`native_monthly_pet_mm` | 原生月累计产流、实际ET与PET |
| `native_monthly_soil_storage_change_mm`、`native_monthly_snow_storage_change_mm` | 独立的月土壤/雪储变化 |

fine年字段在 `world_data.npz`，原生月场在 `climate_monthly.npz`；初稿字段另加 `_stage5`，最终场不加该后缀。SWE是陆柱状态；海格虚拟列不能解释为海冰。月产流尚未进行河道路由、滞时传播或湖泊月尺度蓄泄，不能直接判定常年河、月流量和洪峰。


## 验证、浏览器与打包

艺术制作前检查冻结地理，完成回传、视觉审查与合成后检查最终交付；不指定 `--stage` 时采用 `final`。

```powershell
python -X utf8 -B scripts/verify_outputs.py --out D:/worlds/new-world --stage geography
# Run only after the returned art has passed visual review.
python -X utf8 -B scripts/run_world.py --out D:/worlds/new-world --resume --terrain-art D:/worlds/new-world/terrain_art_final/composed.png
python -X utf8 -B scripts/verify_outputs.py --out D:/worlds/new-world --stage final
```

两种验证模式都执行数值、地理、水文与投影检查，报告及摘要的 `stage` 明确记录本次口径。`geography` 只允许来源完整且绑定当前世界的 `awaiting_human` 状态；缺失或损坏状态、失效交接包仍失败。已有 `composed` 在两种模式下都检查绑定，`geography` 通过不能代替最终交付检查。浏览器检查、证据归档和世界打包按下方顺序继续。

### 发布前的短检查入口

先跑便宜、不会生成世界的检查；只有改到物理机制或跨模块接线时，才按上面的“因果检查按需选择”补相应重型实验。不要为了发布文档改动而跑完整 1280 世界。

```powershell
cd <workspace>/projects/earth-validation
python -X utf8 -B check_version_titles.py
python -X utf8 -B check_knobs.py
python -X utf8 -B check_package_hygiene.py
# Verify the candidate ZIP; staging must be a direct child of dist outside source trees.
python -X utf8 -B package_release.py --version <版本> --dist <候选目录> --staging <候选目录>/worldbuilding-mapgen-<版本>
python -X utf8 -B check_package_hygiene.py --zip <候选目录>/worldbuilding-mapgen-<版本>.zip
```

发布技能源码包与打包完整世界是两种操作：前者用 `package_release.py`，后者用 `scripts/package_world.py`，不能为了发布维护改动重复生成或复制世界。候选在本轮采用决定冻结后统一打包，检查失败再针对问题重建。

`package_release.py` 的 staging 必须是 dist 的直接子目录，且不与技能、验证源码目录重叠；版本须匹配技能声明。最后一条会逐字节比对 ZIP 的技能与验证成员（生成的 README 除外），并检查重复成员、临时运行物与二进制；它不替代物理实验或图像/浏览器验收。

## 改默认之前先看两张表

历史就绪度、1.22.x 缺口和已测默认标定已归入 [parameter-calibration.md](parameter-calibration.md#运行指南的历史标定记录)。当前参数用 `knobs.py` 查询，实验选择见 [quality.md](quality.md)。

verify 重载数据检查哈希、不变量、预算、投影及产物，失败返回非零；它不证明气候或地貌已观测校准。package 验证后归档当前输出与随包 skill 快照；生成代码来源另由生成时哈希记录核对。该脚本保留校验清单，不打包运行时、浏览器profile或视频原件，也不自动跨盘复制。可在输出目录写 `geography_review.md` 记录地理、制图与未验项；这是人工记录，并非脚本自动生成的验收。

`run_world.py` 另把 preflight 报告落在世界目录的 `preflight.json`（`schema=worldbuilding-preflight-1`，含探测时间）。`verify_outputs.py` 按当前网页 SHA 分别读取 full、auxiliary 与（存在轻量入口时的）delivery 最新检查；所需范围都通过才报告 `browser_qa: passed`，quick 不能替代 full，同一网页任一范围的失败不会被另一个范围的通过覆盖。只有部分检查时明确报告缺失范围；尚未执行时才回退为 preflight 的 `available`／`unavailable`，都没有则为 `not_recorded`。**旧世界没有该记录仍只算 warning，不算 failure**；失败或损坏的显式浏览器报告不能被 preflight 状态掩盖。报告里 `warnings` 是 `{code, severity, scope, message}` 记录并附按 severity/scope 的计数汇总，`--json-out` 另带 `report_schema` 与 `summary`。完整字段表见 [quality.md](quality.md)。

浏览器验证复用已有 Node、Playwright 与浏览器，不自动下载软件。示例使用明确的 D 盘状态目录：

新世界还执行 `--delivery-only` 范围，验证 `viewer.html` 的真实本地 HTTP 加载、按需请求、全屏、大陆取景和窄窗口。该范围独立绑定轻量 HTML 哈希；有轻量入口时，full、auxiliary、delivery 三个范围齐全通过才算浏览器验收通过。旧世界没有轻量入口时仍采用前两个范围。

```powershell
node scripts/browser_qa.cjs --file D:/worlds/new-world/globe.html --out D:/worlds/new-world/browser-qa-full --state D:/worlds/qa-state --browser-exe "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --playwright-module "实际的/playwright/模块路径"
node scripts/browser_qa.cjs --file D:/worlds/new-world/globe.html --out D:/worlds/new-world/browser-qa-auxiliary --state D:/worlds/qa-state-aux --browser-exe "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --playwright-module "实际的/playwright/模块路径" --aux-only
node scripts/browser_qa.cjs --file D:/worlds/new-world/globe.html --out D:/worlds/new-world/browser-qa-delivery --state D:/worlds/qa-state-delivery --browser-exe "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --playwright-module "实际的/playwright/模块路径" --delivery-only
node scripts/browser_studio_qa.cjs --file D:/worlds/new-world/viewer.html --out D:/worlds/new-world/browser-qa-studio --state D:/worlds/qa-state-studio --browser-exe "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --playwright-module "实际的/playwright/模块路径"
```

图层数读取 `projection_check.json`，或以 `--expected-layers` 明示。1.35 无艺术七层、有艺术八层，新增洋流和海温异常分别核验；full 检查包括接缝、极区、窄屏、控制台和艺术用途对照；auxiliary 检查图册及离线加载。没有 Playwright 时用可用浏览器工具或手动核验，未测项如实保留。曾经通过浏览器的旧图层不替本轮新输出背书。

预检使用 Node 侧 Playwright 模块及已有浏览器判断能力；自选安装路径可用 `WORLDBUILDING_PLAYWRIGHT_MODULE` 和 `WORLDBUILDING_BROWSER_EXE` 明确传入。真正执行上述 QA 时仍传对应 CLI 参数，预检可用不等于交互已通过。

打包前收集已通过的浏览器截图，保留原报告字节并生成 `portable_evidence.json`，绑定当前世界、网页、原报告及每张 PNG：

```powershell
# Validate the collection first; write only after source evidence is complete.
python -X utf8 -B scripts/archive_browser_evidence.py --world D:/worlds/new-world
python -X utf8 -B scripts/archive_browser_evidence.py --world D:/worlds/new-world --write
python -X utf8 -B scripts/verify_outputs.py --out D:/worlds/new-world --stage final
python -X utf8 -B scripts/package_world.py --out D:/worlds/new-world --archive D:/worlds/new-world.zip
```

默认读取 `browser-qa-full/`、`browser-qa-auxiliary/`，存在 `viewer.html` 时再要求 `browser-qa-delivery/`；若证据在世界外，使用 `--qa-root <根目录>`，其下是 `full/`、`auxiliary/`、`delivery/`。可选补充检查存在才一并收集。原报告绝对路径仍可读取但未收集时，标记 `evidence_portable=false`，不能把它当作可搬迁的完整浏览器证据；已完成交互检查的世界先归档证据再打包。`--no-screenshots` 适合临时功能排查，不满足完整截图验收。缺失、损坏或来源失配的显式证据需修复或重新检查；收集器不生成新截图、不替代目视审查。

## 历史区域规格的可选复现

先读 [regional-river-correction.md](regional-river-correction.md)。本版默认已采用每频带32个均衡方向及等方差三频带；旧v8局部规格仅在用户明确选择该案例时加载，不能把它当成默认必需补丁或未经对照就称为改进。

```powershell
# Default route: the picture is the shape prior, not the coastline; the region spec stays an explicit case.
python -X utf8 -B scripts/run_world.py --seed 984219296 --outline-image D:/worlds/input/outline.png --width 1280 --regional-relief references/regional-relief-984219296.json --out D:/worlds/984219296-explicit-region
```

历史区域参数移到图像底稿是新的地理对照，不能称为原世界复现。保持本次原图、案例数值种子和物理分辨率，保存新目录；同参数在新默认上产生的差异须重新解释。区域固定气候对照不代替正式气候回算，插值剖面也不等于独立细DEM。
