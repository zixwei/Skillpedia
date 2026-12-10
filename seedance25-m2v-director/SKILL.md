---
name: seedance25-m2v-director
version: "1.9.0"
description: Seedance 2.5 全能参考/多图参考（m2v）编译引擎。承接《导演视听分镜案.md》与讲戏硬约束台账，编译并校验《资产提示词包.md》与《视频分镜提示词.md》（原生{}/<>语法）。不提供首尾帧、白模或智能编辑模式。
---

# Seedance 2.5 多图参考导演（`seedance25-m2v-director`）

署名：抖音/B站：Elio_AIGC

定位：面向 **Seedance 2.5「全能参考 / 多图参考（m2v）」** 的资产与分镜编译校验引擎（不支持首尾帧、白模、视频延长、智能编辑、绿幕或 >30s 超长视频）。承接上游 `jiangxi-meishu-canmou` 硬约束台账与中游 `director-beat-designer` 的《导演视听分镜案.md》，按「资产先行 → 导演 5 项看图闸门 → 看着实图编译分镜」闭环交付可直接复制投喂的提示词包。

## 一、执行流程

1. **确认缺失参数**（已有直接复用）：
   - `aspect_ratio`（如 `16:9` / `9:16`）、`media_style`（如真人写实、国漫 3D）、`include_blocking`（默认 `false`）、`use_voice_audio`（默认 `true`；实际未传参考音频时务必设为 `false`）。
2. **编写结构稿**：
   - 范例见 [schema-example.json](references/schema-example.json)。
   - ≤12 组写单文件 `plan.json`；>12 组写 `plan.base.json` + `groups/01.json..N.json`（自然数字顺序合并，无锁并发；请勿在同一目录同时遗留 `plan.json` 与 `plan.base.json`）。
   - 快速抽原稿台词草稿：`python <插件根目录>/skills/seedance25-m2v-director/scripts/build.py --extract-dialogue <剧本路径>`
3. **一键校验并渲染**：
   ```bash
   python <插件根目录>/skills/seedance25-m2v-director/scripts/build.py <项目目录>
   ```
   输出 `资产提示词包.md`、`视频分镜提示词.md`（`include_blocking: true` 时额外输出 `站位线稿提示词包.md`）。`ERROR` 必须修完重跑；`WARN` 为创作提醒，不阻断交付。

## 二、Seedance 2.5 平台硬边界与校验清单

- **素材硬上限与跨模态连号**：单组 **图 ≤ 30 / 音频 ≤ 10**，主体图甜点 **1–8 张**。平台按引入顺序跨模态连号（**图片 → 站位线稿 → 音频**，如 `@图1..4` → `@音频5..6`）。正文只写 `@资产名`（同组引入同一角色多变体时必须写带变体全称如 `@女幽差｜战损`），脚本自动替换为 `@图N资产名`；拼错或未注册的 `@资产` 直接报错拦截。
- **时长与转场**：每镜 `duration` 支持正整数或小数秒（如 `3.5`），单组总长 **4–30s**，自动累加 `0-3.5s / 3.5-7.5s` 时间轴。第 2 镜起默认补全 `硬切至`，自定义转场填 `transition`（如 `"叠化至"`、`"前景遮挡暗切至"`）；长镜头直接写成单镜并拉长 `duration`。
- **字数与语速硬上限**：
  - 单组视频分镜：建议 **≤3,000 字**，硬上限 **≤5,000 字**；
  - `story_brief`（置顶导演讲戏）：**10–100 个汉字**（在 `@` 展开前计字）；
  - 完整空场景板提示词：**≤900 字**（含模板前缀与 `visual_tone`）；
  - 角色音色词（含自动试音尾句）：**≤200 字**（原词 ≥10 字）；
  - 语速提醒线：中文 **>7.5 字/秒** / 英文 **>3.5 词/秒**（混语按权重折算）。
- **资产提示词契约（脚本自动补齐结构模板，填 `"raw_prompt": true` 可跳过包装）**：
  - **人物**：默认 9:16 三格定妆板（上 1/3 正脸头特写 + 左下正面无头全身 + 右下背面全身，中性灰平光）；写足骨相、肤质毛孔、五官、眼神、发型、正背面服装材质与体型；动物/生物标 `"form": "animal"` 走 16:9 单视图。
  - **空场景**：**半空 45° 俯视角**空场景板，按「画面左 / 中 / 右」一字写死入口、主客位与画外主光向；`visual_tone` 自动拼入场景提示词；仅当场景含雨/雪/水雾时自动注入防静态高频噪点句，干景绝不凭空加“湿润/雨水”。**首镜若为全景/远景且引用 45° 空场景板**，须在 `camera`/`visual` 显式写明地面人物眼平/胸高视点、绝不俯拍。
  - **音色**：每位有台词角色（含 `VO`/`OS`）必填「性别年龄 + 声线质感 + 语速 + 语调 + 口音方言 + 情绪/状态」自然段；脚本自动追加专属试音尾句并去重。
- **官方原生声画符号与台词 100% 强制核对**：
  - 脚本自动渲染原生语法：台词用 `{台词}`、现场声用 `现场声：<真实声源>`、显式配乐用半角 `(音乐)`；**投喂代码块内默认严禁出现 `【】`**（官方解析为字幕，除非设 `allow_subtitles: true`），且台词/`sound`/`music` 内不得混入嵌套 `{}`/`<>`/`()`。
  - **台词 100% 强制核对**：只要分镜包含台词，**必填 `source_lines`**（为空直接 `ERROR` 拦截）；若填写 `source_script`，文件必须存在且与 `source_lines` 一致；跨镜长台词顺次拆分自动核验。
  - **去 AI 配音感**：默认在 `■ 全局收尾` 统一声明片场同期人声混响与真实呼吸，单句仅在有特殊空间声学时填 `acoustic`；外语对白填 `lang` 强化语种口音；`VO` 禁在同镜 `@` 入画；`OS` 自动标闭口不张嘴；仅估时旁白在 `source_lines` 标 `"timing_only": true`。
  - **每镜必填 `sound`**：1–3 种真实剧情声源，默认禁非剧情配乐与炫技音效；仅作节拍参考设 `music_tempo_only: true`；确需配乐设 `allow_bgm: true` 并填 `music`。
- **空间物理与正文洁净红线**：
  - 严守**视框即世界律**（面部/胸上特写不写画外下半身）与**空间物理守恒律**；连续同场组（`scene_cut: false`）必填 `opening_blocking`/`ending_blocking`；同组 ≥2 人首组必填 `axis`，后续连续组省略自动继承，更改 `axis` 必须填合法 `axis_cross_reason`；多人同镜在 `visual` 用纯文本重申左右站位与朝向。
  - 所有 `lighting`、场景提示词与 `visual` 严禁写实体灯具词（`钠灯/顶灯/灯管/吊灯/壁灯/路灯`等，只写画外光向与受光面）；视频正文严禁画幅比、机器编号、Markdown `**` 与幕后器材实体词（`摄影师/摄影机/三脚架/稳定器/摇臂/机械臂/滑轨/无人机/FPV` 等）。

## 三、Schema 完整字段速查

- **顶层**：`title`, `aspect_ratio`, `media_style`, `visual_tone`（自动注入空场景提示词）, `source_script`, `use_voice_audio`, `include_blocking`, `allow_bgm`, `allow_subtitles`, `music_tempo_only`, `assets`, `voices`, `source_lines`, `groups`
- **`assets`**：`characters[]` (`name, variant, aspect_ratio, prompt, identity_anchor, form, raw_prompt`), `scenes[]` (`name, variant, aspect_ratio, prompt, spatial_anchor, raw_prompt`), `props[]` (`name, aspect_ratio, prompt, owner, raw_prompt`)
- **`groups[]`**：`title`, `refs`, `audio_refs`, `use_voice_audio`, `story_brief`, `lighting`, `scene_cut`, `opening_blocking`, `axis`, `axis_cross_reason`, `ending_blocking`, `keep`, `forbid`, `allow_bgm`, `allow_subtitles`, `music`, `music_tempo_only`, `blocking` (`label, anchors[], subjects[]`), `shots[]`
- **`shots[]`**：`duration` (正数，支持小数), `framing`, `transition`, `camera`, `visual`, `subtext`, `lighting`, `sound`, `intent`（静默可选草稿位，不渲染）, `dialogue[]` (`speaker, text, tag["VO"|"OS"], delivery, addressee, lang, acoustic, voice_speakers[]`)
