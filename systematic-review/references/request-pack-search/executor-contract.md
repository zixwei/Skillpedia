# 检索请求包 —— 可插拔 executor IO 契约

> 外包交接包五件套之「执行器契约」（模式层见 `review-methodology-foundations/references/OUTSOURCING-HANDOFF-PATTERN.md`）。
> 定义**任何检索执行器**（人 / 另开 CC session / Codex / 专用检索 skill）的输入输出边界，使其**逐库可插拔、拿到即能干、不需回主 session 追问**。

---

## 1. 契约概览（一句话）

**输入** `request.yaml`（或其中单库条目）→ 执行器跑检索、导出题录 →
**输出** 每库一个 `L5_export_<db_id>_<YYYYMMDD>.<ext>` 导出文件 + `hit_log` 一行 + **回写该库 `executed_date`**。

执行器**可逐库混搭**（实战即混搭：Codex 跑英文库 / API 跑注册库 / 人工兜底中文库）。同一 request.yaml 的不同库可交给不同执行器，回执格式统一。

---

## 2. 输入契约

| 输入 | 形态 | 说明 |
|---|---|---|
| `request.yaml` | 机读 SSOT（schema 见 `request.template.yaml`） | 全库任务单；或只投**单库条目**（`databases[]` 的一项 + 顶层 `meta`/`limits`/`seed_dois`）给某执行器 |
| `per_db/<db_id>.md` | 人读卡（渲染产物） | 由 `render_search_pack.py` 从 request.yaml + db-quirks 渲染；人/agent 直接照做。**卡是 YAML 的视图，不是第二真源** |
| `export_contract.md` | 格式契约 | 白名单/黑名单格式 + 契约字段；执行器导出前必读 |

执行器**只读 request.yaml + 卡**即可执行，无需访问主 session 的其他上下文。

---

## 3. 输出契约（executor 回填三件）

### 3.1 导出文件 `L5_export_<db_id>_<YYYYMMDD>.<ext>`
- 命名 = request.yaml `filename`（`YYYYMMDD` = 实际检索日）。
- 格式 = request.yaml `export.format`，须在 `export_contract.md` **白名单**（RIS/CSV/BibTeX），非黑名单（NoteExpress/RefWorks/EndNote-enw/CAJ-CITE/NoteFirst）。
- 内容 = 含**契约字段**（见 §4）；摘要尽量保留（供 L6 筛选）。
- 命中 > `export.batch_limit` 时分批导出，多文件同源或合并 `..._combined.ris`。

### 3.2 命中记录行（`hit_log_template.md` 一行）
- 库 / 检索路径 / 检索式版本 / 检索日期 / 命中数(去重前) / 导出文件名 / source_db / 备注。
- 英文库（`seed_dois_applicable=true`）备注必填 7 种子校验结果；`[待平台核实]` 结论一并写入。

### 3.3 回写 `executed_date`
- 执行器把该库实际执行日写回 request.yaml 对应 `databases[].executed_date`（`null`→`YYYYMMDD`）。
- 这是**闭环回执点**：主 Agent 据 `executed_date` 判断哪些库已跑、rerun_policy 是否触发。

### 3.4 库不可达 → fallback（不是静默跳过）
- 执行器无法访问某库时，**不留空走人**：命中记录写「阻塞：<原因>」，并按 request.yaml 该库 `fallback.prisma_s_statement_template` 产出 PRISMA-S 声明。
- `fallback.skip_allowed=false`（核心库）→ 必须回报阻塞 + 声明，主 Agent 决定替代覆盖；`=true`（可选库）→ 可跳但须 PRISMA-S 显式声明「未检索 X 及原因」。

---

## 4. 契约边界 —— 契约零新发明（★load-bearing 声明）

**执行器交回的导出题录契约 = 实战 34k 手册 §11 的七个契约字段**：

```
record_id(脚本自动生成) · title · authors · year · venue(≠journal) · doi · abstract
```

（扩展字段 source_db / volume / issue / pages / url / pub_type 有则一并读，无不致命。）

**全请求包 schema 唯一新发明字段 = `executed_date`**（executor 回写位；PRISMA-S Item 13 硬要求，R5 A9 授权）。
其余 request.yaml 字段全部来自 —— 手册 §11 七字段 / E-Q1 请求包 schema 设计 / 04a 冻结卡 / PRISMA-S 标准条目（limits=Item 6/7/9、rerun_policy=Item 12、platform_url/interface_version=Item 3、other_methods=PRISMA 其他来源列）。

> 这条边界是 G6「契约零新发明」验收的落点：executor 契约不引入手册 §11 之外的字段，唯一增量 `executed_date` 是回执闭环所必需。

---

## 5. Codex prompt 视图 —— 缓建（V3 延期）

**本包不产 Codex 专用执行 prompt 视图。** 原因：真实检索执行早已是 Codex + CDP 接管已登录 Chrome 的混合形态（非"人肉浏览器粘贴"），其 prompt 形态应与**用户 pending 的检索 skill** 对齐；skill 到货前预写 Codex 视图会形态对内容错、返工。

- 现阶段 executor 契约文档（本文件）+ 人读卡 `per_db/<db_id>.md` 已足以驱动**人 / 通用 CC session / 通用 Codex** 执行。
- **V3（待用户检索 skill 到货）**：新增 `codex_prompt/<db_id>.md` 自包含 Codex 执行 prompt 视图，从同一 request.yaml 渲染（公理 2 同源，不手写第二遍），与检索 skill 的 IO 对齐。
- 契约字段边界（§4）**在 V3 不变**：Codex 视图仍产同样的 `L5_export_*` + hit_log 行 + executed_date 回写，唯一新字段仍只有 executed_date。

---

## 6. 边界（executor 不做）

- **不去重**：跨库去重走主 Agent `ingest_search_exports.py` Bramer 6 步。
- **不筛选**：纳排是 L6 双盲筛，不在检索阶段。
- **不下全文**：全文获取在 L6 筛选后（见 `request-pack-fulltext/`）。
- **不改检索式逻辑**：`frozen_strategy_version` 已冻结；只可现场核实 `verify_onsite` 项，改检索式须重跑全流程。
