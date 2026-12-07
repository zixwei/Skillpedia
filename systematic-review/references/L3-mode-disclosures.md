---
ref_id: L3-mode-disclosures
phase: L3 → L11（学习模式简化点披露）
upstream_section: SKILL.md §9.3 学习模式 5 简化点的诚实披露原文模板
downstream_returns: 主 Agent 在 L11 写作时把对应模板复制到 Methods / Limitations 节
loaded_when: 主 Agent 在学习模式下（应用 §4.2.1 4 项判定矩阵 = 2/4 时切到学习模式 OR 用户主动声明）准备 L11 写作时；OR 严格模式下任一 Tier 2 项被跳过时
upstream_dependencies:
  - decisions/03_mode_decision.md（明确简化点清单）
  - SKILL.md §9.2 学习模式定义
  - SSOT-MODE-PROFILES.md §4.4 系统综述子集
focus: 提供学习模式 5 个简化点（PRESS / 双盲 / GRADE / AMSTAR 2 / 协议未注册）的完整三段披露原文，用户复制即可用。每段必含教材原假设 / LLM 实现差异 ≥ 3 处 / 缓解措施 + Limitations 披露。
---

# L3 模式简化点的诚实披露原文模板

## 我是哪一步

本文件是**学习模式专用披露文档**，跨 L3-L11 阶段使用：L3 决定模式 → L11 写作时按本文件复制对应披露段到 Methods / Limitations。**严格模式不使用本文件**，但如果严格模式跳过任一 Tier 2 项（如 PRESS / ROBIS），仍可借鉴本文件相应段落。

## 读完回到哪

主 Agent 完成本文件加载后，按 `decisions/03_mode_decision.md` 确认实际触发的简化点，逐一复制下方对应模板到主稿 Methods / Limitations。**不允许"段 1 + 段 3"省略段 2**（违反 PRES-002 写作四铁律 + C4 严格约束）。

---

## 1. 简化点 1：跳过 PRESS 同行评审（L4 阶段）

**段 1（教材原假设）**：The Cochrane Handbook v6.5 §4.4.5 recommends Peer Review of Electronic Search Strategies (PRESS) by an information specialist, where a second reviewer assesses the search strategy against the PRESS Guideline 6 evaluation criteria.

**段 2（LLM 实现差异）**：In the present review (learning mode), we implemented PRESS using a single LLM SubAgent self-evaluation rather than independent peer review. This implementation differs from the textbook procedure in 3 respects: (1) the same SubAgent that designed the strategy also evaluated it, lacking the independence of human peer review; (2) the SubAgent's self-evaluation may inherit blind spots from its initial design; (3) we did not engage a human information specialist as the textbook requires.

**段 3（缓解措施 + Limitations 披露）**：We mitigated (1) by using a strict PRESS Guideline 6 self-checklist, (2) by reporting the search strategy with full transparency for reader verification, and (3) by acknowledging this limitation in the Discussion (Limitations section) as a deviation from strict-mode systematic review standards.

---

## 2. 简化点 2：双盲筛选降级（L6 阶段）

**段 1（教材原假设）**：Cochrane Handbook §4.6 + AMSTAR 2 Item 5 require dual-blind screening with two independent reviewers and Cohen's κ reporting on the full set of records.

**段 2（LLM 实现差异）**：In learning mode, we used a single LLM SubAgent for screening + 20% sample manual audit. This differs in 3 respects: (1) no second independent agent reviewing all records, eliminating cross-checking on 80% of records; (2) Cohen's κ is computed on the 20% sample only, not the full set; (3) disagreements within the 20% sample are arbitrated by a second SubAgent, but disagreements outside the sample are not detected.

**段 3（缓解措施 + Limitations 披露）**：We mitigated (1) by reporting the audit κ alongside the full screening log, (2) by selecting the 20% sample with stratified random sampling to ensure coverage of marginal cases, and (3) by acknowledging this limitation in the Discussion as a deviation from strict-mode AMSTAR 2 compliance. We further note that AMSTAR 2 Item 5 (dual screening) is not satisfied at the strict mode bar, which limits our self-assessment ceiling to Moderate.

---

## 3. 简化点 3：跳过 GRADE 证据等级（L10 阶段）

**段 1（教材原假设）**：Cochrane Handbook v6.5 Ch.14 + GRADE Working Group recommend GRADE evaluation for each key outcome (5 downgrading factors: RoB / Inconsistency / Indirectness / Imprecision / Publication Bias; 3 upgrading factors for NRSI: Large Effect / Dose-Response / Plausible Confounders Reduce; plus a Summary of Findings table).

**段 2（LLM 实现差异）**：In learning mode, we did not perform GRADE evaluation. This differs from the textbook procedure in 3 respects: (1) no formal certainty rating per outcome (High/Moderate/Low/Very Low); (2) no Summary of Findings table with absolute risk estimates per outcome; (3) Discussion is qualitative ("limited evidence suggests") rather than tied to certainty levels with explicit downgrading rationale.

**段 3（缓解措施 + Limitations 披露）**：We mitigated (1) by qualitatively flagging outcomes with limited evidence ("preliminary support" / "with low certainty") in the Discussion, (2) by reporting RoB summary at the study level for reader-led inference of evidence strength, and (3) by acknowledging in Limitations that the absence of GRADE limits the strength of conclusions and the comparability of this review with publication-grade systematic reviews.

---

## 4. 简化点 4：跳过 AMSTAR 2 自评（L12 阶段）

**段 1（教材原假设）**：Shea et al. 2017 *BMJ* AMSTAR 2 (16 items, 7 critical domains) is the standard self-assessment tool for systematic review confidence rating. The output is one of four levels: High / Moderate / Low / Critically Low.

**段 2（LLM 实现差异）**：In learning mode, we did not complete AMSTAR 2 self-assessment. This differs in 3 respects: (1) no overall confidence rating, leaving readers without a benchmark against published systematic reviews; (2) no per-item documentation of methodological compliance, hindering reproducibility audits; (3) the review's quality cannot be benchmarked against publication thresholds (Moderate or High required for top-tier journals).

**段 3（缓解措施 + Limitations 披露）**：We mitigated (1) by listing all simplification points (this Limitations section as a comprehensive map of deviations), (2) by transparently documenting the learning-mode designation in the title/abstract, and (3) by acknowledging that this review is intended for course/proposal use, not publication-ready submission.

---

## 5. 简化点 5：协议未注册（L3 阶段）

**段 1（教材原假设）**：Cochrane v6.5 + AMSTAR 2 Item 2 (Critical Domain 1) require pre-registered protocol in PROSPERO / OSF / PRECISE-CHINA prior to literature search execution. The protocol date establishes a public timestamp.

**段 2（LLM 实现差异）**：In learning mode, we did not formally register the protocol. This differs in 3 respects: (1) no public timestamp of protocol date prior to search, eliminating third-party verification of pre-specification; (2) deviations from the initial protocol cannot be third-party verified, opening risk of post-hoc rationalization; (3) AMSTAR 2 Critical Domain 1 is not satisfied, which limits the self-assessment ceiling to **Low** regardless of other domains.

**段 3（缓解措施 + Limitations 披露）**：We mitigated (1) by drafting a protocol document dated prior to search execution (available on request from the corresponding author), (2) by documenting any modifications during the review process in an appendix with explicit dates, and (3) by acknowledging this Critical Domain 1 limitation in the Discussion. We explicitly state that the absence of pre-registration limits the credibility of this review for evidence-based clinical / policy decisions.

---

## 6. 严格模式 Tier 2 项跳过的披露（可选扩展）

如果严格模式选择跳过任一 Tier 2 项（PRESS / ROBIS / Open Science 披露），借鉴本文件 §1（PRESS）/ §2（双盲不适用）的结构构造对应披露原文。每段仍按三段体例。

---

## 7. 自检（嵌入主稿前）

- [ ] 实际触发的简化点已逐一对照 `decisions/03_mode_decision.md`
- [ ] 每个简化点都嵌入了完整三段披露（无"段 1 + 段 3"省略段 2）
- [ ] 每段段 2 含 ≥ 3 处差异列举
- [ ] 段 3 含 "We acknowledge ... in the Discussion (Limitations section)" 或中文等价
- [ ] AMSTAR 2 自评（如有）已对应反映各简化点（特别 Item 2 / Item 5 / Item 13/14）
