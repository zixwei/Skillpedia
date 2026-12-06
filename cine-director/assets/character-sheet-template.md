# 上游资产模板：三格人物设定参考图 & 35mm 角色剧照

当用户需要从零创建角色、或现有单张人物图缺少背面/细节导致视频生成容易漂移时，先使用以下模板生成标准上游资产。

---

## 模板 1：三格人物设定参考图（18% 中灰无影标准版）

> 适用场景：为 Seedance 2.5 / MAGI-2 提供标准角色卡（左格无头正面全身 + 中格背面全身 + 右格齐胸特写）。

```text
基于所附参考图，生成一张三格人物设定参考图。构图为一个横向画面，等分为三个并排的竖直分格 (three-panel character reference sheet)，格与格之间是干净纤细的分隔线。严格保持参考图中人物的面部、发型发色、身材比例、服装造型、配饰完全一致，三格中为同一人物、同一套造型。

左格 —— 正面全身，无头。人物身体正对镜头，从肩部以下直到脚部，双臂自然垂放身侧，双手放松张开，重心均匀落在双脚。没有头部、没有头发——没有任何东西高出肩线，胸前与肩上没有头发垂落。颈部在喉咙根部以一条干净、平整、边缘清晰的水平切口收束，如同无头人台模特，利落的雕塑感切边，不模糊、不虚化、不消散、无烟雾、无残影、无透明、无血迹、无解剖细节；切口之上只有空白背景。此格保留完整头顶空间，肩线上方留有充足空白，使人物在画面中的比例与位置与正常全身像一致。

中格 —— 背面全身，带头。同一人物从正后方拍摄，站姿笔直，头发从背后自然垂落，服装背面构造、裙摆/裤型、鞋履清晰可见，双臂自然垂放身侧，双手放松，重心均匀落在双脚，从头顶到鞋子完整入镜。

右格 —— 齐胸大特写，身份锁定。同一人物从头顶略上方到锁骨、仅露出服装最上缘的紧凑构图，脸部占据画面大部分，真正的近景特写。身体正对镜头，头部平视，双眼直视镜头，双唇闭合放松，中性克制的神情。只保留参考图里已经有的眉眼、睫毛与唇部。参考图没有的痣、印记不要添加。

三格统一背景：平坦均匀的 18% 中灰无缝背景，单一色值，无渐变无衰减 (flat 18% gray seamless)。无方向无阴影的正面照明，四周补光均匀一致，无主光侧、无阴影侧、无轮廓光、无边缘光 (shadowless frontal illumination)，背景无任何投影，脚下无接触阴影 (zero cast shadow)，三格光照完全一致。

真实照片级质感 (photorealistic)。右格面部为二十岁出头的成年人，封面级骨相仍在：皮肤柔光匀净，颧骨带一层活的高光，额与眼周平滑，眼睛亮而清，睫毛分开。无法令纹、无眼角细纹、无抬头纹、无面颊凹陷、无下颌松弛、无熟龄妆、无脸部粗颗粒、无玻璃皮、无娃娃眼、无美颜磨皮。毛孔与轻微胶片颗粒只留在衣料和 18% 灰底上。发丝根根分明，织物纹理清晰 (fabric weave)。真实人类，真实相机拍摄，绝非塑料感、绝非渲染、绝非 CGI、无过度平滑。男女主角都用这一句。右格仍是闭唇锁脸，不把定妆的微张唇抄进这一格。
```

用户写了具体岁数或年长人设时，把最后一句换成：

```text
真实照片级质感 (photorealistic)，皮肤可见细腻均匀毛孔与次表面散射，发丝根根分明，织物纹理清晰 (fabric weave)，轻微胶片颗粒。真实人类，真实相机拍摄，绝非塑料感、绝非渲染、绝非 CGI、无 AI 磨皮、无过度平滑。
```

右格的中性闭合嘴只用于角色卡锁身份。定妆图和下游视频写唇微张、眼神看镜头，不写中性克制，也不写双手自然下垂。

---

## 模板 2：单人定妆图（英文，年轻/惊艳/纯欲默认）

定妆图和三格角色卡默认用 GPT Image 生成。年轻脸，以及惊艳、抓眼、纯欲、辣妹，用下面的代码块。电影剧照、`wide-latitude`、`peach fuzz`、`highlight halation` 不写进这块。**如果是普通日常穿搭、街采路人/博主、非东亚或年长人设（且不需要露腰/挤胸的观赏性造型），请改用文末「模板 3：通用写实人物定妆图」或直接生成「模板 1 三格角色卡」**。

用户要惊艳、抓眼、荷尔蒙、纯欲、辣妹，或年轻脸定妆时，复制下面这块，不要复制旧的电影剧照句：

```text
A bright, clean photograph, vertical <aspect ratio>. An East Asian woman in her early twenties, unless the user named another ethnicity, gender, or an older role. A delicate oval-heart face, high smooth cheekbones, a clean narrow jaw, a small straight nose with a soft tip. Bright clear eyes, long almond shape, neat double eyelids, dark irises with a fine inner ring, one clean window-shaped catchlight, lashes long and separated. Soft luminous skin, even tone, a living highlight along the cheekbone and the bridge of the nose, faint natural flush high on the cheeks. Lips full, clean rose color, slightly parted, smooth. Airy wispy bangs. Looking into the lens.

Cleavage is obvious. The bust is pushed up and together and is the visual center. The waist is bare and the navel is in frame. Show as much skin as the outfit allows: the top ends above the navel, the neckline is deep, a shoulder may slip off. Cover the waist only if the user asked for it. Weight on one hip, torso leaning slightly toward the lens. <Cup pushed up and outward to the maximum when the user did not name a cup size; if they named one, write that letter once.>

<Subject> wears <garments, fabric, cut, and color>. <Hem above the navel, neckline depth, cleavage>.

Light falls on the chest, collarbones, bare waist, and thighs, with the same living highlight on the cheekbone. The background stays readable but secondary. Shot on a 35mm or 50mm prime at a wide aperture. Real photograph, cover-girl beauty, living skin, never CGI, never plastic.

Negative: plain face, tired eyes, small dull eyes, doll eyes, glass skin, beauty-filter blur, ring-light catchlights, heavy blush, waxy skin, uneven brows, chapped lips, visible pores, acne, baby hairs, nasolabial folds, crow's feet, forehead lines, hollow cheeks, slack jaw, mature makeup, covered navel, high modest neckline, arms hanging straight, neutral closed-mouth expression, beige gallery, vintage short curls.
```

不要在这块里写平视站好、双手自然下垂、中性闭唇、cinematic、vintage parlor、natural makeup、peach fuzz、wide-latitude、highlight halation。角色卡右格的闭唇不要抄进这块。

代码块里的句子是给图像模型看的。块外的说明不要抄进定妆，包括「不要写年龄数字」「不要发明痣」「不要固定脸型」。用户没给的痣、空手、裸肩也不要写。用户写了具体岁数或年长人设时，面部改回：`Real human skin with fine visible pores, soft biological subsurface scattering`，并写上用户给的年龄。颗粒可以留在皮肤上。

---

## 模板 3：通用写实人物定妆图（日常/街采/非性感默认，英文）

> **适用场景**：街头采访、UGC 日常写实、多元族裔或年长角色（如老人、路人、休闲穿搭博主），需要保留真实毛孔与自然日常质感、且**不套用**模板 2 的露腰/挤胸/封面妆默认值时使用。默认用 **GPT Image** 生成；下游若接入参考视频复刻，建议继续经**模板 1** 转为三格角色卡。

```text
A natural, candid-style studio or daylight portrait photograph, vertical <aspect ratio>. <Age, gender, and ethnicity/appearance matching the user prompt or reference, e.g., A Gen Z woman in her early twenties / An elderly bearded man resembling Santa Claus>.

<Facial features, hairstyle, expression: natural, approachable expression, authentic eye contact, natural eyebrows, realistic hair strands>. Real human skin with natural texture and fine visible pores, subtle natural blemishes or age-appropriate lines when applicable, zero beauty-filter smoothing.

<Subject> wears <exact everyday or character outfit, fabric texture, fit, and footwear — e.g., brown off-the-shoulder knit sweater, oversized charcoal jeans, and brown shoes / red velvet Santa suit with white fur trim and black boots>. Natural relaxed posture, natural hand placement.

Soft, even practical or daylight illumination showing accurate fabric weave and natural skin subsurface scattering. Shot on a 35mm or 50mm lens. Authentic real-world photograph, never CGI, never plastic, never airbrushed.

Negative: beauty filter, plastic skin, airbrushed smoothing, porcelain doll skin, exaggerated glamour makeup, studio fashion posing, identity drift, distorted hands, extra fingers, CGI render.
```
