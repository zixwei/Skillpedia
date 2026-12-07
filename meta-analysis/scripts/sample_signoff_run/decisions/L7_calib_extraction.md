# 提取字段一致性报告（金标准校准 / 双提取）

> 由 compute_kappa_icc.R 生成 ｜ 2026-06-23T18:58:39+0800 ｜ profile=strict
> 按键 'study_id' 对齐，配对 12 条 ｜ 共 1 字段 ｜ R 4.5.1; irr 0.84.1; psych 2.5.6

## 一、总判定（先看这行）
- **overall_verdict = `pass`**
- 提取放量判定：绿(免审)=1 黄(抽审)=0 红(全审)=0。无红档，达标可放量（黄档放量后抽审）

## 二、字段级分档表
| 字段 | 指标 | 值 | 95%CI | n | 档位 | verdict | 后果 |
|---|---|---|---|---|---|---|---|
| mean_score | icc21 | 0.9621 | [0.8779, 0.9888] | 12 | green | `pass` | ICC=0.962≥0.90：AI 可靠，放量后免审（仅留痕） |

## 三、交叉验证
- crossvalidation_passed = **true**
- 逐字段 base R vs irr/psych 偏差见 JSON `items[].crossvalidation`
