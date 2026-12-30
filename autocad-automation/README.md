# AutoCAD Automation 子技能

> 可用 ezdxf 检查已有 DXF。AutoCAD 原生写入和 .NET 插件必须在目标机器另行验证，历史试验记录不代表本机状态。


## 适用场景

- 用户要求“画 DWG / DXF / AutoCAD 图纸”。
- 需要把图片线稿转为 CAD 线条，并保存为 DWG/DXF。
- 需要批量检查图层、实体数量、包围盒、文字、块、外部参照或输出文件。
- 需要在 AutoCAD 中可见地逐步绘制，并导出原生预览用于审查。


- `autocad-automation`：AutoCAD COM 连接、DWG/DXF 二维图纸绘制、图层/标注/块处理、AutoCAD 原生预览和图纸自检。


## 快速命令

检查和回归 AutoCAD .NET 后端：

```powershell
python .agents\skills\autocad-automation\scripts\acad_dotnet_preflight.py
python .agents\skills\autocad-automation\scripts\acad_dotnet_regression.py --real-cad
```

回归脚本只启动其拥有的 AutoCAD Core Console，并只执行 `CADSTUDIOPROBE`、`CADSTUDIOCREATE` 固定命令。桌面 AutoCAD 部署应使用受信任路径或签名插件包，不得开放任意代码执行入口。

```powershell
python .agents\skills\autocad-automation\scripts\acad_preflight.py --launch
```

```powershell
python .agents\skills\autocad-automation\scripts\acad_draw.py `
  --input C:\temp\plan.json `
  --output C:\temp\result.dwg `
  --new
```

```powershell
python .agents\skills\autocad-automation\scripts\acad_review.py C:\temp\result.dwg `
  --launch `
  --json C:\temp\review.json
```

```powershell
python .agents\skills\autocad-automation\scripts\acad_preview.py `
  --source C:\temp\result.dwg `
  --output C:\temp\preview.png `
  --launch
```

## 线稿转 CAD 的硬规则

普通“照图画 CAD”的最终交付必须只保留原图矢量化线条。不要把手工猜测的外围轮廓、五官椭圆、Logo 三角线、水波线、替代文字或图内审查说明留在最终 DWG/DXF 中。

最终审查时要确认这些辅助层为 0：

```text
PORTRAIT_OUTLINE, BODY_OUTLINE, JERSEY_OUTLINE,
OUTER_GUIDE, CONSTRUCTION, FACE_FEATURES,
LOGO_GEOMETRY, WATER_SPLASH, JERSEY_STRIPE,
TEXT_LOGO, TEXT_BRAND, REVIEW_NOTES
```

这条规则来自一次真实线稿 demo 复盘：AI 为了“增强识别”补出的轮廓线、椭圆、三角形和彩色水波线，在 CAD 用户眼里会变成多余实体。后续普通线稿任务以干净、忠实、无多余实体为第一目标。

## 参考文档

- `SKILL.md`：AI 调用入口和完整工作流。
- `references/api-lookup.md`：AutoCAD API 查证路线。
- `references/engineering-patterns.md`：图层、单位、块、标注和批处理经验。
- `references/troubleshooting.md`：本机 COM、DXF/BMP 导出、线稿污染和复核避坑。
