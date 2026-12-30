# 住宅白模资产库

解压[离线看板](https://github.com/Wangtielong/loong-model/releases/latest/download/loong-model-viewer.zip)，双击 `index.html` 在支持 WebGL 2 的浏览器中离线使用。页面内嵌所有预览需要的数据和渲染代码。运行看板无需服务器、Blender 或 Node。

## 浏览与分享

- 看板共展示 436 件。主库 264 个文件中三个床宽共用一个展位，各自保留独立 ID，另有 174 个柜体文件。全部采用统一米制比例。
- 在左上角按名称、类别或模型 ID 搜索，按回车打开第一件。点底部四格图标展开全部分类。右上角「视图设置」可以调整灯光、排列和间距。
- **高定柜**共 42 组，**中定柜**和**基础柜**各有 26 款系列柜，均可进入组合。分档依据是定制复杂度。另有 68 个常用单元和 12 款门型样柜。
- **岛台**共 39 件，其中原创设计 36 款，另有基础操作台 3 个宽度。**经典桌椅**共 54 件。另有 48 件居家设施及 35 件茶酒与餐厨用品。
- 底部立方体回到首屏，「全景」收进全部 436 件。点空间标签移动镜头，拖动画面平移，双指或右下角加减号缩放。搜索会保留其他家具作位置参照，匹配项显示名称。
- 点击家具进入单品，拖动空白处或柜身旋转，滚轮缩放，左右键切换。按 Esc 回到看板。
- **试开柜门与抽屉**。点击门扇、抽面或把手开合，沿行程拖动可停在中间。正面看抽屉时向下拉出、向上推回。小部件和内抽可从列表选中，再用滑条控制。部分机构按设计初始展开。
- 选中内抽后，点「拉出」会先开外门。点外门关闭时会先收回内抽。组合内每个单元独立响应。拖动滑条直接定位，必要时同步定位依赖部件。更换尺寸、单元或分开展示会重置开合姿态。
- 可动家具的相机在载入时预留活动空间，整个开合过程保持光源、阴影采样和取景一致。只有随部件变化的遮挡会更新。
- 点右上角「分享图库」生成当前看板的分享图。进入单品，点编号可复制完整标识，例如 `loong-model:sofa-double`。自由组合柜可以直接复制配置。
- 转到喜欢的角度，点「分享图片」再点「保存图片」。把单品 PNG 原文件发给 Agent，它可以读取编号、尺寸、柜体单元或床头柜选配。截图、复制和转发压缩可能丢失配置，仍可凭图中编号找到基础款。需要准确复现组合时，请发送原文件或一并附上 JSON。
- **卧室**保留分体靠背床，默认床垫宽 1.8 米，也有 1.5 米、2 米两档。以站在床尾看向床头为准，左右床头柜可单独选配。床头柜保留为独立模型。导出床组时，JSON 记录每件的本地坐标。
- **门型**把 12 种门板装在 960 × 540 × 2100 毫米的双门样柜上，切换门型会转到另一件样柜。可加入组合。**高定柜**保留整组结构，原有 16 组支持更换主门型。
- 书柜、衣柜、餐边柜、玄关柜和电视柜按总宽重新分列，各列可换柜门、抽屉、开放格或中空格。厨房组合与台盆柜也能拆分。点模型或序号选取单元，可单件或整组加入。看板多列柜间留 50 毫米，详情「分开展示」留 140 毫米。导出时自动合拢，保留吊柜安装高度。
- **窗帘**将同宽的褶皱帘、卷帘、罗马帘和香格里拉帘放在同一排。三种新帘宽度均为 1.8 米。
- **柜体单元**里可改宽高深和离地尺寸，点「加入组合」逐个添加。每组最多 12 件。在组合页可以替换、移动、复制、移除，或把一件叠到前一件上方。背面靠齐，离地值为最小安装高度。组合采用实际外包，适合白模空间推敲。转角件按自身形体入列，暂未实现自动沿转角续排。未校核任意拼接后跨柜干涉、五金承重和施工净距。
- 详情中的 GLB 和 JSON 可以分别导出。柜体导出反映当前参数，保留活动节点和初始状态。临时开度只用于看样。看板以统一取景显示，尺寸以毫米读数及实际米制模型为准。沙发左右按面对正面判断。

## 结构与选型

[柜体基础单元](REFERENCES.md) · [整组收纳](DESIGN.md) · [柜体新系列](CABINET-STUDIES.md) · [经典桌椅](CLASSIC-STUDIES.md) · [岛台研究](ISLAND-STUDIES.md) · [生活、餐厨与专项收纳](LIVING-STUDIES.md)

## 开发接入

[接入说明](RUNTIME.md)列出加载和拼装方式。命令行通过 `node lookup.mjs 岛台` 查询。模型包已含看板所需文件，运行 `node open.mjs` 在本机打开，也可以运行 `node open.mjs loong-model:sofa-double` 直达单品。开发测试在源码仓库中。

主库索引 [catalog.json](catalog.json) 中有 264 个模型，含一款床的三个宽度。file 相对主库目录，每件另有独立 metadata 文件。柜体单元、门型样柜和高定柜体共用索引 [units/catalog.json](units/catalog.json)，其中 174 项的 file 相对 units 目录。单件文件和组合模型使用米，Y 朝上、Z 正向朝前，床尾为正面。预制几何落地居中，挂装物的标高另行应用。沙发按座位数选取，床按床垫宽度选取。避免沿单轴缩放整个模型。

```js
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { assemble, units } from './units.js'

const assets = await (await fetch('./catalog.json')).json()
const sofa = assets.find(x => x.id === 'sofa-triple')
const { scene } = await new GLTFLoader().loadAsync(sofa.file)
const cabinet = assemble([
  { id: 'kitchen-base', width: 800 },
  { id: 'kitchen-wall', width: 800, stack: true },
  { id: 'kitchen-drawers', width: 600 }
])
```

集成示例中的 fetch 供已有网页使用。单文件看板本身已内嵌模型。参数单位为毫米，预制组合柜可直接将索引的 modules 传给 units.js 的 assemble，或先用 modules.js 的 columns 按新总宽分列。geometry.js 的 buildCabinet 生成单个柜箱。组合从左到右，stack 为真时与前件同列，底标高取自身 base 和下件顶面的较大者。

## 开发者重建

以下操作会覆盖本地模型、索引和看板。请在独立副本中进行。仅需生成看板时，运行 `npm ci` 和 `npm run build` 即可。仓库提供固定的沙发和床模型。首次构建时，脚本生成其他 GLB。要直接使用全部定稿 GLB，请下载[模型包](https://github.com/Wangtielong/loong-model/releases/latest/download/loong-model.zip)。Blender 仅在要从源几何重新生成床或沙发时需要。

```sh
npm ci
# 仅在更新床或沙发造型时执行下两条
blender -b --factory-startup --python-exit-code 1 -P source/sofas.py
blender -b --factory-startup --python-exit-code 1 -P source/approved.py
node build.mjs models
node export-units.mjs
node verify.mjs --strict
node verify-design.mjs
node module-check.mjs
node motion-check.mjs
node build.mjs app
node motion-ui-check.mjs
node motion-light-check.mjs
node check.mjs
node lookup-check.mjs
node open-check.mjs
node share-check.mjs
node variants-check.mjs
node collection-check.mjs
node screencheck.mjs
node look-check.mjs
node design-check.mjs
```

运行 `npm run test:all` 可用定稿模型执行完整测试。离线交互回归使用本机 Chrome，可用 CHROME_PATH 指定程序路径。[基础柜体索引](REFERENCES.md)列出 68 个单元的默认尺寸和安装高度。Three.js 许可见 [THREE-LICENSE.txt](THREE-LICENSE.txt)。项目许可见 [LICENSE](LICENSE)。

## 打包

执行 `npm ci` 和 `npm run build` 后，用 Python 3.9 或以上版本运行 `python3 package-release.py`。脚本核对定稿清单，再生成看板。在 `dist/` 获取独立看板包、模型与 Skill 包、分享卡原图及 SHA-256 校验表。校验清单对应发行时的原文件，改造模型后本地校验会提示差异。
