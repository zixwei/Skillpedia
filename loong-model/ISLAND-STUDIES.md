# 岛台与吧台

36 款岛台按定制复杂度分为高定、中定和基础三组。可先按操作、用餐与收纳需求筛选，再到模型索引中核对外包尺寸。

## 台面与支承

| 构造 | 布局要点 | 模型与做法 |
| --- | --- | --- |
| 餐桌与吧台 | 在同一工作区连接餐桌或轻食吧 | [错层长桌餐岛](metadata/isle-floor.json)落低长桌，[圆桌环抱餐岛](metadata/isle-halo.json)接圆桌，[垂直接桌餐岛](metadata/isle-jetty.json)让桌面转向，[抬高早餐吧台](metadata/isle-lift.json)抬高出餐边 |
| 双端支承 | 端部支承与跨中留空 | [双墩悬梁备餐岛](metadata/isle-span.json)两端分别容纳抽屉与开架，[斜板悬挑中岛](metadata/isle-edge.json)用斜板和悬抽缩短支点间距离 |
| 架空岛体 | 独立式岛体与收纳组合 | [架空长腿水吧岛](metadata/isle-balcony.json)以短脚托起整排水槽、抽拉和敞开格 |
| 后置设备带 | 操作面与后方设备带的分工 | [双轨层架水槽岛](metadata/isle-galley.json)向上发展层架，[下沉花槽备餐岛](metadata/isle-ribbon.json)下沉种植盒，[高低双盆洗涤岛](metadata/isle-twin.json)分开洗涤和沥水面，[挂轨备菜岛](metadata/isle-studio.json)将工具移到高位挂轨 |
| 滑移台面 | 台面错动后露出的收纳区 | [滑盖藏格料理岛](metadata/isle-pantry.json)在滑板一端露出九格器具仓，并在外侧落板支承 |
| 凹入式座位 | 薄台面下的凹入式就坐区 | [凹廊竖棂长岛](metadata/isle-reed.json)以 43 根独立细棂做出内凹前沿，两端保留抽屉 |
| 透光端板与玻璃门 | 实面和透光构件的搭配 | [透光端翼早餐岛](metadata/isle-wing.json)以透光端片衬托出挑吧面，[玻璃展廊茶岛](metadata/isle-gallery.json)把玻璃门分到两侧 |
| 折叠与紧凑布局 | 中岛、半岛和小空间的选择 | [端架净水岛](metadata/isle-vault.json)让常用器皿从端部取放，[双折页早餐岛](metadata/isle-drop.json)折下侧板，[折腿靠墙半岛](metadata/isle-fold.json)将支腿让到桌角 |

## 住宅选型

| 类型 | 数量 | 场景 |
| --- | ---: | --- |
| 高定 | 14 | 开放厨房、连续餐厨、会客茶区。连桥、错层、转折和环抱桌面需要预留完整通道。 |
| 中定 | 12 | 洗涤、沥水、烘焙、煎烤、咖啡、藏酒、卡座与家庭就餐。 |
| 基础 | 10 | 紧凑厨房、独立洗衣间、餐边辅助。可优先看脚轮餐车、窄洗涤台和折页边台。 |

台面和设备按真实几何建模。水槽贯穿台面，跨柜隔板止于盆底下方。卡座岛从背面取物。折页、滑盖、拉篮与旋臂可在单件视图操作。部分柜格朝背面开启，摆放时按全行程留空。支承、设备和五金仅用于空间示意，不提供施工或承重数据。

模型使用米，+Y 向上，+Z 为主要展示面，锚点是地面投影中心。整体保持等比。dimensions 是包含龙头、器皿和伸出台面的完整外包尺寸。每个岛台由结构、设备和桌面共同决定尺寸。

## 模型索引

| 档位 | 模型 | 外包宽 × 深 × 高（毫米） |
| --- | --- | ---: |
| 高定 | [双墩悬梁备餐岛](metadata/isle-span.json) | 3050 × 970 × 930 |
| 高定 | [错层长桌餐岛](metadata/isle-floor.json) | 3530 × 990 × 1269 |
| 高定 | [圆桌环抱餐岛](metadata/isle-halo.json) | 3154 × 1412 × 1134 |
| 高定 | [双轨层架水槽岛](metadata/isle-galley.json) | 2740 × 980 × 1694 |
| 高定 | [透光端翼早餐岛](metadata/isle-wing.json) | 3406 × 1102 × 1042 |
| 高定 | [滑盖藏格料理岛](metadata/isle-pantry.json) | 3402 × 972 × 1131 |
| 高定 | [凹廊竖棂长岛](metadata/isle-reed.json) | 2890 × 1072 × 995 |
| 高定 | [双弧侍酒岛](metadata/isle-atoll.json) | 2580 × 1000 × 1263 |
| 高定 | [玻璃展廊茶岛](metadata/isle-gallery.json) | 2588 × 835 × 1073 |
| 高定 | [折返茶席半岛](metadata/isle-bent.json) | 2430 × 2270 × 1009 |
| 高定 | [斜板悬挑中岛](metadata/isle-edge.json) | 2840 × 985 × 1067 |
| 高定 | [架空长腿水吧岛](metadata/isle-balcony.json) | 3094 × 931 × 1267 |
| 高定 | [下沉花槽备餐岛](metadata/isle-ribbon.json) | 2520 × 980 × 1265 |
| 高定 | [双体连桥分享岛](metadata/isle-banks.json) | 3220 × 1012 × 1109 |
| 中定 | [端架净水岛](metadata/isle-vault.json) | 2060 × 847 × 1266 |
| 中定 | [瀑布边烘焙岛](metadata/isle-mortar.json) | 2220 × 901 × 1008 |
| 中定 | [垂直接桌餐岛](metadata/isle-jetty.json) | 2220 × 2090 × 902 |
| 中定 | [高低双盆洗涤岛](metadata/isle-twin.json) | 2185 × 906 × 1261 |
| 中定 | [抬高早餐吧台](metadata/isle-lift.json) | 2340 × 1064 × 1183 |
| 中定 | [切角小食吧台](metadata/isle-wheel.json) | 2196 × 938 × 993 |
| 中定 | [交叉酒格品鉴岛](metadata/isle-cellar.json) | 2132 × 865 × 1219 |
| 中定 | [研磨咖啡吧台](metadata/isle-mill.json) | 1670 × 755 × 1286 |
| 中定 | [挂轨备菜岛](metadata/isle-studio.json) | 1928 × 763 × 1390 |
| 中定 | [旋臂餐台岛](metadata/isle-turn.json) | 2616 × 1387 × 1130 |
| 中定 | [卡座对坐餐岛](metadata/isle-meal.json) | 2394 × 2100 × 899 |
| 中定 | [双灶煎烤岛](metadata/isle-charcoal.json) | 2234 × 997 × 1006 |
| 基础 | [脚轮双层餐车](metadata/isle-trolley.json) | 1080 × 491 × 920 |
| 基础 | [双折页早餐岛](metadata/isle-drop.json) | 1240 × 643 × 946 |
| 基础 | [厚板刀架备餐台](metadata/isle-bench.json) | 1328 × 710 × 1219 |
| 基础 | [折腿靠墙半岛](metadata/isle-fold.json) | 996 × 1206 × 928 |
| 基础 | [四足单灶小岛](metadata/isle-pier.json) | 1036 × 630 × 876 |
| 基础 | [弧端收纳半岛](metadata/isle-coast.json) | 1475 × 682 × 901 |
| 基础 | [开架茶水台](metadata/isle-shelf.json) | 1435 × 433 × 1009 |
| 基础 | [独立窄身洗涤台](metadata/isle-rim.json) | 1102 × 700 × 1259 |
| 基础 | [侧挂吧台](metadata/isle-kiosk.json) | 1206 × 1084 × 1058 |
| 基础 | [抽筐蔬果台](metadata/isle-basket.json) | 1264 × 839 × 1223 |
