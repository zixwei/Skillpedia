# manuscript-typeset — CLI & Operations Reference

通用学术排版 Skill 的**操作权威页**:CLI 签名汇总、依赖探测与降级路径、目录导览、快速上手。设计理念与触发见 `SKILL.md`;输入契约全文见 `references/MANUSCRIPT-INPUT-CONTRACT.md`。

所有路径以 **skill 根**(本文件所在目录)为基。运行脚本用绝对项目路径或脚本自身相对(`__file__`)——不要把相对 `skills/` 写进代码(会命中 runtime 部署位)。

---

## 1. 快速上手

```bash
cd skills/manuscript-typeset/scripts

# 一步到位:编排器读 request,产四件 + 三附件
python3 typeset.py --request typeset_request.example.yaml --outdir <出件目录>
# exit 0=全绿;1=契约/依赖错;2=fidelity/strip 违规;3=空稿
```

编排器内部按 §2 顺序调四个底层脚本。底层脚本也可单独跑(调试 / 复用)。

---

## 2. CLI 签名(权威 —— 脚本以此为准)

### 2.1 `typeset.py`(编排器)
```
python3 typeset.py --request <request.yaml> --outdir <dir>
```
读 request → `strip_traces`(所有输入件)→ 对每个请求引擎跑 `build_pdf` / `build_docx` → **对每件产物跑 `fidelity_check`** → 全绿才落该件。产 `BUILD_NOTES.md` / `PLACEHOLDERS.md` / `STRIP_REPORT.md`。任一 fidelity fail → 该件不落 + 整体 **exit 2**。

### 2.2 `build_pdf.py`(PDF 引擎)
```
python3 build_pdf.py --body <stripped_body.md> --request <request.yaml> \
        --mode man|jou|generic --out <stem> [--assets <assets/tex 目录>] [--keep-tex]
```
- 内部:pandoc body.md → tex 片段 → 装配模板(注入 metadata / refs / tables / figures)→ xelatex 跑 2 遍。
- 产 `<stem>.pdf`(+ `--keep-tex` 时留 `<stem>.tex`)。
- 退出码 `0/1/3`;缺 latex → `exit 1`(是否降级由 `typeset.py` 决定)。
- **stdout 末行机读摘要 JSON**:`{"pages":N,"missing_chars":N,"overfull":N,"tex":"<path>"}`。

### 2.3 `build_docx.py`(docx 引擎)
```
python3 build_docx.py --body <stripped_body.md> --request <request.yaml> --out <file.docx> \
        [--reference-docx <assets/docx/reference-apa7.docx>] [--line-numbers]
```
- 内部:pandoc + reference-docx;`--line-numbers` → stdlib OOXML 注入 `w:lnNumType`。
- 退出码 `0/1/3`;缺 pandoc → `exit 1`。
- **stdout 末行 JSON**:`{"paragraphs":N,"line_numbers":bool,"reference_docx":"<path>"}`。

### 2.4 `strip_traces.py`(内部痕迹剥离)
```
python3 strip_traces.py --inputs <f1.md,f2.md,...> --rules <strip_rules.yaml> \
        --outdir <dir> --report <STRIP_REPORT.md>
```
- 每个输入产 `<dir>/<同名>`(剥离后)。
- 无 `--rules` → 恒等复制 + 报告声明"未配置"。
- 退出码 `0/1/2`(**2 = 剥离安全违规**:某剥离 span 跨到数字 / 引用)。
- **stdout 末行 JSON**:`{"stripped":{file:count},"kept_flagged":N}`。

### 2.5 `fidelity_check.py`(忠实性门 —— 铁律)
```
python3 fidelity_check.py --source <stripped.md 或逗号列表> --rendered <tex/docx/md 逗号列表> \
        [--report <FIDELITY_REPORT.md>]
```
- 比对 source ↔ rendered 的**数字 · 引用 token 多重集**;任一缺失 / 新增 / 变动 → **exit 2**。
- 退出码 `0`=全等;`1`=文件读错;`2`=fidelity 违规。**无 `--warn-only`**。
- **stdout 末行 JSON**:`{"numbers":{src:N,out:N,diff:[...]},"citations":{...},"verdict":"pass|fail"}`。

> **退出码全脚本统一**:`0` 成功 / `1` 契约或依赖错 / `2` fidelity 或 strip 安全违规(铁律硬阻断)/ `3` 空稿。见 SKILL.md §7。

---

## 3. 依赖探测与降级路径

### 3.1 硬依赖(用户 runtime)
| 依赖 | 用途 | 缺失后果 |
|---|---|---|
| `pandoc` | docx **必需**(md→docx);PDF 的 md→tex 片段 | 缺 → docx 不能出 → **exit 1**(硬 fail,不降级) |
| `xelatex`(TinyTeX) | PDF **必需**(man/jou/generic) | 缺 → **降级 docx + md 两件**,请求的 PDF 标记 skipped,exit 0 |
| `python3` + `pyyaml` | 编排 / 读 request | 缺 → exit 1 |
| 字体 Times New Roman / Songti SC / Heiti SC | CJK 0 缺字 | 缺 → xelatex log 报 `Missing character`;探测 + 降级说明入 BUILD_NOTES |

**不依赖** `python-docx` / `lxml`:reference-apa7.docx 是 committed 资产;docx 行号注入用 stdlib `zipfile` + `xml`。`make_reference_docx.py` 用 python-docx 仅 **dev-time**(重生成资产),用户 runtime 不需要。

### 3.2 降级决策表(honest)
| 探测结果 | 动作 | 退出码 |
|---|---|---|
| pandoc + xelatex 都在 | 四件全出 | 0 |
| 缺 xelatex,pandoc 在 | 出 **docx + md 两件**;PDF 标 skipped + stderr WARN + BUILD_NOTES 声明 | 0 |
| 缺 pandoc | 连 docx 不能出 → 硬 fail | 1 |
| 缺字体 | PDF 仍出但可能缺字;BUILD_NOTES 记 `missing_chars` 数 + 建议装字体 | 0(fidelity 另判) |
| **fidelity 失败** | **永不降级**,该件不落 | **2** |

> **探测机制**:`typeset.py` 启动 `shutil.which('pandoc')` / `shutil.which('xelatex')`,据表决策;与 G10 `doctor` 对齐(G10 交接同一探测项清单)。

---

## 4. 目录导览

| 路径 | 内容 |
|---|---|
| `SKILL.md` | 触发 / 忠实性纪律 / 输入契约 / 双引擎 / 边界(设计权威) |
| `README.md` | 本文件:CLI + 依赖 + 降级 + 导览(操作权威) |
| `LICENSE` | dual: PolyForm-NC 1.0.0 (code) + CC BY-NC-SA 4.0 (docs) |
| `references/MANUSCRIPT-INPUT-CONTRACT.md` | `typeset_request.yaml` 逐字段 schema + md YAML 头约定 + tables/references 双档 + strip 指针(**G9 接线权威**) |
| `references/TYPESET-BUILD-NOTES-PATTERN.md` | BUILD_NOTES / 占位符 / 忠实性声明 / 名值边界 模板 |
| `references/FIDELITY-DISCIPLINE.md` | 铁律 + 断言覆盖 / 不覆盖边界 |
| `references/STRIP-RULES-SPEC.md` | strip_rules schema + 剥离报告格式 + 判断留痕规范 |
| `scripts/typeset.py` | 编排器 |
| `scripts/build_pdf.py` · `build_docx.py` | PDF / docx 引擎 |
| `scripts/strip_traces.py` · `fidelity_check.py` | 剥离 + 忠实性门 |
| `scripts/typeset_request.example.yaml` | 最小可跑样例(指向 `tests/fixtures/smoke/` 合成非 MA 稿) |
| `scripts/assets/tex/` | `preamble-common.tex` / `unicode-map.tex`(载荷资产)/ `apa7-man.tex.template` / `apa7-jou.tex.template` / `apa7-generic.tex.template` |
| `scripts/assets/docx/reference-apa7.docx` | APA7 样式 reference-docx(committed 二进制资产) |
| `scripts/templates/<family>/` | **v2 期刊族槽位**(Elsevier / 双栏会刊等;v1 空) |
| `scripts/tests/` | `run_tests.py` 聚合 runner + 各引擎 test + `fixtures/{pdf,docx,strip,smoke}/` |

---

## 5. 冒烟与验收

- **非元分析冒烟**:`python3 typeset.py --request typeset_request.example.yaml --outdir /tmp/typeset_smoke` —— 用 `tests/fixtures/smoke/` 的合成 IMRaD 短稿(author-date 引用 + 简单 md 表 + 默认档 references),证通用性(不限元分析)。
- **元分析 golden replay**(收口做):用实战 Manuscript v1.0 全量跑通四件,PDF 0 缺字含 CJK,strip 抓出已知痕迹,fidelity 负例(mutate 一个数字 → exit 2)。
- 回归:`python3 tests/run_tests.py`。

---

## 6. 版本与边界

- **v1.0** = apa7(man + jou)+ generic 模板族;默认档 references(author-date);strip 机制;四件 + 三附件;fidelity 硬门。
- **v2 延期**:CSL / .bib 通用引用档(编号制期刊);非 APA 期刊族(Elsevier 等);strip 差异表渲染。
