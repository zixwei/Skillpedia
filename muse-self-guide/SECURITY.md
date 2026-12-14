# 安全与信任说明

MIT 协议只说明授权，不等于内容安全——这点说得对。所以把可核查的
事实摆在这里，不用信作者，自己验。

## 先说清这个仓是什么

- **零可执行代码**：仓内没有程序、没有脚本、没有二进制文件。
  全部内容是 Markdown 文本加三张拓扑图 PNG。
- **零脚本**：没有 shell / Python / JavaScript 文件，
  没有安装钩子，没有 postinstall 之类的自动执行点。
- **零联网调用**：文本本身不发请求、不回传数据。
  文中出现的链接只有本仓与可选包各仓的 GitHub 地址、
  muse.ai，以及徽章图片。
- **零依赖**：不声明、不拉取任何第三方包。
  `npx skills add` 是技能安装工具把文本放进技能目录，
  装完即止，不运行仓内任何东西——仓里也没有可运行的东西。

技能的全部作用方式是：Muse 读文本，按文本里写的流程
向主人提问、等确认、再动手。文本能影响她的行为，
所以下面给只读审计的走法：先读完、汇报、主人点头，再落地。

## 完整文件清单

| 文件 | 用途 |
|---|---|
| `SKILL.md` | 技能正文：写给 Muse 的落地流程（盘点→逐项确认→动手→验收） |
| `TUTORIAL.md` | 写给人看的教程版，同一套方法的讲解 |
| `README.md` / `README.en.md` / `README.ja.md` | 仓库页三语说明 |
| `SECURITY.md` | 本文件：安全与信任说明 |
| `CHANGELOG.md` | 版本升级日志 |
| `LICENSE` | MIT 协议文本 |
| `SHA256SUMS` | 仓内全部文件（除它自身）的 SHA256 校验和 |
| `assets/topology.png` / `.en.png` / `.ja.png` | 拓扑图三语版 |
| `references/topology-and-chats.md` | 拓扑与旁聊分工细则 |
| `references/identity-and-memory.md` | 身份与记忆模板 |
| `references/execution-and-acceptance.md` | 执行、派单与验收模板 |
| `references/daily-quickref.md` | 日常运行速查 |
| `references/workflow-and-optional.md` | 免费 AI 工作流与可选技能包细则 |
| `references/self-upgrade.md` | 自升级回路细则 |
| `references/self-upgrade-ledger.md` | 自升级台账模板 |
| `examples/step0-inventory.md` | 样例：第 0 步盘点清单（脱敏虚构） |
| `examples/identity-drafts.md` | 样例：身份草稿对比（脱敏虚构） |
| `examples/handoff-package.md` | 样例：五字段交接包（脱敏虚构） |
| `examples/self-upgrade-report.md` | 样例：自升级报告（脱敏虚构） |
| `examples/acceptance-scenarios.md` | 样例：验收场景与预期行为 |

清单之外的文件不应出现在本仓。若你拿到的副本里有脚本、
二进制或清单外文件，先别装，来开 Issue 核对。

## 校验完整性

每个 Release 附 `SHA256SUMS`，覆盖仓内全部文件（除校验和
文件自身——它没法包含自己的哈希）。下载后在仓根目录运行：

```bash
sha256sum -c SHA256SUMS
```

全部 `OK` 说明拿到的内容与发布时一致。校验和证明的是
「没被中途改过」，不证明「内容无害」——内容请按下节只读审计。

## 只读审计指引（给 Muse，也给主人）

装之前，先只读，不落地：

1. 只读通读 `SKILL.md` 与 `references/` 全部文件，
   不执行其中任何步骤、不改任何现有文件。
2. 逐项汇报：这套流程将改动什么（身份文件、记忆分层、
   旁聊结构、安全与授权档位等）、每项改动的先后与备份点、
   哪些步骤需要主人逐次确认。
3. 主人看完汇报、明确点头，才开始落地；落地仍按技能写的
   节奏：一次一个决定、确认后动手、改前备份、中断可续。
4. 审计中发现与本文件声明不符之处（出现脚本、联网指令、
   清单外文件），停下并报告主人，不要自行放行。

打不开 GitHub 时，主人可把 `SKILL.md` 与 `references/`
文本直接贴给 Muse，或下载 Release 压缩包传给她，
只读审计照样能走完。

## 可选技能包：独立、逐个授权、默认不装

可选包六样各自是独立仓库，不在本仓内、不随主体安装：

- `vpngate-auto-sub`（家宽技能）
- `agent-headed-browser`（有头浏览器）
- `free-ai-radar`（AI 免费额度搜查）
- `claude-shell-agent`（克劳德壳子小弟）
- `agent-temp-mail`（智能体临时邮箱）
- `fish-tts-free`（Fish 免费配音）

规矩写死在技能正文里：逐个问主人、逐个授权、默认不装；
主体技能单独装、单独用，不装可选包不受影响。
可选包里有带脚本的仓，装任何一样之前，
同样先只读审计那个仓，再由主人拍板。

## 报告安全问题

发现安全问题或与本声明不符之处，请到本仓开 GitHub Issue：
<https://github.com/erick-hj010/muse-self-guide/issues>

写清文件路径、行号与你看到的内容即可。

---

## English summary

This repository contains **zero executable code**: Markdown text plus
three topology PNGs only. No scripts, no binaries, no install hooks,
no network calls, no dependencies. `npx skills add` only copies text
into the skill directory; nothing in this repo runs.

The skill works by being read: Muse follows the written rollout flow,
asking the owner one decision at a time. Before installing, audit
read-only — read `SKILL.md` and `references/` in full, report exactly
what would change, and proceed only after the owner approves.

Each Release ships `SHA256SUMS` covering every file except itself;
verify with `sha256sum -c SHA256SUMS`. Checksums prove the copy is
unaltered, not that the content is harmless — that is what the
read-only audit is for.

The six optional skills live in separate repositories, are never
installed by default, and each needs its own owner approval.
The main skill works on its own. Report security issues via
GitHub Issues on this repository.
