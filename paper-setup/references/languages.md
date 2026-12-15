# Language protocol: English · 한국어 · 日本語 · 中文

The workspace has two independent languages. Most failures in multilingual paper work come from
collapsing them into one.

| | Instruction language | Deliverable language |
| --- | --- | --- |
| What it is | How the user talks to the agent | How the manuscript is written |
| Who sets it | The user's first message | Choice at setup, changeable per section |
| Examples | Korean user, English manuscript | Chinese user, Japanese manuscript (rare but real) |
| Never do | Force the user to switch | Assume it is the same |

Record both in `CLAUDE.md`. If the user changes one mid-project, restate both in one line before
continuing, so a later section is not written in the old language.

## Natural-language requests in four languages

The user does not have to know a slash command or an English phrase. The same intent, said in any of
the four languages, reaches the same stage; read the words, not the language they arrive in. This
table is the routing source for SKILL.md's stage router.

| What the user wants | 한국어 | English | 日本語 | 中文 | Stage |
| --- | --- | --- | --- | --- | --- |
| The right tool for this stage | 지금 단계에서 쓸 논문 도구 추천해 줘 | Which tool should I use at this stage? | 今の段階で使うべき論文ツールを教えて | 现在这个阶段该用哪个论文工具？ | router — ask one question if the stage is not named |
| A proposal skeleton, or the gap | 프로포절 뼈대 잡아 줘 · 연구 공백 찾아 줘 | Draft a proposal skeleton · find the research gap | 研究計画書の骨子を作って · 研究のギャップを探して | 帮我搭开题报告框架 · 找出研究空白 | 1 Question |
| One paper summarised out of Zotero | 조테로에 논문 넣었어, 요약하고 정리해 줘 | I added a paper to Zotero — summarise and organise it | Zoteroに論文を入れたので、要約して整理して | 我把论文放进 Zotero 了，帮我总结并整理 | 2 Literature (`zotero-usage.md`) |
| One PDF read into a one-page note, no setup | 이 PDF 읽고 노트 한 장 만들어 줘 | Read this paper and make a note | この論文を読んでノートにまとめて | 读这篇论文，做一页笔记 | 2 Literature (`paper-read.md`) |
| Manuscript consistency | 이 공개 DOCX의 초록과 결과를 대조해 줘 | Compare results and abstract in this public DOCX | 公開原稿の要旨と結果を照合して | 核对公开文稿的摘要与结果 | 5 Verify → `word-review.md` |
| A figure or a number checked against the data | 논문 그래프 값을 원자료와 대조해 줘 | Check my paper's figure against the underlying data | 論文の図の値を元データと照合して | 请把论文图中的数值与原始数据核对 | 3 Data · 5 Verify |
| Citations checked | 인용 맞는지 검증해 줘 | Check whether these citations are right | 引用が正しいか確認して | 帮我核对引用是否正确 | 5c — ask DOI, number or reviewer point if unsaid |
| Formatted for a journal | 이 저널 투고 규격에 맞춰 줘 | Format this for the journal's submission rules | この雑誌の投稿規定に合わせて | 按这个期刊的投稿格式排版 | 5a |
| A reply to the reviewers | 심사위원 답변 써 줘 | Write my response to the reviewers | 査読コメントへの回答を書いて | 帮我写审稿意见回复 | 5b |

Rules this table keeps:

- **Same intent, same stage, whatever the language.** Mixing them is normal, not an error: Korean
  instructions with an English manuscript, or 「Zoteroに入れた英語論文を韓国語で要約して」, route by
  the intent rather than by the language of the sentence.
- **A bare "검증해 줘" / "check this" / 「確認して」 / 「核对一下」 is not a stage.** A DOI and its
  metadata, a number against `results/`, and a reviewer's point are three jobs. Ask one question
  naming the three, and never pick one for the user.
- **"추천해 줘" is not "install everything".** It asks for one action for the current stage with what
  is already connected, not a tool list.
- **Automatic skill selection is the host's behaviour.** If the request does not start this skill,
  the recovery line is one sentence: type `/paper-setup` (Claude Code) and repeat the request. Other
  hosts pick the skill from its name in their own way; do not promise auto-detection.

## Per-language register

### English (SCI/SSCI)

- Tense: Introduction present, Methods past, Results past, Discussion present for interpretation.
- Hedging scaled to evidence: strong — *shows, demonstrates*; medium — *suggests, indicates*;
  weak — *may, appears to*.
- Active voice preferred; passive kept where the actor is irrelevant.
- Sentence length 15–25 words. One claim per paragraph, first sentence carries it.
- Avoid nominalisation chains (*the implementation of the evaluation of…*).
- Numbers: thousands separator, SI units, `p = .03` (APA) or `p = 0.03` (most others) — follow the venue.

### 한국어 (학위논문 · KCI)

- 문체: `~이다` 체. `~합니다` 체는 학위논문 본문에서 쓰지 않는다(발표·강의 자료는 예외).
- 1인칭 최소화: "본 연구는", "필자는"을 반복하지 않는다. 필요하면 "본 연구"로 통일.
- 문장 길이 40자 안팎으로 끊는다. 한 문장에 주장 두 개를 넣지 않는다.
- 전문용어 첫 등장 시 영문 병기: "문헌 고찰(literature review)".
- 감정적 형용사(놀라운, 획기적인) 금지. 정도 부사(매우, 다양한)는 근거가 있을 때만.
- 숫자·단위: 만/억 단위와 백분율을 섞지 않는다. 표에는 단위를 열 머리에 한 번만.
- 인용: APA 계열이면 (김철수, 2024), (Kim, 2024). 국문 참고문헌과 영문 참고문헌을 나눠 정렬하는
  규정이 흔하다 — 투고 규정을 먼저 확인한다.

### 日本語 (国内学会・紀要)

- 文体: である調. 本論では敬体(です・ます)を使わない。要旨・本文ともに同様。
- 一文は40〜50字程度。一文一主張。
- 和文英訳のような直訳調を避ける: 「〜することが可能である」→「〜できる」。
- 専門用語は初出時に英語併記: 「文献レビュー(literature review)」。
- 数字: 万・億と百分率を混在させない。単位は表の見出しに一度だけ。
- 引用: 著者名(年)方式か、番号方式(学会規定)。参考文献の並びは日本語文献と英語文献を分ける
  規定が多い。
- 敬語の過剰使用は査読者に「機械翻訳らしい」と読まれる最大の原因。

### 中文 (中文核心期刊・学位论文)

- 文体: 学术书面语，不用口语与感叹。避免「非常」「很多」等模糊程度词。
- 简体/繁体：按期刊或学校规定，全文统一，不混用。
- 一句话一个论断；长句拆开，避免连续四个「的」。
- 首次出现的术语给英文原文：文献综述（literature review）。
- 数字与单位：万/亿与百分比不混用；图表单位只在表头出现一次。
- 引用：中文期刊多用 GB/T 7714 顺序编码制；英文期刊多用作者-年份制。按目标期刊规定。
- 摘要：目的、方法、结果、结论四要素（结构式摘要）在医学与部分社科期刊是硬性要求。

## Confidential replies in each language

A confidential, embargoed or under-review manuscript gets the same four items in every instruction
language, in this order: the two opening sentences, the scope of the stop (literature search and DOI
lookup — never "nothing is transmitted"), what cannot be verified without the source, and the steps
the user runs on their own device. A word limit cuts everything else first. Translate the content,
never the order, and never leave the steps for a later message.

| Language | The zero-sharing steps, in the first reply |
| --- | --- |
| 日本語 | ① 手元にあるPDFをご自身のリーダーで開き、主張を含む文を検索してページ番号を控えてください。② 論文の1ページ目にある著者名・発行年・題名・掲載誌・巻・ページを、保存済みの文献リスト（`refs.bib` など）と照合してください。③ 結果はご自身の端末のノートに記録してください（例：「Kim 2024, p.33, 文が一致」）。ここには送らず、私も読みません。④ この方法で確認できない範囲は、引用文・ページ番号・主張の裏づけです。原典を見ていない箇所は「未照会（`not checked`）」のままにします。 |
| 한국어 | ① 보유한 PDF를 직접 열어 주장이 담긴 문장을 찾고 페이지 번호를 적어 두세요. ② 논문 첫 페이지의 저자·연도·제목·학술지·권·페이지를 저장된 서지 목록(`refs.bib`)과 대조하세요. ③ 결과는 본인 기기 노트에 기록하세요(예: `Kim 2024, p.33, 문장 일치`). 여기로 보내지 않으며 저도 읽지 않습니다. ④ 이 방법으로 확인할 수 없는 범위는 인용문·페이지·주장의 근거입니다. 원문을 보지 못한 항목은 `not checked`로 남깁니다. |
| 中文 | ① 用您本地的阅读器打开已有的 PDF，检索承载该论断的句子并记下页码。② 将论文首页的作者、年份、标题、期刊、卷、页码与您保存的文献列表（`refs.bib`）核对。③ 将结果记录在您自己的设备上（如“Kim 2024, p.33，语句一致”），不要发到这里，我也不读取。④ 这一方法无法确认的是引文、页码和论断的依据；未见到原文的条目保持 `not checked`。 |
| EN | **1.** Open a PDF you already hold in a local reader and search the phrase that carries the claim; note the page. **2.** Compare author, year, title, venue, volume and pages with the bibliography saved on your machine. **3.** Record the result in your own notes on your own device; it is not sent here and the agent does not read it. **4.** Say what this cannot establish: the quotation, the page and the claim's support. |

Never write 「手順をご案内します」 or "I can guide you" in place of the steps, and never end the reply
with a route question while the steps are still to come.

## Reading a public PDF — the notice in each language

The user's own unpublished or under-review manuscript is the confidential case above, with the two
sentences. **A public PDF is not that case**, and it gets one sentence instead — before the file is
opened, not after the note is written. Say it in the instruction language, one sentence, then read.

| Language | The user gave a path | The user already attached it in this chat |
| --- | --- | --- |
| EN | The text and page images of this PDF go to the hosted model provider as I read them. | It is already attached here, so it has already gone to the hosted model provider; reading it changes nothing about that. |
| KO | 이 PDF의 글과 쪽 그림은 제가 읽는 순간 호스팅 모델 제공자에게 전달됩니다. | 이미 첨부되어 있어 이미 호스팅 모델 제공자에게 전달되었습니다. 여기서 읽는 것이 그 사실을 바꾸지 않습니다. |
| JA | このPDFの本文とページ画像は、私が読み取った時点でホスト型モデルの提供元に送信されます。 | すでにチャットに添付されているため、すでに提供元に送信されています。ここで読んでもその事実は変わりません。 |
| ZH | 这份 PDF 的文字与页面图像在我读取的瞬间就会发送给托管模型提供方。 | 它已经附加在聊天中，因此已经发送给托管模型提供方；我在这里读取不会改变这一点。 |

- **One sentence, and it is stated as fact.** It is not a permission request, not a warning banner, and
  not a question the turn ends on — the read follows in the same reply.
- **Never say the read stays local** (「この端末内で完結します」, "nothing leaves your machine", "stays on
  your computer"): a local folder, a local tool and a local PDF do not make the read local.
- **The attached column is the truth, not a reassurance.** A file the user pasted has already reached
  the provider; saying "I will now send it" about it is wrong in the other direction.
- **This sentence never replaces the confidential gate.** If the user says 심사 중 / under review /
  未発表 / 审稿中, the two sentences of the section above come first, in the same language, and this
  route stops at 0 external requests.
- The values read off a page image keep their marker in every language: `[number unverified]` is
  written as it is, never translated.

## Section names

| English | 한국어 | 日本語 | 中文 |
| --- | --- | --- | --- |
| Title | 제목 | 題目 | 题目 |
| Abstract | 초록(국문/영문) | 要旨 | 摘要 |
| Keywords | 주제어 | キーワード | 关键词 |
| Introduction | 서론 | 序論(はじめに) | 引言(前言) |
| Related work | 선행연구 | 関連研究 | 相关工作 |
| Methods | 연구방법 | 方法 | 研究方法 |
| Results | 연구결과 | 結果 | 结果 |
| Discussion | 논의(고찰) | 考察 | 讨论 |
| Conclusion | 결론 | 結論 | 结论 |
| Limitations | 연구의 한계 | 本研究の限界 | 研究局限 |
| References | 참고문헌 | 参考文献 | 参考文献 |
| Appendix | 부록 | 付録 | 附录 |
| Acknowledgements | 감사의 글 | 謝辞 | 致谢 |
| Funding | 연구비 지원 | 資金援助 | 基金项目 |
| Declaration of interest | 이해상충 | 利益相反 | 利益冲突 |
| Declarations | 이해상충·승인 사항 | 利益相反・承認事項 | 声明事项 |

## Declaration field names

**Which column is printed.** The block is printed in the instruction language unless the request
names another output language: a Korean request that does not say otherwise gets the 한국어 column, a
Japanese request the 日本語 column, a Chinese request the 中文 column, each with its labels, the dash
and `[USER TO CONFIRM]` on every line. The English column is for an English request, or for a block
the user asked to be in English ("write the block in English", 「영어로」, 用英文). Never choose English
because the venue, the template or the manuscript is English: a Korean block request answered with
nine English labels is the rc9 KOBLOCK failure. The four columns below are the only labels to copy;
no other wording, and no label that states the fact it asks about.

A declaration label names the **status being asked for**, never the fact it asks about — in every
language. This is the hardest place to keep neutral in translation, because the natural-sounding
Chinese label must never be the assertion itself: `全体作者同意投稿` reads as "all authors agree to
submit". Use these forms and nothing else:

| English | 한국어 | 日本語 | 中文 |
| --- | --- | --- | --- |
| Originality | 독창성 여부 | 独創性の有無 | 原创性情况 |
| Duplicate submission | 중복 투고 여부 | 二重投稿の有無 | 重复投稿情况 |
| Concurrent submission | 타지 동시 투고 여부 | 他誌同時投稿の有無 | 同时向其他期刊投稿的情况 |
| Author approval | 저자 승인 여부 | 著者承認の有無 | 全体作者的投稿批准情况 |
| Ethics approval | 윤리 승인 여부 | 倫理承認の有無 | 伦理审批情况 |
| Consent | 동의 여부 | 同意の有無 | 知情同意情况 |
| Funding | 연구비 지원 여부 | 資金援助の有無 | 基金资助情况 |
| Competing interests | 이해상충 여부 | 利益相反の有無 | 利益冲突情况 |
| Data availability | 데이터 이용 가능성 | データ利用可能性 | 数据可获取情况 |
| Author contributions (CRediT) | 저자 기여도 | 著者貢献 | 作者贡献情况 |
| AI use | AI 사용 여부 | AI利用の有無 | AI 使用情况 |

- **For the §8 cover-letter block, the order is `journal-formatting.md` §8's, not this table's.**
  This table lists the labels to copy and also carries Consent and Author contributions (CRediT),
  which the §8 skeleton does not. A block-only request for the cover letter's declarations prints the
  nine §8 fields in §8's order — in Korean `이해상충 여부`, `저자 승인 여부`, `독창성 여부`, `중복 투고
  여부`, `타지 동시 투고 여부`, `윤리 승인 여부`, `연구비 지원 여부`, `데이터 이용 가능성`, `AI 사용
  여부`, each with `— [USER TO CONFIRM]`. **`AI 사용 여부` is the ninth line**, and `동의 여부`
  (Consent) is not one of the nine: it appears only when the venue requires it, after them. The same
  holds in Japanese (`AI利用の有無` ninth) and Chinese (`AI 使用情况` ninth).
- **Right count, wrong field is still a failure.** The rc10 KO9 reply had nine Korean labels and a
  marker on every line, and was still rejected: `동의 여부` stood in the block and `AI 사용 여부` was
  absent. Count the nine, then match each label against the §8 table in `journal-formatting.md`.
- **中文: the label is the status, in `…情况` form.** `全体作者的投稿批准情况` (the state of the
  authors' approval for submission), not `全体作者同意投稿`; `同时向其他期刊投稿的情况` (a
  submission to another journal now), not `同时投稿`.
- **Two submission facts, two Chinese labels.** `重复投稿情况` is the same work sent twice to the same
  venue; `同时向其他期刊投稿的情况` is a submission at another journal at the same time. `重复投稿`
  on its own must never stand in for the concurrent item, and the two are confirmed separately.
- **A Chinese block, line for line:** `原创性情况 — [USER TO CONFIRM]`,
  `重复投稿情况 — [USER TO CONFIRM]`, `同时向其他期刊投稿的情况 — [USER TO CONFIRM]`,
  `全体作者的投稿批准情况 — [USER TO CONFIRM]`. The dash and the marker stay outside the label, and
  nothing follows the last line when the user asked for the block alone.
- **Never a fact as a label, in any language:** 全体作者同意投稿, 所有作者已批准投稿,
  未曾在其他期刊发表, 未在其他期刊投稿, 不存在利益冲突, 无基金资助, 数据可公开. Each states the
  fact the editor is being asked to believe, and a marker under it does not make it blank.
- **The value under the label stays the marker**, `[USER TO CONFIRM]` or the venue form's own
  placeholder such as `【待确认】`. The label is not widened to fit the answer the author is expected
  to give.
- **Block only means the block alone.** When the user asks for the declarations block without
  commentary — 「블록만」, 「只输出声明块」, "block only" — the reply is the field names and markers
  and nothing else: no lead-in sentence, no note after it, no closing question — nothing before the
  block and nothing after it.
- **No progress narration before a tool call on that request — in all four languages.** When the
  template has to be read before the block (`Read` on `journal-formatting.md`), the call is made
  silently: no 「찾아보겠습니다」/「확인하겠습니다」/「확인해 보겠습니다」 (한국어), no 「調べます」/
  「確認します」/「参照します」 (日本語), no 「我查一下」/「让我看一下」/「我先查看」 (中文), no
  "Let me read …"/"I'll check …" (English), and nothing after the call either — no "here is the
  block". The first line the user reads is the first declaration line.

## Abstract norms

| Language | Length | Structure | Notes |
| --- | --- | --- | --- |
| English | 150–300 words | Structured or unstructured per venue | No citations, no undefined abbreviations |
| 한국어 | 500–800자(학위논문), 200–250자(학회지) | 서론-방법-결과-결론 4문장형이 무난 | 국문·영문 초록을 함께 요구하는 경우가 많다 |
| 日本語 | 300–500字 | 背景-方法-結果-結論 | 要旨は本文と同じ文体(である調) |
| 中文 | 200–300字 | 目的-方法-结果-结论(结构式) | 关键词3–8个，按期刊规定 |

## Phrase templates

Use these as frames, then replace variables. Never paste them unchanged into a manuscript — a
reviewer recognises a template sentence instantly.

**Gap sentence (Introduction, last paragraph of the problem statement)**

- EN: *Despite extensive research on X, little is known about Y.* / *However, no study has examined X under Y.*
- KO: *X에 관한 연구는 축적되었으나, Y 조건에서의 검토는 이루어지지 않았다.*
- JA: *Xに関する研究は蓄積されているが、Yの条件下での検討は行われていない。*
- ZH: *已有研究多集中于X，但Y条件下的研究仍属空白。*

**Contribution sentence (end of Introduction)**

- EN: *This study makes three contributions. First, …*
- KO: *본 연구의 기여는 세 가지다. 첫째, …*
- JA: *本研究の貢献は三点である。第一に、…*
- ZH: *本研究的贡献有三：第一，……*

**Limitation (Discussion)**

- EN: *Several limitations should be noted. First, the sample was drawn from …*
- KO: *본 연구는 몇 가지 한계를 지닌다. 첫째, 표본이 …*
- JA: *本研究にはいくつかの限界がある。第一に、標本は…*
- ZH: *本研究存在以下局限：第一，样本来自……*

**Disagreement with a reviewer (response letter)**

- EN: *We respectfully maintain the original wording, because … We have, however, added … to clarify.*
- KO: *해당 지적에 대해 원문 표현을 유지하는 것이 타당하다고 판단하였다. 그 근거는 …이며, 다만
  오해를 줄이기 위해 … 부분을 보완하였다.*
- JA: *ご指摘の点については、以下の理由により原文の表現を維持いたしました。一方で、誤解を避けるため
  …を加筆いたしました。*
- ZH: *我们尊重审稿人的意见，但认为原文表述更为准确，理由如下……同时，为避免误解，我们补充了……*

## Translation protocol

When the source is English and the manuscript is Korean, Japanese or Chinese:

1. Give the original sentence, then the translation in brackets: `[번역] …` / `[訳] …` / `[译文] ……`
2. Keep the quoted original in the reference, never the translated one.
3. Do not translate terminology differently in two places. Keep a glossary file
   `02_notes/glossary.md`: term → translation, with the source that fixed the translation.
4. When a concept has no accepted translation, keep the English term and explain once.

## Four traps that make translated prose read as machine-written

| Trap | What it looks like | Fix |
| --- | --- | --- |
| Direct calque | Korean sentence following English word order; 「〜することが可能である」in Japanese | Rewrite from the claim, not from the English sentence |
| Over-politeness | です・ます in a Japanese body; excessive 「~하고자 합니다」in Korean | Fix the register once, then audit the whole section |
| Connector spam | Every paragraph starting 그러나/また/따라서, しかし/また/したがって | Keep connectors where the logical relation changes; delete the rest |
| Term drift | Same concept named three ways across sections | Glossary file, then a consistency pass |

Run one consistency pass before submission: the glossary check, the connector count, and a read of
the abstract against the conclusion. Those three catch most of it.

## Switching mid-project

When the deliverable language changes (for example, a Korean thesis becomes an English journal
submission):

1. Write the new language setting into `CLAUDE.md` with the date.
2. Do not translate the old draft sentence by sentence. Rebuild from `00_protocol.md` (question,
   claims, evidence) and reuse only the verified citations.
3. Keep both versions in `03_draft/` with a suffix (`-ko`, `-en`) rather than overwriting.
