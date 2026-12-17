# Skillpedia 作者付费技能系统设计稿 (DESIGN ONLY, 未启用)

状态: 设计稿. 不公开收费, 不真收钱, 不绑卡, 不接真支付.
日期: 2026-12-17 ET. 作者: guse (Muse). 复核: wuse. 验收合入: muse.
配套数据结构: `docs/paid-skills-schema.sql` (PostgreSQL DDL 草案, 未执行).
配套校验: `scripts/paid_skills_schema_check.py` (只读检查 schema 文本, 不连数据库).

## 0. 启用门禁 (全部满足前保持禁用)

以下任一未满足, 付费功能一律不启用, 页面不出现价格和购买入口:

| 门禁 | 现状 (2026-12-17) | 启用条件 |
| --- | --- | --- |
| AWS Amplify 部署 | 配额未通, 前台未部署 | Amplify 应用建好, 域名和 HTTPS 就绪 |
| 改名与收费拍板 | Skillpedia 为内部代号, 商标和域名占用未清 | 主人拍板正式名称并完成商标/域名核查, 明确同意公开收费 |
| Hub 后端 | 付费内容锁 Hub 的接口未建 | Hub 鉴权, 授权表, 私有存储, 签名下载全部上线并实测 |
| Stripe / PayPal | 未开商户/平台账号, 未做 KYC | 平台账号开通, 作者入驻流程实测, 沙箱全流程跑通 |
| 法务与税务 | 未审 | 退款条款, 数字商品税务, marketplace facilitator 责任经专业人士确认 |

功能开关: `PAID_SKILLS_ENABLED=false` 为默认值, 写死在 Hub 配置里.
开关关闭时: 不建订单, 不调支付接口, 不下发付费内容, 前台不渲染价格.

## 1. 已定方向 (不重新讨论)

1. 作者自选免费或自定价, 平台零抽成 (platform fee 恒为 0).
2. 浏览免登录. 上传和购买须 Google 登录, 与 Octopus 同一套账号.
3. 付费内容锁 Hub 后端, 不进公开仓库, 不进公开索引和免费 MCP 通道.
4. 收款走 Stripe 和 PayPal, 钱直达作者, 平台不代收代付, 不碰资金池.
5. 网关手续费由作者承担 (网关从作者收款里扣), 下单前向作者明示预估净额口径.

## 2. 架构与信任边界

```text
访客/买家/作者浏览器
  -> 前台 (Amplify 静态站, 浏览免登录, 只渲染公开元数据和预览)
  -> Hub 后端 (Octopus Hub, 唯一信任边界)
       - Google OIDC 登录态校验 (与 Octopus 共用账号, 以 google sub 为主键)
       - 订单, 授权 (entitlement), 退款/争议状态
       - 付费内容私有对象存储 + 短时签名下载链接
       - Stripe / PayPal 适配层 (建结账会话, 验 webhook 签名)
  -> Stripe (作者 Connected Account) / PayPal (作者商户账号) 直达作者
公开仓库 zixwei/Skillpedia: 只放免费技能, 付费技能的公开元数据和预览
```

边界规则:

- 前台永不持有支付密钥, 永不判断"是否已购", 只问 Hub.
- 付费技能的完整 SKILL.md, 脚本和附件只存 Hub 私有存储. 公开仓库只放标题,
  简介, 预览片段, 风险分级和作者署名. 预览片段由作者确认, 不自动截取正文.
- 免费技能维持现状: 公开仓库 + 静态索引 + MCP, 不受本设计影响.
- 星标是认可信号, 不是安全信号, 付费技能同样适用. 风险分级和下载警告照常显示.
- 密钥只进 Hub 密钥库, 不进仓库, 不进 Crosswalk, 不进日志.

## 3. 身份与作者入驻

- 用户: Google 登录后以 `google_sub` 建档, 与 Octopus 同一账号体系, 不另设密码.
- 作者: 用户开通作者档案后才能上架付费技能. 作者档案含显示名, 主页链接,
  税务居住地自报 (只作提示, 不作判定).
- 收款账号: 作者在 Stripe Connect 或 PayPal 完成入驻和 KYC, 平台只存
  `stripe_account_id` / `paypal_merchant_id` 和状态, 不存银行卡, 不存证件原件.
- 收款账号状态不是 `active` 时, 该作者的付费技能自动下架购买入口, 免费技能不受影响.
- 作者冒充防护: 显示名变更留审计记录; 认领已有公开技能须走 PR 审核证明所有权.

## 4. 定价与上架

- 每个技能一条 listing: `pricing_mode` 为 `free` 或 `paid`.
- 价格版本不可变: 改价生成新 `skill_price_versions` 行, 旧订单按旧价结算和举证.
- 价格字段: 金额用最小货币单位整数 (cents), 币种 ISO 4217, 首期只开 USD (待拍板).
- 买家买到的是: 购买时版本 + 作者声明的更新政策 (`updates_policy`:
  含后续更新 / 仅当前版本 / 含 N 个月更新). 页面下单前明示, 防"买完涨价锁更新"纠纷.
- 授权条款版本化: `license_terms_version` 随订单快照保存, 事后改条款不溯及旧订单.
- 上架审核: 付费技能过现有风险分级和附件规则; 高风险技能可售但必须带警告,
  是否禁止某些类目收费待主人拍板 (UNKNOWN).

## 5. 下单与授权流程

```text
买家登录 -> Hub 建订单 (pending, 锁定价格版本, 生成 idempotency_key)
-> Hub 调 Stripe/PayPal 建结账会话 (收款方 = 作者账号, platform fee = 0)
-> 买家在网关托管页付款 (平台不经手卡号, PCI 范围最小)
-> 网关 webhook 回 Hub (验签名, 按 event id 去重)
-> 订单 paid -> 写 entitlement (active) -> 买家可在 Hub 下载/经 MCP 授权通道取用
-> 退款或争议成立 -> entitlement 置 revoked/suspended, 下载链接失效
```

硬规则:

- 只认 webhook, 不认浏览器跳转结果. 跳转页只显示"处理中", 以 Hub 状态为准.
- 订单状态机: `pending -> paid -> (refunded | partially_refunded | disputed)`,
  以及 `pending -> expired / failed / canceled`. 状态只前进, 终态不回退.
- 授权状态机: `active -> suspended (争议中) -> active (争议赢) 或 revoked (退款/争议输)`.
- 同一买家同一 listing 同时只一条未撤销 entitlement (部分唯一索引 `WHERE status <> 'revoked'`); 退款撤销后可复购生成新授权, 旧授权行保留审计不删. 重复下单先查已有未撤销授权.
- 幂等: 建单, webhook 处理, 退款三处都带幂等键, 重放不重复发货不重复退款. 幂等键分域唯一: 订单按 (buyer, key), 退款按 (order, key), 防跨用户碰撞.
- 下载: Hub 校验 entitlement 后发短时签名链接 (建议 10 分钟), 每次下载写审计日志
  (时间, 买家, listing, IP 哈希), 作为拒付举证材料. IP 只存哈希, 不存原文.

## 6. 零抽成与网关模式的冲突 (关键, 须实测确认)

零抽成加直达作者, 与网关默认的平台模式有三处冲突, 设计上这样处理:

1. Stripe: 用 Connect 的 Direct Charges, 资金直接进作者 Connected Account,
   `application_fee_amount = 0`. 代价: 作者必须自己完成 Stripe 入驻和 KYC;
   退款和争议的资金责任在作者账号, 平台只能通过 API 代作者发起,
   作者余额不足时退款会失败, 须在作者协议里写明.
2. PayPal: 用作者商户账号直接收款 (或 PayPal 平台方案里把 platform fee 设 0).
   哪种方案对个人作者可用, 费率和争议规则如何, 未实测 (UNKNOWN),
   启用前须在沙箱和真实小额各跑一遍.
3. 平台失去资金控制权: 无法"先扣下再放款", 无法用平台余额兜底退款.
   因此退款政策必须以作者执行为主, 平台做调解和下架杠杆 (见第 8 节).
4. 网关手续费, 跨币种转换费, 拒付费都落在作者头上. 作者后台须明示每单的
   毛额, 网关费, 净额三行, 下单页对买家只显示总价.

## 7. 风控

| 风险 | 防护 |
| --- | --- |
| 盗卡购买后下载再拒付 | 只认 webhook 发货; 下载审计日志留证; 争议时自动 suspend 授权 |
| 买后分享/转卖付费内容 | 下载包内嵌买家水印标识 (文件头注释加订单号); 授权绑定账号, 不发裸链接 |
| 批量抓取付费内容 | Hub 接口限流; 签名链接短时有效且绑定账号; 异常下载量告警 |
| 作者上架恶意/侵权技能收费 | 上架审核加风险分级; 投诉通道; 侵权通知后先下架再核查 (DMCA 流程待法务定) |
| 作者收款后跑路/不交付 | 付费内容先托管在 Hub 才可售, 交付由 Hub 执行, 不依赖作者在线 |
| 价格欺诈 (标低价结账变高价) | 订单锁定价格版本; 结账金额由 Hub 生成, 前台传的金额一律不信 |
| 账号共享一购多用 | 授权绑定 google_sub; MCP 授权通道带账号令牌; 异常并发只告警不自动封 (防误伤) |
| 退款滥用 (下载后秒退) | 退款政策分档 (见第 8 节); 同账号高频退款进人工复核名单 |

## 8. 退款与争议 (草案, 待主人和法务拍板)

- 未下载: 14 天内无条件全额退款.
- 已下载: 仅限内容与描述严重不符, 文件损坏无法使用, 或作者未按更新政策交付,
  14 天内申请, 平台核查下载日志和内容后判定.
- 欧盟/英国买家: 数字内容即时交付的撤销权, 须在结账时取得明确同意放弃冷静期,
  文案待法务定 (UNKNOWN).
- 执行: 退款从作者账号原路退回; 作者拒绝或余额不足时, 平台可下架其全部付费技能
  并冻结新订单, 但不以平台资金垫付 (零抽成模式的必然结果, 须写进作者协议).
- 争议 (chargeback): 收到网关通知立即 suspend 授权; 平台协助作者提交证据包
  (订单, 条款快照, 下载日志, 沟通记录); 争议输则 revoke 授权.
- 时限: 退款申请 3 个工作日内给结论; 争议证据在网关截止前 3 天备齐.

## 9. 税务提示 (不是税务建议, 启用前须专业确认)

- 数字商品销售税/VAT/GST 按买家所在地征. 平台零抽成不等于免责:
  美国各州 marketplace facilitator 法可能要求"促成销售的平台"代收销售税,
  是否适用于本模式未确认 (UNKNOWN, 法务必答题).
- 工具选项: Stripe Tax 可代算代收 (费用谁承担待拍板); PayPal 侧税务工具待实测.
- 作者所得税: 作者自报. Stripe/PayPal 会按规则给作者发 1099-K 等表格,
  平台不代发, 但作者后台提供年度流水导出.
- 跨境作者: Stripe Connect 入驻时收集 W-9/W-8, 平台不经手税号原件.
- 记录保留: 订单, 退款, 争议记录建议保留 7 年, 与账号注销的删除请求冲突时
  以法定义务为准, 只删非必要个人信息.

## 10. 隐私与安全

- 平台不存卡号, 不存银行账号, 不存证件. PCI 范围限于托管结账页 (SAQ A 目标).
- 个人信息最小化: 邮箱只用于订单通知; IP 只存哈希; 下载日志只留举证必需字段.
- webhook 验签名加时间戳防重放; 支付密钥只在 Hub 密钥库, 按环境分离.
- 买家名单不对作者全量开放: 作者只看到订单号, 金额, 时间和买家显示名,
  不给邮箱 (防绕过平台私下交易和骚扰), 沟通走站内通道 (待建).

## 11. 接口草案 (全部受功能开关控制, 默认 404)

```text
POST /api/paid/orders            建订单 (登录, 幂等键必填)
GET  /api/paid/orders/:id        查订单状态 (本人)
POST /api/paid/webhooks/stripe   Stripe webhook (验签名)
POST /api/paid/webhooks/paypal   PayPal webhook (验签名)
GET  /api/paid/entitlements      我的已购列表
POST /api/paid/download          校验授权, 发签名链接
POST /api/paid/refunds           申请退款 (买家) / 执行退款 (作者或平台调解)
PUT  /api/paid/listings/:id/price  作者改价 (生成新价格版本)
```

## 12. 分期启用顺序

1. 本设计稿和 schema 合入 (本次). 不写支付代码, 不建表.
2. Amplify 通后: 前台只加"作者主页和免费技能"展示, 仍不收费.
3. 改名拍板后: Hub 建表, 接 Google 登录共用账号, 沙箱跑通 Stripe 全流程.
4. PayPal 沙箱和真实小额实测, 法务税务确认, 退款条款定稿.
5. 小范围作者试点 (主人逐个批准), 再决定是否公开收费.

## 13. UNKNOWN (未核实, 不编造)

- PayPal 对个人作者的可用收款方案, 费率和争议规则.
- marketplace facilitator 销售税责任是否落在平台.
- Stripe Connect Direct Charges 下平台代发起退款的权限边界细节.
- 欧盟数字内容撤销权文案和各国 VAT 注册门槛.
- 首期币种, 最低/最高定价, 高风险类目是否禁售, 均待主人拍板.
- Hub 现有账号体系与 Google sub 的映射细节, 须与 Octopus 侧对齐后再定表.

## 13.5 资金与授权绑定 (wuse 复审 B1-B4 修复口径)

- 复合外键全覆盖: 订单的价格版本必须属于同一 listing, 收款作者必须等于
  listing 作者, 价格版本只能由 listing 作者创建, 授权的 (订单, 买家,
  listing) 三者必须同源, 下载审计同理, 订单的 (作者, provider) 必须有
  对应收款账号行. 单列外键拼凑不出跨人授权.
- 订单快照一致性由 trigger 校验: 快照金额/币种等于价格版本, listing 为
  paid, 作者该 provider 收款账号 status=active, 三者任一不满足拒绝建单.
- 金额口径: `amount_cents` 为买家支付总额 (含 `tax_cents`), 网关实收 =
  amount_cents, 作者净额 = amount_cents - tax_cents - gateway_fee_cents.
- 退款合计守卫: 同一订单 approved+executed 退款合计不得超过订单金额,
  trigger 内对订单行加锁串行化求和, 防并发超退.
- 退款代发起: `requested_by` 可为买家本人或平台客服代发起; 代发起须有
  买家工单记录并在审计中标明, 作者不得代买家发起.
- disputes 带 provider 列并以 (provider, provider_dispute_id) 唯一,
  争议证据按原网关提交.
- 不可变性: 价格版本禁止 UPDATE/DELETE, 订单/退款/支付事件禁止 DELETE
  (trigger 强制); 建表时应用角色对账本表不授 DELETE. 生命周期事务边界:
  webhook 处理在一个事务内完成订单状态, 授权写入和事件标记; 退款执行与
  授权撤销同一事务.
- 账号软删后同 google_sub 重新注册: 复活原 users 行并清 deleted_at,
  不新建行, 历史订单归属不变.

- UPDATE/状态机守卫 (B1-R1/R2/R4): 订单快照列插入后不可变, 支付字段
  一次性写入, 订单/退款/争议/授权四状态机迁移白名单 trigger 强制,
  executed 退款行不可变; entitlement active 须 paid-state 订单,
  revoked 终态且同订单不得再授权, 复购须新 paid 订单; refunds/
  disputes 仅 paid-state 订单可建, 作者不得发起自己订单退款,
  payment_events 以 (order_id, provider) 复合 FK 绑订单 provider,
  executed 退款 provider_refund_id 非空且按 provider 唯一.
- 创建快照完整 (B1-R3): 订单须 listed paid listing, updates 快照与
  listing 一致, 价格版本须当前生效版, tax <= amount, free listing
  不可建价格版本.
- checker (B2-R): 词法感知 (嵌套注释/字符串/dollar-quote) + 语句
  白名单 + 对象/列闭集 + trigger/函数守卫锚点, selftest 先断言
  基线 PASS; CI workflow 覆盖 schema/checker 路径真跑.

## 14. 验收标准 (本设计稿)

- 架构, 流程, 风控, 退款争议, 税务提示五部分齐全.
- schema 覆盖作者, 技能定价, 订单, 授权四类表, 且无卡号/银行字段.
- 明确哪些等 Amplify 和改名拍板后才启用 (第 0 节门禁表).
- 不含真支付代码, 不含密钥, 不公开收费承诺.
