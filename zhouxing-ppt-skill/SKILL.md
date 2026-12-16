---
name: zhouxing-ppt-skill
description: 用五套已定稿的主题——Steel 精钢、Warm 暖意、Overprint 叠印、Assembly 构合、Pinboard 共创——制作或修改中英文离线 HTML 演示：按每页内容挑选版式、改写文案与图表，成品可在浏览器里编辑文字、替换配图、下载 HTML 和 PDF。用户点名 zhouxing-ppt-skill、点名上述任一主题，或要求用这些主题做 PPT／演示时使用。
metadata:
  version: 1.0.0
---

# zhouxing-ppt-skill

五套演示主题，每套有中英文两份 30 页样稿、30 幅原创 SVG 配图、自己的字体、配色、鼠标和动效。登记表是 [styles.json](styles.json)。用户已经点名主题时直接用，不必再请用户挑。

| 用户可能这样说 | 主题（ID） | 先读 |
|---|---|---|
| 第一套、Steel、精钢、金属主题 | **Steel · 精钢**（`steel`） | [references/steel.md](references/steel.md) |
| 第二套、Warm、暖意、水彩主题 | **Warm · 暖意**（`warm`） | [references/warm.md](references/warm.md) |
| 第三套、Overprint、叠印、小刊主题 | **Overprint · 叠印**（`overprint`） | [references/overprint.md](references/overprint.md) |
| 第四套、Assembly、构合、技术结构主题 | **Assembly · 构合**（`assembly`） | [references/assembly.md](references/assembly.md) |
| 第五套、Pinboard、共创、纸张拼贴主题 | **Pinboard · 共创**（`pinboard`） | [references/pinboard.md](references/pinboard.md) |

没点名时，按内容气质推荐一到两套并说明理由（各套气质见 styles.json 的 `summary_zh` 和预览图），再开始做。主题名只用来挑选主题，**不印在幻灯片上**。

## 运行环境

只需要 Python 3（标准库，无第三方包）。下面的路径都相对于本 SKILL.md 所在目录；先定位这个目录，不要假设终端当前目录就是它。Windows 上可把 `python3` 换成 `py -3`。成品写到用户可访问的新文件夹，**不改动本 Skill 里的主题模板**。

## 做一份演示

1. **读主题参考**：上表对应的 `references/<id>.md`，并看 `assets/styles/<id>/previews/` 里的页面截图（`slide-01.webp`…）和 `artwork.webp`（全部配图）。再读 [references/authoring.md](references/authoring.md)（怎么写页面）。中文或中英混排读 [references/typography.md](references/typography.md)；材料文字多、表格多时读 [references/content-layout.md](references/content-layout.md)；有数据图时读 [references/chart-composition.md](references/chart-composition.md)。

2. **建工作副本**：

   ```sh
   python3 scripts/create_deck.py --style steel --prompt "用户这次的需求原文" --out /absolute/path/to/new-deck
   ```

   语言：用户的输入有汉字就用中文版（`zh-CN`），纯英文就用英文版（`en`）；用户明确指定输出语言时，传 `--lang zh-CN` 或 `--lang en`，不要只因为对话是中文就改掉英文输入。`--prompt`／`--prompt-file` 只用来判断语言，不会替你写内容。`--title` 可以顺便设好标题和下载文件名。新副本一开始就是该主题完整的 30 页样稿。

3. **写页面**：改工作副本里的 `source/slides.html`。从样稿里挑适合每一页内容的版式，删掉用不到的页，需要时复制某页再改，按内容增删页数——样稿的 30 页是版式库，不是固定结构。文字、数字、图表几何都要换成用户的内容（数据图的坐标要按新数据重新计算）。逐页决定要不要配图：配图要帮助表达、不能挤占文字；不需要就去掉配图位并把空间还给文字。

4. **改 `deck.json`**：`title`（演示标题）、`subtitle`（可留空）、`download_name`（下载文件名）。`lang` 由 create_deck.py 设好，不要单独改（换语言要换整套中文/英文模板）。

5. **打包**：

   ```sh
   python3 scripts/build_deck.py --project /absolute/path/to/new-deck
   ```

   得到 `index.html`：一个文件，字体、配图、脚本和许可都在里面，断网也能打开。报错就按提示改（最常见的是用了字库里没有的生僻字，或者配图 SVG 不合规），不能跳过检查交付。

6. **检查再交付**：按 [references/player.md](references/player.md) 的清单在浏览器里逐页看，至少看一遍全部页面的截图；然后把 `index.html` 的位置告诉用户。

## 所有主题都要守的规矩

- **主题名不上幻灯片**：封面、结尾、页脚都不印 Steel、暖意之类的主题名或字标。
- **不出现制作标签**：页面上不写「示例数据」「ILLUSTRATIVE DATA」、版式名、图表类型名这类制作信息。标题表达内容或结论。单位、图例、口径、来源说明属于内容，要保留。
- **样稿内容是虚构的**：样稿里的标题、人物、数字都是原创的示意内容。给用户做演示时换成用户提供的或已核实的信息；用户没给数据又要图表时，只能做概念示意，并在交付说明里讲清楚是示意。
- **字号下限**：按 1920×1080 画布计，要读的内容不小于 36px，参考信息（坐标刻度、图例、脚注、序号）不小于 30px；画布是 1600×900 的主题（Overprint、Pinboard）按比例是 30px 和 25px。放不下就重排或拆页，不靠缩字号硬塞，也不偷偷删掉必要信息。
- **装饰不抢文字**：纹理、配图、图形装饰都要让位于文字的可读性；文字压在装饰上看不清时，改装饰而不是改文字颜色硬顶。
- **图表忠于数据**：柱、条从零基线按同一比例画；百分比合计、瀑布首尾、漏斗分母、流量守恒都要对得上；改了数据就同步改几何、标签和结论。详见 chart-composition.md。
- **配图只用本主题的**：每套的 30 幅 SVG 只在本主题里用，不改色、不拉伸、不跨主题混用；也不从网上找图塞进来。
- **字体**：只用主题自带的字体（都是可免费商用、可随开源项目再分发的字体，许可在主题的 `licenses/` 里）。不要引入新的网络字体或系统专有字体。
- **不加常驻装饰信息**：不在四角加品牌、日期、页码、来源小字；用户要的来源放在用户指定的位置。
- **如实说明成品能力**：成品是 HTML 演示，可编辑文字、替换配图、下载 HTML 和 PDF；PDF 是每页高清图片，不是矢量、不能再编辑文字；不是 PPTX，不要这样宣称。

## 维护：扩充版式、新增主题

样稿以后会从 30 页扩到 50、80、100 页，主题也会增加。怎么加页、加主题、重拍预览图、做发布前检查，见 [references/maintaining.md](references/maintaining.md)。普通的演示制作只改工作副本，不回写本 Skill 的模板。
