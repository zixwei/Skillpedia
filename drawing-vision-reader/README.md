# drawing-vision-reader

轻量级、低 Token、离线三层识图工具包（Codex 与 Antigravity 均可直接调用）。

## 目录结构

- `SKILL.md`：Agent Skill 规范入口。
- `scripts/read_drawing.py`：命令行执行脚本，支持 `analyze`（自动矢量/OCR/切片）与 `crop`（定点高清局部裁剪）。

## 运行依赖（Windows Python 3.12，纯 CPU 离线）

- `PyMuPDF` (`fitz`)：PDF 矢量文字读取与高分辨率矢量裁剪渲染
- `rapidocr-onnxruntime`：轻量级 ONNX 离线 OCR（基于 PaddleOCR 模型，纯 CPU 毫秒级）
- `opencv-python` / `Pillow` / `numpy`：图像处理与切片导出
- `ezdxf`（可选）：读取 DXF 原生 `DIMENSION` 与文字实体

## 快速测试

```powershell
python .agents/skills/drawing-vision-reader/scripts/read_drawing.py analyze "input/sample.pdf" --out "work/vision_cache/sample"
```
