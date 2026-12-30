---
name: gbt-precision-drawing
description: "精确机械工程图生成与复核。用于按既有原生关联标注及 GB/T 规则生成、修订、检查三视图和工程图；在原 gbt-mechanical-dimensioning 规范上补充 GB/T 4458.1-2002 全文视图画法整理。只要报价关键参数时使用 mechanical-quote-essentials。"
---

# 精确机械工程图

先读[共用尺寸规范](../gbt-mechanical-dimensioning/SKILL.md)及其适用条文，执行前读[本机边界](../gbt-mechanical-dimensioning/references/execution-context.md)。同一任务已读且未变化的规则只读一次。禁止 SolidWorks、Computer Use 和鼠标键盘自动化。优先可验证的 AutoCAD 原生关联，保留完整实体和计算精度。长度用 mm，体积用 mm³。尺寸和体积均显示两位小数含尾零，不新增制造公差。

选择视图、标注或审查样本时读[样本检查](../gbt-mechanical-dimensioning/references/sample-learning-checks.md)，核对定位、角度数字方向、试标残留和遮挡。生成或审查视图时读[GB/T 4458.1-2002 视图画法](../gbt-mechanical-dimensioning/references/gbt4458-1-2002-views.md)对应条款，具体图例查原页。尺寸仍按 GB/T 4458.4，剖视和展开按各自依据执行。

## 专业制图检查

1. 核对路径、哈希、配置、版次、实体、单位、投影、比例及图幅。反建先逐页读图并确认尺寸表，已有确认直接采用。默认定形和定位，按[特征覆盖](../gbt-mechanical-dimensioning/references/feature-dimension-coverage.md)核对形体、孔槽、接口、数量和定位。公差、配合、材料、热处理、表面处理、粗糙度与 GD&T 只用已证实要求。
2. 默认第一角正投影，用非对称特征核对方向和尺寸。轴测图单独检查，关闭透视。内腔、斜向特征或修订读[视图方案](references/view-plan-checks.md)。需要时设置高质量隐藏线并回读实际状态。局部、放大、剖视及辅助视图须对应具体歧义，核实父视图、引用配置、剖切方向、实际比例、真形及截交边关联。模型窗口截切不能代替工程剖视。简化重复结构、断裂、初始轮廓、过渡线和弯折线前核实适用条件。
3. 涉及体积时读[体积精度](../gbt-mechanical-dimensioning/references/volume-accuracy.md)，计入图上略去的小特征。折弯或折叠件读[展开与真长](references/unfolding-and-length.md)。
4. 按共用规范执行原生补标、筛选、关联回读、分视图排列及最终验收。新选边或证据不足时仅在获授权的隔离副本或试件验证响应。保留原生母版，备用 JPG 或 R2000 DWG 仅在允许时使用并实际重开复核。未解决关联、投影、漏项、错位、遮挡或证据缺口时只能交试稿。完整转告 `review_required`、`manual_review_required=true` 和原始 `warnings`。

## 最小交付

用户要求的原生工程图与实际约定的PDF/PNG或允许的JPG/DWG备用文件，以及简明证据记录：输入/配置、标准版本、本次尺寸范围、已完成检查、具体待复核项和输出路径。模型、STEP/DXF只按任务需要生成；不把技能维护当作实际零件出图指令。
