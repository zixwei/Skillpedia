# db-quirks — 逐库导出陷阱知识库（检索请求包资产）

> **用途**：把 L5 手动检索时"每个库怎么访问、导什么格式、导出步骤、会踩什么坑、库不可达怎么办"的实战知识，沉淀成**渲染器可解析 + 人可读**的结构化知识库。`render_search_pack.py`（检索请求包渲染器）读本文件，把每库陷阱**融合进 `per_db/<db_id>.md` 人读卡**；未来每次检索复用，不必再临场发挥。
>
> **与 34k 手册的关系**：本文件 = 手册逐库节（访问/粘贴块/导出/陷阱/QC）与两份运行日志（`L5_执行计划.md` 逐库执行 + `L5_检索命中记录.md` 逐库命中）中**导出陷阱部分的结构化沉淀 + 泛化**。它是"搬运 + 结构化 + 泛化"，**不重写手册的内容层**（检索式母式、纳排逻辑、PRISMA-S 语义等仍以手册与 `04a` 冻结卡为权威）。陷阱一律从"本次踩过什么坑"泛化为"本类库的通用陷阱"，既留实战锚点又对未来运行通用。
>
> **解析契约（渲染器据此抽取，勿改字段名）**：每库一节，标题严格 `## <db_id>`（小写，= `request.yaml` 的 `db_id`）。节内固定五个字段，每个一行、以 `- **<field>**:` 开头、内容在同一物理行内（`access` / `export_preferred` / `export_steps` / `traps` / `fallback`）。渲染器按字段标题抽取，字段缺失优雅降级。标题下的 `> …` 描述行是人读用途，非字段，渲染器忽略。
>
> **维护不变式**：新增 / 改名 / 删除任一库节，必须**同步 `request.template.yaml` 的 `databases[].db_id`** 与 **`review-methodology-foundations/references/SSOT-INDEX.md` 的 file-resolver 登记**（本文件路径：`skills/systematic-review/references/db-quirks.md`）。`db_id` 是本文件、`request.yaml`、渲染器三方的连接键，任一处改名而不同步，渲染器将解析不到该库陷阱。
>
> 覆盖 14 库：书目库 9（psycinfo / wos / scopus / embase / cnki / wanfang / vip / proquest / gscholar）+ 注册库 5（clinicaltrials / ictrp / chictr / osf / prospero）。实战锚点日期：2026-06-28。

---

## psycinfo

> APA PsycINFO — 心理学第一核心库（v1.0 检索母式即出自它）。北大通常同时有 OVID 与 EBSCOhost 两入口。

- **access**: 北大图书馆→数据库→检索 "PsycINFO"/"APA PsycInfo"；通常同时提供 OVID 与 EBSCOhost 两平台入口，优先 OVID（母式即 OVID 语法可直接粘贴）。
- **export_preferred**: RIS（务必含 Abstract）。OVID 选 "Complete Reference"；EBSCO 走 "Direct Export in RIS Format" 且显示设置调为"详细引文 + 摘要"。
- **export_steps**: OVID：勾选/全选→Export→格式选 RIS/Reference Manager→Fields 选 Complete Reference（含 Abstract）→下载。EBSCO：结果页→Share/Export→Direct Export in RIS Format；导出前把显示设置调为"详细引文 + 摘要"确保 AB 字段进文件。
- **traps**: 【实战真踩·双入口双阻塞】OVID 机构登录可成功但资源列表可能不含 PsycINFO（只列 Ovid MEDLINE/BIOSIS 等）；EBSCO `defaultdb=psyh` 走 IP 授权可能返回 `ip_not_configured`、走机构条目可能被要求 EBSCO 账号/邮箱——两入口都可能对同一机构失效。→泛化：**订阅平台"能登录 ≠ 该库在所在机构授权范围内"，两入口都试；都不通即触发 fallback，绝不臆造为"已检索"**。另：主路径不加 `limit to human`（human 限定会静默丢弃 PO 字段空缺的人类记录，与召回优先抵触）。
- **fallback**: 核心库（`skip_allowed: false`），不可静默跳过。两平台均不可访问 → 记录入口阻塞证据（登录结果 / 报错码），出 PRISMA-S skip 声明（"计划检索 PsycINFO，因机构订阅入口阻塞未获实库访问"）并**回报主 Agent 决定换入口 / 延期**。

---

## wos

> Web of Science Core Collection — 英文综合库，兼引文追踪主力（Cited Reference Search）。

- **access**: 北大图书馆→数据库→Web of Science→进入后选 Core Collection→检索字段切到高级检索(Advanced Search)。
- **export_preferred**: RIS，Record Content = **Full Record**（含摘要 + DOI）。
- **export_steps**: 结果页→Export→"RIS (other reference software)"→Record Content 选 Full Record→下载；命中 >1000 分批导出后合并（或多文件交付，均可摄入）。
- **traps**: 【实战真踩】① **单批上限 ~1000 条/批**，大命中须分批（实战 17,182 条分 18 批合并）。② **Record Content 必须逐批核为 Full Record**：实战第 004 批曾误导为非 Full Record（缺摘要），QC 发现后重导 3001–4000 替换、旧文件移入 excluded 目录不纳入合并。→泛化：**分批导出时每批都要核 content level 一致，非 Full Record / 缺摘要的批次单独重导，别让一个坏批次污染合并文件**。③ 命中数因去重 / 重导可与 hit_log 有小额差（实战 Δ=17），属正常容差、非错误。
- **fallback**: WoS 平台不可访问 → PRISMA-S skip 声明。注：WoS 亦是后续引文追踪主力，L5 本阶段只导主路径题录即可。

---

## scopus

> Scopus — Elsevier 英文综合库，主题噪音较高（手册标注）。

- **access**: 北大图书馆→数据库→Scopus→Advanced search/高级检索。实战经普通 Chrome + CDP 接管已登录北大机构会话访问（避免重复机构登录）。
- **export_preferred**: RIS，导出时勾选 Citation information + Bibliographical information + Abstract & keywords（确保 DOI + 摘要进文件）。
- **export_steps**: 结果页→Export→RIS Format→勾选上述三类内容→下载。
- **traps**: 【实战真踩】导出时**若不显式勾 "Abstract & keywords" 会缺摘要 / 关键词**，须导后逐项核字段完整度（实战 QC：1,860 条中摘要 1,837、DOI 1,750、关键词 50,076 行）。手册标注 Scopus 主题噪音较高，ICC 安全网(`W/5`)可选加、噪音略高。→泛化：**导出对话框的"内容层级"勾选项是缺摘要的头号来源，默认档常不含摘要，务必显式勾满并导后核字段**。CDP 接管已登录 Chrome 是英文订阅库的通用可行访问路径。
- **fallback**: 不可访问 → PRISMA-S skip 声明（主题覆盖可由 WoS 部分补，但须显式声明未检索 Scopus）。

---

## embase

> Embase — Elsevier 生物医学库，可选；受控词 Emtree 会自动爆炸。

- **access**: 北大若订阅 Embase（embase.com 或 OVID 平台）则做；**无订阅可跳过**，但须在 PRISMA-S Item 1 + Limitations 显式声明"未检索 Embase 及原因"。
- **export_preferred**: RIS（含 Citation + Bibliographical + Abstract/index terms/keywords）。
- **export_steps**: 结果→Export→RIS/EndNote 格式（含摘要）→下载。
- **traps**: 【实战真踩·受控词爆炸】Emtree 主题词会被平台**自动 explode**：实战手册 Emtree 主干（`'emotion'/exp AND 'differentiation'/exp …`）被 Embase 自动扩展，命中 19,480 条且首屏出现明显生物医学噪音；为控质量改用同节 **ti/ab/kw 自由词路径**降到 1,337 条并记录偏离。→泛化：**生物医学库的受控词 explode 在跨学科 / 心理主题上会灌入海量噪音，遇首屏明显跑题就切自由词 ti/ab/kw 路径，并在命中记录写明偏离**。主路径不加 `[humans]/lim`（同 PsycINFO，recall-first）。
- **fallback**: 无订阅 / 不可访问 → 跳过 + PRISMA-S Item 1 与 Limitations 显式声明原因（Embase 为可选库，`skip_allowed` 可为 true）。

---

## cnki

> 中国知网 CNKI — R6 中文必检库；默认推荐格式脚本全解析不了。

- **access**: 北大图书馆→数据库→中国知网 CNKI→**专业检索**（推荐，可粘贴布尔式）或高级检索。实战经北大/CARSI 机构授权。
- **export_preferred**: CSV（"自定义"/Excel 导出后另存 CSV UTF-8）优先；BibTeX 次选。
- **export_steps**: 勾选命中→"导出与分析→导出文献→自定义"（或 Excel）→**务必勾选 题名/作者/来源/发表年/摘要/DOI/文献类型**→得 `.xls` 后用 Excel 另存为 "CSV UTF-8（逗号分隔）"。次选 BibTeX（常缺摘要 / DOI，要保摘要优先 CSV）。
- **traps**: 【实战真踩·黑名单格式 + 分批截断】① **默认推荐的 NoteExpress / RefWorks / EndNote / CAJ-CITE / NoteFirst 格式脚本全解析不了**，必须改 CSV / BibTeX。② **自定义 xls 分批导出会截断 / 漏行**：实战 27 批 xls 中 155 条图书 / 章节等记录因未逐条返回或标题截断，用**列表页题录补齐并标 `list_only`**。→泛化：**CNKI 自定义 xls 分批导出对图书 / 章节 / 长标题记录易截断或漏行，用列表页主清单补齐并标记 list_only，别让分批导出静默丢记录**。③ 中文库种子校验不适用（7 种子均英文）；CSV 编码脚本有 utf-8/gbk/gb18030 三级兜底但 UTF-8 最稳。
- **fallback**: 机构授权失效 → 换 CARSI / 校外 VPN 或延期。CNKI 为 R6 中文必检库，不可静默跳过，须回报主 Agent。

---

## wanfang

> 万方数据 — 中文 + 学位论文库；批量导出常被登录墙 + 黑名单格式锁死。

- **access**: 北大图书馆→数据库→万方数据知识服务平台→高级检索。
- **export_preferred**: CSV（"自定义"/Excel 导出后另存 UTF-8）优先；BibTeX 次选。
- **export_steps**: 高级检索主题主路径→文献类型限定 期刊论文 + 学位论文 + 会议论文→导出选自定义/Excel 勾 题名/作者/来源/年/摘要/DOI/文献类型→另存 CSV UTF-8。
- **traps**: 【实战真踩·导出通道被锁】**批量导出弹框常导向个人登录，且仅暴露黑名单格式**（NoteExpress / RefWorks / NoteFirst / EndNote / BibTeX）——实战因此**改用列表页 DOM 抓取 + 逐条详情页补字段**，自建一行一记录 UTF-8 CSV（105 条）。→泛化：**当平台批量导出被登录墙 / 黑名单格式锁死时，退化到"列表页 DOM 抓取 + 详情页补字段"自建 CSV，是保住题录的通用兜底**。万方布尔能力弱于 CNKI，主题宽检后靠 L6 人工筛。
- **fallback**: 导出通道全锁 → 列表页 DOM + 详情页自建 CSV（见 traps）；仍不可得则 PRISMA-S 声明未检索万方及原因。

---

## vip

> 维普 VIP 中文期刊平台 — 与 CNKI 重叠高，仅作冗余校验，便利时再做。

- **access**: 北大图书馆→维普中文期刊服务平台→专业检索/高级检索（支持 `SU=主题词`/`T=篇名`/`K=关键词`）。
- **export_preferred**: CSV（勾 题名/作者/来源/年/摘要/DOI）；BibTeX 次选。
- **export_steps**: 用 `主题词/篇名/关键词="..."` 精确引号式检索→从结果列表导出 CSV；详情页跳登录/人机验证时改用结果列表（多页）字段自建 UTF-8 CSV。
- **traps**: 【实战真踩·模糊式爆炸】**未加引号的模糊式会命中爆炸**：实战初始模糊式命中 732,575 条明显过宽、弃用，改**精确引号式**降到 72 条（其中 1 条专利按手册排除，最终 71）。→泛化：**VIP 模糊匹配默认过宽，中文主题词务必加引号走精确式，否则命中量失控**。详情页跳转登录 / 人机验证 → 无法逐条补 DOI，用结果列表页字段自建 CSV。CNKI/万方默认推荐的 NoteExpress/RefWorks/NoteFirst 等黑名单格式同样避免。
- **fallback**: VIP 为可选冗余库，中文覆盖已由 CNKI + 万方保证；不可访问可跳过，PRISMA-S 记为可选未做。

---

## proquest

> ProQuest Dissertations & Theses (PQDT) Global — 英文学位论文 / 灰色文献主源。

- **access**: 北大图书馆→数据库→ProQuest Dissertations & Theses (PQDT) Global。北大机构授权访问。
- **export_preferred**: RIS（含摘要）；实战另附 CSV / JSON。
- **export_steps**: 命令行/高级检索走 `ab(...) OR ti(...)` 主题式→结果→Export/Save→RIS（含摘要）→下载。
- **traps**: 【实战真踩·导出阈值触发验证】**原生批量导出到一定条数触发人机验证**：实战原生 RIS 成功导前 50 条即触发验证 → **保留该 50 条 RIS 作审计文件，验证解除后用已认证详情页重建完整 RIS/CSV/JSON**（185 条，解析失败 0）。→泛化：**ProQuest 等库原生批量导出有条数阈值触发人机验证；别丢已导的部分（留作审计），验证解除后从已认证详情页重建完整题录**。PDF 链接非全有（实战 185 条中 156 条有）。
- **fallback**: 机构授权失效 → 换入口 / 延期；PQDT 为英文学位论文 / 灰色文献主源，不可静默跳过，须声明。

---

## gscholar

> Google Scholar 前 200（经 Publish or Perish 导出）— 召回补充、非主源。

- **access**: GS 网页端无批量导出，用免费工具 **Publish or Perish (PoP)**（harzing.com）批量查询导出；仅作召回补充，按 Haddaway 2015 只取相关性**前 200 条**。
- **export_preferred**: RIS 或 CSV（PoP 导出）。GS 题录通常无摘要，脚本可接受摘要为空。
- **export_steps**: PoP→新建 Google Scholar 查询→Keywords 填最核心短语（GS 布尔能力弱，用几个核心 OR 即可）→Maximum results=200→取前 200→Save/Export 选 RIS 或 CSV。
- **traps**: 【实战真踩·工具 + 分页双坑】① **PoP 需先装且原生保存面板不稳**：实战 PoP 未安装先阻塞（把解包出的 `.app` 放入应用目录 + macOS 无障碍脚本解决，未用 Computer Use）；保存面板不稳 → **从 PoP 原始 JSON 缓存（Results6）生成 RIS/CSV，并保留 raw JSON + 查询日志作审计**。② **GS 实返常远小于设定上限**：实战 Maximum=200 但 PoP 日志 start=80 后返 0、实返 80。→泛化：**GS/PoP 实际命中受 GS 分页限制常远小于设定上限，以 PoP 日志实返数记命中，别写设定上限**。GS 题录通常无摘要。
- **fallback**: PoP 不可用 / GS 限流 → 记录已获条数 + 保留原始 JSON 审计，PRISMA-S 注明"GS 前 N 条（PoP，实返 N）"。

---

## clinicaltrials

> ClinicalTrials.gov — 试验注册库；反出版偏倚。属"其他来源"，PRISMA 计数单列、不混入书目数据库计数。

- **access**: clinicaltrials.gov（含 API）。Other terms 字段填精确短语；实战经 ClinicalTrials.gov API 检索。
- **export_preferred**: CSV（结果 Download→CSV；或 API 拉取）。
- **export_steps**: Other terms 填 `emotion differentiation`/`emotion granularity` 等精确短语→结果 Download→CSV，命名 `L5_export_clinicaltrials_YYYYMMDD.csv`（source_db 标签 `ClinicalTrials`）。
- **traps**: 【实战·精确短语控宽】**未加引号检索过宽**，须用精确短语（实战 API 精确短语命中 7 条）。**属注册库 / 其他来源，PRISMA 计数单列、不混入书目数据库计数**；不按 trial status 限制（招募中 / 已完成 / 终止都要）。
- **fallback**: 网页导出不便 → 走 API；均不可得则手录 CSV（列头 `title,authors,year,venue,doi,abstract`，`venue` 填 ClinicalTrials，注册号可放 abstract）。

---

## ictrp

> WHO ICTRP Search Portal — 世卫试验注册元检索库；属"其他来源"，PRISMA 单列。

- **access**: WHO ICTRP Search Portal（trialsearch.who.int），浏览器表单检索。
- **export_preferred**: CSV（可导 CSV/XML，XML 须转 CSV 或手录）。
- **export_steps**: 表单检索→导出 CSV/XML→XML 转 CSV 或手录，命名 `L5_export_ictrp_YYYYMMDD.csv`（source_db 标签 `ICTRP`）。
- **traps**: 【实战真踩·须显式 Boolean】**多词检索不隐式 AND，须显式写 Boolean**：实战用 `emotion AND differentiation`/`emotional AND granularity`/`RDEES`（非裸多词）命中 10 条。→泛化：**ICTRP 表单不隐式 AND 多词，须显式写 Boolean，否则召回错**。导出可能只给 XML，须转 CSV。注册库单列计数，不按 trial status 限制。
- **fallback**: 导出仅 XML / 不便 → 手录 CSV（列头同 clinicaltrials，`venue` 填 ICTRP）。

---

## chictr

> 中国临床试验注册中心 ChiCTR — 中文注册库；多为手录。属"其他来源"，PRISMA 单列。

- **access**: 中国临床试验注册中心（chictr.org.cn），注册题名检索；中英文词都检。
- **export_preferred**: CSV（多为手录）。
- **export_steps**: 检索 `情绪粒度`/`情绪分化` + 英文词→多数须手录进 CSV（列头 `title,authors,year,venue,doi,abstract`，`venue` 填 ChiCTR，注册号放 abstract）。
- **traps**: 【实战真踩·0 命中留痕】**ChiCTR 常无批量导出 → 基本手录**。**0 命中也要显式留痕**：实战 5 词检索（`情绪粒度`/`情绪分化`/英文三词）均 0 命中，仍**保留空 CSV 表头 + 原始页面记录**。→泛化：**注册库 0 命中须显式留空表头 + 检索截图/记录；零命中也是 PRISMA-S 数据点，不是"没记录"**。
- **fallback**: 无导出功能 → 手录（含 0 命中留痕）。

---

## osf

> OSF Registries — 开放科学预注册库；短缩写易假阳性。属"其他来源"，PRISMA 单列。

- **access**: OSF Registries（osf.io/registries，含 API）。标题 / 描述检索；实战经 OSF Registries API。
- **export_preferred**: CSV（多为手录 / API 拉取）。
- **export_steps**: 检索 `emotion differentiation`/`granularity`/`RDEES`→对描述字段做主题词后过滤→手录 / 导出 CSV，命名 `L5_export_osf_YYYYMMDD.csv`（source_db 标签 `OSF`）。
- **traps**: 【实战真踩·缩写假阳性】**RDEES 等缩写在描述字段有假阳性**：实战对 description 字段做主题词后过滤，去除 `awardees` 等 RDEES 假阳性后命中 89。→泛化：**注册库全文 / 描述检索对短缩写（RDEES 等）易假阳性，须主题词后过滤剔除无关命中**。注册库单列计数。
- **fallback**: API 不可用 → 网页检索 + 手录 CSV（列头同 clinicaltrials，`venue` 填 OSF）。

---

## prospero

> PROSPERO — 系统综述方案注册库；双重目的：查在研方案 + 查是否已有同主题方案避撞车。属"其他来源"，PRISMA 单列。

- **access**: PROSPERO（crd.york.ac.uk/prospero，新版含 API）。检索 `emotion differentiation`/`emotion granularity` intervention。
- **export_preferred**: CSV（新版 API 返回 RIS，转 CSV；或手录）。
- **export_steps**: 检索→新版前端接口 `/PROSPERO/api/search` 返回 RIS→保留 RIS 审计文件→转 CSV，命名 `L5_export_prospero_YYYYMMDD.csv`（source_db 标签 `PROSPERO`）。
- **traps**: 【实战·方案库非结果库】PROSPERO 是**方案注册库不是结果库**——命中含"是否有竞争 / 同主题方案"信息须记录（避免重复选题、撞车）。**新版 API 返回 RIS 而非 CSV**，须转换并保留 RIS 审计文件（实战命中 9）。注册库单列计数。
- **fallback**: API / 导出不可用 → 手录 CSV（列头同 clinicaltrials，`venue` 填 PROSPERO；含"是否有竞争方案"备注）。
