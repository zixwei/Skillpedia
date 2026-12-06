# OpenDesign API 全自主出图出片实操规范

当用户配置了 `OPENDESIGN_API_KEY`（通常位于 `~/.zshenv`，非交互 shell 自动加载；若在沙箱/无权限读取 `~/.zshenv` 时直接读取环境变量 `os.environ["OPENDESIGN_API_KEY"]`）并要求直接生成参考图或成片时，严格按以下实测规范执行。

- **Base URL**：`https://amr-link.open-design.ai/api/v1/media`
- **通用 Header**：
  - `Authorization: Bearer ${OPENDESIGN_API_KEY}`
  - `Content-Type: application/json`
  - `Idempotency-Key: <uuid4>`（所有 `POST` 提交任务必带）

---

## 1. 角色基图生成（文生图）

- **接口**：`POST /api/v1/media/images/generations`
- **默认模型**：`gpt-image-2`（面部与衣料纹理最佳；若触发 `content_policy_violation`，可按需调整措辞或回退 `seedream-5.0-pro`）
- **常用参数**：
  ```json
  {
    "model": "gpt-image-2",
    "prompt": "...",
    "aspect_ratio": "9:16",
    "resolution": "2K",
    "quality": "medium"
  }
  ```
- **轮询接口**：`GET /api/v1/media/images/tasks/{task_id}`
  - 完成态：`status` 为 `succeeded` / `completed` / `done`
  - 提取结果：`assets[0].url`（用于下载本地）与 **`assets[0].asset_id`**（如 `ma_...`，**务必保留，用于下一步 `edits` 锁脸**）。

### ⚠️ 9:16 比例校验与居中裁切（必做）
- 实测 `gpt-image-2` 即使传入 `"aspect_ratio": "9:16", "resolution": "2K"`，仍可能返回 `2048×1152`（16:9 横图）。
- 下载后必须用 `sips -g pixelWidth -g pixelHeight` 检查实际像素尺寸：若 `w > h` 且目标为 `9:16` 竖屏，立即居中裁切再预览与送入视频模型：
  ```bash
  # 示例：h=1152 时 target_w = int(1152 * 9 / 16) = 648
  sips -c 1152 648 raw.png --out look_9x16.png
  ```

---

## 2. 锁脸衍生图（图生图 `edits`）

变装 Look 2、前后状态反转（如雾窗擦开前后）、或同角色新场景图，**严禁再调 `/images/generations` 靠文本撞脸**，必须调 `/images/edits` 传入基图：

- **接口**：`POST /api/v1/media/images/edits`
- **坑点注意**：
  1. **只接受 `application/json`**（传 `multipart/form-data` 会报 `400 invalid_request`）。
  2. **`images` 数组只认 `asset_id`**（如 `["ma_p35q7qos56h2vf2nnbaqw9z8"]`；直接塞 `data:image/png;base64,...` 会报 `404 asset_not_found`）。
- **请求体示例**：
  ```json
  {
    "model": "gpt-image-2",
    "prompt": "Keep the exact same East Asian woman's face, eyes, eyebrows, nose, lips, and wispy bangs from the reference image. ...",
    "images": ["ma_..."],
    "aspect_ratio": "9:16",
    "resolution": "2K",
    "quality": "medium"
  }
  ```
- **轮询与裁切**：同第 1 节，轮询 `/api/v1/media/images/tasks/{task_id}` 并检查 `9:16` 比例裁切。

---

## 3. 视频生成（`magi-2`）

- **接口**：`POST /api/v1/media/videos/tasks`
- **能力核对**（可通过 `GET /api/v1/media/models` 查询实时列表）：
  - `magi-2`：`max_input_images: 5`、`durations: [4, 5]`、`ratios: ["16:9", "4:3", "1:1", "3:4", "9:16", "21:9"]`、`resolutions: ["1080p"]`
- **请求体示例**（`input_images` 支持传入本地 `9:16` 图片的 `data:image/png;base64,...`）：
  ```json
  {
    "model": "magi-2",
    "prompt": "MAGI-2 DIRECTOR PROMPT ...",
    "input_images": [
      "data:image/png;base64,...",
      "data:image/png;base64,..."
    ],
    "duration": 5,
    "ratio": "9:16",
    "resolution": "1080p"
  }
  ```
- **轮询与下载**：
  - 轮询 `GET /api/v1/media/videos/tasks/{task_id}`（每 5s 一次，一般 150–240s 完成）。
  - 成功后优先取 `assets[0].url`，若 `assets` 为空则直接请求 `GET /api/v1/media/videos/tasks/{task_id}/content` 下载 MP4。

---

## 4. 多模型左右拼接对比（`ffmpeg`）

- 若需将 `MiniMax-H3` 与 `MAGI-2` 等成片左右拼接对比：
  - 统一分辨率与帧率：`scale=1080:1920:flags=lanczos,fps=25,setsar=1`，中间可加 `4px` 黑线分隔（`pad=1084:1920:0:0:black`）。
  - **标签叠加注意**：macOS Homebrew 默认 `ffmpeg` 未编译 `drawtext` 滤镜；需用 Python `Pillow` 生成同尺寸（如 `2164×1920`）透明 RGBA 徽章 PNG，再用 `[base][2:v]overlay=0:0` 合成。
