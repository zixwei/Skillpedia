# AskUserQuestion 捕获 hook（增强级真强制点）

> 监督模式签核强制链的**第二级保障**。记录级 preflight 只能验"签核记录声称呈现的文本"，
> 验不了终端**实际显示了什么**；本 hook 在 `AskUserQuestion` 真正弹出**前**截获其入参，
> 原样落盘一个 sidecar，`signoff_preflight.py` 再用决策块派生的"期望呈现核心"与之比对。
>
> **这是增强级，不是硬前提**：hook 依赖用户本地环境，装了就有额外真强制；没装 = `WARN` 非
> `FAIL`（记录级已治病根）。G10 doctor 负责查 hook 是否在位。

---

## 文件

| 文件 | 作用 |
|---|---|
| `capture_askui.py` | PreToolUse hook 入口。读 stdin → 落盘 sidecar → **恒 exit 0**（被动，不拦截）。 |
| `settings.hooks.snippet.json` | 随 skill 发布的 `hooks.PreToolUse` 配置片段（合并进你的 settings.json）。 |
| `../askui_sidecar_util.py` | 共享契约模块（core 规范化 + `core_hash` + 池解析 + 比对）。hook 与 preflight 都 import 它。 |
| `../decision_block_util.py` | hash 唯一真源（`canonical`/`compute_hash`）。`askui_sidecar_util` 复用它 → 两侧字节一致。 |

---

## 安装（三步）

### 1. 确认脚本路径

hook 命令要指向 `capture_askui.py` 的**绝对路径**。取决于 skill 装在哪：

- **部署到用户 skills 目录**（M4 部署后的标准位）：
  `$HOME/.claude/skills/review-methodology-foundations/scripts/hooks/capture_askui.py`
  → 片段里已用 `$HOME/...`，通常无需改。
- **skill 随项目 vendored**：改成
  `${CLAUDE_PROJECT_DIR}/skills/review-methodology-foundations/scripts/hooks/capture_askui.py`
  （`CLAUDE_PROJECT_DIR` 是 Claude Code 恒设的项目根环境变量）。

### 2. 合并配置进 settings.json

把 `settings.hooks.snippet.json` 里的 `hooks.PreToolUse` **合并**（不是覆盖）进：

- 全局：`~/.claude/settings.json`，或
- 项目：`<项目根>/.claude/settings.json`（团队共享）/ `.claude/settings.local.json`（本地私有）。

若你的 settings.json 已有 `hooks.PreToolUse` 数组，把本 matcher 组 **追加**进该数组即可。

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "AskUserQuestion",
        "hooks": [
          { "type": "command",
            "command": "python3 \"$HOME/.claude/skills/review-methodology-foundations/scripts/hooks/capture_askui.py\"",
            "timeout": 10 }
        ]
      }
    ]
  }
}
```

### 3. 验证在位

```bash
python3 skills/review-methodology-foundations/scripts/askui_sidecar_util.py doctor
```

输出三项自检：`hook_script_present` / `capture_pool_writable` / `registered_in_settings`。
任一为 `WARN` 都不阻断（增强级），但 `registered_in_settings=WARN` 说明配置尚未合并进 settings。

---

## 捕获池在哪（关联逻辑）

hook **不知道**"当前是哪个 gate"（PreToolUse 只给 `cwd` / `tool_input`，给不了 run/gate）。
所以 sidecar 走**内容寻址**：文件内 `core_hash` = 呈现核心的 hash，preflight 用块算出同一
`core_hash` 去池里找匹配 —— 关联靠**内容**不靠文件名。

**捕获池目录解析**（写侧 hook 与读侧 preflight 用同一优先级，两侧必解析到同一目录）：

1. 显式：preflight `--askui-capture-dir <dir>` / CLI `--pool <dir>`；
2. 环境变量 `SIGNOFF_ASKUI_CAPTURE_DIR`（**可指向 `<run>/decisions/_askui_capture` 做 per-run 隔离**）；
3. `CLAUDE_PROJECT_DIR` → `<项目根>/.askui_captures/`（**默认，零配置最稳**）；
4. 回退 `<cwd>/.askui_captures/`（无 `CLAUDE_PROJECT_DIR` 的极端情形）。

> 建议把 `.askui_captures/` 加进 `.gitignore`（运行时捕获，非源码）。池会累积，doctor 可报数量；
> 内容寻址下跨 run 碰撞几乎不可能（真实 gate 块含 run 专属数据）。

---

## sidecar 结构（`<core_hash 前16位>.<UTC时戳>.json`）

```json
{
  "schema_version": "1.0",
  "captured_at": "2026-07-03T12:34:56.789Z",
  "hook_event_name": "PreToolUse",
  "tool_name": "AskUserQuestion",
  "session_id": "...",
  "cwd": "...",
  "core_hash": "<sha256(规范化可比对核心)>",
  "core": [ { "header": "...", "question": "...", "labels": ["...", "..."] } ],
  "raw_tool_input": { "questions": [ ... ] }
}
```

- `raw_tool_input`：**原样落盘**的 AskUserQuestion 真实入参（无损，取证用）。
- `core` / `core_hash`：派生的可比对核心 —— 只覆盖 header 序列 + question 文本 + option base
  label（去"(推荐)"装饰、去"打开审核文档"逃逸项）。**覆盖边界**见 `askui_sidecar_util.py`
  文件尾 `COVERAGE` 段与 G1-G handoff。

---

## 为什么恒 exit 0（公理 8）

PreToolUse hook 可以用 exit 2 / `permissionDecision:"deny"` **拦截**工具调用。本 hook **绝不这样做**：
它是**被动记录器**，只捕获 AskUserQuestion 的呈现事实，不拦截、不改变任何调用。这样"自动预筛"
等**好偏离通道**在新体系下仍能发生（落决策档 + 最近签核门呈现 + 事后追认）。恒 exit 0 也保证
hook 失败绝不卡住用户（E3：hook 缺失/失败 = WARN 非 FAIL）。
