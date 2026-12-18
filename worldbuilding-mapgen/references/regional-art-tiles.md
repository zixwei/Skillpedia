# 终态后的全球局部画幅

用于提前准备整张世界的局部艺术材质。复用 `regional_materials.json` 与已有局部 3D 渲染，不创建另一套地形。默认 8 块（横 4、纵 2），增加画幅数量前先核对新增调用成本与用户范围。

## 画幅与成本

核心画幅为 90°×90°，经度覆盖 −180…180、纬度覆盖 −90…90。每侧 4.5° 的重叠用于接缝，极点处截断、不拉伸或重复极帽。图像像素采用等距圆柱经纬比例；它不表示地表各纬度具有相同米/像素。当前 8 块都含一个极端，因此完整生成画幅 99°×94.5°，请求 2048×1955。邻块在日期线两边连续。

去除重叠后的全球目标约 7447 像素宽，属于请求目标，不是已生成承诺。至少需要 8 次生图，修正另计；不因两块先通过就跳过其余海洋或陆地区域。全图仍供世界总览；8 块供中等倍率局部浏览，特别近的区域可沿用更细局部材质。后续增加块数或精修范围由用户决定。

## 准备与续跑

```powershell
python -X utf8 -B scripts/regional_tiles.py --world D:/worlds/current
python -X utf8 -B scripts/tile_material_review.py status --world D:/worlds/current
```

`run_world.py` 为新世界写入 `regional_tiles_required.json`，全图艺术达到 composed 后自动准备交接。旧世界仅在明确执行上述 prepare 后加入该阶段。`regional-tiles/index.html` 提供可浏览的交接参考，非生成结果，且不显示实时状态；当前接收与审查进度用 `tile_material_review.py status` 查询，正式网页更新后从 viewer.html 浏览材质。

`regional-tiles/plan.json` 冻结世界 SHA、全球艺术 SHA、画幅、参考副本及完整提示词 SHA。每块五份同坐标参考分别提供全图艺术色调、自然地貌、起伏、分类气候和海陆掩膜；按每块 packet.md 使用。重复 prepare 核对源和归档字节，完全一致时复用；世界、艺术或画幅改变时换新目录，保留旧交接。

生图沿用内置 imagegen 或已有人工交接路径。内置工具逐块调用，先做两张相邻块检查共同边缘，随后推进其余块。已有明确的阶段与路径授权不重复问；全批请求不自动继承只授权单块的 C 盘写入许可。每块使用同一批全球参考；已通过审查的邻块重叠条带可作为额外约束。

内置 imagegen 每次最多接收 5 份参考。增加邻块条带时，将相关参考合并为带清晰角色标签的参考板，使实际送模参考总数不超过 5；实际提示词逐一说明面板角色，并要求成品仅为完整地理画幅，不复制参考板的拼接布局、边框或标签。另行归档实际送模提示词、参考文件及各自 SHA，保留合并前来源对应关系，冻结的 plan 与原交接文件不变。生成结果保留原始回传字节；参考裁图、插值放大或噪声填充不能作为新生成的高清原图。

提交前的原生工具校验失败与已返回图片分别记录，不能把提交校验拒绝计作已生图；已有图片但原生尺寸或比例未过验收，仍记录为一次已生图，修正调用另计。预算以实际生图记录核对，避免将校验失败与生成失败混算。

## 接收与完成

独立视觉审查检查海岸/岛屿、冰界、宏观山地与平原以及接缝。艺术仅为表面颜色；不得从图片生成物理位移或法线，不画入替代程序水网的河湖。原始回传字节与接受记录分开保存。

```powershell
python -X utf8 -B scripts/tile_material_review.py accept --world D:/worlds/current --tile r00-c00 --image D:/returned/r00-c00.png --review D:/returned/r00-c00-review.json
python -X utf8 -B scripts/tile_material_review.py seams --world D:/worlds/current
python -X utf8 -B scripts/tile_material_review.py export --world D:/worlds/current
python -X utf8 -B scripts/tile_material_review.py finalize --world D:/worlds/current --review D:/returned/seam-review.json
```

逐块接受必须绑定 plan/world/global-art/image SHA、bounds/core_bounds 和实际审查者，不能由接受命令自行产生“视觉通过”。尺寸不达请求时明确记录；仅在审查记录显式接受较小原生尺寸时继续，不能称为达到目标。画幅比例默认允许预期高度与原生高度相差不超过 1px；计划的目标尺寸始终遵守此限制。只有独立审查为原生回传明确写入 `native_aspect_accepted:true` 和非空 `native_aspect_note` 时，才允许误差同时不超过 2px 与预期高度的 0.2%；预期高度为原生宽度乘画幅纬度跨度、再除经度跨度。该例外不代替 `native_size_accepted`，不重采样原图，超界须回传符合比例的新原图。原始审查按 SHA 归档，`status` 与 export 重新核验同一规则。`status` 显示未生成、未通过、未导出与原生尺寸未达项；接缝 RGB 差只是线索，最终共同边缘还需独立视觉结论。

export 保留既有独立局部材质，只将已接受的块加入同一 `regional_materials.json`。finalize 读取独立的 `regional-tile-seam-review-1` 审查：包含 `status:"accepted_for_material"`、`reviewer`、`world_sha256`、`global_art_sha256`、`plan_sha256`、完整 `tile_assets`（id→SHA）、`export_manifest_sha256` 和 `checks.seams={status:"accepted",note:"具体观察"}`；它与当前全部输出不符时不能完成。单块审查用 `regional-tile-review-1`、`status:"accepted_for_material"`，记录相同来源绑定、`tile_id`、`image_sha256`、`bounds/core_bounds` 与 `checks.coast/ice/macroterrain` 的实际结论。接受小于请求的原生尺寸时，须在该审查中显式写入 `native_size_accepted:true` 并说明限制。

若视觉通过依赖规范海洋/海岸/冰缘表现层，在单块或全批审查中记录 `presentation_constraint.required:true`（也支持审查顶层 `requires_canonical_presentation:true`），同时绑定 `overlay_path`、`overlay_sha256`、`metadata_path` 和 `metadata_sha256`。既有全批审查的 `path`/`sha256` 名称继续有效；未给 `metadata_path` 时读取 `terrain_presentation.json`。接收、状态、导出和最终审查会重新核对原始 RGBA PNG、元数据、世界与全球艺术来源；缺失或变化会明确使审查失效。单块条件失效，或当前导出仍依赖失效的全批条件时，export 保持原清单并报错。恢复受审来源可复用原审查；采用不同表现层须重新审查，使用 `accept --replace` 接收新审查后仍按 export、`finalize --replace` 收尾，不能删除约束来沿用旧结论。未声明该条件的旧审查保持兼容。

接缝审查发现已接受块需要修正时，只重新生成该块；用 `accept --replace` 显式切换当前版本，旧原件和接受记录保留。重新 export 后旧全批接缝审查失效，使用新独立审查及 `finalize --replace` 更新，旧审查同样保留。普通重复命令只复用同一字节，不覆盖不同文件。

网页按当前区域读取相交块，在重叠处混合；覆盖不足或任一图片加载失败时回退全图并显示来源。更细的独立局部材质完整覆盖视域时优先。区域基色完成后，从全图 art SVG 独立提取唯一 `image[data-role="terrain-presentation"]` 的原始 RGBA 图，按同一区域与日期线裁切叠合，最后仅叠加一次冻结河湖；全图原艺术底图与水网不随该提取进入区域层。海洋、海岸和冰缘沿用同一全图表现层，透明内陆保留区域材质，实际地形仍来自冻结数据，不增加物理细节。旧世界无此角色时沿用兼容路径；角色存在但格式异常时明确报错。离线版内嵌同源图像；整批图片会增加离线文件大小，日常优先轻量 viewer.html。

全部画幅接收、共同边缘审查、导出绑定完成后，再正式 `run_world.py --resume --terrain-art <原已审查合成图>` 更新网页。验证跨块、日期线、窄屏与离线，固定 NPZ 和原全图 SHA。已有全球艺术完成记录和局部全批完成记录分开判断。
