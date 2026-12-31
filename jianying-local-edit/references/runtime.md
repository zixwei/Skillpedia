# 本地读写与扩展

## 组件

只处理用户有权编辑的本机项目。明文 JSON 保留原编码。加密工程通过 [aoguai/pyJianYingDraft](https://github.com/aoguai/pyJianYingDraft) 提供的 JianyingDraftCryptoCodec 在隔离的 Python 子进程调用本机剪映读写组件。草稿和媒体无需联网传输。上游的 draft_codec.py、draft_crypto.py 与 Apache 2.0 许可保存在 scripts/formatlib。脚本在本机校验缓存文件的 SHA-256。

兼容缓存位于 `%LOCALAPPDATA%\Codex\JianyingLocalEdit\11.5.0.14471`。原工具曾在剪映 12.1.0.15034 保存的草稿副本上完成文件读写和回退。其他版本、特殊模板和后续更新仍需逐份往返测试。先用 check 检查缓存。缓存完整时不下载。将 PowerShell 工作目录切换到本 Skill 的 SKILL.md 所在目录后运行。

```powershell
$tool = (Resolve-Path -LiteralPath '.\scripts').Path
py -3.11 "$tool/runtime.py" check
```

缓存缺失时，需要先将 7-Zip 安装在默认位置 %ProgramFiles%\7-Zip。按情况只运行下面一条命令。第一条下载约 703 MB 官方包，第二条使用已有的同版安装包，先将 $officialPackage 设为文件的绝对路径。均依据 [WinGet 版本清单](https://github.com/microsoft/winget-pkgs/blob/master/manifests/b/ByteDance/JianyingPro/11.5.0.14471/ByteDance.JianyingPro.installer.yaml) 中的固定 SHA-256 验证，用 7-Zip 解包所需 DLL，逐个对照 scripts/runtime_hashes.json，缓存约 404 MB。不会运行安装器或改动已安装的剪映。下载命令和包校验失败时不得跳过验证。

```powershell
py -3.11 "$tool/runtime.py" setup
py -3.11 "$tool/runtime.py" setup --package $officialPackage
```

## 深度编辑

需要批量拆分、重排、混音、字幕样式、转场、关键帧或复用同一素材时，在本次任务工作区编写短 Python 脚本。将 Skill 的 scripts 目录加入模块搜索路径，复用同一个事务，读取 `draft.py`、`edits.py` 和 `jy.py` 了解约束。在 prepare 成功后，用 `jy.stage(folder,job,editor)` 替代命令行 stage。folder 和 job 都是绝对 Path，editor 是你编写的回调，只改内存中的 Draft，不自行落盘。回调返回可 JSON 序列化的改动摘要，stage 返回 review 字段供同一套 apply 使用。

```python
from pathlib import Path
import sys
sys.path.insert(0, str(tool))
import jy
from draft import lookup, material_map, require
from edits import apply_plan

def edit(draft):
    doc = draft.doc
    segments = lookup(doc)
    materials = material_map(doc)
    changes = apply_plan(draft, plan)
    require(doc["duration"] == draft.original["draft_content.json"]["duration"],
            "This edit must preserve duration")
    return changes

result = jy.stage(Path(folder), Path(job), edit)
```

实际操作只改所需字段。Draft.doc 是活动时间线，meta 为素材库，mapping 为片段短 ID 表，agency 为代理转换信息。共享素材先克隆必要对象并建立独立引用，保持其他片段的源入点、画布、稳定、调色和音量不变。新增或删除时检查所有关联项、虚拟素材库、动画依赖、字体、字幕 UTF-16 区间、素材本地 ID 和目标时间。缺失的默认字段如 start 可表示 0。若另需写本工具没有覆盖的文件类型，先扩展处理与校验并在副本验证，不能把这个通用工具当作完整剪映渲染器。

## 中断与恢复

job 保留原工程文件备份、初始哈希、待写文件、review 和写入日志。外链视频和音频不在备份内。遇到自己写入失败，脚本尝试按已写哈希回滚。异常退出后，核对 transaction 日志及实际文件哈希。仅当内容属于同一任务的修改前或修改后状态，且用户授权恢复时，使用同一 review 和 job 执行 restore。发现后续手改不得强行覆盖。任务中含用户素材路径与字幕，不上传。未经授权不要清理用户备份。
