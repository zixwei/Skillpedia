---
name: worldbuilding-mapgen
description: 从轮廓图或程序化先验生成可复现的架空世界自然地理，输出图册、矢量地图、终态艺术与离线球体。适用于新世界、已有世界诊断和修正、地图转球体，以及本工作流的维护与评审。
---

# 创世地图模拟器

**Skill 1.48.0 / 核心地理程序 0.38.0。** 技能发布版本由本行维护，核心版本由 `scripts/worldgen.py: VERSION` 维护；两者独立。当前任务的输入、参数和授权优先于参考资料中的历史命令。

## 先识别任务与现有状态

| 当前任务 | 从哪里开始 | 需要读取 |
|---|---|---|
| 新世界 | 决定路线、先验、输入状态，再列本步骤参数 | 下方入口表、[参数协议](references/knobs.md)、[运行指南](references/running.md) |
| 已有世界诊断或整体评审 | 读取归档参数、终态报告和实际地图；先找原因与受影响层 | [质量检查](references/quality.md)、[地理过程](references/geography-processes.md) |
| 显示、网页或艺术修正 | 固定 `world_data.npz`，先做小范围对照，通过后增量收尾 | [矢量显示](references/vector-display.md)、[艺术与球图](references/art-and-globe.md) |
| 地理机制或海岸修正 | 保留原世界与参数，另建目录重算受影响下游 | [流程与因果](references/workflow.md)、[海岸重建](references/coast-reconstruction.md) |
| 工作流维护、整理、发布 | 核对文档与真实 CLI，修复可复现问题，按改动验证 | [运行指南](references/running.md#发布前的短检查入口) |

整体评审覆盖海陆与岛屿、地形、气候与冰雪、河湖、洋流、制图和交付，按证据与影响排序。维护文档或检查旧世界不必重跑生成链。历史证据按需查 [物理验证](references/physical-validation.md)、[球面机制](references/spherical-lithosphere.md) 与 [参数边界](references/parameter-space-limits.md)。

## 新世界的入口

| 路线 | 必填项 | 图片的角色 |
|---|---|---|
| `sphere --sphere-prior image`（CLI 默认） | `--out`、`--outline-image` | 初始大陆占据范围；最终海岸由地壳与水量求解 |
| `sphere --sphere-prior biscuit/nuclei` | `--out` | 无图程序化先验；与 `--outline-image` 同传会拒绝 |
| `image` | `--out`、`--outline-image` | 图像直接决定海岸；完成漂移、岛屿阶段后冻结 |
| `legacy-biscuit` | `--out` | 仅供历史复现 |

球面图片先验不承诺复刻成品海岸，也不兑现 `--land-fraction`。`image` 路线用完整 2:1 等距圆柱终稿、实际第二次板块 seed、`--drift-coefficient 0`，不启用 `--regenerate-boundaries`；详见 [图像路线](references/image-tectonic-workflow.md)。缺图时明确选择无图先验，不能暗中回退历史算法。

```powershell
# Choose the route before listing only the current stage's options.
python -X utf8 -B scripts/knobs.py --plan --sphere-prior biscuit --input-source none
python -X utf8 -B scripts/knobs.py --step start --sphere-prior biscuit --input-source none
```

按实际路线传过滤参数；需要调参时再加 `--advanced`。只询问当前步骤尚未决定的世界参数，已确认的值直接沿用，“全部默认”是合法选择。输出目录、恢复和诊断由任务范围决定。新运行默认 seed `928971619`；显式 `--seed` 覆盖，`--roll` 抽样一次并归档，`--resume` 沿用归档 seed。参数来源与归档要求见 [knobs.md](references/knobs.md)。

球面海岸默认 `refined`。额外地貌与岛屿过程 `--geomorph moderate --sphere-islands moderate` 默认关闭；只有当前任务已决定启用时才传入，不能在旧世界重绘中新增。生成顺序、支持尺度及成因字段见 [地理过程](references/geography-processes.md)。

## 执行与恢复

- 只写当前授权目录；Windows 新任务默认 D 盘。C 盘写入、安装依赖和客户端配置修改须有对应授权；缺依赖先说明并复用可用环境。
- 先核对已有解释器与 `scripts/requirements.txt`，使用 `python -X utf8 -B`。新生成目录为空，恢复已有终态用 `run_world.py --resume`；[运行指南](references/running.md) 说明目录布局、预检和缓存。
- 同来源比较固定原图、seed、参数、依赖，只改本次要验证的变量。修改海岸或物理字段后重算相应下游；显示重绘不能迁移旧地理。`terrain_only=True` 仅作地形侧实验。
- 先用小范围、同地点、同倍率候选核对改善，再决定正式重绘或重算。文档维护不跑完整世界，局部试验不逐轮复制整世界和打发布包。

## 图片与终态艺术

所有新图和编辑先建立交接包：完整提示词、实际参考副本、尺寸与投影、锁定项、验收条件、回传路径。已有选定原图或终态数据直接从所需阶段继续。

默认人工转发到自选模型。用户明确授权当前阶段使用内置生图后，用 `image_handoff.py authorize` 记录，再执行；已有授权不重复询问，也不扩展到其他阶段或新写入位置。两条路径均保留原始回传文件、提示词/参考 SHA、量化检查和独立视觉审查。命令见 [图片交接](references/portable-image-handoff.md)。`accept` 只确认文件与来源链，不代表视觉或物理通过；图像复现依赖原始字节，不能只靠整数 seed。

**终态艺术是必备步骤。** `awaiting_human` 是可浏览、可做 `geography` 验证的中间状态；最终完成须为 `composed`，具体成品绑定当前冻结数据与独立审查，网页包含终态艺术。raw 与 composed 分开验收；艺术表达不能代替物理高程、积雪或水量。完整收尾见 [艺术与球图](references/art-and-globe.md)。

新世界在终态艺术之后固定准备 **全球 8 块局部材质**：4×2 个 90° 核心画幅，每侧 4.5° 重叠，目标宽 2048；极区截到 ±90°，高度按经纬比例计算。先生成相邻两块核对接缝，再完成其余块，所有块提前归档供网页按需读取。准备参考裁图不等于生成完成；实际原生尺寸、独立审查与全批接缝审查分别记录，缺块时不能标记局部阶段完成。旧世界不自动追加生图；本轮授权、既有合格块和更精细局部材质继续沿用。执行见 [全球局部画幅](references/regional-art-tiles.md)。

## 验收与交付

分别报告程序/预算、地理合理性、制图与艺术、实际浏览器结论。`verify_outputs.py` 或 ZIP 检查通过不代表地理已观测校准；截图存在也不代表已目视审查。按 [质量检查](references/quality.md) 选当前问题需要的检查，保留未验项和已知限制。

默认自然地貌色块、少露等高线；平面海岸、地形与水网用 SVG，球体使用同源纹理。自然与艺术共享受约束的水网中心线；河流修改同时看两岸、宽度和汇流接口。网页将气候类别与洋流方向合并显示，海温异常仍独立，方向没有 m/s 单位。详见 [矢量显示](references/vector-display.md) 与 [地理过程](references/geography-processes.md)。提高显示像素或改用矢量不会增加物理网格细节。

最终交付保留来源、实际参数、`world_data.npz`、图册、交接/艺术记录和验证报告；提供 `viewer.html` 轻量入口及 `globe.html` 单文件离线版，均有球图、墨卡托与艺术图层。使用实际图层清单，不依赖历史层数。按 [验证与打包](references/running.md#验证浏览器与打包) 做最终验证、相应浏览器检查和归档字节复核。

网页支持从当前视域进入立体地形、全息等高线和图层拆解；放大后出现局部地形入口，也可直接用模式按钮进入。三维表面和等高线来自冻结高程，垂直夸张与层间距只改变展示，不新增物理细节。自定义地点名称和地区范围独立叠加，绑定世界 SHA，仅在内存编辑，由用户显式导入、导出 JSON 保存。操作与边界见 [网页探索与命名](references/art-and-globe.md#网页探索与命名)。

持续积雪、月尺度河道传播、粗网格及未实现的完整板块演化等边界随结果保留。具体适用范围以当前 [地理过程](references/geography-processes.md) 和各模块报告为准，不能通过放宽保护、清零储量或换艺术纹理掩盖地理问题。
