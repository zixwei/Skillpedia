# 人工图片交接

Agent 负责准备与归档，默认由人工把交接包转发到自选模型并回传原文件。用户可对**当前阶段**明确授权内置生图：先执行 `image_handoff.py authorize`，留下 `image_authorization.json`，再走已授权路径；这不覆盖其他阶段，也不免除同一份交接包、原始文件、提示词/参考 SHA、量化检查与视觉审查。数值图册、诊断和板块指导图仍由本地程序自动绘制。无需特定浏览器或缓存；使用已有 Python/Pillow 和已授权输出目录，Windows 新任务默认 D 盘。以下命令在 skill 根目录运行。

## 按需进入阶段

| 阶段 | 提示词 | 参考及要求 |
|---|---|---|
| outline | outline-image-prompt.txt 完整原文 | 新双饼干原图无参考；明确实际 3:2 尺寸，例如1536×1024，projection=raw。已有选图可跳过。 |
| drift | drift-outline-prompt.txt，按实际条件填写 | 初始完整2:1掩膜、方向、汇聚图；保留大陆身份。 |
| islands | island-outline-prompt.txt，按实际条件填写 | 人工漂移图及只重算一次的新板块指导图；保留主大陆和海峡，拒绝均匀串珠/海墙。 |
| terrain | terrain-art-prompt.txt，按当前终态填写 | 发送同一次终态的 terrain_reference.png、relief_reference.png；reference_map.png 另存为仅供审查的水文参考。锁定地形，不绘制内陆河湖。 |

原始 PNG 用 image_tectonic_guides.py --image-projection mercator-fit --phase stage1 导出指导图；漂移图只重划一次板块，最后岛屿图用 equirectangular 导入数值计算，保持第二阶段 seed 和 --drift-coefficient 0，不开启 --regenerate-boundaries。运行命令见 running.md。已有通过的源图或终态数据可直接进入所需阶段，不为准备艺术图重做前序生图。

## 准备

先查看实际参考并填写完整提示词，分清生成参考、仅供审查的参考与风格参考。在 --lock 与 --acceptance 中可重复补充本次要求；传入这些参数时替换默认项，必须写全。尺寸由 agent 在准备前明确，不能只写“2:1”。`run_world.py` 自动准备的终态包推荐2048×1024、最低宽度1280；验收允许达到最低宽度的任意严格2:1图（如1774×887），保留原尺寸。直接调用 prepare 时用 `--min-width 1280` 明确同一政策；其他未指定最低宽度的包继续精确验收请求尺寸。

```powershell
python -X utf8 -B scripts/image_handoff.py prepare --stage outline --prompt-file references/outline-image-prompt.txt --width 1536 --height 1024 --projection raw --out D:/worlds/handoffs/outline
python -X utf8 -B scripts/image_handoff.py prepare --stage terrain --prompt-file references/terrain-art-prompt.txt --reference D:/worlds/new-world/terrain_reference.png --reference D:/worlds/new-world/relief_reference.png --review-reference D:/worlds/new-world/reference_map.png --bind-file D:/worlds/new-world/world_data.npz --width 2048 --height 1024 --min-width 1280 --projection equirectangular --out D:/worlds/new-world/terrain_handoff
```

prepare 输出 prompt.txt、references/ 实际送模图片副本、input_images.json、requirements.json、handoff.json 和 return/。`--review-reference` 可重复，另存 review_references/ 与 review_images.json；这些图只给独立审查，不发送给生图模型。两类参考都复制并绑定 SHA，验收和可携带来源链同样校验。状态为 awaiting_human，要求文件写明尺寸、投影、锁定要素、视觉验收和两个指定回传路径。--reference、--bind-file 均可重复；后者绑定数值数据等来源但不发给图片模型。把 prompt.txt、要求及 input_images.json 清单内的图片交给人工转发；未回传即保持等待，可交付程序图与交接包。不把等待写成生成完成。

若用户明确授权内置生图，在准备完成后记录授权（`--by` 原样写入审计；`--scope` 默认仅当前包的 stage）：

```powershell
python -X utf8 -B scripts/image_handoff.py authorize --handoff D:/worlds/handoffs/outline --by <用户确认的姓名或ID>
```

授权记录改变的是允许使用的生成路径，不改变回传、原件保存、审查或失败留档要求。新包说明明确“默认人工转发，当前包和阶段被显式授权时允许内置路径”；authorize 仍只追加授权与更新 manifest，不重写已冻结的要求、提示词或图片清单。

## 回传与审查

```powershell
python -X utf8 -B scripts/image_handoff.py accept --handoff D:/worlds/new-world/terrain_handoff --image D:/worlds/new-world/terrain_handoff/return/returned.jpg
```

也可传人工保存的其他明确路径。accept 按真实文件格式解析 PNG/JPEG，检查像素尺寸、单帧及正向像素排列，并核对两类原始参考、参考副本、提示词、要求和绑定数据的 SHA。每次回传原始字节先保存到 returned_originals/，失败原因写回 handoff.json；不符合尺寸策略的图直接拒绝，绝不裁切/拉伸。accepted_image.pixel_dimensions 同时记录推荐尺寸、最低宽度、原生尺寸和未重采样状态；扩大显示纹理不能增加原画细节。成功写 decoded.png，不引入额外有损压缩；JPEG 原始损失无法恢复，原件始终保留。状态为 imported_pending_visual_review。

随后实际查看回传图与参考：核对大陆身份、主要海岸/岛群、接缝/极区、山带/高原与气候、海峡和水网约束。轮廓拒绝跨洋几何线、均匀珠串、不合理大陆改动；艺术图拒绝蓝色内陆河湖、地形错位及虚构山带。以文字写独立 visual_review.md，列出通过、拒绝和未检查内容。accept 不自动改为视觉通过，像素/投影/连通检查也不能证明真实漂移、俯冲或地壳动力学。

审查完成后用命令绑定结论，避免手工改一半状态：

```powershell
python -X utf8 -B scripts/image_handoff.py review --handoff D:/worlds/new-world/terrain_handoff --result passed --review-file D:/worlds/new-world/terrain_handoff/visual_review.md --target D:/worlds/new-world/terrain_handoff/decoded.png --target-kind raw --world-data D:/worlds/new-world --reviewer independent-reviewer
```

终态艺术交接包放在所属世界内，审查必须指定 `--target --target-kind --world-data --reviewer`；合成后的成品用 `--target-kind composed`，命令与迁移规则见 [art-and-globe.md](art-and-globe.md#受审对象与艺术用途)。其他轮廓阶段仍使用原 review 命令。

通过对应目标的视觉审查后，将实际受审图片明确用于下游 --outline-image 或 --terrain-art；不要覆盖原件。本轮终态艺术图的程序共享河湖由 build_globe.py 叠加。终态艺术是最终验证与打包的必备条件：交接包完整仍只表示健康的中间状态，必须恢复运行至 `art_step.json: composed`，并确认网页存在艺术图层。若源数据或参考改变，建立新交接包。针对明确失败可准备一次有针对性的人工修正；仍失败则保留已通过阶段、失败说明和待人工修改材料，不换种子隐藏问题。

## 回传后的量化验收

`handoff_qc.py` 把「视觉审查」里可量的部分变成数字。**accept 通过只说明文件格式合格，本节检查才决定这一轮是否达标**；每个子命令失败时返回非零退出码，报告可同时写出。

```powershell
# 源图：组件数、大小层级、左右分组、触边、球面陆地率
python -X utf8 -B scripts/handoff_qc.py outline --image D:/worlds/input/outline.png
# 漂移：分组最佳刚性平移，并与本轮预算对比（超出容差即失败）
python -X utf8 -B scripts/handoff_qc.py shift --reference D:/worlds/guides/stage1/stage1_outline.png `
    --returned D:/worlds/handoffs/drift/return/returned.png --expect-west-km 3000 --expect-east-km 1500
# 岛屿：新增陆地相对条件支持带的落点、岸线保留比例、间距是否等距
python -X utf8 -B scripts/handoff_qc.py placement --reference D:/worlds/input/corrected_outline.png `
    --returned D:/worlds/handoffs/islands/return/returned.png `
    --island-process D:/worlds/guides/stage2/island_process.json
# 艺术图：岸线配准与内陆蓝色水体
python -X utf8 -B scripts/handoff_qc.py art --art D:/worlds/new-world/terrain_handoff/return/returned.png `
    --reference D:/worlds/new-world/terrain_reference.png
# 任意 2:1 掩膜的球面陆地率（equirectangular 入口不重拟合，每次编辑都会改变它）
python -X utf8 -B scripts/handoff_qc.py land-fraction --image D:/worlds/input/stage3_islands.png --expect 0.32
```

判读口径：`shift` 是**刚性平移拟合**，不含局部形变与旋转；`placement` 的支持带是**条件性地质支持区**，不是岛屿覆盖区或最终水深；`art` 的相似度指标只是辅助，不宣称像素级正确；`land-fraction` 在图像自身网格与 1280×640 导入网格上的取值差约 1e-4，比较须同口径（判定使用导入网格值）。任一测量通过都不等于地理已被观测校准。

## 生成前：提示词与数值补正工具

| 工具 | 用途 |
|---|---|
| `outline_prompt.py` | 第 1 步提示词按饼干数生成（`--crackers 2..8`）。**两块时与随包 `outline-image-prompt.txt` 逐字节相同**（`--verify` 核对），其它数量只改计数词与「同一画布」那一句，其余措辞保持已验证版本 |
| `drift_prompt.py` | 第 2 步漂移预算：一份 spec 描述各组的「基线公里 × 倍率、方位角、经度范围、陆地占比」，输出提示词与预算表（公里 / 度 / 占图宽 / 像素 / 隐含速度，超速先验给 warning）。可用 `--outline-qc` 读 `handoff_qc outline` 的 JSON 自动填经度与占比 |
| `drift_apply.py` | **数值漂移**：按「组:方位角:公里」做绕轴刚体旋转并按逆旋转重采样，位移精确、形状与立体角保持、碰撞直接报错不覆盖。这是图像模型做不到的那件事 |
| `handoff_qc.py` | 回传后的量化验收（见上节），`--groups N` 与饼干数对应 |

```powershell
python -X utf8 -B scripts/outline_prompt.py --crackers 3 --out D:/worlds/input/outline_prompt.txt
python -X utf8 -B scripts/drift_prompt.py --spec D:/worlds/input/drift_spec.json `
    --outline-qc D:/worlds/guides/stage1/outline_qc.json --out D:/worlds/input/drift_prompt.txt
python -X utf8 -B scripts/drift_apply.py run --image D:/worlds/guides/stage1/stage1_outline.png `
    --out D:/worlds/input/drifted.png --move 1:90:3000 --move 2:90:1500 --groups 2
```

**分工**：图像模型对绝对公里数不敏感，且倾向把整幅图当刚性薄片整体平移（同两套措辞撞同一失败模式）。因此典型用法是「图像模型负责岸线自然化，`drift_apply.py` 负责分组位移」。数值补正**必须在交付里标注来源**：它既不是图像模型输出，也不是模拟的板块重建。

