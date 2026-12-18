# 河湖蒸发与大气反馈（Skill 1.10.0 / 算法 0.13.0）

本版默认水文为`nested-lakes-v1`：保留实际入流位置的嵌套湖、真实鞍口receiver和每体独立扣账。在最终地形固定后，迭代第7步河湖水量和第5步气候。蒸发先由水文从可用水中扣除，再作为月水汽源回输，同时移除同面积的土壤ET。它是年度水量固定点近似，没有把月蒸发分配变成月河流流量。正式状态见 [physical-validation.md](physical-validation.md)。

## 面积、供水和能量

[hydrology.py](../scripts/hydrology.py) 沿完整排水网络处理年水量，先付上游河段蒸发损失，再决定下游可供水、河宽和湖盆收支。计算不使用出图阈值或艺术河线宽度。

- 河宽先验为 `width_m = 5 * sqrt(Q_available_m3s)`；Q来自上游净到水加未替换的本地年产流。河面面积为河宽乘真实球面receiver段长，最多占满本格。
- 所有`basin_id>=0`的潜在域内，河面面积和河蒸发仍置零，包括未淹没台地及水体之间的干河段。其真实流向、跨体输水和河线可以存在，但并不因此已有河面面积/蒸发过程；这是当前明确保留的缺项。
- 河段实际蒸发是 `min(上游到水 + 面积替换后的本地源, 开放水面PET * 河面积)`；零供水不出现凭空蒸发，蒸发可耗尽到水。湖泊按实际接收来水的各体求年度水面与蒸发平衡，不在整个潜在闭洼内共用一个水位。
- 开放水面PET来自现有未校准温度/辐射PET，仅月均温 `T>0°C` 的月份开放。零度掩膜是冻结代理，不是由水温、冰厚和热储求解的湖冰。

河宽随流量的幂律是经典水力几何的一类表达，但此处系数5与指数1/2属于本项目未标定先验，不能称为测得河宽或通用河流定律。参考 [Leopold与Maddock的水力几何研究](https://www.usgs.gov/publications/hydraulic-geometry-stream-channels-and-some-physiographic-implications)。潜在蒸发表示供水充足时的大气需求，实际蒸发还受水源限制；概念参考 [USACE蒸发与蒸散说明](https://www.hec.usace.army.mil/confluence/hmsdocs/hmstrm/evaporation-and-transpiration/evaporation-and-transpiration-basic-concepts)。本版没有输入齐备的水面净辐射、湿度、湍流与潜热能量平衡。

## 嵌套湖的空间来源与真实出口

`basin_id`保留Priority-Flood识别的潜在地形保护域。域内球面D8层级按完整等高平台与真实鞍口构树；经度缝是普通邻接，纬度首末行不跨极点。几何叶和实际源叶分开：每条外部入流保留目标格，域内干地产流沿其真实源流路归属，不把标签中的最低点当作遥远跳接receiver。

年度求解从干态开始。各叶先预算自己的来水、空间P/E/R；只有达到真实鞍口后的盈余才溢向接收侧叶。两个子体都满至共同鞍口才激活父体，父体只新增其独有高程带，内部转移在最大活动体的物理账中消去，不重复加入外部水或祖先/子体面积。湿面替换掉的干地产流是`suppressed_dry_runoff_m3_y`，不是湖蒸发，不能回输大气。不同湿区偶然同水位不证明来源正确，须沿实际入口核账；达到鞍口的零深接触也不等于已解析正面积连通湖面。

最终receiver使用每个活动体的独立水面和闭终端。开体沿实际D8鞍口通道外流；`outlet_edge`是会计hub跨源归属体的边，hub可在零水深干平台上，湿岸出口可能在更上游。先沿同高程路径汇到hub再扣一次本体实际E，不能跳过平台上属于本体的干源。局部层级`geolink=0`仅指域外，仍须沿真实接收格追踪到海洋或另一盆地。

重放最终receiver时，逐格加入`Q_external + A*((1-f)R+fL)`（R、L先换成m/年，A为m²，Q为m³/年），各hub只扣一次真实湖E，外部河段沿程扣真实河E。检查每体到水、跨体出流与首次预算一致，再核最终入海和联合账。`flow_m3s`是扣除当地损失后的量，闭终端通常只剩数值余量；`inflow_before_losses_m3s`另存当地扣损失前的毛到水。不能从闭终端的近零净流推断湖泊无补给。

## 先替换干地，再回输实际水量

fine格中令 `f = river_fraction + lake_fraction`、`L=P-delta_snow`。代表性干土列仍满足 `P=ET_soil+R+delta_soil+delta_snow`，其ET和R数组没有预乘干地比例。水文源项及全潜在陆地年度联合账为：

```text
source = (1-f) * R + f * L
P = (1-f) * ET_soil + (1-f) * delta_soil + delta_snow
    + river_E_actual + lake_E_actual + ocean_Q
```

第二式按真实面积积分并省略数值残差。独立雪柱保留全潜在陆地面积一次；水面覆盖后仅替换土壤ET、土壤储量变化及干地产流。`river_E_actual`、`lake_E_actual` 已按总格面积记录，不能再乘f；融雪也不能重复加到P。

[climate_model.py](../scripts/climate_model.py) 的原生大气源则为 `ocean_E*(1-lf) + ET_soil*(lf-f_native) + surface_E_forcing`。lf和f_native均按总气候格面积。年度已扣的实际蒸发量按各月开放水面PET在全年所占权重分配，月内均匀注入各子步。它假定年度可供水能支持这条月分配曲线，尚未逐月验证河道供水或季节干涸。

公开 helper `monthly_open_water_pet(monthly_temp, lat, land_fraction)` 产生细网格、每水面面积的月潜在量。气候与外层分配调用同一helper；细网格先做 `f*PET_month`，再分别守恒聚合能量上限和实际E，避免将“乘积的重映射”误换成“重映射结果的乘积”。无水面、海上、负蒸发或超过开放水面PET的输入会拒绝，不通过裁剪已扣水账来掩盖不一致。

## 年度固定点与三个残差

[surface_water_coupling.py](../scripts/surface_water_coupling.py) 先求无水面反馈基线，再执行以下年度交换：

1. 用当前气候P、土壤R、雪变化和开放水面PET求年河湖账，取得目标水面f和已扣实际E。
2. 按月PET分配实际年E，以它和f重算气候；大气产生新P，土壤/雪列产生新R。
3. 重算河湖，比较新水文实际值与这次气候真正消费的forcing；达标才停止。

默认最多16次评估。若第3次起源差较上一轮增大超过10%，后续采用0.5松弛系数；这只是迭代稳定措施。停止需同时满足：

| 检查 | 定义 | 默认阈值 |
|---|---|---|
| `source_mismatch_relative_land_P` | 月E差的绝对量之和，加被替换土壤ET的绝对面积差贡献，再除陆地总P | ≤1e-6 |
| `evaporation_mismatch_relative_actual` | 月E差的绝对量之和 / 最后实际年河湖E | ≤1e-4 |
| `surface_area_mismatch_relative_actual` | 水面fraction差的绝对面积 / 最后实际水面面积 | ≤1e-4 |

分母为零或极小时采用代码记录的最小尺度。源差不允许不同地点、月份或干地/水面项正负抵消；另存带符号差便于定位。内部大气账和河湖账各自守恒，仍可能存在未闭合交换，必须另验上述残差。默认生成在上限内未收敛时失败；直接调用耦合函数会返回诊断和最后消费值，不把未执行的下一轮forcing当成已使用输入。

固定点收敛只表明本模型在既定阈值下相互一致，不代表观测校准。它与雪的年循环状态不同：水面交换可收敛，全年严寒SWE仍可能持续增长。最终地形、年温、月温、PET和轨道在这次迭代中固定，没有蒸发冷却或凝结潜热的温度反馈。

## 产物、单位和兼容字段

| 字段/位置 | 精确含义 |
|---|---|
| `manifest.hydrology_schema` / `manifest.hydrology.schema` | 新输出为`nested-lakes-v1`；旧数据按显式legacy规则读取，不伪造新水体字段 |
| `basin_id`、`basin_inflow_m3_year`、`basin_overflow_m3_year`、`basin_parent` | 潜在地形保护域及其外部总入口、真实外排与上下游索引；域中不保证共用水位 |
| `water_body_id` | 同格网实际湿体ID，干格和海格为-1；仅相同非负ID的边视为湖内边 |
| `source_body_id` | 原潜在域各格首先归属的会计体，包括无湿面的干体；域外为-1 |
| `water_body_stage_m` | 按连续body ID索引的一维stage，不可用basin ID索引；无湿面体的值不能解释为湖面 |
| `hydrology.water_bodies`、`hydrology.body_checks` | 各体stage、dry/closed、hub、真实出口，以及实际到水/蒸发/跨体流量核对；包含干体 |
| `closed_sink`、`flow_m3s`、`inflow_before_losses_m3s` | 终止格掩膜、扣损失后净流、当地扣损失前毛到水；后两者单位m³/s |
| `water_surface` | 湿陆格取本体stage，干陆格保留DEM，海格取0；原海底高程仍在elevation |
| `world_data.npz:river_evaporation_mm`、`lake_evaporation_mm` | 最后水文求解实际扣水，mm/年/总地形格面积；海洋为0 |
| `river_fraction`、`lake_fraction`、`surface_water_fraction` | 最后水文实际水面比例；后者为前两项和 |
| `surface_water_feedback_evaporation_mm`、`surface_water_feedback_fraction` | 最后气候已消费的年蒸发forcing和面积；与最终水文实际值分开保存 |
| `rain_without_surface_feedback_mm`、`surface_water_precipitation_change_mm` | 同终态地形无反馈基线P及最终P减基线P；含河湖蒸发和移除土壤ET的共同作用 |
| `open_water_pet_mm` | 每水面面积的细格年潜在蒸发，等于helper的12月之和 |
| `climate_monthly.npz:native_monthly_surface_water_evaporation_mm` | 原生格已消费月蒸发forcing，mm/月/总气候格面积 |
| `native_monthly_open_water_pet_mm`、`native_surface_water_fraction` | 原生格每水面面积月PET的细格面积平均；总格水面fraction |
| `climate.surface_water_atmosphere` | 大气接口报告：输入单位、实际土壤回输、水面注入与能量限制 |
| `climate.surface_water_coupling`、`manifest.surface_water_coupling`、`surface_water_coupling.json` | 外层迭代历史、最后交换差、阈值、收敛与边界 |

新输出不再提供`basin_water_level_m`。旧输出缺少body ID时，显示层显式回退为“两端都是湖即隐藏”，这仅兼容历史资料；新默认用同一非负body ID过滤。`closed_basin`/`dry_basin`仍为格网兼容掩膜，表示当前源体的开闭/干态，不是每个潜在域的唯一水位或唯一终端。

`climate`指manifest中的气候报告；在 `climate_check.json` 中对应 `final`。`last_year_budget.soil_actual_recycled_m3` 是实际进入大气的干土ET，`surface_water_evaporation_injected_m3` 是气候消费的河湖E。旧 `land_evapotranspiration_m3` 为全潜在陆地代表性土壤列汇总，保留兼容但不能用作实际土壤回输。水文旧 `after_lake_replacement` 别名在启用河蒸发时已含河湖总替换，应优先使用明确的 `after_surface_water_replacement` 字段。

`lake_atmosphere_feedback_complete=true` 在本版只表示年度交换已达到上述阈值；它不是月河道、完整湖面能量或气候真实性验收。native月土壤产流仍未路由成月河流量，水汽输送仍是粗网格，不能将河边细纹理解释为独立解析出的局地增雨。

## 验证与成本

嵌套入流/真实鞍口/闭终端净流与几何缓存先用[test_nested_hydrology.py](../scripts/test_nested_hydrology.py)；不同body边与legacy显示用[test_river_display.py](../scripts/test_river_display.py)。其余按疑点选择 [test_surface_water_climate.py](../scripts/test_surface_water_climate.py)、[test_river_evaporation.py](../scripts/test_river_evaporation.py) 或 [test_surface_water_coupling.py](../scripts/test_surface_water_coupling.py)。它们分别覆盖源面积/能量/守恒、沿程扣水与湖盆顺序、固定点与消费forcing留存。已有小试和回归结果见 [physical-validation.md](physical-validation.md)，不能用它们替尚未完成的正式地图或多种子验收。

月河道传播、河岸/地下水储量、季节湖位、河流断续、冻融水温、潜热温度反馈和宽度观测校准仍未实现。出现有关疑点时先做相应的有界试验；纯文档、配色和图层标签变更仅检查对应产物，不重跑全部年度迭代。
