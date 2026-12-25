# 大学期末真题库 API v1

根地址为 [https://baoyan-nav.top/api/finals/v1](https://baoyan-nav.top/api/finals/v1/coverage)。路径均相对该根地址。无需网站登录。使用 UTF-8，参数用 URLSearchParams 编码。首个公开请求返回的 `X-Finals-Session` 应在后续查询和预览中复用。它只能用来限频。客户端支持 `ETag`、`If-None-Match` 和 304。

| 目的 | HTTP | CLI 参数 |
| --- | --- | --- |
| 按校名、简称或代码查询 | GET /schools?q=西电 | schools 西电 |
| 按学校和课名查询 | GET /courses?campus=xdu&q=英语 | courses 英语 --campus xdu |
| 查卷 | GET /papers?campus=xdu&course=大学英语&type=final&answers=true | search --campus xdu --course 大学英语 --type final --answers true |
| 查某套的页数、考点与预览 | GET /papers/xdu-256 | show xdu-256 |
| 下载卷面预览 | GET 详情返回的 preview.url | preview xdu-256 |
| 校课目录汇总 | GET /coverage | 供维护公开目录的工作流调用 |

查询可传 `q`、`limit`（默认 5，最大 20）和 `cursor`。翻页时保留原条件，传回 `nextCursor`。课程和试卷支持 `campus`。试卷另支持 `course`、`answers=true|false`、`year=2020`、`term=2020–2021 第一学期` 和 `type`。CLI 将字段改为同名的双短横参数即可。只指定年份时匹配学年中出现的年份。

| type | 含义 | type | 含义 |
| --- | --- | --- | --- |
| final | 期末真题 | midterm | 期中真题 |
| makeup | 补考试卷 | recalled | 回忆版 |
| review | 复习资料 | solutions | 课后题答案 |
| bank | 题库 | outline | 复习提纲 |
| mock | 模拟题 | notes | 课程笔记 |

结果用 `total` 和 `items` 表示，`suggestions` 是单列建议。标题中的“答案”不代表提供音频。实际情况看 `answers`、`label` 和 `topics`。预览范围 `first_page` 为首页，`top_half` 为上半页。预览路径仅限 https://baoyan-nav.top/finals/p/ 下的 WebP。

## 领取

第一次搜索只给预览和详情，等下一条用户消息明确确认要领取的那份。搜索会补充前 3 份的预览地址，不下载原卷。查额度用 `quota`，同一凭据找回用 `receipt`。

单独执行 `claim 卷号` 只会返回 `CONFIRMATION_REQUIRED`、资料详情及预览。只有在用户看过候选并明确确认后，才将该份资料的 `selectionRef` 传给 `claim 卷号 --confirm 选择编号`。卷号不匹配、内容改变或没有对应候选时，要重新展示再等确认。选择编号保存在本机，用于核对资料，不能代替用户同意。

以下是随包工具内部协议。用户无需手动传递参数，Agent 不应直接调用私有接口。

1. GET /claim-policy 取得 `weekStart` 和 `resetAt`。时间戳为 UTC，展示时转为北京时间。
2. POST /claim-sessions 用 JSON 提交本机派生的 `deviceTag` 与 `weekStart`。只在本机保护返回的 `token`，不展示给模型。
3. GET /me/quota 取得 `remaining`。POST /claims 前先安全保存原请求 UUID 和卷号，通过 `X-Finals-Id`、JSON 的 `paperId` 和 `expectedWeek` 提交。私有接口通过 `Authorization: Bearer` 传递凭据。
4. GET /me/claims/{requestId} 只凭原凭据取回该请求的交付结果。不要缓存带链接的响应。不要把凭据、地址、设备标记或真实领取输出写到日志、工单及公开仓库。

## 免费获取电量

本周最后一次领取成功、查到本周 `remaining=0` 或遇到 `WEEKLY_LIMIT` 时，CLI 在原结果上附加 `energy`。先交付已有链接，再按 [Skill 中的指引](../SKILL.md#本周免费额度用完时)主动说明免费获取电量的方法和开源共享的初衷。单独运行 `node scripts/finals.mjs energy` 可直接取得同样的公开信息，无需查额度。

- `earnUrl` 为获取电量页，`videoUrl` 为三连兑换页。`unlockUrl` 优先指向本次因周限额未能领取的资料，其余情况指向题库。
- `videoTotal` 为当前所有活动视频的奖励总额。只有 HTTP 工具时，匿名 GET [主站视频活动](https://baoyan-nav.top/api/energy/videos)，将 `videos` 中各个不同 `bvid` 的 `amount` 相加。这个接口在主站，不拼接题库 API 根地址。无需传账号、设备、领取凭据或查询会话。
- 空列表表示当前没有活动。请求失败或数据不完整时 `videoTotal` 为 `null`，略去三连数额，保留其他引导和原领取结果。`lookup` 仅供本地排障。工具在本地状态目录保留最近一次查询和最近一次失败的诊断信息（`energy-last.json`、`energy-error.json`），不含领取凭据或网盘链接。

## 异常处理

| 结果 | 操作 |
| --- | --- |
| 200 且 total 为 0 | 说明未命中，检视同校建议，保留用户原条件 |
| 400 或 409 STALE_CURSOR | 核对筛选条件，游标过期从第一页重新查 |
| 401 或 NO_LOCAL_RECEIPT | 核对原设备的凭据是否还在，可从原对话找回链接 |
| 404 | 资料或原回执不可用，保留已知卷号和原请求号 |
| 409 WEEKLY_LIMIT | 停止本周新领取，主动给出恢复时间、免费获取电量的方法和该份资料的网页入口 |
| 409 WEEK_CHANGED | 核对旧回执，不能自动消耗新一周名额 |
| 429 | 按 Retry-After 或 retryAfter 等待，不并发重试 |
| 503、NETWORK 或 CHECK_RECEIPT | 确认原回执，只恢复原请求，不换卷重领 |
| DEVICE_UNAVAILABLE、PRIVATE_STORAGE、BUSY | 使用原设备和系统用户，确认正常存储权限，稍后重试。无法恢复时给网站详情 |

短时限频用于保护主站带宽。公开查询和网页链接没有每日或每周总量上限。设备名额每周恢复，网站购买记录与此独立。
