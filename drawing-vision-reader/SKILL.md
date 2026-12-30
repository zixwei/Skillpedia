---
name: drawing-vision-reader
description: "低 Token、高准确度的工程图纸与图片三层识别流程（矢量直读 → 本地 RapidOCR 离线识别 → 轻量化导览图与按需局部高清切片）。用于读取机械工程图 PDF/DXF/PNG/JPG、提取尺寸表/标题栏/技术要求、复核密集尺寸与公差，或在图纸转三维及三视图质检前进行双通道交叉核对。"
---

# 工程图纸与图片三层识别（drawing-vision-reader）

本技能通过**本地脚本预处理 + 按需精准视觉复核**，显著降低大模型视觉 Token 消耗，同时减少密集小数点、公差、倒角和标题栏漏读或看错的风险。原始输入文件保持只读，缓存产物写入 `work/vision_cache/<名称>/`。

## 何时使用

- **图纸转三维前**：读取客户 PDF / 图片工程图，建立完整的尺寸、公差、标题栏和技术要求台账。
- **三视图出图后复核**：对导出的 PDF/PNG/DXF 做文字回读与关键区域放大目检。
- **普通图片 / 扫描件识字**：离线零 API 费用快速抽取中英文文字、表格字段与坐标。

## 三层识别策略（核心省 Token 原则）

1. **第 1 层：矢量直读（0 视觉 Token，精确优先）**
   - 对带文字层的 CAD 导出 PDF（`PyMuPDF`）或 DXF（`ezdxf`），直接读取原始文本、坐标和尺寸对象，不走视觉猜测。
2. **第 2 层：本地离线 RapidOCR（0 大模型 Token，纯 CPU 毫秒级）**
   - 对扫描件 PDF、SHX 线框文字 PDF 或 PNG/JPG 图片，自动调用本机 `rapidocr-onnxruntime`（含 2×2 重叠切片防漏小字），输出紧凑的 `文字 + 坐标 + 置信度` 清单，并标记低置信度（`low_conf`）或疑似特殊符号（`symbol_check`）。
3. **第 3 层：大模型精准定点视觉复核（极少视觉 Token）**
   - **先读 `summary.txt`**（仅数百文本 Token），再看 **1 张压缩导览图 `overview*.jpg`** 理解视图投影与几何指向；
   - **只打开脚本生成的 `crops/` 局部高清切片**（标题栏、低置信度聚合区），或在需要确认引线落点、形位公差框（GD&T）、剖视方向时，用 `crop` 子命令按坐标切 1 张高清局部图复核，避免反复传整页超高分辨率大图。

## 标准调用命令

在项目根目录执行：

```powershell
# 1. 分析工程图 PDF（自动判断矢量 / OCR / 混合模式，默认第 1 页；多页用 --page all）
python .agents/skills/drawing-vision-reader/scripts/read_drawing.py analyze "<输入PDF或图片路径>" --out "work/vision_cache/<零件名>"

# 2. 分析多页 PDF 或强制混合核对（矢量 + OCR 双路互补，适用于 SHX 线框字 + 矢量标题栏混合 PDF）
python .agents/skills/drawing-vision-reader/scripts/read_drawing.py analyze "<输入PDF>" --out "work/vision_cache/<零件名>" --page all --mode hybrid

# 3. 分析普通图片（跳过工程图右下角标题栏默认裁剪）
python .agents/skills/drawing-vision-reader/scripts/read_drawing.py analyze "<图片路径>" --out "work/vision_cache/<名称>" --general-image

# 4. 分析 DXF（直接读取可编辑 DIMENSION 与 TEXT/MTEXT，零 OCR）
python .agents/skills/drawing-vision-reader/scripts/read_drawing.py analyze "<图纸.dxf>" --out "work/vision_cache/<零件名>"

# 5. 按归一化坐标 [x0 y0 x1 y1]（0~1，左上为原点）精准切 1 张 320 DPI 高清局部图
python .agents/skills/drawing-vision-reader/scripts/read_drawing.py crop "<输入PDF或图片>" --box 0.60 0.10 0.92 0.45 --out "work/vision_cache/<零件名>/crops/detail_01.png" --page 1 --dpi 320
```

## 读图与交付纪律

1. **先文本后图片**：优先读取 `work/vision_cache/<名称>/summary.txt`，再结合 `overview*.jpg` 与必要切片做视觉校验；严禁不看图仅凭 OCR 猜测引线指向或把孤立数字拼成尺寸链。
2. **双通道交叉核对**：OCR 标出 `!low_conf`、`!symbol_check` 或涉及 `Ø / R / ± / C / M / 形位公差框` 的位置，必须查看对应高清局部切片确认，不盲信单次 OCR 输出。
3. **禁止猜测缺失参数**：看不清、被遮挡或原图未标注的尺寸、公差、材料、热处理和表面粗糙度统一标 `TBD`，不凭图像像素比例推算制造尺寸。
4. **保持原始文件只读**：所有中间缓存与切片仅写入 `work/vision_cache/`，不修改源图纸。
