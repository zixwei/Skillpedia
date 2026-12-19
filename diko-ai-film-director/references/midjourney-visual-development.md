# 用 Midjourney 做视觉开发与资产交接

这条可选路线位于剧本之后、正式分镜之前。默认交付可粘贴的 MJ 提示词。以下界面步骤由用户手动完成，按需解释放置方式。收到选定图片后，从对应步骤继续。外链只记录出处，日常不联网、不查平台或代操作。有可用图片时先核对实际画面。下列雪站示例属于本技能的原创制作方案。

## 一、用一场戏定画风

选一幅能同时检验人物、光线和关键材质的画面。保留同一主体、时刻、视角和画幅，只改变视觉表达。比如固定“深夜雪站窗口，检票员伸出黄铜票钳”，分别试冷调胶片摄影与硬边厚涂。选出方向后，把同一风格再用在一张脸和一个空场景上。观察肤色是否可读、黄铜与木材能否区分、室内暖光是否掩盖夜雪的冷色。用户已为本项目选定的风格参考按约定范围使用。

用户可自行将选定样张放进 **Style Reference**，正文描述这次要生成的主体。已有多张审美方向一致的图，可用 **Moodboard** 汇集材质、色彩和光线；想从一条测试提示词逐步挑选风格，可用 **Style Creator** 选样，记录生成的风格代码。尝试不同方式时标明实际启用了哪种，以便重做。[Style Reference](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) · [Moodboards](https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards) · [Style Creator](https://docs.midjourney.com/hc/en-us/articles/41308374558221-Style-Creator)

MJ 风格测试示例，首次可纯文字使用；比较方向时保留第一句和画幅，只改第二句的美术处理。

```text
Night at a mountain railway ticket window, a ticket clerk holds brass ticket pliers under a single amber desk lamp, blue snow beyond the glass, eye-level medium shot. Hand-painted gouache on board, broad matte shadow shapes, thin broken highlights on the brass, visible brushwork in the distant snow. --ar 16:9
```

按所托范围注明已选图、风格描述、已知模型版本和实际用过的参考或代码。为其他工具改写时，说明参考图中需要继承的色彩、明暗边缘和材质，不代传图。MJ 参数仅用于 MJ 版提示词。

## 二、先做单人脸模，再扩展人物资产

用户偏好先锁定长相。新角色默认先交付单人单视角的脸部近景提示词，用于挑选脸型、五官、年龄感、发型及渲染质感；不默认先出全身图或资产板。收到选定脸模后，以同一人物为身份依据扩展半身、全身，最后按需制作[人物资产板](character-layouts.md)。本角色已选的脸模按原用途使用。用户明确要求全身、资产板或一次完成时按其范围执行。仅请求提示词不等于授权生成图片。

| 取景选择 | 适用情况 | 交接时注明 |
| --- | --- | --- |
| 脸部近景（默认） | 优先确定脸型、五官、年龄感与发型 | 头肩或上胸以上取景，发顶、下颌完整，脸部占足够画面；中性表情、平视、柔和均匀布光、纯色背景。 |
| 上半身近景 | 需要同时判断上装、肩颈和胸前配饰 | 简述选择理由，仍保证脸部清晰。未入画的体型、裤装与鞋履不算定稿。 |
| 中景 | 确需观察更多服装轮廓、姿态或手部关系 | 按任务选择并简述依据；不能以常规中景替代默认的高清脸模。 |
| 全身／资产板（后续） | 脸模已选定，需要确认体型、完整穿搭、鞋履或多角度 | 沿用选定脸模确定身份，新增设计另记。用户明确要求直接制作时可提前。 |

风格底图用于参考渲染、色彩、光线和材质。只有用户选定底图中的具体人物后，才将其绑定为人物身份与造型参考。两种参考可来自不同图片，交接时分别写明用途。

先选脸，再扩展服装和体型。已选风格图挂入风格参考；选定脸模作为身份依据，两者用途分别标注。脸部模糊、太小或被遮挡时先修脸模，不以先出全身再补脸作为默认路线。新角色的首张提示词应明确近景裁切，不同时加入从头到脚、鞋履或全身站姿等相反要求。版本核对（2026-11-28）：V7 的人物／物件参考为 Omni Reference，V8.2 提供 Edit Model 参考。以上是本地记录，按已知信息给参数，不确定的可选项省略。只有用户明确要求外部核实时才查原始资料。[版本与兼容表](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version) · [Omni Reference](https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference)

下例是供用户手动搭配已选风格图的 MJ 首轮脸模提示词。

```text
A middle-aged East Asian railway ticket clerk, high cheekbones, dark brown eyes, silver strands in a low bun held by a wooden comb. Head-and-shoulders close-up portrait, facing forward at eye level, neutral relaxed expression, entire hairstyle and chin visible, clearly defined facial features, only the upper collar of a burgundy wool uniform visible, flat solid light gray background, soft even lighting on the face. --ar 3:4
```

为多参考生图写稿时，在提示词中分别说明“人物定稿／服装补图（如有）／所选版式参考（如有）／风格样张（如需）”。下例为 Diko 旧版图 1，沿用该版时使用。切换版式时按[人物资产模板](character-layouts.md)填写。交付前用真实图名替换用途名称：

> 以选定脸模确定身份与发型，以同角色全身定稿或服装补图确定体型和衣装；未入画的设计按已确认文字设定补齐。生成图 1 的 3:4 竖版四格资产图，左右两列等宽，上下排按内容排布。左上是高清正脸，右上是同尺度的 45° 斜脸，两格发顶和下颌完整，只露一小段颈部，衣领和肩膀在画外。左下是无头正面服装，从衣领到鞋底，领口上方直接露出背景。右下是带头 40° 斜背全身，摄影机从纯背面向一侧后方偏约 40°，头与身体同向，背部和一侧轮廓清楚，从发顶到鞋跟完整。左下沿用右下的身体尺度和鞋底基线。整板使用同一纯浅灰底色，无背景光影或接触阴影。人物继承已选画风。

按 [人物资产模板](character-layouts.md) 复核：脸是否与 MJ 定稿对应、身体图有无第二张小脸、服装和配饰位置是否一致。专门侧视图仍由具体侧面设计需求触发。

## 三、用场景母图发展机位

Creative AI Lab 的制作记录中，团队先用 MJ 选出环境母图，确定地貌、氛围、光线、色板和尺度；后续用母图配合各机位说明，在其他工具中生成背景，并与分镜比对。本技能将这个做法用于室内与外景：资产阶段先定可读的空间母图，正式分镜阶段再按镜号补角度。[创作团队的制作记录，Step 02](https://www.creativeailab.be/videoproduction-cloudbased-ai-workflow/)

**场景母图。** 写清地点与时刻、摄影机站位和朝向、两三个固定地标、人物活动空间、光源与材质。做空景时让关键入口、通道和工作位置可见。风格图继续作 Style Reference；有布局草图或空间参考时可另放 **Image Prompt** 引导内容和构图。MJ 会重新解释构图，选图时核对门窗、前后关系、尺度和光向。固定机位只改壁面或道具时，可针对选中的原图写局部修图词。[Image Prompts](https://docs.midjourney.com/hc/en-us/articles/32040250122381-Image-Prompts)

```text
Empty waiting room of a mountain railway station at night, wide establishing view from the entrance facing the ticket window on the far wall. A cast-iron stove stands beside the window, a long wooden bench runs along the opposite side of the aisle, open floor from the entrance to the counter. Blue light enters through frosted windows; a single amber desk lamp lights the brass grille. Eye-level camera, clear foreground, middle ground and background. --ar 16:9
```

**换机位。** 给母图附一句空间记录，例如“炉子紧邻售票窗，长椅沿过道另一侧，台灯固定在窗口内”。分镜要反打时，在提示词中指明所用母图和新的可见范围：“摄影机位于售票窗内，隔黄铜格栅望向入口，格栅虚化在前景，长椅伸向远处的门；沿用母图中炉子、长椅和台灯的实际位置。”按新机位推导画面左右。首次展示母图看不见的一面时，记录新增设计，后续相关镜头共用。只保留能与相邻镜头接上的版本。

素材清单分别登记风格样张、人物定稿、人物资产板、场景母图和按镜号补充的机位图；实际选作首帧的那张另标首帧。这样下游既知道看哪张图，也知道这张图决定什么。
