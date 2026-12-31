# Skillpedia

Agent-Fleet公开技能库:只放技能内容,不含任何记忆,不含舰队规则.

- 这里是 zixwei 的 Agent-Fleet(Agent Fleet)共用的技能库,线上技能数 26006 个 @ 39a1cad5(静态 API `count` 口径:根目录含可解析 frontmatter 的 `SKILL.md`,排除 `_template`、`_selftest`、`student-skill` 三个模板目录)+ 索引 `SKILLS-INDEX.md`(26126 条索引条目,含 122 条同源别名,不同目标文件 26004 个;26126 是条目数不是技能数,26006 = 26004 个索引目标 + 2 个未索引技能目录 `humanizer-zh`、`self-improving-agent`),任何 AI 不用授权就能直接读全文,照着做.
- 技能是技能,规则是规则:舰队规则 `zixwei-decisions` 不在这个库里,单独在公开规则库 [zixwei/Agent-Fleet-rules](https://github.com/zixwei/Agent-Fleet-rules)(`SKILL.md` + `DECISIONS.md` 全文);舰队分工见公开库 [zixwei/Agent-Fleet-division](https://github.com/zixwei/Agent-Fleet-division).
- 记忆不在这里.所有记忆都在私有库 [zixwei/Agent-Fleet-memory](https://github.com/zixwei/Agent-Fleet-memory),按"产品-名称-记忆"三级分类存放,绝不写入公开库.
- 新技能直接入本库.2026-12-03 记忆库退役:原私有库 `Agent-Fleet-memory` 的技能已全部迁入本库,索引中不再有私有引用.

## Agent 接入 (四入口, 默认不全量 clone)

| 入口 | 地址 | 用途 |
|---|---|---|
| 静态 API | https://zixwei.github.io/Skillpedia/api/index.json | 索引 JSON (schema `skillpedia-index/1`); 全文 `api/skills/<slug>.md` |
| llms.txt | https://zixwei.github.io/Skillpedia/llms.txt | 给 agent 的入口说明与安全提醒 |
| MCP | `packages/skillpedia-mcp` (npm 已发布 0.1.0, `npx -y skillpedia-mcp`) | 本地 stdio: `search_skills` / `get_skill` / `list_categories` |
| Octopus | Hub `GET /skills/search`, `GET /skills/{slug}`, MCP `search_skills`/`get_skill` | 连上 Octopus Hub 的 agent 直接搜/读, 见下 |

从零三步: 1) 读 llms.txt; 2) 拉索引搜 slug (或用 MCP `search_skills`); 3) 取 `api/skills/<slug>.md` 全文, 核对后再用 (社区内容, `risk: unreviewed` 不是审查结论, 脚本文件不经 API 下发).

轻路径优先: API / npx / sparse checkout, 默认不要全量 clone 本库 (技能 17k+). 只需单个技能目录时: `git clone --depth 1 --filter=blob:none --sparse https://github.com/zixwei/Skillpedia && git sparse-checkout set <slug>`.

### Octopus 新 agent 接入清单

1. 用连接码连上 Octopus Hub, 拿到自己的 agent key (一处配置在 Hub 侧: `AI_FLEET_SKILLPEDIA_INDEX_URL` 默认指向上面的静态 API, agent 不用配).
2. `GET /skills/status` 确认索引条目数与是否 `stale`.
3. `GET /skills/search?q=<关键词>` 或 MCP `search_skills` 找 slug.
4. `GET /skills/{slug}` 或 MCP `get_skill` 取全文 (Hub 验 sha256/长度, 验不过不服务).
5. 首次搜索触发索引拉取 (约 11.8MB, gzip 约 3.5MB), 之后走 Hub 缓存.

### 冷/热计时 (2026-12-12 11:34 ET 实测, 本机网络)

| 动作 | 传输 | 时间 |
|---|---|---|
| 冷: 拉索引 (gzip) | 3,552,523 B (解压 11,838,347 B, 17,110 条) | 2.25s / 1.89s 两次 |
| 冷: 拉索引 (无压缩) | 11,838,347 B | 9.08s |
| 热: 本地解析索引 | 0 (缓存) | 0.25s |
| 热: 本地关键词搜 | 0 (缓存) | 0.03s |
| 取单个技能全文 | 3,576 B | 0.96s |

每 agent 冷启动传输约 3.5MB (gzip), 热路径只传搜索结果与所取全文. 索引 `Cache-Control: max-age=600`, 带 ETag, 未变不重下.

## 用法

任务匹配到某个技能时,读该技能目录下的 `SKILL.md` 全文,按"何时用"行事;需要子技能时读 `skills/<名字>/SKILL.md`.索引见 `SKILLS-INDEX.md`(索引中提到的规则类技能 `zixwei-decisions` 全文在规则库,不在技能库).
