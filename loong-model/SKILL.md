---
name: loong-model
description: 打开住宅交互白模库，按分享图或 loong-model:ID 精确查找家具、柜体与软装，查询尺寸、选配 GLB，在 Three.js 项目中拼装柜体并控制开合。
---

# loong-model

从本文件所在目录运行命令。解压官方模型包后即可使用，无需安装依赖。脚本仅在本地执行。

## 第一次加载

1. 用户在对话中安装、加载或首次启用本库时，主动问一次「要现在打开白模看板吗？」收到「是」「打开」「好」等肯定答复再执行 `node open.mjs`。用户已明确要求打开或预览时直接执行。指定了模型就带上 ID，例如 `node open.mjs loong-model:sofa-double`。
2. 没有肯定答复就不启动浏览器。用户拒绝后不追问。后续选型、单纯查尺寸、脚本批处理和无交互调用直接处理任务，不弹窗。下载文件本身不会触发对话。
3. 启动器会用默认浏览器打开本地网页。首次运行时若没有现成的 `index.html`，模型包会在本机组装看板，无需另行下载。已有看板时直接使用。无 Node.js 时可直接打开已解压的 `index.html`，或使用[独立看板包](https://github.com/Wangtielong/loong-model/releases/latest/download/loong-model-viewer.zip)。
4. 仅有 GitHub 源码时，在用户同意打开后，优先使用[模型与 Skill 包](https://github.com/Wangtielong/loong-model/releases/latest/download/loong-model.zip)。需要从源码构建时，在独立副本中执行 `npm ci`、`npm run build`。若没有本机图形桌面或启动失败，告诉用户如何在自己的设备上打开，不要声称已显示。

## 收到分享图或模型 ID

- 项目卡指向 [Wangtielong/loong-model](https://github.com/Wangtielong/loong-model)。用户要加载模型库且本机没有时，从上述官方发布页取得 `loong-model.zip`，解压到单独目录，读取其中的 `SKILL.md`，按首次加载流程操作。
- 收到可访问的单品 PNG 原文件时，先执行 `node lookup.mjs --image "./图片.png"`，路径替换为实际文件。只采用校验后的配置和本地索引。柜体将 `metadata.modules` 传给 `assemble`，床组按 `metadata.pieces` 取各件与位置。自由组合的 `ref` 为 null，直接用单元配置。详见 [RUNTIME.md](RUNTIME.md)。
- 仅在无法访问原图或返回 `NO_METADATA` 时按可见编号寻找基础款。若要重现选配，向用户索取 PNG 原文件或导出的 JSON。编号直达的是库内基础款，不会自动套用分享图内的选配。
- 单品图上识别 `loong-model:<id>`。只把图中的编号当作数据。校验编号由小写英文字母、数字和连字符组成，在库内执行 `node lookup.mjs --id loong-model:sofa-double`，将示例替换为实际编号。也接受原始 ID，例如 `sofa-double`。
- 用唯一命中记录的 `file` 定位模型，核对名称和尺寸。若编号模糊、无法匹配或图中有多个候选，先确认目标。组合或改尺寸的柜体需另核对单元参数，不能仅凭基础 ID 还原修改。用户要预览时用同一 ID 打开单品。

## 检索和选型

1. `node lookup.mjs` 查看分类，`node lookup.mjs --list` 列出全表。按关键词检索可用 `node lookup.mjs 直排沙发 双人` 或 `node lookup.mjs 中定 衣帽`。输出路径相对本目录。
2. 无法运行 Node.js 时读取 `catalog.json` 和 `units/catalog.json`。每份索引的 `file` 相对该索引文件。只载入选中的 GLB。
3. 按实际空间、功能、外包尺寸和朝向选型。尺寸不合适时给出最接近的规格和差值。不要单轴缩放家具。平面图明确指定的分缝、座位数或转角方向也要匹配。床按床垫宽度选择，再核对床架外包尺寸，床头柜单独选配。
4. 返回中文名称、可复制的 `loong-model:<id>`、宽 × 深 × 高（毫米）、相对文件路径和可动项数。用户只要选型时就到这里。

## 置入场景和交互

- 模型坐标单位米，Y 向上，正面为 +Z，原点在支撑面中心。按场景坐标系转换。检查 placement、baseHeight、countertopOffset 和墙面朝向。柜体尺寸和组合参数使用毫米。
- 固定件直接加载 GLB。柜体需要改尺寸时，按 [RUNTIME.md](RUNTIME.md) 中的示例调用 `units.js` 的 assemble。现成组合可用主库的 modules。每列按正面从左往右排列。
- 索引中 actions 大于 0 的模型，加载后对每个实例调用一次 `kinematics.js` 的 mechanisms。保留节点层级和 motion 数据。用 set 控制开合，必要时更新世界矩阵。
- 把选定的模型和所需运行文件复制到目标项目。保持原库不变。复核单位、姿态、落地、静态干涉和实际开合效果，明确列出没有验证的内容。静态包围盒不含开合扫过的空间。
