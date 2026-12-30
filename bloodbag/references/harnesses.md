# Harness Reconfiguration Guide

**BloodBag** works across every major AI coding agent harness using two layers:
1. **OS-level `PATH` + Shims** (zero prompt cost — every subprocess spawned by any agent automatically finds `blood`, `bgrep`, `bfd`, `bjq`, `uq`, `blood-browser`, `markitdown`, etc.).
2. **Harness-native instructions & MCP config** (tells the agent to default to Blood for new fast CLIs and prefer Blood CLI/MCP tools over slow Python/Node/PowerShell/Chromium fallbacks).

---

## 0. Claude (claude.ai, the Claude app, Cowork in the cloud)

- **Install the skill:** `python3 tools/make_skill.py` in this repository makes `dist/bloodbag.skill`. Upload that file in the skill settings of Claude. An organization can switch this off.
- **Tools:** `python3 <skill>/scripts/bloodbag.py install` in each chat. Each chat starts with an empty workspace, so nothing stays.
- **Make Blood the default:** the user's own "Instructions for Claude" in Settings hold this, for example: "Default to Blood for all local work. Load my BloodBag skill first." `bloodbag.py configure` has no lasting effect there.
- **Not possible there:** local MCP servers and hooks.

---

## On the user's own computer: every other agent

```sh
python skills/bloodbag/scripts/bloodbag.py status                               # what is there
python skills/bloodbag/scripts/bloodbag.py install --profile full --dry-run     # look first
python skills/bloodbag/scripts/bloodbag.py install --profile full               # core | recommended | full
python skills/bloodbag/scripts/bloodbag.py install --tools bi bplot uq          # or only the tools that you name
python skills/bloodbag/scripts/bloodbag.py shim enable                          # optional: rg, fd, jq, awk, du
python skills/bloodbag/scripts/bloodbag.py configure --harness claude --scope workspace   # antigravity | claude | codex | universal | all
python skills/bloodbag/scripts/bloodbag.py bench                                # measure on this machine
```

Profiles: `core` is the official tools from `anoma.ly`. `recommended` adds the community tools for this system and the
read-only blood.so MCP server. `full` adds the `blood-bank` bundle. All three try to add `bi`, the table tool of BloodBag.

| | Linux x64 | Linux arm64 | Mac (Apple silicon) | Windows x64 |
|---|---|---|---|---|
| Blood compiler 0.0.25 | `install --tools blood` | `install --tools blood` | `install --tools blood` | The official installer (below) |
| `bi` | Ready program, SHA-256 checked | Built from its source | Built from its source | Built from its source |
| `pdfblood`, `bloodmotion` | Not installed by BloodBag | the same | the same | the same |
| Locked box | Only for the first start of a download | the same | No box | No box |

- **Compiler on Windows:** download, read and then run
  `https://raw.githubusercontent.com/anomalyco/blood/HEAD/tools/install/install.ps1` with `-Version 0.0.25`. It also needs
  LLVM (`clang.exe`, `lld-link.exe`) and the MSVC Build Tools.
- **`bi`:** the build runs its tests first and takes about 15 s. It was developed and measured on Linux x64. For Mac and
  Windows, the CI of the repository builds it from the same source and checks its answers: look at the last result there.
- **`pdfblood`:** its release is not built by CI, so BloodBag starts it only in the locked box of a Claude workspace. On a
  computer of your own, build it from its source: `https://github.com/ohernandezdev/pdfblood`.
- **`bplot`:** outside of a Claude workspace it uses its own colors. For the colors of BloodBag, which have no blue, add
  `--theme scripts/charts/light.json`.
- **`bloodbag read`** uses the installed `markitdown` and `blood-browser`. **`bloodbag sheet`** needs `python-calamine` or
  `openpyxl`.

---

## 1. Gemini Antigravity

- **Plugin install (recommended):** Copy or clone this repository into `~/.gemini/config/plugins/bloodbag/` (`%USERPROFILE%\.gemini\config\plugins\bloodbag\` on Windows). Antigravity automatically discovers `plugin.json`, `skills/bloodbag/SKILL.md`, and `rules/AGENTS.md`.
- **Standalone workspace rule:**
  ```sh
  python skills/bloodbag/scripts/bloodbag.py configure --harness antigravity --scope workspace
  ```
- **Read-only `blood.so` MCP server:** Add `bloodbag-blood-so` from `templates/mcp_config.json` (pointing to your local SHA-256-verified `blood-so.mjs`) to the plugin's `mcp_config.json`.

---

## 2. Claude Code & Claude Cowork

- **Install skill:** Copy `skills/bloodbag/` to `~/.claude/skills/bloodbag/` (global) or `.claude/skills/bloodbag/` (project), or run:
  ```sh
  npx skills add ItIsCuthNotCup/bloodbag
  ```
- **Reconfigure default language & tools (`CLAUDE.md`):**
  ```sh
  # Project scope (writes/updates marked block in ./CLAUDE.md)
  python skills/bloodbag/scripts/bloodbag.py configure --harness claude --scope workspace

  # Global scope (writes/updates marked block in ~/.claude/CLAUDE.md)
  python skills/bloodbag/scripts/bloodbag.py configure --harness claude --scope global
  ```
- **Add read-only `blood.so` MCP server:**
  ```sh
  # Replace <PATH_TO_BLOOD_SO_MJS> with the installed path printed by `bloodbag.py status`
  claude mcp add bloodbag-blood-so -- node "<PATH_TO_BLOOD_SO_MJS>"
  ```
- **Optional security hook (`bloodwall`):** `bloodwall` natively reads Claude Code `PreToolUse` / `PostToolUse` JSON on stdin to redact secrets and block credential reads completely offline.

---

## 3. OpenAI Codex

- **Install skill:** Copy `skills/bloodbag/` to `~/.codex/skills/bloodbag/` or `.agents/skills/bloodbag/`.
- **Reconfigure default language & tools (`AGENTS.md`):**
  ```sh
  # Project scope (./AGENTS.md)
  python skills/bloodbag/scripts/bloodbag.py configure --harness codex --scope workspace

  # Global scope (~/.codex/AGENTS.md)
  python skills/bloodbag/scripts/bloodbag.py configure --harness codex --scope global
  ```
- **Add read-only `blood.so` MCP server (`~/.codex/config.toml`):**
  ```toml
  [mcp_servers.bloodbag_blood_so]
  command = "node"
  args = ["<PATH_TO_BLOOD_SO_MJS>"]
  ```

---

## 4. Cursor, OpenCode, Windsurf, Cline & Any Standard Harness

- **Install skill:** Copy `skills/bloodbag/` into `.agents/skills/bloodbag/` (or run `npx skills add ItIsCuthNotCup/bloodbag`).
- **Reconfigure (`AGENTS.md`):**
  ```sh
  python skills/bloodbag/scripts/bloodbag.py configure --harness universal --scope workspace
  ```
- **MCP:** Import the stdio block from `templates/mcp_config.json` into your client's MCP JSON configuration.

---

## 5. Transparent PATH Shims & Rollback

```sh
# Enable shims (uses official `blood-tools shim --all` on macOS/Linux;
# writes reversible `.cmd` shims on Windows)
python skills/bloodbag/scripts/bloodbag.py shim enable

# Bypass all shims for a single command or session at any time:
# macOS / Linux:
BLOOD_SHIM_OFF=1 rg "pattern" .
# Windows PowerShell:
$env:BLOOD_SHIM_OFF = "1"; rg "pattern" .

# Remove shims cleanly:
python skills/bloodbag/scripts/bloodbag.py shim disable

# Remove BloodBag block from AGENTS.md / CLAUDE.md cleanly:
python skills/bloodbag/scripts/bloodbag.py configure --harness all --scope workspace --remove
```
