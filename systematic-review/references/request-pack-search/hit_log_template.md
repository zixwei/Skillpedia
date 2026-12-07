# 检索命中记录模板 —— L5 检索执行回执（PRISMA-S Item 13 + Item 15）

> 规范化自实战 34k 手册 §0.6。**executor 每跑完一个库填一行**，连同 `L5_export_*` 文件交主 Agent。
> 本表 = PRISMA-S Item 13（每库命中数 + 检索日期）+ Item 15（各库计数）的原始回执；主 Agent 据此产 PRISMA 流程图 Identification 框。

---

## 使用

1. 新建 `L5_检索命中记录.md`，拷入下表表头。
2. 每库一行，逐库打勾式填写。命中数填**去重前**原始命中（跨库去重由主 Agent 做）。
3. `executed_date` 回写到 request.yaml 对应库；本表 `检索日期` 列与之一致。
4. `[待平台核实]` 结论、7 种子校验结果写进「备注」列（英文库必填种子结果；中文库标"种子不适用"）。
5. 库不可达 → 命中数留空 + 备注写「阻塞：<原因>」并附 fallback 声明（见 request.yaml fallback）。

---

## 表头（每库一行）

```
| 库 | 检索路径(主路径/精度变体) | 检索式版本 | 检索日期 | 命中数(去重前) | 导出文件名 | source_db | 备注(种子校验/[待核实]结果/偏离/阻塞) |
|---|---|---|---|---:|---|---|---|
```

## 示例行（照抄格式，填真值）

```
| PsycINFO(OVID) | 召回主路径 | v1.0 | 2026-06-?? | ___ | L5_export_psycinfo_20260628.ris | PsycINFO | 7 种子命中 7/7；APA 无 ED 描述词，O 块自由词覆盖（[待核实]①结论） |
| WoS | 召回主路径(+手册允许 O 补充) | v1.0+O补充 | 2026-06-28 | 17,182 | L5_export_wos_20260628_combined.ris | WoS | 18 批导出合并；第004批曾非 Full Record 已重导；7 种子校验：见回报 |
| CNKI | 专业检索召回主路径(SU/FT 等价改写) | v1.0-平台语法等价 | 2026-06-28 | 1,347 | L5_export_cnki_20260628.csv | CNKI | 种子不适用(均英文)；155 条列表页补齐标 list_only |
```

---

## 字段说明（对齐 request.yaml）

| 列 | 来源 / 语义 |
|---|---|
| 库 | request.yaml `db_id`（+ 平台，如 PsycINFO(OVID)） |
| 检索路径 | 主路径 / 精度变体（用了哪条；精度变体须注触发原因，如"O 块过大") |
| 检索式版本 | request.yaml `frozen_strategy_version`；平台语法等价改写标 `-平台语法等价` |
| 检索日期 | 实际检索日 = request.yaml 该库回写的 `executed_date` |
| 命中数(去重前) | 该库原始命中；库不可达留空 + 备注写阻塞 |
| 导出文件名 | request.yaml `filename`（实际检索日填 YYYYMMDD） |
| source_db | request.yaml `source_db_tag`（ingest 计数键） |
| 备注 | 7 种子校验(英文库)/`[待平台核实]`结论/偏离(如 Embase Emtree 爆炸改 ti/ab/kw)/阻塞原因 |

> 注册库（ClinicalTrials/ICTRP/ChiCTR/OSF/PROSPERO）属 request.yaml `other_methods`，**单列在本表末尾或另表**，PRISMA 归"其他来源"框，不混入书目数据库计数。
