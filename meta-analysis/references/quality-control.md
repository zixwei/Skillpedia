---
ref_id: quality-control
phase: 跨阶段共用（每个 Review-Agent 派发前必读）
upstream_section: SKILL.md §3 主 Agent 角色与责任 + §14 SubAgent 任务模板
downstream_returns: SKILL.md §4 各阶段（Review-Agent 完成质量核查后回到对应阶段）
loaded_when: 当主 Agent 派发任何 Review-Agent / 写作 SubAgent 前
upstream_dependencies:
  - SSOT-AI-FAILURE-DEFENSES.md（4 类全部 — §1 引用幻觉 + §2 效应夸大 + §3 置信幻觉 + §4 采样偏倚）
  - SKILL.md §3.1 主 Agent 必读
focus: 元分析专属质量控制规则 + 4 类 LLM 失败对接（§1 §2 §3 §4 全部覆盖）
---

# Quality Control（与四铁律 + AI 失败防御对接）

## 我是哪一步

本文件是元分析跨阶段共用的质量控制核心。每个 Review-Agent / 写作 SubAgent 派发前必读。

## 读完回到哪

读完后主 Agent 在对应阶段派发 SubAgent；产出对应质量核查报告。然后回到 SKILL.md §4 当前阶段下一步。

> 本文件给元分析专属的质量控制规则，与 SSOT-AI-FAILURE-DEFENSES 4 类全部对接（§1 §2 §3 §4）。

## 目录

1. [四铁律（保留 + 元分析专属扩展）](#1-四铁律保留--元分析专属扩展)
2. [防 LLM 失败：引用幻觉（§1）](#2-防-llm-失败引用幻觉1)
3. [防 LLM 失败：效应夸大（§2）](#3-防-llm-失败效应夸大2)
4. [防 LLM 失败：置信幻觉（§3）](#4-防-llm-失败置信幻觉3)
5. [防 LLM 失败：采样偏倚放大（§4）](#5-防-llm-失败采样偏倚放大4)
6. [元分析专属反模式](#6-元分析专属反模式)
7. [4 维评审（写作后并行）](#7-4-维评审写作后并行)
8. [阻断式修缮](#8-阻断式修缮)

---

## 1. 四铁律（保留 + 元分析专属扩展）

```
铁律 1：只能用摘要中明确说的
铁律 2：不能放大或夸大
铁律 3：不能编造细节
铁律 4：不确定时用保守表达
```

### 元分析专属扩展

铁律 1 → "只能用原研究报告中明确的统计量"：
- 不允许"补充估计"原研究未报告的 SE
- 不允许把"研究 1 的 effect size 改写成研究 2 也类似"
- 信度系数缺失 → 必须按协议预设处理（替代 / 排除 / sensitivity），不允许"凭印象给一个值"

铁律 2 → "不能夸大效应量解读"：
- 严格按 Cohen 1988 + Funder & Ozer 2019 标准用形容词
- 不允许 d=0.45 用 "large"
- 不允许 r=0.15 用 "strong"

铁律 3 → "不能编造统计量、CI、p 值"：
- 所有数值来自 R/Stata 输出，不允许"凭印象"写
- 不允许"说服性"地拉宽 CI 让结果显著

铁律 4 → "不确定时用限定语"：
- k < 5 → "preliminary / a single study indicates"
- I² > 75% → "evidence is mixed"
- CI 跨过零 → "no statistically significant pooled effect, although ..."

---

## 2. 防 LLM 失败：引用幻觉（§1）

来源：SSOT-AI-FAILURE-DEFENSES §1。元分析在引用幻觉方面与其他综述同样高发：

| 高发场景 | 元分析特定形式 | 防御 |
|---|---|---|
| 编造的论文 | 凭印象引用未读论文 | MCP 验证（Semantic Scholar / OpenAlex）每条引用 |
| 错误的元数据 | 作者 / 年份 / 期刊错配 | 双盲交叉对账 + DOI 可解析校验 |
| 编造的统计量 | "Smith 2018 报告 d = 0.42"实际不存在 | 全量 grep 验证每条数值与原论文一致 |
| 凭印象的方法学 | "Hunter & Schmidt 2004 推荐 Case II"实际未推荐 | 教材方法论必引用具体页码 + MCP 验证 |

### 防御机制（应用 SSOT-AI-FAILURE-DEFENSES §1.5）

1. **每条 LLM 生成的引用 MCP 验证**（Semantic Scholar paper_relevance_search / paper_details）
2. **双盲交叉对账**：派 2 个 Citation-Verifier SubAgent（A/B prompt 隔离）独立验证
3. **诚实空缺优于编造**：MCP 不能验证 → 删除引用 + 标注"未找到原始来源"
4. **元数据原样传递**（PRES-005）：abstract / authors / year 来自 MCP 直接返回，不允许"我帮你补全"

---

## 3. 防 LLM 失败：效应夸大（§2）

来源：SSOT-AI-FAILURE-DEFENSES §2。元分析的 5 类高发症状：

| 症状 | 元分析特定形式 | 防御 |
|---|---|---|
| 形容词膨胀 | d=0.4 描述为 "large effect" | Cohen 1988 表强制使用 |
| CI 忽视 | 报告 ES 不报告 95% CI | 强制 95% CI |
| 统计 vs 实际混淆 | "p < 0.05 → 重要发现" 忽视 ES | 限定语强制 + MID 比较 |
| 异质性掩盖 | I² > 75% 仍呈现合并效应 | 异质性披露强制 + 改 subgroup |
| 元分析过度概括 | k = 3 用 "establishes" | 限定语强制（k 值） |

### 防御机制（元分析操作级）

#### 2.1 效应量解读决策表（强制使用）

| 效应量 | Small | Medium | Large |
|---|---|---|---|
| Cohen's d / Hedges' g | 0.20 | 0.50 | 0.80 |
| Pearson r | 0.10 | 0.30 | 0.50 |
| η² | 0.01 | 0.06 | 0.14 |
| OR | 1.5 | 2.5 | 4.3 |
| f² | 0.02 | 0.15 | 0.35 |

**操作规则**（详见 SSOT-AI-FAILURE-DEFENSES §2.5.1）：
- 形容词必须从此表查得
- 边界值（如 d=0.45）使用 "small-to-medium" 组合形容词
- 心理学场景同时引用 Funder & Ozer 2019：r=0.10 是 "small but explanatory"，r=0.30 是 "large"

#### 2.2 CI 强制报告

```
正确："the meta-analysis found a small effect (d = 0.32, 95% CI [0.18, 0.46])"
错误："the meta-analysis found a moderate effect (d = 0.32)"  # 缺 CI + 形容词错
错误："the meta-analysis showed significant effects"  # 缺数值 + 缺 CI
```

#### 2.3 限定语强制库

按效应大小：trivial / small / small-to-medium / medium / medium-to-large / large / very large（仅 d > 1.2）

按证据强度：preliminary / limited / emerging / consistent / strong（详见 SSOT-AI-FAILURE-DEFENSES §2.5.3）

禁用：strong / robust / pronounced（除非确认大效应）；remarkable / striking（情感色彩）；significant impact（混淆统计/实际）。

#### 2.4 反例库

| 错误 | 正确 |
|---|---|
| "X has a strong relationship with Y (r = 0.25)" | "X is weakly to moderately associated with Y (r = 0.25)" |
| "the intervention showed a large effect (d = 0.42)" | "the intervention showed a small-to-medium effect (d = 0.42, 95% CI [0.20, 0.64])" |
| "results revealed a significant impact" | "results indicated a statistically significant association of small magnitude" |
| "the meta-analysis confirmed a moderate effect (k=3 studies)" | "the limited meta-analysis (k=3) suggests a possible moderate effect, requiring replication" |

---

## 4. 防 LLM 失败：置信幻觉（§3）

来源：SSOT-AI-FAILURE-DEFENSES §3。

### 3.1 数据稀薄触发限定语（按 k）

| k | 允许的限定强度 | 强制限定语 |
|---|---|---|
| k = 1 | 仅 "single study suggests" | preliminary / a single study indicates |
| k = 2-4 | "limited evidence" | preliminary / limited evidence suggests |
| k = 5-9 | "emerging evidence" | emerging evidence suggests / appears to indicate |
| k = 10-19 | "moderate evidence" | evidence indicates / available studies suggest |
| k = 20+ | "consistent evidence" / "robust evidence" | （需配低异质性） |

### 3.2 异质性披露强制（按 I²）

| I² 范围 | 披露要求 |
|---|---|
| 0-25% | 简要提及"无显著异质性" |
| 25-50% | 必报 + 简要讨论可能来源 |
| 50-75% | 必报 + 详细讨论调节变量分析 + 限定结论 |
| > 75% | 必报 + 详细讨论 + **不允许**呈现合并效应作为主要结论 + 推荐改用 subgroup / meta-regression |

### 3.3 GRADE 等级影响表述

| GRADE 等级 | 允许的表述 |
|---|---|
| High | "evidence shows / confirms / demonstrates" |
| Moderate | "evidence indicates / suggests" |
| Low | "limited evidence / preliminary evidence suggests" |
| Very Low | "uncertain whether / available evidence is insufficient" |

### 3.4 局限性段落强制

每个元分析必须含明确的 Limitations 章节，至少覆盖：
1. 检索局限：数据库覆盖范围、语言限制、灰色文献遗漏
2. 纳入研究局限：研究质量评分分布、样本异质性、地理/人口集中
3. 综合方法局限：异质性、合并方法选择、敏感性分析结果
4. 综述本身局限：单人提取（如适用）、AI 辅助产出的特殊声明

---

## 5. 防 LLM 失败：采样偏倚放大（§4）

来源：SSOT-AI-FAILURE-DEFENSES §4。元分析特有的采样偏倚：

| 高发场景 | 元分析特定形式 | 防御 |
|---|---|---|
| 模型熟悉的论文主导 | 检索倾向于 LLM 训练数据中常见的论文 | 多数据库检索（PsycINFO + ClinicalTrials.gov + 灰色文献）+ 引文追踪 |
| 出版偏倚自然放大 | 仅含已出版论文 + LLM 偏向显著效应 | 必做 funnel + Egger（k ≥ 10）+ 心理学补充（p-curve / PET-PEESE）|
| 心理学典型场景偏向 | 检索偏向高引论文（H 指数高的学者）| 作者多样性检验 + Frontier 阶段验证（如联合 FO/SR）|
| 中文场景遗漏 | LLM 默认英文检索 → 漏中文论文 | CNKI / 万方 / VIP 检索（应用 SKILL.md §11.1 中文 MCP 回退）|

### 防御机制（应用 SSOT-AI-FAILURE-DEFENSES §4.5）

1. **多数据库 + 引文追踪**：不依赖单一 MCP 数据库
2. **作者多样性检验**：第一作者地区分布 / 性别分布 / 机构分布报告
3. **灰色文献必备**：博士论文（ProQuest）+ 会议报告 + 注册临床试验
4. **出版偏倚检验四件套**：funnel + Egger（k ≥ 10）+ p-curve + PET-PEESE / RoBMA
5. **k < 10 时不可用披露**（应用 SKILL.md §11.5）：定性披露 + Limitations 显式

---

## 6. 元分析专属反模式

| 反模式 | 错在哪 | 正解 |
|---|---|---|
| 仅基于 Q 检验选择 FE/RE | 违反 Cochrane | 看预期效应 + 异质性指标全套 |
| RE 用 Wald CI（k 小 + τ² 高） | CI 覆盖率不足 | 用 HKSJ |
| 仅报告 CI 不报告 PI | 异质性披露不全 | k ≥ 5 必报 PI |
| 忽略多效应量依赖性 → 直接 RE | SE 低估 → 假阳性 | RVE / 三层 |
| Trim-and-fill 作主分析 | Cochrane 已降级 | 仅 sensitivity |
| k = 5 跑 meta-regression | 阈值不足 | k ≥ 10 才允许 |
| 子组比较仅看子组内 P 值 | 不是子组间检验 | Q_between |
| 事后 subgroup 当确证发现 | data dredging | 明示探索性 + ICEMAN |
| 不同 SMD 变体混用（Cohen / Hedges / Glass） | 不可比 | 协议预指定唯一变体 |
| 在 raw ratio 上反算 SE | log scale 错误 | OR/RR/HR 在 log scale 反算 |
| 多时点当独立合并 | 严重违反独立性 | 标记 multi_time → RVE / 三层 |
| 双组 0 events 仍合并 | 无信息 | 排除该研究 |
| 信度校正 SE 不一致 | 校正点估计但保留原 SE | 同步校正 SE |
| 范围限制校正 Case 选错 | 反向放大偏倚 | psychmeta + 协议明示 + sensitivity |
| 跳过 unit-of-analysis 调整 | SE 严重低估 → I² 假阳性 | DE 校正 / paired / GEE |

---

## 7. 4 维评审（写作后并行）

### 5.1 Review-Citation

每个引用 MCP 验证（Semantic Scholar / OpenAlex）：
- 论文真实存在
- 作者 / 年份 / 期刊匹配
- DOI 可解析
- 关键定量发现与原研究一致

### 5.2 Review-Logic

- 论述连贯
- 因果成立
- 跨章节一致（如 L9.5 报告 I²=67%，L11 写作中也是 67%）
- 限定语与证据强度匹配

### 5.3 Review-Expression

- 去 AI 感（避免"首先...其次..."、"此外"、"综上所述"等）
- 形容词 / 限定语遵循 §2 + §3 规则
- 思想性（不堆砌而无观点）

### 5.4 Review-Format

- APA MARS Table 9 13 章节齐全
- JARS 12 处差异覆盖
- PRISMA 2020 27 条覆盖
- 字数符合用户预设

---

## 8. 阻断式修缮

修缮优先级：Citation > Logic > Expression > Format。

执行规则：
- 一次只有一个 Fix-Agent 修改 final.md
- 按问题清单逐条修
- 改完对应 Review-Agent 复验，通过后进入下一类
- 不允许并行修缮（避免冲突）

### 6.1 Fix-Citation

针对引用错误：
- 元数据错（年份 / 期刊 / 作者）→ 用 MCP 校正
- 引用论文不存在 → 移除或替换
- 关键发现与原文不符 → 重新核对

### 6.2 Fix-Logic

针对论述断裂：
- 跨章节数据不一致 → 校准（以 L9 输出为权威）
- 因果链断裂 → 补充论证或弱化结论
- 限定语错配 → 按 §3.1 调整

### 6.3 Fix-Expression

针对 AI 感：
- 替换形容词（按 §2.1 Cohen 表）
- 补充 CI（按 §2.2）
- 限定语强制（按 §2.3 + §3.1）
- 改写堆砌段落

### 6.4 Fix-Format

针对结构问题：
- 补章节（APA MARS 13 章节）
- 补 12 处差异
- 调字数
- 修订引用格式

---

## 7. 自检（综述者最终交付前）

### 7.1 协议层

- [ ] 每个 outcome 数据类型已明示？
- [ ] 选用的效应量族（每 outcome）+ 理由在协议中？
- [ ] 零事件处理方法预指定？
- [ ] Hedges' g 校正策略明示？
- [ ] artifact correction 策略明示（仅心理学）？
- [ ] unit-of-analysis 调整方案明示？

### 7.2 提取层

- [ ] 每研究 ES + SE 来源记录？
- [ ] 是否报告 reliability（仅心理学）？
- [ ] 多重测量依赖性已标记？
- [ ] 零事件研究已识别并按预设处理？
- [ ] SMD 方向已统一？

### 7.3 合并层

- [ ] 模型选择不基于 Q 显著与否？
- [ ] HKSJ CI（k > 2 + τ² > 0）？
- [ ] 95% PI 已报告（k ≥ 5）？
- [ ] 心理学场景考虑依赖性 → RVE/三层/MASEM？

### 7.4 异质性 / 偏倚 / 解读层

- [ ] 4 核心指标全报（I², τ², Q, 95% PI）？
- [ ] I² > 75% 时不仅呈现合并效应？
- [ ] Funnel + 不对称检验按效应量类型选？
- [ ] 心理学补充 PB 工具至少 1 项？
- [ ] ORBIT 矩阵已评估？
- [ ] 限定语遵循 §2 + §3？
- [ ] 95% CI 强制报告？
- [ ] Cohen 1988 + 领域校准警告？

### 7.5 报告层

- [ ] APA MARS Table 9 13 章节齐全？
- [ ] JARS 12 处差异全部对接？
- [ ] PRISMA 2020 27 条覆盖？
- [ ] R 代码 + 存放位置明示？
- [ ] 不利效应独立小节？
- [ ] Forest / Funnel plot 由 ma-plots 固定渲染器产出（SKILL §13.2，QC exit 0；labels 机械同源）？
- [ ] Limitations 章节齐全？
