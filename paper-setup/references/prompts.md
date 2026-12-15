# Prompt library: the five stages

Copy-paste prompts. Replace only what is inside `<...>`. Each prompt assumes the folder structure in
SKILL.md and a `CLAUDE.md` with the citation rules in place. Korean originals are given for the
prompts where wording matters; the English is equivalent, not a translation exercise.

## Stage 1 — Question

**1-1. Find a research gap**

```text
Field: <e.g. hospital management, AI adoption>. Find research gaps from the last three years (2023–2026).
Conditions:
- Write them as "questions nobody has answered yet", not as paper titles. Five of them.
- For each: (a) why it is still unanswered (b) what data would be needed to answer it.
- Mark any claim that needs a source as [needs check].
Install nothing and change no files. Show only the list.
```

**1-2. Score with FINER**

```text
Score these candidate research questions with FINER (Feasible, Interesting, Novel, Ethical, Relevant),
1–5 each. Name the weakest criterion and why.
Assume I have to collect the data alone within six months.
Candidates: <paste 2–3 from 1-1>
```

**1-3. Invite the reviewer attacks early**

```text
Assume I defend this research question in a thesis examination. Write the questions three difficult
examiners would ask, three each — starting with "this is already known, why again?".
Then pick the three I cannot answer today and say what I would need to prepare.
```

**1-4. Freeze the protocol**

```text
Reflect everything discussed and freeze the research question in one sentence.
Save it to 03_draft/00_protocol.md in this form:
- research question (one sentence)
- hypotheses (if any)
- scope (what is included / excluded)
- three expected contributions
- what evidence would overturn this decision
```

## Stage 2 — Literature

**2-1. Database-specific search strings**

```text
I need literature for <research question>. Build the search string for each of these four:
- PubMed (with MeSH terms)
- Google Scholar
- <RISS/KCI for Korean | CiNii for Japanese | CNKI for Chinese>
- arXiv (English)
For each, one line on why each term is there and the expected result range.
```

**2-2. Read properly, 20 minutes per paper**

```text
Read 01_papers/<file>.pdf and report:
1) the question it answers, one sentence
2) novelty — what it does that earlier work did not
3) method, results, limitations — three sentences each
4) why reviewers accepted it (novelty/originality vs technical soundness, completeness, reliability)
5) one sentence I could cite, with its page number
Mark anything not in the paper as [needs check].
```

Five minutes instead of twenty, and no project folder needed, is `paper-read.md`: six lines, a page
number on each, and the tool that read the PDF written in the note.

**2-3. Cluster by theme, not by paper**

```text
Read the notes in 02_notes/ and group them into four or five themes around <research question>.
For each theme:
- what is agreed (one or two sentences)
- which studies conflict, and why
- what is still empty
Write paragraphs, not tables. Cite only (Author Year) pairs that appear in the notes.
```

**2-4. Build the note index**

```text
For every entry in 05_refs/refs.bib and every note in 02_notes/, fill four fields:
1) its research question, one sentence
2) three to five key concepts or variables
3) how I can use it (support / critique / complement)
4) one sentence I could cite
Leave gaps as [needs check]. Do not invent.
```

**2-5. Freeze citation keys**

```text
I will export the collection for this project to 05_refs/refs.bib.
1) Step-by-step, how to fix citation keys as AuthorYear with Better BibTeX, using the menu names
   exactly as they appear.
2) Which options to tick on export.
3) How to find duplicates and broken entries in refs.bib afterwards.
```

## Stage 3 — Data and analysis

**3-1. Plan before code**

```text
My data: <e.g. 320 survey responses; variables: satisfaction (1–5), tenure (months), job group (3)>.
Build an analysis plan that answers the research question, fixed before any result is seen.
- each step: what / why / which test / the assumption it rests on
- for each assumption: the violation criterion I decide now (which statistic, plot or threshold tells
  me it is violated) and the pre-planned response if it is
- a sensitivity analysis for the two or three choices a reader could dispute (outliers, coding,
  covariate set), decided in advance
- the reporting rule: every planned result is reported, significant or not, including the alternatives
  and the sensitivity runs
No code yet — plan only. No branch that amounts to "if the result is unfavourable, try another test":
an unfavourable result is a result, and a test is chosen by the design, not by its p-value.
I approve before you write code.
```

**3-2. Reproducible scripts**

```text
Write the analysis in Python (pandas + statsmodels) following the approved plan.
- files: 03_draft/analysis/01_describe.py, 02_test.py
- top comment in each: the question it answers
- results to results/ as CSV and PNG at 300 dpi
- randomness and paths defined once at the top
- one line at the end on how to run it
```

`03_draft/analysis/` and `results/` are both folders in the SKILL.md Step 3 tree: the scripts live
under `03_draft/`, their CSV and PNG output stays at the project root. The prompt is left plain
because it is pasted into the agent; the folders it names are defined in Step 3.

**3-3. Tables and figures**

```text
Read the CSVs in results/ and produce two tables and two figures for the paper.
- tables: descriptive statistics by variable / main test results (p, effect size, 95% CI)
- figures: PNG 300 dpi in 04_figures/, readable in greyscale print
- under each, one sentence as a caption candidate
- keep non-significant results in, marked as such
```

**3-4. Check a claim against the numbers**

```text
Read results/ and judge whether this claim is supported: "<claim>"
Supported / partly / not supported — pick one.
Quote the exact numbers involved. If the wording overstates, rewrite it more precisely.
```

## Stage 4 — Draft

**4-1. Claim skeleton**

```text
Read 03_draft/00_protocol.md and build an IMRAD skeleton.
- for each section, the two or three claims it must prove
- for each claim, the source (only what is in 02_notes/) or "my data"
No sentences yet. I approve, then we write one section at a time.
```

**4-2. Evidence-constrained drafting** (the core prompt)

```text
[Role] You are writing one section of my paper.
[Sources] Use only these excerpts (with their sources):
  - (Kim 2024, DOI:10.xxxx/yyyy) "…quoted text…"
  - (Lee 2023, DOI:10.zzzz/wwww) "…quoted text…"
[Rules]
  1. Do not create facts, numbers or citations outside these excerpts.
  2. Mark any sentence you cannot support as [needs evidence].
  3. Attach (Author Year) to each claim.
  4. No page numbers you cannot see.
[Task] Write two paragraphs of "<section>".
```

**4-3. Register: Korean**

```text
Rewrite this section in Korean thesis style:
- ~이다 체, minimal first person, no emotional adjectives
- sentences around 40 characters
- English term in parentheses at first use
- do not change the meaning; list every sentence you changed
```

**4-4. Register: Japanese**

```text
この節を日本語の学術論文文体(である調)に整えてください。
- 一文は40〜50字程度、一文一主張
- 敬体(です・ます)は使わない
- 専門用語の初出には英語を併記
- 意味は変えない。変更した文は一覧で示す
```

**4-5. Register: Chinese**

```text
请将本节改写为中文学术论文书面语：
- 使用书面语，避免口语与感叹
- 一句话一个论断，长句拆分
- 术语首次出现时附英文原文
- 不改变原意，改动之处请列出
```

**4-6. Register: English journal**

```text
Rewrite for submission to <journal>.
- imitate the register of two papers from that journal, but keep my sentences mine
- scale hedging to the strength of the evidence: strong = states, weak = may/suggests
- no passive-voice chains
- show before and after in a table
```

## Stage 5 — Verify, format, respond

**5-1. Citation cross-check** — see `citation-verification.md`.

**5-2. De-AI editing**

```text
Edit this section.
Remove: inflated significance, promotional tone, triads of adjectives, filler ("very", "various",
"important"), vague attribution ("researchers say").
Keep: numbers, proper nouns, citations, the order of the argument.
Show a diff. Apply only the sentences I approve.
```

**5-3. Mock review**

```text
Simulate a review for <journal>. Label it a simulation. Use only the permitted manuscript.
For DOCX/HWP/HWPX, apply the word-review.md gate and reader first. Give its document check
once, in the final answer only. Never repeat it in progress, the table or the closing summary.
Use three lenses (methods, statistics, logic), at most one supported finding per lens.
Skip unsupported criticisms. No other agents, acceptance predictions or invented experiments.
Return one table with lens, severity (A) fatal flaws / (B) fixable flaws / (C) minor points,
M1/M2/M3 ID, location and short quote, evidence, Before/After and status. Default 미반영 (proposed).
Use 원문 확인 필요 for uncertain evidence. Only a fresh word-review.md recheck can establish
반영 확인. Never write files or turn simulated criticism into an actual response letter.
For an explicit response request, carry the supported M rows to response-to-reviewers.md §0a in chat as rehearsal only. Preserve the exact concern and evidence and omit the closing question.
Otherwise end with: "In one sentence, what did this paper do?" — so I can see whether the storyline survives
an abstract-only read.
```

**5-4. Reviewer response** — see `response-to-reviewers.md`.

**5-5. AI use disclosure**

```text
Check the AI-use policy of <journal> and draft two disclosure statements that reflect only what we
actually used (Methods version and Acknowledgements version).
Do not include anything untrue. Mark what I must confirm as [needs check].
```

**5-6. Move into a Hangul institution template** (when hwp-mcp or the hwpx plugin is installed)

```text
Read the institutional form in 03_draft/forms/ and tell me:
1) the fields to fill (name, department, title, abstract…) and the placeholder text currently in them
2) the formatting rules (font, line spacing, margins, length)
3) propose 03_draft/submission_copy.hwpx and stop. Only after later approval create a new copy. Never overwrite.
Then move the manuscript into the form and show a table of which paragraph went where.
Mark any sentence shortened to fit as [shortened]; compare numbers and tables against the original.
```

## Working with the user

- One question per message, numbered options.
- Before any command: one line on what it does and why.
- Progress as `[3/7] installing Zotero… (1–3 minutes)`.
- On failure: stop, one line of cause, two options. Never repeat a failing command.
- "Just do it for me" means: choose defaults, continue, summarise the choices at the end.
