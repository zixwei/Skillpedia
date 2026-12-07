# Typeset BUILD_NOTES / 附件 模板

`typeset.py` **每次必产三份附件**,不受 `outputs` 影响:`BUILD_NOTES.md`(本文件主管)、`PLACEHOLDERS.md`(§4)、`STRIP_REPORT.md`(格式权威在 `STRIP-RULES-SPEC.md`,此处仅骨架)。

模板里 `<...>` = 填空位;实值由脚本从机读摘要 JSON(`build_pdf` / `build_docx` / `strip_traces` / `fidelity_check` 的 stdout 末行)与 request 填入。**诚实原则**:未执行 = 未验证,不写"已通过";降级件如实标 `skipped` + 原因。

---

## 1. `BUILD_NOTES.md` 模板

```markdown
# Typeset Build Notes — <manuscript short title>

**Request:** `<typeset_request.yaml>`   **Template family:** <apa7|generic>
**Built:** <UTC timestamp>   **Fidelity gate:** <PASS all N artifacts | FAIL — see §Fidelity>

## Artifacts (this run)
| Output | Engine | Status | Quality |
|---|---|---|---|
| docx      | pandoc + reference-apa7.docx | <built|skipped:reason> | <paragraphs=N; line_numbers=on/off> |
| pdf_man   | XeLaTeX apa7 man             | <built|skipped:reason> | <pages=N; missing_chars=N; overfull=N> |
| pdf_jou   | XeLaTeX apa7 jou            | <built|skipped:reason> | <pages=N; missing_chars=N; overfull=N> |
| md        | identity (post-strip)        | <built>                | <clean copy> |

## How to recompile
### PDF (man / jou)
​```
export PATH="$HOME/Library/TinyTeX/bin/universal-darwin:$PATH"
cd <outdir>
xelatex <stem>.tex      # run 2x (longtable widths + running head + line numbers + xrefs)
xelatex <stem>.tex
​```
Required packages (installed): apa7, xeCJK, fontspec, newunicodechar, booktabs, longtable, threeparttable, pdflscape, xurl, lineno, amssymb.
Fonts: **Times New Roman** (main), **Songti SC** 宋体 (CJK), **Heiti SC** (CJK sans).
### docx
Rebuilt by `build_docx.py`; line numbers <injected via OOXML | enable in Word: Layout → Line Numbers → Continuous>.

## Fidelity
**No verified number, citation, or claim was altered.** Every artifact passed `fidelity_check`
(number & citation token multisets compared source↔output; exit 2 on any drift). <N artifacts, all PASS.>
<If any localization was involved, disclose it here — see §2.>

## Name↔value binding boundary (honest)
Faithful transcription verified; the **name↔value binding correctness of the *input*** is the
upstream author's responsibility. The typeset layer **preserves** each study name↔value pair,
it does **not audit** it: `fidelity_check` compares the same (input) binding on both sides and
passes it — so a mislabelled name-on-number in the source is transcribed faithfully and NOT caught.
For any artifact containing study-name↔value bindings (tables, figure notes), an upstream /
signing-author spot-check of the bindings is recommended (the "third class" of check, beyond
layout QC and number comparison).

## Open placeholders
See `PLACEHOLDERS.md` — <N items> awaiting the user (author / affiliation / funding / corresponding).

## Internal traces removed
See `STRIP_REPORT.md` — <what was stripped / what was kept and why>.
```

---

## 2. 忠实性声明范式(核心 —— 从实战定型)

固定首句(强制,逐字):

> **No verified number, citation, or claim was altered.**

若本次涉及**一处本地化**(如上游提供的中→英已本地化表,走 `raw_tex:` 直通),按实战范式如实披露——不含糊、不假装无:

> **Table N was localized to English (by upstream).** All numbers verbatim (g, CIs, k, N, I², PI, …);
> the English wording is drawn directly from the manuscript's own (signed) narrative, so **no new claim is introduced**.
> The typeset layer transcribes this localized table as-is (`raw_tex:` passthrough); it did **not** translate anything.

**边界**:本 Skill **绝不自动翻译**。任何本地化都由上游提供、经上游签核,本 Skill 只透传。声明须点明"谁做的本地化、数字是否 verbatim、是否引入新 claim"。

---

## 3. 质量状态模板(每件一行,诚实)

从机读摘要 JSON 填,一件一行:
- **pdf**:`pages=N; missing_chars=N; overfull=N`。`missing_chars>0` → 记录并建议装缺失字体(不假装 0)。残留 overfull(如内部 ID 长 token 致 7.7pt)如实记 + 说明可否弃(如"内部 corpus ID 保留供溯源;投稿不需可从首列删")。
- **docx**:`paragraphs=N; line_numbers=on/off`。
- **skipped 件**:`skipped: <reason>`(如 `skipped: xelatex not found — degraded to docx+md`)。**不写"已通过"**。

---

## 4. `PLACEHOLDERS.md` 模板

实战 manifest §3a 形态直接模板化。凡落到占位符的字段(§见 MANUSCRIPT-INPUT-CONTRACT §3.2)进此清单,PDF/docx 内清楚标记。

```markdown
# Open Placeholders — <manuscript short title>

These are clearly marked in the PDF/docx and await the user before submission.

## Title page
- `[Author Name]` — <fill>
- `[Institutional Affiliation]` — <fill>

## Author Note
- Corresponding author (name, address, email) — <fill>
- Funding — <fill or "none">
- Conflict of Interest — <fill or existing statement, e.g. "no conflicts">
- ORCID / preregistration / data-availability — <fill if applicable>

## Carried-over content open items (flagged upstream, NOT typesetting issues)
- <e.g. cnki-0084 author "not recorded"> — <upstream to resolve>
- <e.g. Xiong (2025) year vs. 2024 index record> — <upstream to resolve>
```

> 区分两类:**排版占位符**(author/affiliation/funding — 本 Skill 标记待填)vs **内容遗留项**(上游 flagged 的内容开放项,如作者未记录 / 年份存疑)——后者标注"非排版问题,上游处理",不由本 Skill 编造填补。

---

## 5. `STRIP_REPORT.md`(骨架 —— 格式权威在 STRIP-RULES-SPEC.md)

`strip_traces.py` 产,列"剥了什么 / 留了什么 / 为什么"(判断留痕)。缺 `strip_rules` 时仍产,声明"未配置内部痕迹剥离规则(恒等复制)"。**完整格式与判断留痕规范见 `STRIP-RULES-SPEC.md`(Lane C)**,本文件不重复定义,避免双源。范例判断留痕:

> `SP7 §3c` (References, 2×) / `SP7 open item` — **stripped** (internal gate codes; substantive caveats kept).
> `papersearchpro-1628` (Table 1 ID column) — **stripped** (internal corpus ID; also cured an overfull hbox).
> `L11 integrated final draft` (top-of-manuscript note) — **stripped** (process note, never part of the body).
> `SP1–SP7 sign-off gates` (Method) — **KEPT** (intentional methodological disclosure of the supervised workflow).
