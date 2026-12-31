# 可选扩展 · 使用 capcut-mate 新建本地草稿

本扩展面向 Windows x64、64 位 Python 3.11。需要新建工程或离线查资源时再安装。已有工程的检查、备份、试改和恢复仍用 [基础编辑流程](../SKILL.md)。扩展只向全新目录写明文草稿，不启动客户端，不操作已有草稿，也不导出或上传媒体。

## 安装与验证

从仓库根目录运行以下 PowerShell 命令。若只复制了技能文件夹，把 $tool 改成该文件夹内 scripts 的绝对路径。

~~~powershell
$tool = (Resolve-Path .\skills\jianying-local-edit\scripts).Path
$mate = Join-Path $tool 'mate.py'
py -3.11 -B -X utf8 "$tool\mate_setup.py"
py -3.11 -B -X utf8 "$tool\mate_setup.py" --check
py -3.11 -B -X utf8 $mate doctor
~~~

首次安装从 [capcut-mate 固定提交](https://github.com/Hommy-master/capcut-mate/tree/c2557cad9f8899f9be5e508b1881841a9494ab1f) 和 [PyPI 的 pymediainfo 7.0.1](https://pypi.org/project/pymediainfo/7.0.1/) 下载。安装器校验所选源码内容、官方 Windows x64 wheel 和最终的 55 个安装文件。只使用上游草稿库和资源索引，库名改为 matejy，关闭 GUI 导入，保留上游 Apache-2.0 LICENSE、NOTICE 和依赖许可。不会启动 HTTP 服务，也不会向系统 Python 安装包。资源索引只用于查找名称、标识及会员标记。

默认目录为 %LOCALAPPDATA%\JianyingLocalEdit\mate\c2557ca-v1。若需自定义，安装和后续使用前都要设置 $env:JY_MATE_HOME 为本机全新目录的绝对路径。安装器只检查已存在的目录，绝不覆盖。校验失败时核对来源，换新目录重装。安装后 doctor、search 和 build 都可离线运行。以下命令可使用提前下载的[官方源码 ZIP](https://codeload.github.com/Hommy-master/capcut-mate/zip/c2557cad9f8899f9be5e508b1881841a9494ab1f) 与[官方 Windows x64 wheel](https://files.pythonhosted.org/packages/e7/26/9d50c2a330541bc36c0ea7ce29eeff5b0c35c2624139660df8bcfa9ae3ce/pymediainfo-7.0.1-py3-none-win_amd64.whl) 完成离线安装。

~~~powershell
py -3.11 -B -X utf8 "$tool\mate_setup.py" --archive $zipPath --wheel $wheelPath
~~~

## 搜索与新建

~~~powershell
py -3.11 -B -X utf8 $mate search flower 综艺 --free
py -3.11 -B -X utf8 $mate search sticker 雨
~~~

搜索支持 intro、outro、loop、filter、transition、effect、character、mask、font、sticker、bubble、glow、text_template、flower。最多展示 40 条并报告总数。--free 仅返回索引明确标为非会员的项目。会员状态未知时显示 null。自动插入的花字、文字动画、滤镜、转场和画面特效只接受非会员索引项的精确名称。数字开头的名称以检索结果为准，保留名称开头的下划线。其他类别可查资源。客户端可能需要自行下载效果或重新核实会员权限，务必在交付前实际打开复核。

将下方示例保存为 UTF-8 的 plan.json，按实际素材修改路径、分辨率及时间。源文件至少需要 3 秒。用绝对路径引用本机可用的视频、图片和音频，禁止 URL。目标目录必须尚不存在。勿移动草稿引用的源媒体。

~~~json
{
  "width": 1080, "height": 1920, "fps": 30,
  "clips": [
    {"path": "C:/Projects/Demo/input.mp4", "start": 0, "duration": 3, "in": 0, "track": "主画面"}
  ],
  "captions": [
    {"text": "先改这句", "start": 0, "duration": 1},
    {"text": "关键词高亮", "highlight": "关键词", "intro": "冲屏位移", "start": 1, "duration": 1},
    {"text": "原生花字", "flower": "立体综艺花字", "start": 2, "duration": 1}
  ]
}
~~~

~~~powershell
$plan = (Resolve-Path .\plan.json).Path
$dest = Join-Path (Get-Location) '初剪测试'
py -3.11 -B -X utf8 $mate build $plan $dest
py -3.11 -B -X utf8 "$tool\jy.py" inspect --draft $dest --start 0
~~~

时间单位为秒。主画面从零开始，同一轨道的片段不可重叠，不同类型的轨道用不同名称。audio 数组可添加独立音轨，字段包括 path、start、duration、in、track 和 volume。视频可指定 filter、effect、transition。字幕还支持 size、y、outro 和 loop。高亮与花字不可用于同一条字幕。普通单样式字幕可接着用基础命令修改。已有高亮、逐字、动画和模板需逐条确认，勿用普通字幕操作强行覆盖。

## 剪映 12.1 的动态矩形

只有使用矩形蒙版时才需要自己的本机资源。先在客户端的独立测试工程中手动添加矩形，确认已加载。可以直接把仅含一个矩形的明文测试工程中 draft_content.json 的绝对路径用于 mask_template。也可以从该文件的 materials.common_mask 中复制一个 resource_type 为 rectangle 的对象，单独保存为本机 UTF-8 JSON。它需包含 type 为 mask、resource_id、resource_type 和指向已加载目录的绝对 path。不要上传本地模板或缓存。若没有该对象，可省略整个 mask 字段，先生成其他轨道。

在计划顶层将 mask_template 设为该 JSON 的绝对路径，也可在 PowerShell 设置 $env:JY_MATE_MASK_TEMPLATE。若都未设置，默认查找 %LOCALAPPDATA%\JianyingLocalEdit\rectangle.json。默认文件只应保存已选的单个模板，切勿把整个草稿作为默认配置。将以下对象作为某条视频片段的 mask 字段值。

~~~json
{
  "type": "矩形", "size": 0.65, "rect_width": 0.8,
  "keys": [
    {"t": 0, "center_x": -50, "width": 600},
    {"t": 2, "center_x": 50, "width": 850}
  ]
}
~~~

size 和 rect_width 是相对素材的比例。关键帧 t 相对该片段，中心坐标及宽高均按像素填写，羽化范围为 0 到 100。模板或目录缺失会明确报错并停止新建。不同版本及清理缓存后需重新确认资源可用。JSON 回读通过不能代替在客户端验证效果、播放与导出。

## 运行合成测试

安装扩展并让 FFmpeg 在 PATH 上可用后，从仓库根目录运行下方命令。测试使用临时合成媒体和模拟矩形数据检查轨道、关键帧绑定、资源搜索、拒绝覆盖与缺失资源处理，不会访问真实工程。

~~~powershell
py -3.11 -B -X utf8 .\tests\test_mate_portable.py -v
~~~
