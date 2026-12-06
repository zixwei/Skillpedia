---
name: remotion-license
description: Find Remotion license information, FAQs, terms, and where to buy a license.
version: 4.0.544
---

# Remotion License

何时用:判断用 Remotion 做视频是否需要买许可证、买哪种、多少钱, 或回答授权、遥测、条款问题时, 先读本技能.价格与条款以 Remotion 官网当前版为准, 本技能内容取自官网, 核实于 2026-12-06.

## 1. 一句话判断: 需要买许可证吗

- **免费许可证 (Free License), 不用买、不用注册账号**, 满足任一即可:
  - 个人使用 (个人或商业用途均可);
  - 组织或团队总人数 **3 人及以下** (含已注册的单人公司);
  - 非营利 / 非盈利组织 (慈善、教育、科研、艺术、公益等, 不分红; 但政府机构、公立部门、教育机构、商业子公司、行业协会、以商业利益为主的组织, 需书面许可才可用免费许可证);
  - 还在评估是否适用、尚未商业使用.
- **不满足以上任一, 就必须买公司许可证 (Company License).**
- 免费与公司许可证**功能完全相同**, 没有功能差别; 公司许可证只是合规要求, 附带优先支持 (Discord `#customers` 频道等).
- 不确定时用官方自测: [Which license is needed?](https://www.remotion.dev/license/quiz) (回答几个问题出结果); 也可直接联系 Remotion 确认.
- 提醒: Remotion 是**源码可见 (source-available) 的专有软件, 不是 OSI 定义的开源软件**.源码公开不等于开源, 使用受 Remotion 专有许可证约束.

## 2. 许可证类型与价格 (2026-12-06 官网价, 美元)

| 许可证 | 适用 | 价格 |
|---|---|---|
| Free License | 个人 / ≤3 人团队 / 非营利 / 评估期 | $0 |
| Company License — Remotion for Creators | 组织自己做视频, 不搭自动化 | $25 / 人 / 月 (按 Seat 计) |
| Company License — Remotion for Automators | 组织搭建自动化 (见第 3 节) | $0.01 / 次渲染, 最低消费 $100 / 月 |
| Enterprise License | 需要定制条款、采购流程、合规表格、私有支持通道等 | 与公司许可证同价, 但最低消费 $500 / 月起, 可议价 |

- Creators 与 Automators 可单独买, 也可同时买; **同时买时合并最低消费 $100 / 月** (Seat 的花费计入该最低消费).
- Automators 的渲染费按 **1000 次一档 ($10) 递增**收取; 服务端渲染与客户端渲染共用同一额度.
- 企业许可证权益: 可提议定制条款与价格、对方代填合规表格、可签正式协议、每月一次工程师咨询、最高优先级支持通道、对路线图影响更大、免费获得 Editor Starter.购买走自助 Dashboard, 定制多先联系 hi@remotion.dev 或预约电话.
- **价格会变, 对外报价前务必以官网定价页为准.**

## 3. 什么是"自动化" (决定了走 Creators 还是 Automators)

拥有代码, 以编程方式调用以下任一 API / 命令, 即算自动化:

- `renderMedia()`、`renderStill()`、`renderFrames()`; Lambda 版 `renderMediaOnLambda()`、`renderMediaOnLambdaAndStream()`、`renderFramesOnLambda()`、`renderFramesOnLambdaAndStream()`、`renderStillOnLambda()`; Cloud Run 版 `renderMediaOnCloudRun()`、`renderStillOnCloudRun()`; Vercel 版 `renderMediaOnVercel()`、`renderStillOnVercel()`; Web 版 `renderMediaOnWeb()`、`renderStillOnWeb()`; CLI `npx remotion render` / `still` / `lambda render` / `lambda still` / `cloudrun render` / `cloudrun still`; 或使用 `<Player>` 组件.
- 实践中: 做视频编辑器、prompt-to-video 工具、自动视频流水线、或嵌入 Remotion Player 的组织, 都属于 Automators.
- 免费许可证用户搭自动化不用付渲染费; 只有公司许可证用户才按 Automators 付费.
- 评估期: 公司许可证用户可免费评估, 仅用于判断是否合适; 一旦决定采用 (无论是否发布、是否内部使用), 评估期结束, 必须买许可证.

## 4. 1 次渲染怎么算, 谁需要 Seat

- **1 次渲染 = 成功生成 1 个视频、音频文件、GIF 或图片序列**; 图片序列无论多少帧都只算 1 次; 只有成功的才算.
- **静态图 (still) 不计入渲染次数** (2026-11 起的新规); Remotion Studio 或 Player 里的预览不算渲染.
- 内部工具、内部流程的成功渲染也计入收费渲染 (除非按上报规则属于开发渲染或失败渲染).
- **Seat (Creators)**: 每个在机器上有 Remotion 项目、并用它做视频的人都需要 1 个 Seat——无论是自己写代码、用 AI 编程工具, 还是在 Remotion Studio 里编辑.不需要 Seat 的人: AI agent 本身 (只算用它的人)、只看成品视频的人、只搭自动化的人 (走 Automators).
- Seat 可在公司内转让; 只有实际在用的人需要保持 Seat 有效; 停止用 Remotion 做视频后可取消, 已产出的视频仍可继续使用.
- **人数按总人数算, 不是按用 Remotion 的人数算**: 公司 20 人、只有 1 人用 Remotion, 仍需公司许可证 (Creators 的话只需给用的人买 1 个 Seat, $25 / 月).
- **合作方人数要合并算**: 同一个 Remotion 项目由多方共同拥有、控制或直接使用代码 (如开发工作室 + 客户共同开发、两个 agency 合作同一代码库、外包工作室 / 自由职业者参与同一项目), 各方总人数合并后看是否 ≥4 人.只收成品视频 (如 MP4) 的客户不算"参与方", 其人数不合并; 许可证由拥有项目 IP / 代码库的一方购买, agency 可在 Dashboard 里代管.
- 集团内按**每个使用场景 (use case)** 单独授权: 一个许可证不能复用于另一个实质不同的项目 / 产品 / 客户合作, 除非 Remotion 书面同意; 同一使用场景下的母子公司可共用一个许可证, Seat 与渲染额度按合并用量配置.

## 5. 哪些商业用途可以, 哪些不行

- 允许: 任何商业用途, 只要不是把 Remotion 本身当产品卖, 或帮别人绕过他们本应买的许可证.
- 允许的例子: 让用户基于你的 Remotion 模板生成自己的个性化视频; 用 AI 生成 Remotion 代码并渲染 (用户可编辑由服务生成的代码).
- **不允许**: 把 Remotion 复制 / 修改后作为自己的衍生品出售、出租、再授权; 对未提供源码的部分做逆向工程; 未经 Remotion 事先书面批准, 开渲染服务让终端用户上传自己的 Remotion 代码来渲染 (这会掩盖"使用者需要许可证"的事实).
- 渲染服务与原生应用 (Electron / Tauri 等) 的红线是同一条: 终端用户不能直接接触 / 编辑 / 上传 Remotion 代码, 必须隔一层抽象 (如拖拽界面、参数表单、AI 生成); 提供下载 Remotion 项目功能时, 导出代码须注明用 Remotion 构建并附授权页链接.
- 生成的媒体: Remotion 不限制, 权利与责任归使用者; 但许可证本身**不可转让**.
- 编解码器专利费**不包含**在 Remotion 许可证里 (如 H.264/AVC、HEVC、AAC), 视用途与司法管辖区可能需另行取得授权或付费, 由使用者自行判断.
- **未按规定买许可证属于盗版**: 须补缴未付费用; 严重侵权时 Remotion 可按未付金额每月加收 10% 利息, 并采取法律措施追偿.

## 6. 遥测 (Telemetry)

- 客户端渲染: 默认开启遥测, **无法关闭**.Remotion 据此看到哪些域名渲染了多少视频, 未正确授权时会联系销售.
- 服务端渲染: 目前无自动遥测; 但 Remotion 5.0 起, Automators 客户必须启用遥测 (须从 Dashboard 取许可证密钥配进渲染配置, 每次渲染上报一次事件).
- 免费许可证用户与 Creators 用户的服务端遥测仍是自愿的.
- 遥测只收集: IP 地址、域名、生产 / 开发渲染、视频还是静态图; **不收集渲染内容、元数据或用户数据**.
- 因防火墙或公司政策无法开遥测的, 须每月向 Remotion 提供可核查的渲染量报告作为替代.
- 许可证配置靠**如实自行申报**: 公司许可证用户必须保证 Seat 数与渲染量与实际用量一致, 超量后 30 天内要在 Dashboard 调整 (费用按剩余周期比例折算, 计入下期账单); Remotion 有权要求提供实际月用量明细.

## 7. 哪里买、怎么管、怎么付

- 购买与管理: [Remotion Dashboard](https://www.remotion.dev/dashboard) 自助完成 (升级、降级、取消、开发票均可在 Dashboard 操作, 不用联系人工).
- 注册账号 (只有需要公司许可证时才需要): [登录页](https://www.remotion.dev/login), 支持邮箱 (magic link, 不支持密码登录)、Google、GitHub; 建账号后创建项目并关联公司与用途, 再按用途配置许可证, 可邀请团队成员共同管理; Automators 还须按指引配置遥测.
- 付款: Stripe, 接受主要付款方式, 一律以**美元 (USD)** 结算, 税费另计 (按发票列明).
- **没有退款期**: 因为购买前已可充分评估.
- 采购订单 / 供应商入驻等流程 (填合规表、跳过自助平台走线下采购) 需要企业许可证.
- 交付物说明: Remotion 不提供托管渲染服务, 渲染跑在用户自己的基础设施 (本地、AWS / Google Cloud / Azure、或浏览器内); 许可证只是使用软件的许可, 不含云资源费用.
- 联系方式: 购买与商务 hi@remotion.dev; 法律 legal@remotion.dev; 安全漏洞 security@remotion.dev; 隐私 privacy@remotion.dev.提供方: Remotion AG, Neunbrunnenstrasse 38, 8050 Zürich, Switzerland.

## 8. 条款要点 (Terms and Conditions, v5.0)

- 当前页面为 **v5.0 条款 (随 Remotion 5.0 发布生效, 适用于 5.0 及后续版本)**; 现行版本条款见 [v4.0 条款](https://www.remotion.dev/docs/terms-4.0).引用条款时先确认适用版本, 本技能摘要不构成法律建议.
- 软件许可是专有许可, 允许为制作媒体而非商业或商业使用, 并可为满足自定义需求修改软件或回馈改进; 禁止事项见第 5 节.
- 生成媒体的权利归使用者; 许可证不可转让; 未经书面批准不得暗示与 Remotion 有背书关系.
- 软件按"现状 (as is)"提供, **无任何明示或暗示保证** (含适销性、特定用途适用性、不侵权); Remotion 只授权软件、不提供服务, SLA、保修、认证、保险、责任承诺等服务商条款不适用.
- 支持为尽力而为 (best-effort), 不保证提供; 详见 [Support Policy](https://www.remotion.dev/docs/support).
- 安全责任共担: 发现漏洞私下报 security@remotion.dev; 用户须自行做好部署安全措施 (见 [security best practices](https://www.remotion.dev/docs/security)).
- 数据保护: Remotion 不托管渲染, 渲染内容与源码不经过其账单 / 许可服务; 在线服务仅处理有限的账户、账单、支持、许可验证与遥测数据, Remotion 为独立控制者 (一般不需要另签 GDPR 第 28 条 DPA, 见 [DPA Statement](https://www.remotion.dev/docs/dpa)).

## 来源

- [License and terms (总览)](https://www.remotion.dev/docs/license.md) — 仅为导航页, 无实质正文
- [License & Pricing](https://www.remotion.dev/docs/license/pricing) — 价格与许可证总览
- [License FAQ](https://www.remotion.dev/docs/license/faq.md) — 免费 / 公司 / 企业许可证、自动化定义、遥测、采购等问答全文
- [Terms and Conditions (v5.0)](https://www.remotion.dev/docs/terms.md) — 条款全文 (定义、授权范围、渲染服务、遥测、付款、保证、支持、安全)
- [Which license is needed? (自测)](https://www.remotion.dev/license/quiz)
- [Telemetry](https://www.remotion.dev/docs/telemetry.md) / [Automatic billing](https://www.remotion.dev/docs/license/automatic-billing.md)
- 以上页面均于 2026-12-06 取回 (browser.open 只读文本).价格与条款可能变动, 对外引用前以官网当前版为准.
