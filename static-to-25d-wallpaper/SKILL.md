---
name: static-to-25d-wallpaper
description: 将任意静态二次元插画转换为高帧率、无缝循环的 2.5D 动态壁纸 MP4 成品。管线为「非 16:9 原图先用 FLUX.1 Fill 两段式无接缝扩图到 16:9」→ MiniMax-H3 首尾同帧生成（提示词硬约束锁定主体与构图；睁眼主体默认通过单/三锚点 Guide 做原生眨眼，仅闭眼/远景脸走 L1 免眨眼特例）→ 确定性动效层（水体/垂枝花帘/飘落花瓣）→ Real-ESRGAN 4× 动漫超分 → RIFE 独立脚本插帧 → H.264 High / yuv420p / 60fps 三档 16:9 MP4 编码（3840×2160 / 2560×1440 / 1920×1080，兼容主流桌面壁纸软件硬解）→ 分区验收。
---

# Static-to-2.5D Wallpaper Skill

将静态二次元插画转化为高帧率、无缝循环的 2.5D 动态壁纸，最终交付硬解兼容的 16:9 多档 MP4 成品（4K / 2K / 1080p）。

> 首次在新环境部署模型权重（含 HuggingFace 链接）、ComfyUI 插件与环境变量，请参阅 [`docs/setup-and-models.md`](docs/setup-and-models.md) 与 [`references/hardware-and-models.md`](references/hardware-and-models.md)。

---

## 0. 环境与模型前置检查（新机器必做）

开始执行管线前，先核对运行环境与权重是否就绪：

1. **环境变量**：
   - `COMFY_ROOT`：ComfyUI 根目录（脚本会自动向 `<COMFY_ROOT>/input` 暂存输入并从 `<COMFY_ROOT>/output` 取回结果）。
   - `COMFY_HOST`：ComfyUI 服务地址（默认 `127.0.0.1:8188`）。
   - `RIFE_CKPT`：`rife_v4.25.pkl` 权重绝对路径（也可通过 `scripts/rife_direct.py --ckpt` 传入）。
   - `FFMPEG`：可选，`ffmpeg` 可执行文件路径（默认从系统 `PATH` 查找）。
2. **依赖工具与节点**：确认 `ffmpeg` 可用，且 ComfyUI `/object_info` 已注册所需节点（`UnetLoaderGGUF`、`DualCLIPLoaderGGUF`、`InpaintModelConditioning`、`HyperFlowLoader`、`MiniMaxH3ImageToVideo`、`MiniMaxH3AddGuide`、`UpscaleModelLoader`、`FrameInterpolationModelLoader`；可选 `RMBG`）。
3. **模型权重核对**：按 [`references/hardware-and-models.md`](references/hardware-and-models.md) 检查各阶段权重是否已放入对应目录或已在 `extra_model_paths.yaml` 挂载。

---

## 1. 执行管线

六个阶段按顺序执行，不可跳步（阶段 ⓪ 仅在原图非 16:9 或宽高非 32 倍数时执行）：

| 阶段 | 任务 | 核心工具 / 参数 | 关键约束 |
| :--- | :--- | :--- | :--- |
| **⓪ 扩图** | 非 16:9 原图补成 16:9 | `scripts/outpaint_flux_two_pass.py`（FLUX.1 Fill Q6_K + `InpaintModelConditioning`） | 严禁用无空间条件训练的纯文生图底模扩图；必须两段式 + 安全区金字塔回贴，R 值 ≤ 1.5；详见 [`references/outpainting-16x9.md`](references/outpainting-16x9.md) |
| **① 生成（基底 / 免眨眼特例）** | 首尾同帧视频生成 | `scripts/h3_generate.py`（`MiniMaxH3ImageToVideo`, `first = last = 原图`, 固定 `seed`） | 仅原图闭眼、眯眼笑、极小远景脸或纯景空镜（L1 特例）直接用本步出片；12 GB 显存必须传 `--weights-in disk` |
| **①b 原生眨眼（睁眼主体默认）** | H3 原生眨眼（单/三锚点） | `h3_blink_seeds.py` + `build_blink_guide.py` + `h3_guide_multi.py` / `h3_guide_run.py` | **睁眼主体默认必做**：用 `CFGGuider` 正负分离，负向支路严禁挂 Guide；Guide 图只做刚性回正、禁止重绘；详见 [`references/blink-generation.md`](references/blink-generation.md) |
| **①c 确定性动效层（必做）** | 大面积水体 / 垂枝花帘 / 落瓣 | `lake_flow_overlay.py`、`blossom_sway.py`、`petal_drift_overlay.py` | **必做阶段**：FLF2V 首尾锁定下原生不会产出大面积整体定向位移，必须在 1K 阶段按画面元素叠加对应确定性层后再超分；参数与掩码规则见 [`references/motion-and-prompt-rules.md`](references/motion-and-prompt-rules.md) §5.2 |
| **② 超分** | 4× 动漫专用超分 | `scripts/upscale_frames.py`（`RealESRGAN_x4plus_anime_6B.pth`） | 严禁使用通用写实版 `RealESRGAN_x4plus.pth`；全部 N 帧原样送入，不裁帧 |
| **③ 插帧** | 光流高刷插帧 | `scripts/rife_direct.py`（`rife_v4.25.pkl`） | 绕过 ComfyUI 节点静默空转问题，默认 `--mult 3` |
| **④ 编码** | 交付规格 MP4 转码 | `libx264` + `High` + `yuv420p` + `≤60fps` | 严禁输出 `yuv444p` 或写死非法 `level`；输出 4K / 2K / 1080p 三档 MP4；详见 [`references/delivery-and-encoding.md`](references/delivery-and-encoding.md) |
| **⑤ 验收** | 分区数值与目视校验 | `scripts/verify_regions.py`、`scripts/verify_motion_displacement.py` | 按主体、刚性静物、动态背景与循环接缝分区判定；严禁仅凭全图平均 RMS 判断 |

---

## 2. 质量基准

- **目标观感**：对标二次元游戏宣发级 2.5D 动效——机位绝对静止，主体仅允许极微幅自然动作（如眨眼、发梢或衣袂轻摆），背景与环境元素自然循环。
- **否决项**：主体面部被重绘、嘴部张合变形、躯干轮廓走形或四肢出现明显位移，一律判定为不合格。
- **交付比例统一 16:9**：最终交付三档 MP4 **3840×2160 / 2560×1440 / 1920×1080**（比例误差 0），编码统一 `H.264 High` + `yuv420p` + `60fps`。
- **H3 生成画布必须为 16:9 且宽高均为 32 的倍数**：常用 `1536×864`（省显存、直出 16:9）或先在 `2048×1152` 扩图后降采样至 `1536×864` / `960×544`；`1920×1080` 因 1080 非 32 倍数**不能**直接作生成画布。
- **非 16:9 原图先做阶段 ⓪**：若原图非 16:9 或宽高非 32 倍数，先执行阶段 ⓪ 扩图成 16:9 底图再生成；已满足 16:9 且宽高均为 32 倍数时跳过阶段 ⓪。

---

## 3. 分阶段执行规范

### 阶段 ⓪：非 16:9 原图扩图（按需）

运行 `scripts/outpaint_flux_two_pass.py`：使用 `FLUX.1 Fill [dev]` + `InpaintModelConditioning` 两段式扩到 16:9，并在安全区（默认 `inset = 48 px`）内用 5 层拉普拉斯金字塔回贴原图像素，输出 `stage0_s<N>.png`、左右接缝 2× 放大对比图与 CIELAB 水平梯度比 `R`。
**判据**：`R ≤ 1.5` 且人工目视确认无可见分界线与不合理新增物体；否则更换 `seed` 或调整延伸描述词。细节与死路复盘见 [`references/outpainting-16x9.md`](references/outpainting-16x9.md)。

### 阶段 ① / ①b：MiniMax-H3 首尾同帧生成与原生眨眼

**路线判定（睁眼主体默认必做眨眼）**：
- **睁眼且眼部未被全遮挡的人物主体（默认）**：必须走阶段 **①b**（`h3_blink_seeds.py` → `build_blink_guide.py` → `h3_guide_multi.py` / `h3_guide_run.py`），使用 `CFGGuider`（`cfg = 1.2`）正负分离与 `MiniMaxH3AddGuide` 在生成阶段原生完成单次自然眨眼并锁死嘴部，详见 [`references/blink-generation.md`](references/blink-generation.md)。
- **免眨眼特例（L1 模板）**：仅当原图本身为闭眼、眯眼笑、极小远景脸、眼皮被刘海全遮挡或纯风景空镜时，直接用 `scripts/h3_generate.py`（`BasicGuider` + `zero facial animation`）。

**基础参数**：
- **节点**：`MiniMaxH3ImageToVideo`（FLF2V 模式）
- **首尾帧**：`first_frame = last_frame = 原图`（同一文件）
- **参考采样参数**：`length = 124`（模型 `17k + 5` 网格对齐，全量进入超分不裁帧），`steps = 6`，固定 `seed` 以便复现

**提示词规定了哪些元素动、哪些不动**，这是整帧生成下锁定主体的核心手段：
- **完整元素分层与五档模板**：[`references/motion-and-prompt-rules.md`](references/motion-and-prompt-rules.md)
- 三档划分：A 冻结（嘴部表情、头颈躯干、支撑手、刚性静物、岸线/水位线、机位）/ B 微动（睁眼主体单次眨眼、悬空手、发梢、柔性衣摆）/ C 流动（水纹、光晕、背后光环、气象、飘浮粒子、小型生物）
- 填模板时**刚性静物必须显式点名排除**（建筑、栏杆、船只、门窗框等），否则容易跟着流体一起晃。

> **禁止事项**：若生成结果出现主体崩坏，必须通过调整提示词约束或更换 `seed` 重新生成，**严禁**使用整图 img2img 重绘或贴图修补面部。

### 阶段 ①c：确定性动效层（必做，1K 空间内串接）

在阶段 ① / ①b 生成完成后、进入 4× 超分前，必须按原图包含的 C 档动效元素依次运行对应的确定性叠加脚本（`scripts/blossom_sway.py`、`scripts/lake_flow_overlay.py`、`scripts/petal_drift_overlay.py`），确保大面积水面定向流、垂枝花帘整片摆动、横向风吹落瓣等无法由 FLF2V 原生驱动的动态得到周期无缝闭合的实现。多边形掩码与 `--protect` 刚性保护框必须按网格图坐标标定，详见 [`references/motion-and-prompt-rules.md`](references/motion-and-prompt-rules.md) §5.2。

> **强停门槛**：在执行耗时较长的 4× 超分与 RIFE 插帧前，**必须先在 1K（阶段 ① + ①b + ①c）最终序列上完成人工与数值验收**。

### 阶段 ②③：超分与插帧

详细参数见 [`references/postprocess-and-interpolation.md`](references/postprocess-and-interpolation.md)，核心规则如下：

1. **4× 动漫超分**：加载 `RealESRGAN_x4plus_anime_6B.pth`，将 `<W×H>` 序列超分至 `<4W×4H>`，**全部 N 帧原样送入**（`scripts/upscale_frames.py`）。若超分高度略超目标（如 `960×544` → `3840×2176`），使用 FFmpeg 居中裁切至 `3840×2160`。
2. **独立脚本插帧**：

```bash
python scripts/rife_direct.py \
  --in-dir <超分帧目录> \
  --out-dir <插帧输出目录> \
  --mult 3 \
  --comfy-root "$COMFY_ROOT" \
  --ckpt "$RIFE_CKPT"
```

> **原因说明**：部分环境下 ComfyUI 的 `FrameInterpolate` 节点会静默空转（无论倍率设为多少，输出帧数恒等于输入帧数且返回 success），因此强制使用 `scripts/rife_direct.py` 执行插帧。

### 阶段 ④：交付规格 MP4 编码（H.264 High / yuv420p / ≤60fps）

输出兼容各类视频播放器、浏览器与桌面壁纸软件的 MP4 成品（默认输出 `4k60` / `2k60` / `1080p60` 三档），不自动向本地壁纸软件写入或安装工程。完整配方、动态 `level` 推导及可选的通用 `project.json` 格式参考见 [`references/delivery-and-encoding.md`](references/delivery-and-encoding.md)：

```bash
ffmpeg -y -framerate 72 -i <插帧输出目录>/i%04d.png \
  -vf "scale=-2:<目标高度>:flags=lanczos,fps=60" \
  -c:v libx264 -preset medium -crf 18 -profile:v high \
  -level:v <动态计算: 1080p->4.2 / 1440p->5.1 / 2160p->6.0> -pix_fmt yuv420p \
  -refs 4 -x264-params bframes=3:ref=4 -g 120 -an -movflags +faststart \
  <输出路径>.mp4
```

### 阶段 ⑤：分区验收

使用脚本按区域量化验收，禁止仅凭全图平均 RMS 判断质量：

```bash
# 可选：先生成主体遮罩（依赖 ComfyUI-RMBG）
python scripts/make_mask.py --image <16:9底图.png> --out <mask.png> --comfy-root "$COMFY_ROOT"

# 分区验收（机位锁定 / 循环接缝 / 主体保真 / 刚性物 / 流动感）
python scripts/verify_regions.py \
  --source <16:9底图.png> \
  --video <待验收.mp4> \
  --mask <mask.png> \
  --rigid "<刚性物名>:<x0,y0,x1,y1>" \
  --flow "<动态区名>:<x0,y0,x1,y1>" \
  --out report.json
```

| 校验区域 | 目标阈值 | 说明 |
| :--- | :--- | :--- |
| **机位锁定** | `dx = 0, dy = 0` | 全图平移搜索确认三脚架机位绝对静止 |
| **主体保真** | 刚体位移 `≤ 1.0 px`；漂移/背景噪声 `≤ 2.0` | 若用遮罩核心区，须将端点 VAE 本底损失与时间轴漂移分开量测 |
| **刚性静物** | 局部平移 `≤ 1 px` | 建筑、栏杆、船只、岸线等不随流体晃动 |
| **动态背景区** | RMS `≥ 15`（或相对背景噪声 `≥ 3.0×`） | 前景粒子、水体、光晕等保持明确动态且无糊化 |
| **循环接缝** | 首尾 RMS `≤ 1.5 × 相邻帧步长上限` | 不要求硬零闭合；以目视循环无可见跳变为准 |

---

## 4. 强制红线

1. **主体仅限约束，严禁后期重绘**：不得通过后期整图 img2img 或图层覆盖修补面部。
2. **超分锁定 `anime_6B`**：通用版 `RealESRGAN_x4plus.pth` 会抹平二次元细线稿。
3. **显存隔离**：严禁将 4× 超分与 H3 生成串联在同一进程中运行；阶段 ① 结束后先调用 `/free` 释放显存再进入超分。
4. **色彩采样锁定 `yuv420p`**：保留 `yuv444p`（或 `-c copy` 直出）会让消费级 GPU 硬解回落 CPU 软解，高分辨率播放必然卡顿。
5. **动态推导 H.264 Level**：写死非法 Level（如 4K60 指定 `4.2`）会被 `libx264` 静默忽略，产出无法硬解的文件。
6. **交付帧率上限 60fps**：72fps / 144fps 在常规刷新率显示器上易产生帧步调错位抖动。
7. **扩图只准用原生 mask 条件模型**：`FLUX.1 Fill [dev]` + `InpaintModelConditioning`。纯文生图底模挂 `SetLatentNoiseMask` 会导致扩图区画风割裂。
8. **扩图必须两段式 + 安全区回贴**：仅 Pass1 会在接缝留下可见硬线；安全区必须用 5 层拉普拉斯金字塔贴回原始像素，避免整图 VAE 往返发软偏色。
9. **扩图验收看 R 不看肉眼估**：CIELAB 水平梯度比 `R` 必须 `≤ 1.5` 且人工复核语义合理性。

---

## 5. 参考文档索引

| 主题 | 文档路径 |
| :--- | :--- |
| **模型权重清单、目录配置、量化选型与显存预算** | [`references/hardware-and-models.md`](references/hardware-and-models.md) |
| **阶段 ⓪：非 16:9 扩图（FLUX.1 Fill 两段式、安全区回贴、R 验收）** | [`references/outpainting-16x9.md`](references/outpainting-16x9.md) |
| 生成参数、ComfyUI 节点接线与尺寸规范 | [`references/pipeline-stages.md`](references/pipeline-stages.md) |
| **动/不动三档分层、提示词模板、确定性动效与验收门槛** | [`references/motion-and-prompt-rules.md`](references/motion-and-prompt-rules.md) |
| **H3 原生眨眼（单/三锚点 Guide、判据陷阱、白熊效应）** | [`references/blink-generation.md`](references/blink-generation.md) |
| 眨眼提示词模板（正/负向参数化模板） | [`references/templates/blink-positive.txt`](references/templates/blink-positive.txt)、[`references/templates/blink-negative.txt`](references/templates/blink-negative.txt) |
| 超分裁切、RIFE 流式插帧与量化验证脚本 | [`references/postprocess-and-interpolation.md`](references/postprocess-and-interpolation.md) |
| **MP4 交付编码规格、H.264 Level 推导与壁纸软件格式兼容** | [`references/delivery-and-encoding.md`](references/delivery-and-encoding.md) |
| 常见故障排查（症状 → 根因 → 修复） | [`references/troubleshooting.md`](references/troubleshooting.md) |
