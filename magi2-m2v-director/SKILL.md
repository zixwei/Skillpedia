---
name: magi2-m2v-director
version: "1.3.0"
description: Sand.ai MAGI-2 多模态参考视频编译引擎。承接《导演视听分镜案.md》与讲戏硬约束台账，编译并校验《资产提示词包.md》与《视频分镜提示词.md》（中英双语/整数秒）；按需支持已有视频局部二次编辑。
---

# MAGI-2 多模态参考导演（`magi2-m2v-director`）

署名：抖音/B站：Elio_AIGC

定位：面向 **Sand.ai MAGI-2「多模态全能参考（`Omni-Reference`）」** 的资产与分镜编译校验引擎。承接上游 `jiangxi-meishu-canmou` 硬约束台账与中游 `director-beat-designer` 的《导演视听分镜案.md》，按「资产先行 → 导演 5 项看图闸门 → 看着实图编译分镜」闭环交付可直接复制投喂的提示词包。

> **独立按需分支（局部二次编辑）**：不参与默认主流程；**仅当用户主动提出修改已有视频**（换背景/换装/擦除/重打光）时，直接跳至文末「按需分支：局部视频二次编辑」。

## 一、执行流程

1. **确认缺失参数**（已有直接复用，不在主流程主动提局部编辑）：
   - `aspect_ratio`（如 `16:9` / `9:16`）、`media_style`（如真人写实、国漫 3D）、`prompt_language`（`"zh"` 默认 / `"en"`）、`resolution`（默认 `"1080p"`）、`include_blocking`（默认 `false`）、`use_voice_audio`（默认 `true`；实际未传参考音频时务必设为 `false`）。
2. **编写结构稿**：
   - 中文范例：[schema-example.json](references/schema-example.json)；英文范例：[schema-example-en.json](references/schema-example-en.json)。
   - ≤12 组写单文件 `plan.json`；>12 组写 `plan.base.json` + `groups/01.json..N.json`（自然数字顺序合并，无锁并发；请勿在同一目录同时遗留 `plan.json` 与 `plan.base.json`）。
   - 快速抽原稿台词草稿：`python <插件根目录>/skills/magi2-m2v-director/scripts/build.py --extract-dialogue <剧本路径>`
3. **一键校验并渲染**：
   ```bash
   python <插件根目录>/skills/magi2-m2v-director/scripts/build.py <项目目录>
   ```
   输出 `资产提示词包.md`、`视频分镜提示词.md`（`include_blocking: true` 时额外输出 `站位线稿提示词包.md`）。`ERROR` 必须修完重跑；`WARN` 为创作提醒，不阻断交付。

## 二、MAGI-2 平台硬边界与校验清单

- **素材硬上限与跨模态连号**：单组 **图 ≤ 10 / 视频 ≤ 5 / 音频 ≤ 5（总 ≤ 20）**，主体图甜点 **1–6 张**。平台按引入顺序跨模态连号（主流程：**图片 → 站位线稿 → 视频 → 音频**，如 `@图片1..4` → `@视频5` → `@音频6`）。正文只写 `@资产名`（同组引入同一角色多变体时必须写带变体全称如 `@女幽差｜战损`），脚本自动替换为精确编号；拼错或未注册的 `@资产` 直接报错拦截。
- **时长与时间轴**：每镜 `duration` 必须为**正整数秒（严禁小数）**，单组总长 **4–30 整数秒**，自动输出 `[00:00-00:04]` 时间码。第 2 镜起默认补全 `硬切至`（英文 `Hard cut to`），自定义转场填 `transition`（如 `"叠化至"`、`"前景遮挡暗切至"`）；长镜头直接写成单镜并拉长 `duration`。
- **双语字数硬上限**：

| 项 | 中文 (`zh`) | 英文 (`en`) | 说明 |
| :--- | :---: | :---: | :--- |
| 单组视频分镜总长 | 建议 ≤5,000 / 硬上限 15,000 字符 | 建议 ≤12,000 / 硬上限 15,000 字符 | Unicode 字符 |
| `story_brief`（置顶讲戏） | 10–100 汉字 | 8–60 words | 在 `@` 展开前计字 |
| 完整空场景板提示词 | ≤900 字符 | ≤2,400 字符 | 含模板前缀与 `visual_tone` |
| 角色音色词（含自动试音尾句） | ≤200 字符（原词 ≥10） | ≤600 字符（原词 ≥30） | 自动补试音句并去重 |
| 语速提醒线 | >7.5 字/秒提醒 | >3.5 词/秒提醒 | 混语按权重折算 |

- **资产提示词契约（脚本自动补齐结构模板，填 `"raw_prompt": true` 可跳过包装）**：
  - **人物**：默认 9:16 三格定妆板（上 1/3 正脸头特写 + 左下正面无头全身 + 右下背面全身，中性灰平光）；写足骨相/肤质/五官/眼神/发型/正背面服装材质/体型；动物/生物标 `"form": "animal"` 走 16:9 单视图。
  - **空场景**：**地面人物眼平（约 1.5m）水平正平视广角**（严禁 45° 俯拍，防首镜锁俯角），按「画面左 / 中 / 右」一字写死地标与画外主光向；`visual_tone` 自动拼入场景提示词；仅当场景含雨/雪/水雾时自动注入防静态高频噪点句，干景绝不凭空加“湿润/雨水”。
  - **音色**：每位有台词角色（含 `VO`/`OS`）必填「性别年龄 + 声线质感 + 语速 + 语调 + 口音方言 + 情绪/状态」自然段；脚本自动追加专属试音尾句。
- **台词、同期声与现场声（MAGI-2 原生自然句，不用 `{}`/`<>`）**：
  - **台词 100% 强制核对**：只要分镜包含台词，**必填 `source_lines`**（为空直接 `ERROR` 拦截）；若填写 `source_script`，文件必须存在且与 `source_lines` 一致；跨镜长台词顺次拆分自动核验。
  - **去 AI 配音感**：默认在 `■ 全局收尾` 统一声明片场同期人声混响与真实呼吸，单句仅在有特殊空间声学时填 `acoustic`；非默认语种填 `lang`；`VO` 禁在同镜 `@` 入画；`OS` 自动标闭口不张嘴；仅估时旁白在 `source_lines` 标 `"timing_only": true`。
  - **每镜必填 `sound`**：1–3 种真实剧情声源，脚本自动渲染 `现场声：...。` / `Diegetic sound: ...`。默认禁非剧情配乐与炫技音效；仅作节拍参考设 `music_tempo_only: true`；确需配乐设 `allow_bgm: true` 并填 `music`。
- **空间物理与正文洁净红线**：
  - 严守**视框即世界律**（面部/胸上特写不写画外下半身）与**空间物理守恒律**；连续同场组（`scene_cut: false`）必填 `opening_blocking`/`ending_blocking`；同组 ≥2 人首组必填 `axis`，后续连续组省略自动继承，更改 `axis` 必须填合法 `axis_cross_reason`；多人同镜在 `visual` 用纯文本重申左右站位与朝向。
  - 所有 `lighting`、场景提示词与 `visual` 严禁写实体灯具词（`钠灯/顶灯/灯管/吊灯/壁灯/路灯`等，只写画外光向与受光面）；视频正文严禁画幅比、机器编号、Markdown `**` 与幕后器材实体词（`摄影师/摄影机/三脚架/稳定器/摇臂/机械臂/滑轨/无人机/FPV` 等）。

## 三、Schema 完整字段速查

- **顶层**：`title`, `prompt_language` (`"zh"|"en"`), `aspect_ratio`, `resolution` (`"1080p"`), `media_style`, `visual_tone`（自动注入空场景提示词）, `source_script`, `use_voice_audio`, `include_blocking`, `allow_bgm`, `allow_subtitles`, `music_tempo_only`, `assets`, `voices`, `source_lines`, `groups`, `edits`
- **`assets`**：`characters[]` (`name, variant, aspect_ratio, prompt, identity_anchor, form, raw_prompt`), `scenes[]` (`name, variant, aspect_ratio, prompt, spatial_anchor, raw_prompt`), `props[]` (`name, aspect_ratio, prompt, owner, raw_prompt`), `videos[]` (`name, role, description`)
- **`groups[]`**：`title`, `resolution`, `refs`, `video_refs`, `audio_refs`, `use_voice_audio`, `story_brief`, `lighting`, `scene_cut`, `opening_blocking`, `axis`, `axis_cross_reason`, `ending_blocking`, `keep`, `forbid`, `allow_bgm`, `allow_subtitles`, `music`, `music_tempo_only`, `blocking` (`label, anchors[], subjects[]`), `shots[]`
- **`shots[]`**：`duration` (正整数), `framing`, `transition`, `camera`, `visual`, `subtext`, `lighting`, `sound`, `intent`（静默可选草稿位，不渲染）, `dialogue[]` (`speaker, text, tag["VO"|"OS"], delivery, addressee, lang, acoustic, voice_speakers[]`)

---

## 按需分支：局部视频二次编辑（仅用户主动要求修改已有视频时触发）

1. 参照 [edit-example.json](references/edit-example.json) 编写仅含 `edits` 数组的 `plan.json`（无需伪造 `groups`/`assets`/`voices`）。
2. 每条编辑必填 `source_video`（自动绑定 `@视频1`）、`duration`（4–30 整数秒）、`preserve[]`（严格保持项）、`modify[]`（定向修改项）；可选 `aspect_ratio`、`ref_videos[]`、`ref_images[]`（支持资产名或内联 `{name, usage}`）、`ref_audios[]`（纯字符串数组，自动加防复读锁）、`timeline_edits[]` (`start, end, instruction`)、`audio_edit`、`forbid[]`。
3. 运行同一条 `build.py` 命令输出 **`视频局部修改提示词.md`**。注意：编辑分支上传顺序固定为 **源视频 → 辅助视频 → 图片 → 音频**（以清单卡为准）。
