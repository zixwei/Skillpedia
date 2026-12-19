# 画风试选与 Midjourney 交接

按用户当前步骤进入。收到已选图就从实图提取本次指定的视觉规律。纯文字项目可以直接写 MJ 或 GPT Image 版。选角、空景、正片各自有不同任务，风格试片无需充当所有参考。

## 先用一幅有判断力的画面

选能检验本片造型与明暗层次的画面。固定主体、动作、视点、时刻和画幅，只改变美术处理。需多套画风且未定数量时可给 3–5 个方向，推荐一套并说明理由。只要一条时把主体、画法和适用参数合在一条完整提示词里。

例如雪站里，检票员在灯下接到一张被雪打湿的票。固定以下第一段，每次只接一个处理方向。交给用户时合成完整的一条。

> At the ticket window of a mountain station at night, the clerk holds the corner of a damp paper ticket under a brass desk lamp. Snow beyond the frosted glass, eye-level medium close-up from the passenger side, focus on her eyes and the paper edge.

- 写实方向适合从眼神里读出认出故人的一瞬。接 “Restrained live-action film still, amber task light across the hands, cool blue window light on her temple, soft falloff across the wool collar, broken highlights along the brass rim. --ar 16:9”
- 厚涂方向突出纸票轮廓，便于远景与近景共享相同色块。接 “Opaque gouache on board, broad blue-grey shapes around a single amber pool of light, a crisp paper edge against the dark coat, broken dry-brush strokes in the distant snow. --ar 16:9”

将常态画风缩成一两句具体描述，用本次已选角色和空景核对识别点、材料与明暗关系。只设计一帧就停在这一帧。

要求跨场配色时，把已定关键时刻按镜序并看，比较大块明暗、主色面积和最醒目的小色块。比如暖窗只在认出家门时占满画面，别把满幅暖光写进全片母版。按实际镜头注明改变的对象和时段，不另加事件。方法出处为 [Pixar 的色彩脚本说明](https://www.pixar.com/toy-story-2)，日常创作使用上述本地方法。

## 特效造型与环境

按本片媒介定轮廓、尺度、色阶、边缘与内部纹理，说明和人物、道具、环境的接触点及前后遮挡。二维作画可用色块、断线或留白，写实画面核对受光面、反射和投影。缩小画面仍要读得出主体和动作，除非该拍刻意遮挡。

区分作用中的形态、消退后的痕迹和常态。比如窗外闪光只在墙面留下瞬时亮边，玻璃裂痕则继续存在。只设计外观时留给导演决定触发、节奏、镜头和切点。已有分镜指定关键时刻时，按该帧设计，不将暂时画法带进全片设定。

## 正面选角与身份参考

首轮取景依[脸模规则](character-layouts.md)。示例只固定面部、发型和衣领上缘。

> A middle-aged East Asian railway ticket clerk, high cheekbones, deep brown eyes, silver strands in a low bun held by a wooden comb. One front-facing head-and-shoulders casting portrait at eye level, calm attentive gaze into the lens, complete hair silhouette and chin, a narrow edge of burgundy wool at the collar. Soft neutral light across the face, delicate variation in skin highlights, flat solid light grey background. --ar 3:4

已有选定的瞬间图但脸部斜转、遮挡或切光很重时，先确认它只允许继承哪些特征。可按用户指定人物补清晰正面，保留可见发际、轮廓、眉眼和发饰，未见区域写成拟定。不要把该图的错愕表情、遮脸物或光斑固定到人物板。已有清晰定稿仅在选定范围内沿用。

## 空景与换机位

> Empty waiting room in a mountain station at night. Wide establishing view from the south entrance looking north toward the ticket window. A long oak bench against the west wall, frosted windows on the east wall, an unobstructed path to the brass grille. Blue light crosses the floor from the right, a single amber desk lamp inside the booth illuminates the sill. Eye-level, readable detail from the threshold to the counter. --ar 16:9

此图只确定室内空间。去窗口内朝南拍时，长椅应在画右，东窗变画左。若南墙从未露出，门框与墙面细节按新设计记录。更多机位见[场景母图与九宫格](scene-plates.md)。

## 实际交接

- 按用户给定的版本和已知写法组织 MJ 稿。Style Reference 对应审美样张，Image Prompt 对应空间或内容参考。已使用的 Moodboard、Style Creator 代码、人物或物件参考，按实际用途和版本记录。写词不打开界面、不核查平台能力或最新参数。缺少依据的参数、权重或限制不臆造，照常交完整的文字提示词。用户明确要求外查时才核实指定事项。
- 有实图时记录用户选中哪一张、取哪部分、用途和允许变化。传给 GPT Image 时用实图与具体描述替代 MJ 参数、链接或风格代码。把同一张图兼用作身份与风格时分别说明授权范围。
- 人物板只沿用选定的五官、发型、头饰和指定衣装体型。色板可记录精确色值。正片按画风描述着色或现场光，局部状态留在对应单帧。
- 用图后按任务复核。身份偏差回查选角，布局偏差回查母图，只有衣料不对就修衣料。明确只要 MJ 提示词时，到该条提示词为止。
