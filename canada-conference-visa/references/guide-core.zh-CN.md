# 加拿大参会访客签证核心规则与官方指南

> 规则核对基线：`2026-12-07`。适用对象：中国大陆赴加拿大参加短期国际学术会议（如 AAAI、NeurIPS、ICML、ACL 等）的在读硕博研究生、青年学者，包含「导师/学校资助 + 父母/本人财务兜底」及「DIY 自助网签 / 中介代办把关」双模式。长期学习许可、工作许可或移民项目不适用。

文中 `[S01]`–`[S17]` 对应文末官方来源。加拿大移民局（IRCC）账户界面、表格版本、费用与当届会议代码均可能更新，执行时必须以当届官方文件与本人账户实时清单为准。

---

## 一、先定类别与通道：为什么备案学术会议常不能乱点入口？

短期赴加参会一般属于**访客签证（Visitor Visa / Temporary Resident Visa, TRV）**下的商务访问（Business Visitor）范畴，但日常口语中的“商务签”不等于所有会议走同一入口，也不能仅凭邀请函自行推定免工作许可 [S01]。

**收到会议方下发的签证资料包后，先读完所有附件**（尤其是会议方附带的 **IRCC Registered Event Info-Letter** 与 **Special Event Code** 说明）：

| 实际情形 | 正确做法 |
| :--- | :--- |
| 会议已在 IRCC 备案并附带专用 Info-Letter | 严格按该函指定的系统入口和填码位置办理，**不被通用官网引导带偏** |
| 普通访问，无会议专用入口要求 | 从 IRCC 访客签证官方入口判断适合通道 |
| 已有未提交草稿 | 先登录原账户查看草稿，严禁重复建档 |
| 已付款或已提交 | 先核实原账户提交记录与回执，严禁因页面超时重复付款 |

### 已核实实例：AAAI-27 备案会议通道（仅供参考，下一届须重核）
* 根据 AAAI-27 官方随附的 IRCC Info-Letter [S12][S13]，参会者需使用 **IRCC Secure Account（GCKey / Sign-In Partner）**（而非通用入口常推的新版 IRCC Portal）。
* 账户问卷中进入 `Apply to come to Canada` → 无 Personal Reference Code 分支 → `Visitor visa, study and/or work permit`，访问目的按该指引选择 **`Other`**。
* 在主申请表 `IMM 5257` 的 `DETAILS OF VISIT TO CANADA` 中：**`1a) Purpose of my visit` 选 `Other`**，**`1b) Other` 填写当届 Special Event Code（AAAI-27 为 `27AAAI`）**。只在解释信里写代码**不能替代**在 `IMM 5257` 第 `1b` 栏填码。
* 活动代码仅用于 IRCC 识别备案会议与协调审理，**不构成获签保证或固定加急承诺** [S13]。

---

## 二、严禁混用的四个编号

| 编号名称 | 用途与来源 | 常见混淆错误 |
| :--- | :--- | :--- |
| **Special Event Code** | IRCC 为备案会议分配的活动码（如 `27AAAI`），填在 `IMM 5257` 第 `1b` 栏 | 错当成个人签证申请编号填给会议方 |
| **Personal Reference Code** | 部分资格测试生成的临时参考码 | 错当成活动码或 VAN |
| **Application Number / VAN** | 正式递交缴费后 IRCC 生成的本次申请编号（如 `V3xxxxxxxx`） | 与活动码、缴费单号或 UCI 混用 |
| **UCI（Unique Client Identifier）** | IRCC 分配给申请人的个人客户识别号 | 错当成每次申请唯一的 VAN |

---

## 三、官方表格、动态 XFA 与签名规范

Word 版《个人信息采集表》仅用于整理资料或交给中介建档，**不能作为官方申请表的替代件**。

| 表格编号 | 作用 | 核心核对点 |
| :--- | :--- | :--- |
| **`IMM 5257`** | 境外临时居民访问签证主申请表 | 桌面 Adobe Acrobat Reader 填写、核对 `1a/1b`、点 `Validate` 生成条码并保存 |
| **`IMM 5645` 或 `IMM 5707`** | 家庭信息表 | **按本人账户清单二选一**，不盲目两份都交；核对父母真实婚姻状况及无配偶/无子女声明栏签名与日期 |
| **`IMM 0104`** | 中国签证处常见教育、就业与旅行补充表 | 核对当版中国地区清单（如 `IMM 5884E` [S14]），按要求填中英文连续经历及签名日期 |
| **其他附表** | 依个人背景、代理（`IMM 5476`）或同居/服役情况触发 | 绝不照搬他人清单，以本人账户为准 |

### 3.1 动态 XFA 表单与只读权限 PDF
1. 在浏览器或 macOS「预览」打开官方表单若只见一页 `Please wait...`，属正常动态 XFA 提示；**先下载到本地，再用桌面版 Adobe Acrobat Reader 打开** [S03][S13]。
2. 严禁为了缩小体积、合并附件或加手写签名，把 `IMM 5257` 打印成静态扫描 PDF 破坏 XFA 结构与条码。修改任何关键字段后必须重新 `Validate` 并保存。
3. 区分两类加密状态：
   * **权限保护但无需打开密码**（常见于高校官方电子在读证明、IRCC 官方表格）：`encrypted: true, opens_without_password: true`，**严禁暴力去保护或重写文件**；
   * **需要输入打开密码的银行流水/回单**：IRCC 系统通常无法读取加密打开文件，须导出官方无打开密码原版或按官方规则处理。

### 3.2 签名与授权边界
* 网申末尾的电子签名不自动免除各附表（如家庭表无配偶/无子女声明、教育就业表）中适用的签名与日期要求 [S03]。
* 若使用电子签名图片落款（如申请人说明信、导师资助信），必须已获签署人对**最终定稿正文与日期**的明确授权；正文发生实质改动后须重新确认，绝不沿用旧授权或修改他人已签原件。

---

## 四、统一事实表与多源资金链（防打架、防重复计算）

在填写任何表格或写说明信之前，先在本地私密目录建立一张《申请事实表》（见 `assets/case-facts.template.md`），统一所有跨文件字段：护照 `Surname / Given name` 拆分、身份证与护照有效期、出生地/现住址中英文、按月连续的教育与活动经历（备考/空档如实注明，绝不虚构实习）、起飞/入境/离境日期与时区、以及资金构成。

### 4.1 导师/学校资助 + 父母/本人资产清晰分工
中国硕博生赴加参会常见“多源资金”，最忌讳**逻辑打架**（例如一边说导师全额资助、一边又说父母承担全部费用）。推荐清晰分工口径：
* **核心参会差旅**：由学校/学院会议资助及导师科研经费覆盖注册费、往返机票、住宿与伙食补助（附导师英文资助信 + 已付注册发票 + 酒店确认单）；
* **财务兜底与回国约束力**：由申请人本人活期存款、本人名下无抵押资产（如车辆登记证）以及父母持续稳定收入、银行定期存款与房产作为额外财务保障与强家庭/国内约束力。

### 4.2 可核查的资金链与防重复计算
“存款数字高”与“资金来源讲得清”是两回事。大额近期入账或理财转存定期，必须用客观证据串成闭环：

`资助人长期收入/原有理财 → 理财赎回凭证 → 转出/转存记录 → 定期存款证明或申请人收款流水`

* **严禁同一笔钱重复相加**：
  * 示例 A（理财转定存）：资助人赎回 20 万理财，T+2 工作日到账后转存为 3 个月定期存款证明 → 说明信中只计为**同一笔 20 万资金形态转换**，绝不可写成“理财 20 万 + 定存 20 万 = 40 万”。
  * 示例 B（父母赠与转给本人）：父母已将 15 万转入申请人名下并体现在申请人存款证明中 → 不可再与父母另行承诺的同一笔 15 万叠加。
* **区分资产证明日期**：不同日期开具的资产证明不能冒充同一时点家庭净资产。
* **签字日期 vs 划款日期**：若资助信早于划款日，使用承诺时态（`willing to provide / undertake to cover`），划款后另附银行凭证按真实时序说明，严禁倒填日期或篡改凭证。
* **无本人社保/个税**：全日制在读学生如实说明没有本人社保、个税与固定工资流水的原因，提供在读证明、导师支持与父母收入/资金链佐证；**绝不把父母税单写成申请人税单，也不声称学生享有官方自动豁免** [S14][S15]。

---

## 五、中文原件、英文原件与翻译合规

1. **官方英文/双语原件优先**：学校中英文在读证明、银行中英文存款证明、单位中英文盖章在职证明优先保留原件；若多页文件中仅首页有英文，不能宣称整份文件均为银行英文原件。
2. **IRCC 翻译与宣誓原则** [S04]：
   * 非英法文材料须附英文或法文译文；
   * 由加拿大或境外认证译者（Certified Translator）出具的译文通常无需额外宣誓书；
   * 若使用非认证第三方译者，须附译者关于译文准确性与语言能力的法定宣誓书（Affidavit），由有法定监誓资格的人见证签署；
   * **申请人本人、家庭成员、签证代理或顾问不能作为该申请的译者**；
   * 英语考试高分（如 IELTS/TOEFL）不等于认证译者资格；机器翻译加一句个人签名不等于法定宣誓；银行流水局部标注不能包装为“逐笔完整翻译”。
3. **整理方式**：同一证据建议“原件在前、译文在后”合并为同一 PDF 便于签证官交叉核对（具体以本人账户或中介要求为准）。

---

## 六、每栏一份文件、大小限制与合并核对

* **分栏上传**：IRCC Secure Account 中同一栏目需传多份材料时合并为一份 PDF，不同栏目分别上传；**ZIP 仅用于给中介或本地存档，不可直接传到 IRCC 上传栏** [S06][S07]。
* **体积与格式（以本人实时上传页为准）**：2026-12-06 核对的 IRCC 帮助页列明 Secure Account 单文件上限为 **4 MB**（支持 PDF、JPG、PNG、DOC、TIFF），IRCC Portal 为 **5 MB** [S06]。为防十进制/二进制计算误差，建议每个最终上传 PDF 保守控制在 **4,000,000 字节以下**。
* **合并后重新体检**：高分辨率彩扫或带只读权限的高清在读证明（常达 1.5–2 MB）合并进 `Client Information` 等大栏后极易超 4 MB，**必须对合并后的最终文件重新运行 `scripts/check_uploads.py` 测量字节数并目检印章/数字可读性**。

### 参考栏目结构（以本人账户实时生成清单为准，不可硬搬）
常见 Secure Account 9 栏示例：`IMM 5257`、`Passport`、`General Education and Employment Form (IMM 0104)`、`Invitation Letter`（邀请函+注册确认+发票+录用证明）、`Proof of Financial Resource of Supporter`、`Proof of Means of Financial Support`、`Digital photo`、`Family Information (IMM 5645/5707)`、`Client Information`（解释信+行程预算+在读+导师资助+辅助资产）。

---

## 七、递交、5 大凭证与递交后闭环（VAN → BIL → 审理 → PPR）

### 7.1 官费参考（以结算页为准）
2026-12-06 核对的 IRCC 费用表：访客签证 **CAD \$100** + 个人生物识别 **CAD \$85**（首次需录指纹常见合计 **CAD \$185**）[S05]。

### 7.2 递交当天必须收齐的 5 项证据（缺一不可）
无论 DIY 还是中介代办，递交当天必须保存：
1. **官方付款回执 PDF**（含缴费日期与 CAD 金额，兼具高校报销凭据作用）；
2. **Submission Confirmation（正式收件确认信 PDF）**；
3. **正式 VAN（Visa Application Number / Application Number）**；
4. **UCI（如已生成）**；
5. **录指纹信 BIL（Biometrics Instruction Letter）**（通常在递交后数小时至数日下发）。

> **严禁误判进度**：付款成功 ≠ 正式收件；正式收件 ≠ 获签；账户刚提交时若短暂显示 `Biometrics: Not applicable` 或空白，**不代表免录指纹**——必须持续盯紧账户消息与邮箱，等 BIL 下发！

### 7.3 会议 VAN 报备
* 若主办方要求提交 VAN（如 AAAI-27 的 Wufoo VAN 表单，截止 `2027-01-10` [S12]），在拿到正式 VAN 当天立刻填报（逐字核对护照姓名、注册邮箱、护照签发国与 VAN），**看到提交成功页并截图留底**才算完成。

### 7.4 生物识别（BIL）与贴签（PPR）
* **不录指纹，IRCC 不开始审理！** 收到 BIL 当天立刻预约就近签证申请中心（VAC / VFS Global）最早场次；按通知携带 **护照原件 + BIL 打印件 + 预约确认单**（常规期限为收到 BIL 后 30 天内，以本人信件为准；预约本身免费）[S10]。
* **审理与补件**：持续关注账户消息与注册邮箱（含垃圾箱），收到补件/体检通知按时响应 [S17]。
* **护照贴签（PPR）**：仅在收到正式 **Original Passport Request (PPR)** 后按指引寄/送护照至指定 VAC 贴签，不提前邮寄；取回护照后核对姓名、护照号、类别与有效期。**签证到手后再正式购买不可退机票**；入境时随身携带邀请函、注册发票、酒店确认单、资助信及返程机票备查 [S01][S17]。

---

## 八、官方参考来源（基线核对日期：2026-12-06）

- **[S01] 商务访客范围**：https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/business.html
- **[S02] IRCC Secure Account 入口**：https://www.canada.ca/en/immigration-refugees-citizenship/services/application/account.html
- **[S03] 访客签证填表总指南 Guide 5256**：https://www.canada.ca/en/immigration-refugees-citizenship/services/application/application-forms-guides/guide-5256-applying-visitor-visa-temporary-resident-visa.html
- **[S04] 翻译官方操作要求**：https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/standard-requirements/translation.html
- **[S05] IRCC 官方费用表**：https://ircc.canada.ca/english/information/fees/fees.asp
- **[S06] 上传大小与格式限制**：https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1123&top=23 与 https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1124&top=23
- **[S07] 单栏合并多份文件**：https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1160&top=23
- **[S10] 生物识别采集指南**：https://www.canada.ca/en/immigration-refugees-citizenship/services/biometrics/how-to-give.html
- **[S12] AAAI-27 签证邀请函官方附加说明（当届实例）**：https://aaai.org/wp-content/uploads/2026/08/AAAI-27-Additional-Information-for-Visa-Invitation-Letter.pdf
- **[S13] IRCC 已登记活动 Info-Letter（当届实例）**：https://aaai.org/wp-content/uploads/2026/07/Info-Letter-IRCC-Secure-Network-English-French-Regular-Event-Registered.pdf
- **[S14] 中国签证处补充材料清单 IMM 5884E**：https://ircc.canada.ca/english/pdf/kits/forms/imm5884e.pdf
- **[S15] 缺失要求文件官方指引**：https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1323&top=4
- **[S16] 临时居民照片规格**：https://www.canada.ca/content/dam/ircc/migration/ircc/english/pdf/photospecs-e.pdf
- **[S17] 递交后流程**：https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/after-apply-next-steps.html
