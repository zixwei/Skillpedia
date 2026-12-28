---
name: yingfenshen-deai
description: >-
  Multi-platform AIGC reduction skill ("影分身降重 Skill") with dedicated platform branches for
  CQVIP (维普论文检测系统 VPCS / R729) and CNKI (知网 AIGC 检测系统). Combines platform-specific
  empirical rules (430-sample CQVIP pass-rate intelligence; 25-rule CNKI《影分身降AI知网版》+ 24
  paired management-thesis samples), dual operating modes—Mode 1 极致单项修改 (Single Ultimate
  Rewrite) and Mode 2 极致影分身 (10 differentiated variants inserted inline with yellow highlights
  and native OOXML Word comments)—plus an automated 10-to-1 winner harvesting pipeline (Harvest)
  and CNKI sentence-by-sentence coaching / sample-learning modes. Use whenever the user asks for
  影分身降重, 维普降AI, 知网降AI, 维普/知网AIGC降重, 论文标红段落改写, 十保一降重, 极致单项降重,
  or harvesting passing versions from a multi-version CQVIP/CNKI report.
---

# AIGCkiller｜降AISkill（知网 & 维普 AIGC降重工具）

本技能（`yingfenshen-deai`）采用与本工作区一致的**“总控路由 + 检测平台分支子技能按需加载 + 公共 Word/报告引擎 + 多平台 Harness 适配”**渐进式披露架构。不同检测平台的底层算法差异极大，**严禁混用平台规则**——必须先路由到对应平台分支，再按所选模式执行。

---

## 1. 平台分支路由（Platform Branch Router）

收到用户的论文与检测报告后，首先判定目标检测平台并**读取对应分支的 `SUBSKILL.md`**：

| 平台标识 (`--platform`) | 适用检测系统 | 核心规则与实证底座 | 分支入口 |
| :--- | :--- | :--- | :--- |
| **`cqvip`**（维普分支） | 维普论文检测系统（VPCS / R729 大学生版与期刊版 AIGC 风险测评） | 3 轮实战（`54.60% → 43.58% → 17.34%`）+ 430 样本色块胜率统计；本科生朴素直叙（60.5%）+ 现象倒推（46.5%）黄金配方；严禁破折号/设问腔/公文腔/电报体/咨询黑话 | [platforms/cqvip/SUBSKILL.md](./platforms/cqvip/SUBSKILL.md) |
| **`cnki`**（知网分支） | 中国知网 AIGC 检测系统（本科/硕博/期刊版） | 《影分身降AI知网版》完整 25 条核心规则 + 24 组作业成本法对比例句库 + 24 项交付前强制检查清单；重打葡萄串/落单句/密集动宾“了”/雷同骨架，善用 2–3 关联短分句与规则 19 问题式拆解 | [platforms/cnki/SUBSKILL.md](./platforms/cnki/SUBSKILL.md) |

> **关键防踩坑提醒**：维普分支与知网分支有**实质性规则冲突**（例如：维普 430 样本实测表明设问句仅 11.6% 通关故严禁使用，而知网分支规则 19 将“制度条款问题式连问拆解”列为核心利器；维普偏好极简短陈述句，知网规则 3 要求正文完整句子原则上由 2–3 个关联短分句构成并严禁落单句）。因此**务必按目标平台严格隔离执行**。

---

## 2. 双降重模式 + 自动收割（全平台通用）

确认平台分支后，确认用户的执行模式（未指明时简洁询问或依上下文推荐）：

| 模式 | 名称 | 适用场景 | 交付形态 |
| :--- | :--- | :--- | :--- |
| **Mode 1** | **极致单项修改** | 首轮降重、字数或预算受限、或仅剩少量顽固段冲刺；不做 10 份变体，直接按目标平台最强单一配方一步到位深度改写 | 原位精修 `.docx`（完整保留原排版、字体与 `[n]` 上标引文；默认干净输出，可加 `--highlight --comments` 标黄批注改动处） |
| **Mode 2** | **极致影分身（十保一）** | 高危章节/顽固标红段强攻突破；在“极致单项”底座上，为每处标红分裂出 **10 个高胜率差异化影分身**（维普 `C01–C10` / 知网 `K01–K10`），一次送检筛选最优通关版 | 测试版 `.docx`（所有标红段原位替换为 10 个**标黄**候选段，每段附原生 OOXML **Word 批注**编号与风格标签；超字数上限时自动拆卷） |
| **Harvest** | **十保一自动收割** | 用户将 Mode 2 影分身测试稿送检维普或知网并回传报告后触发 | 解析回传 PDF/HTML 报告色块，自动为每段筛选最优全黑通过版，清除所有标黄与批注，输出干净终稿 `.docx` + 残余顽固段清单 |

*(知网分支还额外支持原稿内建的 **逐句教学模式 [模式 B]** 与 **对比例句库持续学习归档模式 [模式 C]**，详见 [platforms/cnki/SUBSKILL.md](./platforms/cnki/SUBSKILL.md))。*

---

## 3. 标准 4 步执行流水线（SOP）

### Step 1：解析检测报告，严格锁定标红范围
```powershell
python .agents/skills/yingfenshen-deai/scripts/extract_report_red.py --platform <cqvip|cnki> --docx "<论文.docx>" --report "<报告.zip|.html|.pdf>" --out-dir "<工作目录>" --chunks 6
```
- 默认严格执行**“只改标红”**，未标红段落、标题、目录、图表、参考文献与附录 100% 原样保留；标橙/低疑似段或表格内标红项会在终端单独提示，由用户决定是否纳入（如需一并处理，加 `--include-medium`）。
- 若用户直接粘贴标红文本片段（无报告文件），可直接跳过脚本解析，按分支规则手工逐段处理。

### Step 2：加载平台分支规则与写作矩阵
- 维普任务：读取 [platforms/cqvip/SUBSKILL.md](./platforms/cqvip/SUBSKILL.md) 与（Mode 2 时）[platforms/cqvip/clone_matrix.md](./platforms/cqvip/clone_matrix.md)。
- 知网任务：读取 [platforms/cnki/SUBSKILL.md](./platforms/cnki/SUBSKILL.md)、[platforms/cnki/clone_matrix.md](./platforms/cnki/clone_matrix.md)，处理管理类/制度对策段或逐句教学时同步参考 [platforms/cnki/samples_abc_costing.md](./platforms/cnki/samples_abc_costing.md)。

### Step 3：改写、强校验与写入 Word
- **并行加速（Mode 2 段落数 > 6 时）**：将 `chunk_in_1..N.json` 派发给并行 `self` 子代理同时撰写（每块 5–7 段 = 50–70 个影分身），显著提升速度与变体多样性。
- **强制自动校验（退出码必须为 `0`）**：
  ```powershell
  python .agents/skills/yingfenshen-deai/scripts/validate_rewrites.py --platform <cqvip|cnki> --mode <single|clone10> --input "<chunk_in.json|red_paragraphs.json>" --output "<chunk_out.json|single_rewrites.json>"
  ```
- **保真写回 Word（保留字体/样式/`[n]` 上标，自动标黄 + 原生 OOXML 批注）**：
  ```powershell
  # Mode 1 极致单项
  python .agents/skills/yingfenshen-deai/scripts/apply_to_docx.py --platform <cqvip|cnki> --mode single --src "<论文.docx>" --meta "<red_paragraphs.json>" --rewrites "<single_rewrites.json>" --out "<输出_极致单项版.docx>"

  # Mode 2 极致影分身（可选 --split-max-chars 95000 自动拆卷）
  python .agents/skills/yingfenshen-deai/scripts/apply_to_docx.py --platform <cqvip|cnki> --mode clone10 --src "<论文.docx>" --meta "<red_paragraphs.json>" --chunks-dir "<工作目录>" --out "<输出_极致影分身十版本.docx>"
  ```

### Step 4：Harvest 十保一自动收割（回传报告后）
```powershell
python .agents/skills/yingfenshen-deai/scripts/harvest_winners.py --platform <cqvip|cnki> --src-docx "<原论文.docx>" --meta "<red_paragraphs.json>" --chunks-dir "<工作目录>" --report "<回传报告.pdf|.html|.zip>" --out "<论文_十保一收割终稿.docx>" --summary-out "<收割统计.json>"
```

---

## 4. 通用学术与合规红线
- **事实零篡改**：专业术语、作者、年份、样本量、全部数值/小数/百分比、引文上标 `[n]` 与限定词强度 100% 保真；不编造数据或文献。
- **严禁伪造第三方检测报告或篡改文件时间戳**：不生成仿制维普/知网官方 PDF 报告，不篡改 `.docx` 建立日期属性，不对任何第三方检测平台的最终分值或通过率作承诺。
