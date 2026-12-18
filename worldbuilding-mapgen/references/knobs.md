# 旋钮提问协议（Skill 1.48.0 / 算法 0.38.0）

**规则一句话**：先确定路线、先验和现有输入，再在所属步骤决定「采用默认」还是「展开高级参数」。列表只显示这条路线会消费的参数；已确认的同一世界选择直接沿用；只询问尚未决定的本步参数。

旋钮清单不写在这份文档里，它由 `scripts/knobs.py` 从四个命令行的 `argparse` 定义里**读出来**（默认值在读的那一刻解析，所以不会与命令行不一致），这份文档只规定流程。

## 一、怎么问

先打印前置决策。`--route`、`--sphere-prior`、`--input-source` 仅过滤说明，不会偷偷改生成命令：

```bash
# 默认：球面路线、图片形状先验、已有已选轮廓图。
python scripts/knobs.py --plan
# 新图：先准备交接包；无图球面世界：不显示图片输入与 handoff 参数。
python scripts/knobs.py --plan --input-source new
python scripts/knobs.py --plan --sphere-prior biscuit --input-source none
# 图像海岸线路线：只显示它真正消费的路线参数。
python scripts/knobs.py --plan --route image --input-source existing
```

然后在该步打印参数材料：

```bash
python scripts/knobs.py --step start      # 第 0 步：先决策 + 种子/网格/轮廓图/饼干数
python scripts/knobs.py --step handoff    # 第 0 步：人工图像交接包（尺寸、投影、锁定项）
python scripts/knobs.py --step outline    # 第 1 步：路线、投影、图、提示词
python scripts/knobs.py --step crust      # 第 2 步：先验、摆放、开缝、碎片数、海岸、跨度、水量、板块数
python scripts/knobs.py --step terrain    # 第 3 步：高原模型、漂移、区域情景
python scripts/knobs.py --step render     # 收尾：渲染宽度、艺术图
python scripts/knobs.py --all             # 全部，按管线顺序
python scripts/knobs.py --step crust --advanced  # 在已选路线下展开高级调参面
```

输出里每个旋钮给三行：**默认** / **定义域** / **影响**。只有本步骤还有未决定的世界参数时才提问，例如：

> 第 N 步有 M 个基础参数（见上）。**全部默认**，还是展开高级参数后点名给值？

`--seed` 的当前有效默认是 `928971619`。新运行省略 `--seed` 和 `--roll` 就使用它；显式 `--seed` 覆盖它，`--roll` 抽一个新值，`--resume` 从世界归档读取原种子。三种新运行来源分别写入 `seed_roll.json.method`，不能把默认值误记为显式输入。

`image_handoff.py` 不是一个平铺的参数表：`prepare` 必填 `--stage --prompt-file --width --height --projection --out`，`authorize` 必填 `--handoff --by`，`accept` 必填 `--handoff --image`，`review` 共用 `--handoff --result --review-file`；terrain 阶段还需 `--target --target-kind --world-data --reviewer` 绑定实际受审对象。指南会把它们标成子命令和必填项；路径参数不是开关。

三条纪律：

1. **只问该步的旋钮。** 后面的步骤现在不问——那时候地形、参数和成本都还没发生，问了也答不准。`control` 与 `diagnostic` 两组**不问**：它们决定的是「这次运行怎么落盘/怎么排查」，不是世界的性质。
2. **「全部默认」是合法答案，且要写明实际生效值。** 有些旋钮的命令行默认是 `None`，真正的默认在代码里（例如 `--sphere-prior` 的有效默认是 `image`、`--sphere-water-factor` 是 `0.8`）。`knobs.py` 会把「实际生效」打出来，`validation/check_knobs.py` 用**导入常数或匹配代码**核对每一条，所以这个值不是抄来的。
3. **填了的值要进命令与归档。** 每一步问完，把答案写成该步的命令行（`run_world.py --...`），并且该值必须落进世界的 `config` / `outline_parameters`。**归不到档的旋钮不许问**——问一个查不到来源的值等于制造一个无法复现的世界。

## 二、需要新轮廓图时才确定饼干数

图片先验且 `--input-source new` 时，先确定饼干数，再由 `outline_prompt.py` 生成提示词。已有已选图片直接沿用；无图程序化先验跳过这一图像阶段，使用其自身路线参数。

```bash
python scripts/outline_prompt.py --crackers N --out <提示词路径>      # N 的定义域 2–8
```

- `--crackers 2` 与随包 `references/outline-image-prompt.txt` **逐字节相同**（`--verify` 可核对）；其它块数只改计数词与「同一画布」那句。
- 交接包的尺寸/投影/锁定项同属第 0 步（`--width 1536 --height 1024 --projection raw` 是 outline 的常规值）。
- 这一问要在**生成提示词之前**发生：提示词一旦发出去给图像模型，块数就已经定了。

## 三、旋钮分成三类，处理方式不同

| 类别 | 例子 | 处理 |
|---|---|---|
| **命令行可填** | 当前可消费选项（`knobs.py` 实时列出） | 本步未决定时问；已有答案沿用并进入命令与归档 |
| **只在代码里** | `climate_model` 速率组、`soil_capacity_mm`、侵蚀预算、`MARGIN_TAPER_KM` | `python scripts/knobs.py --expose` 列出（含现值、定义域、出处）；**问之前必须先加命令行入口**，不许用「改代码」当选项 |
| **不该动的** | 由别的不变量推出、或已被断言保护的量（如受保护格、缝合带归属） | 不进旋钮表；改了会停机，属于改设计不是调参 |

`--expose` 里当前最值得补的两个入口：**`--climate-parameters <json>`**（照 `--plateau-parameters` 的样子，暴露气候速率组与土壤容量）和**地形反馈的侵蚀预算**（`max_incision_m` / `mean_incision_budget_m`）。在这一版里它们仍然只能改代码。

## 四、谁保证这张表不会腐烂

```bash
python validation/check_knobs.py
```

它断言四件事：命令行里的**每个**选项都在表里有步骤与定义域；表里**没有**不存在的选项；`sources` 声明与真正定义该选项的命令一致（`--width` 在生成器里是网格宽度、在交接包里是**图片像素**，两者共用一个名字，靠这一条分开）；每条「有效默认」都能在代码里核对上。默认值本身**不在表里重写**——只从 `argparse` 读，所以改命令行默认值不需要改这张表，改完检查器会自己跟上。

## 五、复用（同一批旋钮不要问两遍）

- 一次会话里同一个世界：**问过的旋钮不再重复问**，除非使用方改口。
- 换种子重跑：只有 `start` 组要复问（种子/宽度），其余沿用上一轮答案。
- 批量子世界：先问一轮，把答案写成一个参数组，后续子世界只复问「用哪组」。

## 六、旋钮之外：代码里的前提常数分「锚」和「拟合」

旋钮可以由使用方填；**代码里的前提常数不能**——它们只有两类：**锚**（真实世界的量，改它等于对地质下断言）与**拟合**（为了对上某个靶标标定出来的，可以被证据改）。这两者在代码里长得一模一样，所以单独记一份并强制：

```powershell
python scripts/premises.py            # 全部前提常数：种类 / 值 / 依据
python scripts/premises.py --fitted   # 只看拟合值（扫描可以动的那批）
python validation/check_premise_constants.py   # 覆盖性 + 出处完整性
```

当前 **43 条已分类（22 锚 / 4 拟合 / 4 派生 / 13 声明）+ 11 条豁免**，值**从模块里现读、不在这张表里重写** ✓ 检查器强制四件事：每个数值常量要么被分类要么带理由豁免、种类属于封闭词表、**锚必须写出处、拟合必须写出靶标与证据**、分类名必须在模块里存在 ✓ 它第一次运行就抓到一个我漏掉的常量（`SUBSIDENCE_COEFF_M_PER_SQRT_MYR`）——这正是它存在的理由。
