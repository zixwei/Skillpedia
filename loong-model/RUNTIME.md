# 住宅白模资产包

解压后保留目录结构。离线看板可以独立打开。在已有的 Three.js / WebGL2 项目中，只加载所选模型即可。开发时验证的 Three.js 版本为 0.183.2。

## 用分享图找到模型

**拿到原始单品 PNG**，先从终端读取图内配置。相对路径从当前工作目录计算。

```sh
node lookup.mjs --image "./我的衣柜.png"
```

- `items[0]` 对应本地索引中的基础款，`metadata.dimensions` 是图中方案的宽、高、深（米）。柜体按 `metadata.modules` 交给 `assemble` 复现，分列参数保存在 `metadata.config`（毫米）。床和床头柜的 ID 与位置见 `metadata.pieces`。
- 自由组合柜返回 `ref: null`、`count: 0` 和配置，退出码仍为 0。它没有单独的预制 GLB。`bay-` 开头的派生单元由组装器生成。
- 只读取本地 PNG（最大 32 MiB）里的 `loong-model` 未压缩 iTXt 字段（最大 64 KiB）。仅采用校验后的配置，文件路径取自本地索引。参数、文件或数据无效时退出码为 2。截图或转发后的图片若缺少该字段，会返回 `NO_METADATA`，退出码为 3。

**只有可见标识**，读取图上的完整文字，例如 `loong-model:sofa-double`。前缀后的 `sofa-double` 是模型 ID。仅凭标识可取回基础款。要复现自行调整的尺寸和组合，请使用原图或导出的 JSON。

```sh
node lookup.mjs --id loong-model:sofa-double
```

命中时读取 `items[0]`。其中 `ref` 是完整标识，`file` 是相对包根目录的路径（本例为 `models/sofa-double.glb`），`dimensions` 以 `unit` 为单位，`actions` 是可动项数。精确匹配失败返回 `{"count":0,"items":[],"error":"NOT_FOUND"}`，退出码为 1。请核对图上的标识，避免误用相似款。

- `--id` 也接受裸 ID。直接运行 `node lookup.mjs loong-model:sofa-double` 同样精确匹配。Node.js 项目可从 [lookup.mjs](lookup.mjs) 导入 `findModel(ref)`，未命中返回 `undefined`。
- `node lookup.mjs --list` 返回全部条目。按关键词检索可用 `node lookup.mjs 中定 衣帽`、`node lookup.mjs 岛台` 或 `node lookup.mjs form-loop`。关键词取交集，返回总匹配数和最多 12 个条目。关键词与 ID 检索只读两份 JSON，无需安装依赖。
- 无法运行 Node.js 时，在 [主库](catalog.json) 和 [单元库](units/catalog.json) 中按原始 `id` 查询。两份原始索引的 `file` 都相对各自所在文件夹。

## 加载与组合

- 只需静态模型时，用 GLTFLoader 加载匹配的 GLB。无需执行生成器。
- 单位为米，Y 向上，正面为 +Z，原点在支撑面中心。落地、台面、墙面和吊装要按 placement、baseHeight 与房间标高定位。固定模型按实际外包选型，避免单轴缩放。床宽按床垫标称尺寸选择，组合时可用 bed-set.js。
- 参数柜体以毫米输入。把独立单元的 id、width、height、depth、base 和可选的 stack 传给 units.js 的 assemble。调整支持换门型的单元时，将门型键传给单元配置的 front，例如 reed。索引的 front 值 +Z 表示朝向，默认门型键见 defaultFront。整组高定保留其构成。组合默认背面靠齐，叠放取前件顶标高与最小安装标高的较大者。
- 相同家具建议缓存一次，再进行多次实例化。模型尺寸用于住宅布局和空间推敲，下单前需按实物规格复核。

```js
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { assemble } from './units.js'

const loader = new GLTFLoader()
const island = await loader.loadAsync(new URL('./models/isle-halo.glb', import.meta.url).href)
const storage = assemble([
  {id: 'home-long', width: 750},
  {id: 'home-double', width: 1000},
  {id: 'home-top', width: 1000, stack: true}
])
```

## 柜门、抽屉与联动

主库和单元库共 438 个 GLB。249 个文件包含 1,084 项独立操作，单元库 174 件中有 153 件可动，其余 21 件为开放架、挂杆、预留空位等固定构造。索引的 actions 为控制数，缺省表示 0。单元和由它们拼装的整柜分列，文件数含尺寸规格。

节点的 glTF extras.motion 记录运动参数。Three.js 加载后可从 node.userData.motion 读取。使用随包的 [kinematics.js](kinematics.js) 驱动，模型实例各自保存状态。通用 GLB 查看器可显示初始姿态。看板的拖动、按钮和投影属于应用交互，其他查看器需自行绑定。

```js
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { mechanisms } from './kinematics.js'

const { scene } = await new GLTFLoader().loadAsync('./units/design-gallery.glb')
const controls = mechanisms(scene)
const tray = controls.find(c => c.kind === 'drawer' && c.requires.length)
tray.set(.65)                  // 先将外门定位到全开，再拉出内抽
tray.requires[0].set(0)        // 收回依赖的内抽，合上外门
for (const c of controls) c.seek(c.initial)
```

- 对同一个模型实例只创建一次 controls。复制模型时从初始状态 clone，再对新实例调用 mechanisms。用同一函数也可驱动 assemble 返回的参数组合。
- 每项有 label、kind、value、initial、parts 和可选的 bay 序号。set 接收 0 到 1，处理先决部件。seek 只控制本组，适合逐帧动画。自定义动画先依次打开 requires，关闭时先收回 dependents。联动部件共用一个控制。原始位置可在行程中间或末端。
- 射线点选时，从命中 mesh 沿 parent 向上找第一个带 motion 的节点，匹配 control.parts 中的 node。标记在父节点，拉手和门板会一起运动。改变姿态后按正常渲染循环更新矩阵。立即做拾取或计算尺寸前可调用 scene.updateMatrixWorld(true)。
- pivot 和 delta 使用关节父级坐标。随包 GLB 的坐标已换算为米。正转采用右手定则，angle 单位为度。分段轨迹 path 的结点使用绝对进度 t，位移与转角相对建模姿态。部分帘体还使用局部 scale。不要缩放整件家具来匹配尺寸。
- 碰撞包络与索引尺寸均指建模初态。开合展示用于空间推敲，不能替代现场净距、承重和五金校核。包装内不含安装到其他软件的步骤。

[项目许可](LICENSE) · [第三方声明](NOTICE.md) · [Three.js 许可](THREE-LICENSE.txt)
