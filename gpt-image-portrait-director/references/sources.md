# 来源、授权与检索

## 本轮调查与采用依据

| 项目 | 核对的材料 | 在本插件中的取舍 |
|---|---|---|
| ImageMuse-Skills | 魅力、Cosplay、艺术指导和参考职责源码，24 张 Cosplay 图及其索引 | 借一个主视觉和动作、服装、光线共同服务它的方法。索引多处错配，例如第 19 张实际为女仆造型。图表无配套提交记录，本库未把它当成熟生成案例。 |
| MuseSignal | prompts.json、作者字段、原始媒体、原文与视觉对照 | 选用原帖编号明确的单条作品，记录成片偏差。清冷西装、都市私房、夜景闪光、暖窗和二次元黑色衣装均有对应记录。 |
| heromm | 主 Skill、CLI、分类图库、时装提示词和 #133 原图 | 借细分索引与按需加载。将有机轮廓只用作服装灵感，保留原文与成片。 |
| Portrait Prompt Atlas | 主 Skill、JSONL、案例详情、两张结果图和署名规则 | 保留发布者和原创作者核验状态。借用可确认的面容造型和构图，无身份迁移。 |
| JIN | 主 Skill、资产例和多图及编辑规则，对照 OpenAI 官方图例 | 每张参考分工，底图锁定本轮需保留的特征。JIN 源仓库没有配对成片，工具行为以官方图例和本轮实际编辑为依据。 |
| Photoreal Street Portrait Lab | 主 Skill、承重说明、评估表和模板 | 用接触和支撑约束写实动作，分开光线、面容和姿态的问题。源仓库缺少可本地配对的输出，本库将这些用作诊断方法。 |

[ImageMuse 魅力源码](https://github.com/Roulandu/ImageMuse-Skills/blob/main/skills/image2-adult-glamour-studio/SKILL.md) · [Cosplay 图库源码](https://github.com/Roulandu/ImageMuse-Skills/tree/main/skills/image2-cosplay-glamour) · [MuseSignal 数据](https://github.com/ych-chen/awesome-gpt-image-2-prompts/blob/main/data/prompts.json)

[heromm 时装图库](https://github.com/heromm/gpt_image_2_skill/blob/main/skills/gpt-image/references/gallery-fashion-editorial.md) · [Atlas 署名](https://github.com/mizzlelover/portrait-prompt-atlas/blob/main/docs/copyright-and-attribution.md) · [JIN 源码](https://github.com/weoiquan-art/gpt-image-2-generation-guide/blob/main/SKILL.md) · [Street Lab 评估表](https://github.com/rain-123-bow/photoreal-street-portrait-lab/blob/main/references/evaluation-rubric.md)

## 用户曾分享的参考

- 游艇度假截图适合借拍摄者位置、取景边界、遮阳动作及水面反光。截图显示 Levi | AI Muses，原帖待核实。面容记忆点来自自然比例和轻微不对称。
- 咖啡馆群聊截图适合借低机位、桌椅空间与随身道具。成片带 Grok 标识，作者和参数未独立核实。用户再次指认或提供具体图时以实际图内可见特征为准。
- 2026-12-08 收录的 8 组日系幻想主题画面分析，按天光近景、虹彩晶体、猩红符号、荧光蝶瓶、深蓝星尘、紫藤和风、彩窗哥特与金色花羽展开。来源原图未核实再分发许可，本公开仓库不随包分发原图，仅保留纯文本视觉关系拆解；详见[日系幻想插画 · 八种主题化人物画面](reference-cards/anime-fantasy-eight-themes.md)。
- 2026-12-08 收录的 8 组日系生活叙事与电影光影分析，概括为“精致日系人物 + 自由手绘厚涂 + 电影感自然光影 + 温柔生活叙事”，区分人物角色型与环境叙事型。来源原图未核实原作者与再分发许可，本公开仓库不随包分发原图，仅保留纯文本视觉关系拆解；详见[日系生活叙事与电影光影](reference-cards/anime-life-cinematic-eight.md)。
- 同日收录的作者原创实作成片（均随包附带原图与完整原始提示词）：[深海遗失的星空](reference-cards/deep-sea-lost-starlight.md)、[午夜盛开的异色梦境](reference-cards/midnight-blooming-neon-orchid.md)、[她在墨色中豢养太阳](reference-cards/ink-goldfish-abstract-fluid.md)、[她听见了光的颜色](reference-cards/iridescent-dragonfly-optical-space.md)、[自然幻想迭代三图](reference-cards/natural-fantasy-triptych.md)、[风从浅海寄来一封信](reference-cards/natural-fantasy-series.md)及负面诊断参考[《溺于极光的造梦者》](reference-cards/anime-fantasy-negative-aurora-dreamer.md)。

## 补充图库

- PoseWear 的首页抽查服装 SPR-0001 和姿势 P002。可继续按造型、姿势和视角搜索。代码和图像的许可分别核查。[PoseWear](https://posewear.pages.dev/en/)
- set.a.light 抽查 Greg Redmond 的 Alexandra in Hollywood 成片和灯位图。需要特定光型时可沿图找同组灯位。[人像图库](https://community.elixxier.com/explore/portrait/) · [软硬光对比](https://www.cambridgeincolour.com/tutorials/portrait-lighting.htm)
- 大范围服装、姿势和妆发不足时，按具体单条打开核查。还可查 [服装图鉴](https://noplog.com/en/blog/2026/03/29/sd-clothing-prompts-visual-dictionary/)、[PoseMy.Art Pin-up](https://posemy.art/pinup-poses/)、[PPA 摆姿课程](https://www.ppa.com/photovision/series/boudoir-photography-with-yuliya-panchenko/watch/boudoir-photography-posing-guide-yuliya-panchenko)、[Vogue 幕后妆发](https://www.vogue.com/slideshow/all-the-best-backstage-beauty-looks-at-vogue-world-paris)。图条目与使用许可逐一确认，付费全文未用作证据。

## 工作流与原有归因

- 单主路线、可叠加气质、用户参数锁定、参考图职责和动作叙事，改编自李岳的 MIT 项目。版权和许可正文见 [MIT 许可](../assets/licenses/female-portrait-director.txt)。[Female Portrait Director 固定版本](https://github.com/liyue-aigc/female-portrait-director/tree/8cddecd6786d187688e8e89a1f606540186a962f)
- 参考图的可观察维度、按媒介加载分析模块，参考 Wuyoscar 的 MIT Skill。版权正文见 [MIT 许可](../assets/licenses/wuyoscar-gpt-image.txt)。[Get Prompt from Image 固定版本](https://github.com/wuyoscar/GPT-Image2-Skill/tree/8a1e114104a5c0eb4cdccaad21d90ba7819379a5/skills/get-prompt-from-image)
- 案例先按用途、媒介、输入模式和参考图数量过滤，再单条读详情，这一检索方式借鉴 Toolcentral 的 MIT Skill。版权正文见 [MIT 许可](../assets/licenses/toolcentral-gpt-image-prompts.txt)。[案例 Skill 固定版本](https://github.com/Toolcentral-ai/awesome-gpt-image-2-prompts/tree/041f53d4a2383f0581937afc4b1a4f910f6a735b/skills/gpt-image-2-prompts)
- 图像参数跟随宿主。官方案例有实际提交提示词、部分输入和可见输出，适合核对单处编辑和参考图角色。 [OpenAI 图像提示指南](https://developers.openai.com/api/docs/guides/image-prompting#preserve-identity-and-change-clothing)

## 专业资料与画面参考

| 查找内容 | 一手材料 |
|---|---|
| 写真与时装动作、手在画面里的任务 | [Canon 时装摄影](https://www.canon.com.au/get-inspired/fashion-photography-101-essential-tips) |
| 单光侧塑、面部与背景的层次 | [Lindsay Adler 实拍与布光图](https://www.profoto.com/us/en/still-photography/tips-tricks/dramatic-portraits-with-checkerboard-lighting) |
| 赛璐珞脸部色阶与轮廓设计 | [Liz Staley 色阶示范](https://tips.clip-studio.com/en-us/articles/10901) · [HuesandRogues 角色设计](https://tips.clip-studio.com/en-us/articles/10089) |
| 国风结构与材质核对 | [中国丝绸博物馆明初女服](https://www.chinasilkmuseum.com/zggd/info_21.aspx?itemid=1870) · [大都会博物馆清代戏装](https://www.metmuseum.org/art/collection/search/69002) |
| Cosplay 裁缝、道具与舞台检查 | [世界 Cosplay 锦标赛制作评分规则](https://wcc.worldcosplaysummit.jp/en/championship/rule/) |
| 有场景来源的单侧光、明暗与空间分层 | [ASC Anemone 实拍](https://theasc.com/article/anemone-cinematography/) · [ASC Dune 实拍](https://theasc.com/article/dune-fear-is-the-mind-killer/) |
| 原刊时装构图可视参考 | [Toni Frissell 1966 年 Vogue 档案](https://www.loc.gov/pictures/item/2021734524/) · [美国国会图书馆使用说明](https://wwws.loc.gov/rr/print/res/070_fris.html) |

以上参考用于看服装、灯位、动作或构图。带版权或人物因素的素材通过来源链接查看。仅在明确获得素材使用权时输入编辑工具或复制到其他分发包。

## 可随包使用的姿势参考

两张通用人台线稿来自 Shisei 自生成图像，适合提供肢体布局或比较视角。按需上传 [斜视图](../assets/references/std_P001_diag.webp) 或 [正视图](../assets/references/std_P001_front.webp)，明确只借姿态和机位。 [Shisei 固定版本](https://github.com/wquguru/shisei/tree/6e22358bab73c51eeae0615030635ace199169f8) · [本地 CC0 许可](../assets/licenses/shisei-cc0.txt) · [上游许可](https://github.com/wquguru/shisei/blob/6e22358bab73c51eeae0615030635ace199169f8/LICENSE-images)

## 案例证据与去重

- 本项目实测案例标注工具可见范围，图为原始输出的等比预览。按提交原文和操作类型使用，编辑案例应同时读输入案例。
- 作者案例记录发布者提供的最小输入或完整提示词、原图对应链接及观察偏差。找不到完整提示词或输入图时，说明哪一环未知。
- 追加案例时先以原帖 ID 或规范化原始 URL 聚类，忽略追踪参数和聚合站地址。再比较原文摘要哈希、图像角色和文件内容，判断是同一案不同翻译、同一帖的不同图，还是有价值的改词或构图对照。保留别名和授权，保留原始文件哈希。自行生成与社区来源分别记录其可复核条件。

## 参考图编辑、角色设计及视觉索引补充

- [OpenAI 图像提示指南](https://developers.openai.com/api/docs/guides/image-prompting)提供当前可观察的对照输出和衣装参照示例。[ChatGPT 图片编辑](https://help.openai.com/en/articles/11084440-images-in-chatgpt)说明区域选取可能影响边界外的内容。[OpenAI 图像评估](https://developers.openai.com/cookbook/examples/multimodal/image_evals)用可辨认的要求与漂移分别评价结果。
- [Riot 的 Hwei 设计过程](https://www.leagueoflegends.com/en-us/news/dev/champion-insights-hwei/)和[角色清晰度](https://www.leagueoflegends.com/en-us/news/dev/ask-riot-let-s-talk-clarity/)示范从职业、道具与剪影建立识别。 [The Met 多视图成衣](https://www.metmuseum.org/art/collection/search/85317)与 [Iris van Herpen 工艺说明](https://www.irisvanherpen.com/news/sensory-seas-morphogenesis-dress)用于观察裁片和体积如何产生。
- [ComfyUI ControlNet 实例](https://comfyanonymous.github.io/ComfyUI_examples/controlnet/)和 [IPAdapter 风格与构图分路](https://github.com/comfyorg/comfyui-ipadapter/blob/main/IPAdapterPlus.py)说明独立输入可分别承担姿态、风格或构图。这里借用参考职责的工作方法，GPT Image 的文字和参考输入不提供同样的确定性控制。
- [darktable 标签](https://docs.darktable.org/usermanual/development/en/module-reference/utility-modules/shared/tagging/)和 [sidecar 元数据](https://docs.darktable.org/usermanual/development/en/overview/sidecar-files/sidecar-import/)将多维检索标签与原图并存。小型私人库用一份可查的 [Markdown 索引](visual-reference.md)承载同一思路，逐条详情维护出处与授权。
