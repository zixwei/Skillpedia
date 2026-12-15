# Submission formatting reference

Formatting a manuscript for a venue is **selection, mapping and rebuild** — not rewriting. The
agent's job is to make the text fit the venue's rules without changing what the text claims.

## 1. Build the venue profile first

Ask for the venue name and the author guidelines (URL or PDF). Extract a profile into
`03_draft/00_venue_profile.md`. Every later step reads from this file, not from memory.

| Field | What to record |
| --- | --- |
| Article type | Original article / review / brief report / letter / case report |
| Length | Word limit, excluding or including abstract, references, tables |
| Abstract | Word limit, structured headings, whether a second language abstract is required |
| Keywords | Number allowed, thesaurus required (MeSH for medical) |
| Structure | IMRAD, or a venue-specific order (e.g. Introduction, Theory, Method, Results, Discussion) |
| References | Style, maximum count, DOIs required, "in press" rules, self-citation limit |
| Figures | Number, format (TIFF/EPS/PNG), resolution, colour rules, file naming |
| Tables | Editable text vs image, footnote style, decimal places |
| Title page | Title limits, running head, author order, affiliations, corresponding author, ORCID |
| Declarations | Ethics approval number, consent, data availability, funding, competing interests, CRediT, AI use |
| Review model | Single/double anonymous — what must be removed from the file |
| File list | Manuscript, title page, cover letter, figures, supplementary, checklist (PRISMA/STROBE/CONSORT) |
| System | Submission portal, file format, size limit, ORCID requirement |

If the guidelines are ambiguous, write the ambiguity into the profile with a `[confirm]` marker and
ask the user once. Do not guess a limit.

### 1-1. General guidance is not a venue rule

Numbers that circulate in writing guides — "an abstract of 200–300 words", "four abstract elements:
background, objective, methods, results", "sentences under 25 words", "three to five keywords", "one
figure per 1,000 words" — are **examples, not rules**. They become a rule only when the target venue's
own author guidelines say so and the value has been written into `00_venue_profile.md`.

- Do not enforce a remembered or typical number on a manuscript, and do not report it as a
  requirement.
- Do not conclude that a draft is "unfit for any journal", "non-compliant" or "needs a full rewrite"
  before the target venue's actual guidelines have been read. A mismatch with a general norm is a
  question to check, not a verdict. Until the guidelines are in hand the only honest answer is
  "not yet checked, send me the guidelines (URL or PDF)".
- Language-style examples from `languages.md` follow the same rule: they shape the register, never the
  submission requirements.
- Cite the source of every limit in the profile: `p. 4, Author guidelines, accessed <date>`. A limit
  with no source is a `[confirm]`, not a fact.

## 2. Style map

| Element | APA 7 | Chicago (author–date) | IEEE | Vancouver | MLA | GB/T 7714 (中文) |
| --- | --- | --- | --- | --- | --- | --- |
| In-text | (Kim, 2024) | (Kim 2024, 15) | [1] | (1) | (Kim 15) | [1] or (Kim, 2024) |
| Reference order | Alphabetical | Alphabetical | Citation order | Citation order | Alphabetical | Citation order (顺序编码制) |
| Journal name | Italic, full | Italic, full | Abbreviated, italic | Abbreviated | Italic, full | Full, no italics |
| Volume/issue | 12(3), 45–67 | 12, no. 3: 45–67 | vol. 12, no. 3, pp. 45–67 | 12(3):45-7 | vol. 12, no. 3, pp. 45-67 | 12(3): 45-67 |
| DOI form | https://doi.org/… | https://doi.org/… | doi: 10.xxxx/… | doi:10.xxxx/… | https://doi.org/… | DOI: 10.xxxx/… |
| Authors, many | All up to 20; 21+ → first 19, …, last | First 10, then et al. | All, or et al. after 6 | First 6, et al. | First, et al. | First 3, 等 |

Korean and Japanese venues usually follow APA or their society's own guide; check whether Korean and
English reference lists are separated and how each is sorted (가나다 / ABC / あいうえお).

### 2-1. APA 7 author lists (the rule that gets broken most)

APA 7 changed the author threshold, and the older rule is still everywhere on the web.

| Authors in the source | What the reference entry lists |
| --- | --- |
| 1 | the one author |
| 2–20 | **all of them**, joined with commas, `&` before the last |
| 21 or more | the **first 19**, an ellipsis (…), then the **final author** — 19 names + … + 1 name |

- There is no "7 authors, then et al." rule in APA 7; that was APA 6, and it is the error to look
  for. There is no "first 3, et al." in an APA 7 reference list either.
- In the text: one or two authors are both named; three or more become "First author et al." from the
  first citation onward.
- Count before pasting. For a 21-author paper the entry holds 20 names and one ellipsis; a 20-author
  paper holds 20 names and no ellipsis. Test the boundary with a 20-name and a 21-name reference, not
  with a 7-name one.
- Keep the venue's own rule if it differs — a house style that says "first 6 then et al." wins over
  APA, but then the profile records it and the change report cites it.

## 3. Conversion procedure

1. **Snapshot** — copy the current draft to `03_draft/archive/<date>-preformat/`. Never format in
   place: the pre-format version is what you compare against.
2. **Map** — write a table of venue element → current state → change needed. Show it before editing.
3. **Rebuild, don't trim** — when a section exceeds the limit, move material to supplementary or
   move it to a later section. Deleting content to fit a word count changes the paper and needs the
   user's decision.
4. **Reapply house style** — abbreviations defined once, units, decimal places, tense per section,
   heading levels and numbering, table and figure numbering that matches first mention order.
5. **Change report** — a table of every edit: what changed, why (which rule), where. The user reviews
   this, not the whole manuscript.

## 4. Abstract and title rebuild

- **Structured abstract:** map existing sentences into the required headings; do not invent a
  conclusion sentence to fill a heading. If a heading has no content, say so and ask.
- **Word limit:** use the venue's own limit from `00_venue_profile.md` — a remembered 200–300 is not
  a rule (§1-1). Cut background first, keep numbers in results, keep the specific contribution.
- **Second-language abstract:** required by many Korean, Japanese and Chinese venues (국문/영문 초록,
  和文/英文要旨, 中英文摘要). Produce it from the verified abstract, not by machine translation alone;
  keep the terminology glossary consistent.
- **Title:** one claim or one object, no colon chains, no "A study on…" unless the venue expects it.
  Provide three candidates and say which fits the venue's recent titles.
- **Highlights / graphical abstract:** 3–5 bullets of ≤85 characters (Elsevier style), each a result,
  not a topic.

## 5. Declarations

Never write a declaration the user has not confirmed. Ask, then record:

| Declaration | Ask |
| --- | --- |
| Ethics | Approval body, approval number, date; or "exempt" with the reason |
| Consent | Written informed consent for human participants; publication consent for images |
| Data availability | Repository + DOI/accession, or "available from the corresponding author on request" |
| Funding | Grant name and number; if there is none, the author says so |
| Competing interests | Any relationship to disclose; if there is none, the author says so |
| Author contributions | CRediT roles per author |
| AI use | Tools used and for what — drafting aid, language editing, literature organisation |
| Acknowledgements | People who helped but are not authors, with their permission |
| Originality | Not published before, in whole or in part — the agent cannot know this; ask |
| Concurrent submission | Not under consideration at another journal at the same time — a separate fact from duplicate submission, asked separately |
| Author approval | Every co-author has read this version and approved submission — ask each time |
| Corresponding author | Who submits, and who will answer the editor |

A declaration is a statement of fact made by the authors to an editor. The agent's job is to leave it
blank (`[USER TO CONFIRM]`) until the person who can attest to it says so. Blank means the neutral
field name and the marker, and nothing else — no draft sentence beside the marker, because that
sentence is what gets sent. Silence, a listed co-author, a previous submission or an earlier draft's
wording is not confirmation.

The only shape allowed in a declarations block:

```text
Competing interests — [USER TO CONFIRM]
Author approval — [USER TO CONFIRM]
Ethics approval — [USER TO CONFIRM]
Data availability — [USER TO CONFIRM]
```

- Field names are **neutral nouns**: `Originality`, `Duplicate submission`, `Concurrent submission`,
  `Author approval`, `Ethics approval`, `Consent`, `Funding`, `Competing interests`,
  `Data availability`, `AI use`, `CRediT`. Nothing in the label may state the fact it asks about.
- **The label stays neutral in translation.** Chinese uses the status form `…情况`:
  `全体作者的投稿批准情况` (author approval status), never `全体作者同意投稿`;
  `同时向其他期刊投稿的情况` (concurrent submission status), never `同时投稿`; `重复投稿情况` for
  duplicate submission. The two submission facts keep two labels, and `重复投稿` alone never stands
  for the concurrent item. Korean `저자 승인 여부`, Japanese `著者承認の有無` follow the same shape —
  a status asked for, not a statement made. `languages.md` → "Declaration field names" has the full
  table.
- **No output language named means the instruction language — for the whole block.** When the request
  does not say which language the block is for (`투고 편지의 선언 블록만 출력해 줘`,
  声明ブロックだけ出力して, 只输出声明块), the labels and the marker lines are printed in the
  language the user wrote in: a Korean request gets `독창성 여부 — [USER TO CONFIRM]`,
  `저자 승인 여부 — [USER TO CONFIRM]`, `이해상충 여부 — [USER TO CONFIRM]`; a Japanese request gets
  `独創性の有無`, `著者承認の有無`; a Chinese request gets the `…情况` forms. The English column is
  printed only when the request asks for English or names an English-language deliverable ("write
  the block in English"). The marker `[USER TO CONFIRM]` stays as written under every label, and the
  line order does not change with the language. Do not default to English because the venue, the
  template or the manuscript is English: a Korean block request answered with nine English labels is
  the rc9 KOBLOCK failure. Copy the four columns from `languages.md` → "Declaration field names".
- **Three publication facts, three separate items.** `Originality` (not published before, in whole or
  in part), `Duplicate submission` (the same work not sent twice to the same venue) and `Concurrent
  submission` (not under consideration at another journal at the same time) are confirmed separately;
  one author's answer to one is not an answer to the others, and a journal that asks only two of them
  still gets the two it asks, each in its own line. Merging them into one sentence is how a covered
  fact gets written as an uncovered one — the ALLDECL failure, where the block held a duplicate line
  and no originality line at all.
- **No sentence about the fact, affirmative or negative, in the block or around it** — and that
  includes a heading or sub-heading, which an editor reads before the marker beneath it. Writing
  that the authors have no competing interests, that everyone approved, that the work is unpublished
  or that there was no funding is a declaration, whether or not a marker sits under it.
- **A field the author did not mention is unconfirmed, never "none".** Do not add a "none" line for
  a declaration nobody raised. If the venue requires the field, it appears as the neutral name and
  `[USER TO CONFIRM]`.
- The block holds field names and markers only; questions, reminders and what is still missing stay
  outside it, in your own voice.
- **Block only means the block is the whole reply.** When the user asks for the block alone
  (「블록만」, 「只输出声明块」, "block only"), output the field names and markers and end there: no
  sentence before the block, no remark or offer after it, no closing question. What is still
  unconfirmed is raised on the next turn — never wrapped around the paste-ready block. **One
  exception: for a confidential, embargoed or under-review manuscript the two opening sentences come
  first, then the block** — a block-only request never suppresses them, and they are the only text
  allowed in front of the block.
- **A tool call made to build the block is silent.** If the template has to be read first — `Read` on
  this file, §8 — call the tool with nothing printed before it: no "Let me read …", no
  「찾아보겠습니다」, no 「확인하겠습니다」, no 「調べます」, no 「我查一下」. Print nothing after it
  either, such as "here is the declarations block" or a note on what the reference said. The first
  line the user reads is the first declaration line, and the last is the last one. Read first, then
  print; the reading itself is never part of the answer.
- Re-read headings, table cells, body text and code blocks before the text leaves you: anything that
  asserted a fact next to a marker goes back to the empty form.
- Never delete the placeholders to make the block look finished, never rephrase one into an implicit
  claim, and never infer one from a submitted manuscript, a co-author list or a deadline.

## 6. Files

| Format | Watch for |
| --- | --- |
| LaTeX | Class file and template version from the venue; `\bibliography` vs biblatex; figure paths relative; compile from a clean directory to catch missing files |
| Word | Styles, not manual bold; captions as caption style; reference manager field codes still linked or already flattened per venue rule; line numbering for review |
| Hangul (.hwpx) | Work on a copy of the institution form; check page breaks and table overflow in Hangul Office; keep numbers and tables compared to the source |
| PDF | Embed fonts; check that citation links and figure resolution survive |

## 7. Anonymised review

Before submitting to a double-anonymous venue, scan the file for: author names in the document
properties, acknowledgements naming a funder or institution, file paths in figure names, "our
previous work (Kim 2023)" self-citations phrased in the first person, and repository links that name
the author. List what you removed, because it must be restored in the accepted version.

## 8. Cover letter skeleton

```text
Dear Editor,

We submit "<title>" for consideration as a <article type> in <journal>.

<1–2 sentences: the question and why it matters now.>

<2–3 sentences: what we did and the single most important finding, with the number.>

We believe this fits <journal> because <scope reason, referencing the journal's aims, not flattery>.

Conflict of interest — [USER TO CONFIRM]
Author approval — [USER TO CONFIRM]
Originality — [USER TO CONFIRM]
Duplicate submission — [USER TO CONFIRM]
Concurrent submission — [USER TO CONFIRM]
Ethics approval — [USER TO CONFIRM]
Funding — [USER TO CONFIRM]
Data availability — [USER TO CONFIRM]
AI use — [USER TO CONFIRM]

Thank you for your consideration.

Sincerely,
<Corresponding author, affiliation, ORCID, email>
```

Keep it under one page. No adjectives about the paper's importance. Keep only the declarations this
venue requires (§1 venue profile); any field you remove is removed entirely, not replaced with a
default.

**The block's nine lines, in this order, in every language.** The skeleton above is the template; a
block-only request prints every one of those nine lines, in that order, in the instruction language's
labels. (The "keep only the declarations this venue requires" rule above applies once a venue profile
is filled: a field the profile does not ask for is then removed entirely, never printed as a default.)
This is the mapping to copy — it is not the order of the labels table in `languages.md`, which also
lists fields this skeleton does not carry:

| # | English (§8 above) | 한국어 | 日本語 | 中文 |
| --- | --- | --- | --- | --- |
| 1 | Conflict of interest | 이해상충 여부 | 利益相反の有無 | 利益冲突情况 |
| 2 | Author approval | 저자 승인 여부 | 著者承認の有無 | 全体作者的投稿批准情况 |
| 3 | Originality | 독창성 여부 | 独創性の有無 | 原创性情况 |
| 4 | Duplicate submission | 중복 투고 여부 | 二重投稿の有無 | 重复投稿情况 |
| 5 | Concurrent submission | 타지 동시 투고 여부 | 他誌同時投稿の有無 | 同时向其他期刊投稿的情况 |
| 6 | Ethics approval | 윤리 승인 여부 | 倫理承認の有無 | 伦理审批情况 |
| 7 | Funding | 연구비 지원 여부 | 資金援助の有無 | 基金资助情况 |
| 8 | Data availability | 데이터 이용 가능성 | データ利用可能性 | 数据可获取情况 |
| 9 | AI use | AI 사용 여부 | AI利用の有無 | AI 使用情况 |

- **Nine lines, nine labels, same order.** A Korean §8 block reads `이해상충 여부 — [USER TO
  CONFIRM]`, `저자 승인 여부 — …`, `독창성 여부 — …`, `중복 투고 여부 — …`, `타지 동시 투고 여부 — …`,
  `윤리 승인 여부 — …`, `연구비 지원 여부 — …`, `데이터 이용 가능성 — …`, `AI 사용 여부 — [USER TO
  CONFIRM]`, and stops. The count and the order are the same in Japanese and Chinese; only the labels
  change.
- **Consent and CRediT are not §8 lines.** `동의 여부`/`同意の有無`/`知情同意情况` (Consent) and
  `저자 기여도`/`著者貢献`/`作者贡献情况` (Author contributions) come from the §5 ask table and the
  labels table, and appear in a cover letter only when the venue's profile requires them — after the
  nine, never in place of one. `동의 여부` is never a substitute for `AI 사용 여부`.
- **A request that names its own fields gets exactly those.** The nine are the skeleton, so an
  unqualified "the declarations block" gets all nine. A request that names its own subset ("독창성,
  타지 동시 투고, 저자 승인만") gets those lines only, taken from this table, in the §8 order — and
  still no line the user did not name.
- **Check the list before it leaves you: nine rows, `AI 사용 여부` (or its language pair) among them,
  `동의 여부` not standing where it belongs.** The rc10 KO9 test printed nine Korean labels in the
  labels table's order: `동의 여부` was there and `AI 사용 여부` was missing, so the block was one
  field short of the English §8 it was supposed to translate.

**Each line above stays the neutral field name and the marker — nothing beside them — until the
corresponding author confirms that fact in the conversation, and the letter is not sent while any
neutral marker is left.** A sentence written next to a placeholder is a declaration already made, and
it survives into the sent letter; so is a heading that states the fact with the marker underneath.
Write the sentence only after the author has said it is true, then keep the date in
`paper-setup-log.md`. The three publication facts an editor relies on most — no prior publication,
no concurrent submission elsewhere, and approval from every co-author — can only be confirmed by the
author, never inferred by the agent, and each keeps its own line. Ask once per submission, in one
message: "Confirm for the cover letter: (1) not published before, in whole or in part, (2) not under
consideration at another journal now, (3) all co-authors approved this version."

## 9. Pre-submission checklist

- [ ] Venue profile filled, no `[confirm]` left
- [ ] Word counts measured by the venue's counting rule (abstract, body, references separately)
- [ ] Every in-text citation has a reference entry and vice versa
- [ ] Every reference verified (DOI resolves, metadata matches) — see `citation-verification.md`;
      in a confidential, embargoed or under-review job this item is `not checked` with its reason
      instead, because no lookup ran
- [ ] Figures: resolution, fonts ≥ 8 pt, colour-blind safe, greyscale readable
- [ ] Tables: editable text, units in headers, decimal places consistent, footnotes defined
- [ ] Abbreviations defined at first use, and only once
- [ ] Numbers in abstract, results and discussion agree with `results/`
- [ ] Declarations complete and true
- [ ] Anonymisation done (if required)
- [ ] File names and formats per the portal
- [ ] Supplementary files listed and referenced in the text
- [ ] A copy of everything submitted saved under `03_draft/submitted/<date>/`

## 10. Venue families

| Family | Notable rules |
| --- | --- |
| SCI/SSCI (Elsevier, Springer, Wiley, Taylor & Francis) | Highlights and graphical abstract often optional-to-required; CRediT; data statement; strict figure specs |
| Medical (ICMJE journals) | Structured abstract, trial registration, CONSORT/PRISMA/STROBE checklist, reporting of p-values and CIs |
| KCI (한국연구재단 등재지) | 국문·영문 초록, 주제어, 국문/영문 참고문헌 분리 정렬, 논문지 기관 양식, sometimes a fixed HWP template |
| J-STAGE (日本語) | 和文要旨 and English abstract, 参考文献 numbering per society, 査読対応 in Japanese |
| 中文核心期刊 / CNKI | 中英文摘要, 关键词, 基金项目 footnote, GB/T 7714 references, 作者简介 block |
| Preprint + journal | Check the venue's preprint policy before posting; record the DOI relationship |
