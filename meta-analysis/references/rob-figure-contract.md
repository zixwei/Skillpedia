# 契约② RoB domains CSV（`rob_traffic.py` 输入规格）

> ma-plots G7 新契约。`rob_traffic.py` = 薄 CLI 包装官方 **robvis** R 包（v1 引擎就是它——装着官方工具还手刻仿品是最纯过度工程，R4 判词）。
> 本契约定义 robvis 的**人可审薄映射层**：一份研究×域判级 CSV，`rob_traffic.py` 读它 → 映射到 robvis 精确期望列/判级串 → `rob_traffic_light`（每 tool 一面板）/ `rob_summary`（加权占比条图）→ 出 PNG/PDF。
>
> **治什么**（源 Fig6 硬伤）：SubAgent 现场手写 matplotlib 组合双面板 + 用 `fig.legend` 硬加共享图例，底部图例与 Panel B 末行研究圆点**直接重叠**，BUILD_NOTES 记了没回修 = 无 QC 门、带伤交付。治法：固定渲染器 + `_qc.assert_legend_disjoint` 逐像素几何门（exit≠0），robvis 官方布局把「图例智慧」免费给你。

---

## 1. 列规格

| 列 | 必需 | 值域 | 说明 |
|---|---|---|---|
| `study_id` | 是 | 字符串 | 研究内部 ID（如 `study-012`）。**不直接上图**——上图显示标签走 `--labels`（内部 ID 命中标签纪律 QC 会 fail，见 §5）。 |
| `tool` | 是 | `RoB2` \| `ROBINS-I` | 决定域数与判级值域。RoB2→D1-D5；ROBINS-I→D1-D7。 |
| `D1`…`D5` | 是 | 见 §2 判级值域 | RoB2 五域 / ROBINS-I 前五域。 |
| `D6`,`D7` | ROBINS-I 必需 | 见 §2 | **仅 ROBINS-I**。RoB2 行留空（有值即工具/域集混淆，断言 8 fail）。 |
| `overall` | 是 | 见 §2 | 总体判级。**只读不算**（I-2）：robvis 不重算 Overall，取自本列（源语义 = 仲裁后 final overall，见 §6）。 |
| `weight_<cell>` | 否 | 数值 | 可选**多列**权重（如 `weight_NED`,`weight_PED`,`weight_RDEES`）。三 cell 的合并权重各不同——`--summary-bar` 加权条图必须 `--weights-from <cell>` 显式选一列，禁静默混权（I-5，见 §4）。 |

**列归属规则**：`tool` 是每行的类目声明——RoB2 行只能填 D1-D5（D6/D7 空），ROBINS-I 行必须填 D1-D7。同一 CSV 可含两 tool 的行（`--tool both` 分面板渲染）。

---

## 2. 判级值域 → robvis 精确期望串（映射表，`rob_traffic.py` 落地）

robvis 期望的判级串**大小写与措辞精确**，源 CSV 常用简写，必须映射（附录 A 亲验）：

### RoB2（tool=`RoB2`；域 D1-D5）

| 契约值 | → robvis 串 | 图元 |
|---|---|---|
| `Low` | `Low` | 绿 ● ＋ |
| `Some` | `Some concerns` | 黄 ● － |
| `High` | `High` | 红 ● ✕ |

### ROBINS-I（tool=`ROBINS-I`；域 D1-D7）

| 契约值 | → robvis 串 | 图元 |
|---|---|---|
| `Low` | `Low` | 绿 ● ＋ |
| `Moderate` | `Moderate` | 黄 ● － |
| `Serious` | `Serious` | 红 ● ✕ |
| `Critical` | `Critical` | 深红 ● ！ |
| `NI` | `No information` | 灰 ● ？ |

> robvis 也接受已经是精确串的输入（`Some concerns` / `No information` 原样通过）——映射是**幂等**的（简写→标准；标准→标准）。cochrane 配色：Low `#02C100` / Some concerns·Moderate `#E2DF07` / High·Serious `#BF0000` / Critical `#820000` / No information 灰。

---

## 3. 双面板锁定（I-5）

RoB2 与 ROBINS-I **域集刻度不同**（5 域 vs 7 域；判级值域不同），robvis 一次只渲一个 tool，故**必须分面板**：

- `--tool rob2` → 只渲 RoB2 子集（一个面板）。
- `--tool robins` → 只渲 ROBINS-I 子集（一个面板）。
- `--tool both`（默认，两 tool 都在场时）→ 分别渲两 tool 子集，Python 侧 matplotlib 竖排为 **Panel A（RoB2）/ Panel B（ROBINS-I）** + **一个共享图例**（治 Fig6 的正是共享图例组合——本渲染器用 `_qc.assert_legend_disjoint` 逐像素保证图例不压任何行）。

**断言 8（域集刻度匹配工具）**：每行的 `tool` 决定其合法域列与判级值域。RoB2 行出现 D6/D7 值、或判级串落在 ROBINS-I 专属集（Moderate/Serious/Critical/NI）→ fail；ROBINS-I 行缺 D6/D7、或判级串落在 RoB2 专属集（Some concerns/High 用错工具语义）→ fail。混工具 = 静默把两套刻度画到同一面板 = 读者误判 = **输入契约错 → exit 1 硬门（`--warn-only` 不降**，S1：畸形输入无法"知情后仍正确出图"）。

---

## 4. weighted summary bar 禁静默混权（I-5 + R5 M5c）

`--summary-bar` 触发 robvis `rob_summary()` 加权/未加权占比条图（每域一条堆叠条）：

- **未加权**（`--weights-from none` 或缺省）：每研究等权（robvis `weighted=FALSE`）。
- **加权**（`--weights-from <cell>`）：用 `weight_<cell>` 列做 inverse-variance 权重（robvis `weighted=TRUE`）。权重来源=该 cell 对应的合并分析（如 `NED`=NED 效应量合并权重）。**只覆盖该 cell 分析在场的研究**（有 `weight_<cell>` 值的行）——加权 RoB 占比条反映的是**某一次特定合并**的风险构成，语义即如此。

**断言 9（权重来源显式）**：若 `--summary-bar` 且 `--weights-from` 非 `none`，则 `weight_<cell>` 列**必须存在于 CSV**；缺列 = **输入契约错 → exit 1 硬门（`--warn-only` 不降**，S1：列不存在无从加权，出图必静默混权/降权，"知情后仍出图"不适用于契约错）。**禁**两种静默：①静默把三 cell 不同权重混到一起；②`--weights-from RDEES` 却无 `weight_RDEES` 列时静默降为未加权。要么显式选一列真加权，要么显式 `none` 未加权——不许猜。

---

## 5. 显示标签与标签纪律（I-7）

`study_id`（内部 ID）**不上图**。上图显示标签由 `--labels <labels.csv>`（`study_id → display`）提供，接受 `_qc.assert_label_discipline` 扫描：

- 命中内部记法即 fail：`~2019`（波浪不确定年）/ `Anon.` / `thesis` / 裸内部 ID（`[a-z]{2,}-\d{3,}`）。
- gap/不确定信息（如年份未定）**写入图注 Note，勿上坐标标签**（源 Fig6 把 `Okafor et al. (~2019)` 上图 = 泄漏内部状态到发表级产物，本渲染器 QC 会拦）。

无 `--labels` 时，渲染器**拒绝**把裸 `study_id` 当显示标签直接上图（内部 ID 必然命中标签纪律 → fail），提示提供 `--labels`。

---

## 6. 示例装配数据源与 provenance（acceptance ②）

装配靶 = 某真实 MA 运行目录的 `<run-dir>/02_工作产出/L8_rob/`（committed fixture `tests/fixtures/rob_domains_example.csv` 由 `tests/assemble_example.py` 从该目录脱敏装配；源运行目录不随开源包分发，committed fixtures 已是脱敏成品）：

- **域级判级**取 coder A（`rob_RoB2_batch1_A.csv` 10 + `rob_RoB2_batch2_A.csv` 10 = 20 RoB2；`rob_ROBINSI_A.csv` 8 ROBINS-I；覆盖全 28；A=B 处两 coder 一致）。
- **overall** 取 `rob_summary.csv` 的 `overall_final`——**已反映 4 篇仲裁**（study-007 / study-012 / study-014 / study-020）。
- **4 仲裁篇的诚实边界**：域级仍用 coder A 的格子，overall 用仲裁后 summary。故 4 篇的 Overall 可能**不等于** coder A 域格的机械最差域（仲裁基于 `rob_arbitration.csv` 的 key_domain 判断覆盖了机械汇总）——此 provenance 落人审卡 `rob_example_审核卡.md`，供人审复核。
- **weight 列**从 `L9/plots/L9_forest_{NED,PED,RDEES}.csv` 的 `weight` 列按 `study_id` join 填 `weight_NED/PED/RDEES`（未进某 cell 分析的研究该列留空）。
- **显示标签**（`rob_labels_example.csv`）从 ID 对照卡机械提取并**净化内部记法**：`study-025` 原 `Okafor et al. (~2019)` 波浪年 → 净化为 `Okafor et al.`（年份 gap 入人审卡 Note，不上图，守 I-7）；对无明确作者的研究用占位作者-年（如 `Author NR (2025)`）而非 `Anon. MA thesis`（后者命中标签纪律 QC）。

---

## 7. SSOT-INDEX 登记提示（主 Agent Phase 3）

本契约 = 新 reference 文件，须登记 `review-methodology-foundations/references/SSOT-INDEX.md`：

> `meta-analysis/references/rob-figure-contract.md` —— RoB domains CSV 输入契约（`rob_traffic.py` 消费；robvis 薄映射层：判级值域→robvis 精确串 + 双面板锁定 + weighted bar 禁静默混权）。覆盖计数 +1。
