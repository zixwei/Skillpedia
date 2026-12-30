# 住宅柜体补充研究

[柜体生成器](collection-cabinets.js)收录 66 件原创白模。三档各 22 件，按在空间里需要解决的问题分类。高定处理门洞、窗口、转弧端头、悬台等整组关系。中定围绕烘焙、清洁、洗衣、投影和双人学习等使用场景。基础单元保留拉篮、框架、插槽、活动箱等单一功能，适合并排或叠放。

分档依据为组合复杂度。下表按结构和使用方式列出代表性单元。

## 构造与用途

| 结构类型 | 研究方向 | 对应白模 |
|---|---|---|
| 通透衣墙与窗洞 | 用玻璃、挂杆、开架组织衣物展示，再把整墙留空的做法延伸到窗洞和双面隔断。 | [玻璃廊桥衣墙](units/catalog.json#L3899)、[长窗读书龛](units/catalog.json#L4151)、[长礼服挑空柜](units/catalog.json#L3941) |
| 弧端边柜 | 研究弧侧板与柜脚的比例。让圆角集中在柜子两端，中央仍以直面和分缝读形。 | [曲端珠宝陈列柜](units/catalog.json#L4235)、[偏轴悬托餐边柜](units/catalog.json#L4403)、[卷门藏酒边柜](units/catalog.json#L4319) |
| 深台面后置收纳 | 观察加深工作台后方的收纳带。分开处理揭盖、薄搁板、挂具和前方操作面。 | [上揭锅具壁厨](units/catalog.json#L4487)、[烘焙咖啡壁台](units/catalog.json#L4529)、[净洗暗架工作墙](units/catalog.json#L4571) |
| 悬挂式盥洗柜 | 以壁挂柜、台盆和镜面为三个独立层次，发展并列、错台和高低柜组合。 | [双圆盆镜塔柜](units/catalog.json#L4655)、[端头错台盥洗柜](units/catalog.json#L4697)、[悬台双层壁镜柜](units/catalog.json#L4781) |
| 换鞋与随手收纳 | 区分离地、换鞋、挂放和随手搁置的标高，给进门视线留出通透区域。 | [通透端景鞋柜](units/catalog.json#L4865)、[回家换鞋寄物墙](units/catalog.json#L4907)、[早餐与杯具餐柜](units/catalog.json#L5369) |
| 旋转与抽拉收纳 | 从旋转鞋架、拉篮、裤抽和米箱出发，用旋转、抽拉和内外门联动展示操作过程。 | [旋转鞋架高柜](units/catalog.json#L5033)、[拉出干货仓柜](units/catalog.json#L5411)、[裤装夹杆柜](units/catalog.json#L6293)、[米面双桶抽柜](units/catalog.json#L6209) |
| 整墙多功能柜 | 考察投影与整墙收纳、阳台与家务活动的相邻关系，并拓展到儿童活动柜。 | [幕布投影收纳墙](units/catalog.json#L5243)、[洗衣池叠机组合](units/catalog.json#L5537)、[绘本阶梯与坐榻](units/catalog.json#L5705) |
| 立柱与跨层搁板 | 以共用垂直支点组织层板，探索图书、家庭办公和门洞墙不同的跨距。 | [门洞双塔书柜](units/catalog.json#L4067)、[带梯错层藏书阁](units/catalog.json#L4109)、[悬层书写台](units/catalog.json#L5831) |
| 窄侧架与挂件 | 将窄侧架与挂放件用于玄关，并延伸到沥水和浴室场景。 | [钥匙挂钩搁架](units/catalog.json#L5747)、[雨伞与长靴架](units/catalog.json#L5789)、[吊挂沥水架柜](units/catalog.json#L6251) |
| 影音设备收纳 | 让唱片、唱机、扬声器和脚轮分别占用不同的高度。 | [黑胶试听边柜](units/catalog.json#L5285)、[唱片推车](units/catalog.json#L5957) |
| 框架与封闭柜格 | 观察开放框架中封闭箱体的不同位置，以及独立摆放时的隔断作用。 | [层架透景花箱柜](units/catalog.json#L5999)、[双层茶水车](units/catalog.json#L6083)、[制图纸张平抽柜](units/catalog.json#L5873) |
| 浅层展示架 | 浅搁板结合细杆，以小进深展示唱片以外的书刊和光碟。 | [磁带与光碟架](units/catalog.json#L5915)、[正面绘本展架](units/catalog.json#L6461) |
| 可取出内箱 | 从轻框架、搁板和可取出内箱的关系发展衣物、分类篮与工具架。 | [亚麻叠衣框架](units/catalog.json#L6377)、[活动收纳筐架](units/catalog.json#L6419)、[晾晒分色篮架](units/catalog.json#L6587) |

## 使用范围

- 模型 ID 以 `line-` 开头。索引里的 `width`、`height`、`depth` 和安装离地 `base` 以毫米计。模型采用米制，Y 向上，+Z 为正面，原点居中落地。壁挂柜离地另设。
- 改尺寸时以 `createUnit(id, width, height, depth)` 重新生成，保持门板、杆件和五金各自的构造尺度。预导出的 GLB 在同一活动部件内按材质合并网格，保留独立开合的节点。
- 突出的梯子、拉篮、打开的熨衣板和托盘计入外包。组合前需留意操作空间。模型适用于平面布置和白模推敲，未校核五金净距、安装节点和承重。
