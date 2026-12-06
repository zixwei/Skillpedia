# Running Locally with Claude Code (Claude Opus)

This skill is designed to run cleanly in a **local Claude Code session powered by Claude Opus**, keeping deep mathematical/narrative reasoning in Opus while isolating heavy image inspection inside parallel subagents.

## 1. Local Environment Setup (macOS & Linux)

### Install the Skill
```bash
# Personal global install (available in every workspace)
mkdir -p ~/.claude/skills
cp -r paper-seminar-deck ~/.claude/skills/paper-seminar-deck

# Or project-scoped install
mkdir -p .claude/skills
cp -r paper-seminar-deck .claude/skills/paper-seminar-deck
```

### Install Python & Render Dependencies
```bash
# Isolated Python environment (uv or standard venv)
python3 -m venv ~/.venvs/paper-seminar-deck
source ~/.venvs/paper-seminar-deck/bin/activate
pip install python-pptx pymupdf matplotlib pillow pyyaml
```

- **macOS**:
  ```bash
  brew install --cask libreoffice
  brew install poppler
  ```
- **Ubuntu / Debian**:
  ```bash
  sudo apt-get update && sudo apt-get install -y \
    libreoffice-impress poppler-utils fonts-noto-cjk fonts-liberation fonts-freefont-ttf
  ```

## 2. Launching Claude Code with Claude Opus

Start Claude Code inside the folder containing your target paper PDF (plus optional logo PNG, companion papers, or custom `.pptx` template):

```bash
cd ~/papers/my-seminar-talk
claude --model opus
```

Inside an already-open Claude Code session, switch with `/model opus`.

### Recommended Division of Labor: Opus Coordinator + Subagent Visual QA
Loading 25–35 high-resolution PNG slides directly into the primary Opus conversation consumes tens of thousands of multimodal tokens and degrades turn latency. Follow this split:

1. **Opus (Main Context)**:
   - Reads paper PDF text, appendix tables, and user notes; performs fact-auditing and mechanism disambiguation (counterfactual derivations, look-alike contrasts, experiment-to-story reconstruction).
   - Writes `extract_assets.py` (using `scripts/eq_assets.py`) and `build_deck.py` (using `scripts/deck_engine.py`).
   - Runs `lint_deck.py` and `render.sh` locally, and applies precise coordinate/text fixes from QA reports.
2. **Parallel Read-Only Subagents (`Agent` tool, optionally `model: "sonnet"`)**:
   - **Pre-build crop audit**: Inspect cropped figures/tables and `figs/_eq_preview.png`, returning margin checks and normalized `[x0, y0, x1, y1]` callout coordinates as concise text.
   - **Post-render slide QA**: Split `render/p-01.png .. p-NN.png` into 2–3 batches (8–12 slides each) across parallel read-only subagents. Instruct each subagent to return **text-only** `PASS` / `ISSUE` lines with exact inch/pixel deltas (clipping, heading-to-equation clearance, badge alignment, footnote overlap, toy-example arithmetic).
   - **Spot-check sign-off**: After Opus patches reported slides and re-renders, dispatch one final subagent solely on the modified slide PNGs.

## 3. Reusable Lab / Personal `CLAUDE.md` Preset

If you present papers regularly for the same group, place a `CLAUDE.md` in your seminar root directory so Claude Opus automatically applies your presenter profile, logo, and template every time without re-specifying them:

```markdown
## Paper Seminar Deck Defaults
- Skill: `paper-seminar-deck`
- Python env: `~/.venvs/paper-seminar-deck/bin/python`
- Default config: `./deck_config.yaml` (presenter name, affiliation, logo, theme)
- Default template: `builtin` (`navy` theme) with logo `./assets/lab_logo.png`
  (or `custom_pptx`: `./assets/university_template.pptx`, cover_idx=0, content_idx=1)
- Always run `lint_deck.py`, `render.sh`, and parallel read-only visual QA subagents before final delivery.
```

## 4. Practical Claude Code Prompt Recipes

### A. First-Time Full Deep Dive (Built-In Template + School Logo)
```text
使用 paper-seminar-deck 为当前目录的 target_paper.pdf 制作一份 28–32 页组会论文精讲 PPT。
- 讲解人：李明，单位：计算机科学学院 · 视觉与学习实验室
- Logo：./assets/school_logo.png，主题色：navy
- 要求：严格核对正文与附录数字；复杂公式用 450 DPI 裁切或 400 DPI 渲染；
  使用自然中文（过 lint_deck.py 检查）；本地渲染后用并行子代理逐页做视觉质检并修到全页 PASS。
```

### B. Using Your University's Own `.pptx` Master Template
```text
用 paper-seminar-deck 精讲 target_paper.pdf，使用我自己的母版 ./assets/univ_template.pptx。
先运行 deck_engine.py --inspect-template 解析母版结构并生成 deck_config.yaml，
确认封面与正文页槽位映射后再构建全套脚本、本地渲染并完成逐页视觉 QA。
```

### C. Incorporating External Reading Notes & Deepening Mechanism Clarity
```text
结合 target_paper.pdf 和我的讨论笔记 notes.md，按 paper-seminar-deck 生成或升级精讲 PPT：
1. 先逐条核查 notes.md 里的说法与 PDF 正文/附录是否一致；
2. 把最容易引起误解的核心算子单独做成“机制辨析”页（给一行反事实推导 + 与相似方法的区别）；
3. 抽象模块补手算示例，训练技巧补局部放大图与具体分辨率走查。
```

### D. Optional Remote Linux Render Fallback
If your local machine lacks LibreOffice or CJK fonts, you can keep editing with local Claude Code (Opus) and run only `build_deck.py` + `render.sh` on any Linux box with `libreoffice-impress`, `poppler-utils`, and `fonts-noto-cjk` via `rsync` + `ssh`, then pull `render/p-*.png` back locally for subagent visual QA.
