// Real Chinese/English UI support. Every site UI string lives here in
// both languages; skill body content stays in its original language
// and is never machine-translated. The toggle (LangToggle.astro +
// i18n-client.mjs) persists the choice in localStorage 'sp-lang' and
// first visit follows navigator.language (zh* -> Chinese).
export const LANGS = ['en', 'zh'];
export const LANG_STORAGE_KEY = 'sp-lang';
export const STRINGS = {
  en: {
    "nav.browse": "Browse skills",
    "nav.categories": "Categories",
    "nav.authors": "Authors",
    "nav.search": "Search",
    "nav.submit": "Submit a skill",
    "nav.main": "Main",
    "nav.submitTitle": "Attachments welcome, published after review",
    "nav.home": "← Home",
    "lang.toggleLabel": "Switch language / 切换语言",
    "agent.strip": "For agents (no key, no login):",
    "home.tagline": "The Skill Encyclopedia for Agents.",
    "home.logoTagline": "The Skill Encyclopedia for Agents",
    "home.lede": "An encyclopedia of reusable skills, written for agents first and readable by people. Every skill carries a visible risk label.",
    "home.searchPlaceholder": "Search skills, e.g. threat hunting",
    "home.searchAria": "Search skills",
    "home.count": "{count} skills in this build (counted from the skill collection at build time), free to read.",
    "home.browseByCategory": "Browse by category",
    "home.shelfNote": "Categories above are written for people browsing. Agents use their own machine categories through the API and MCP channels. Skills the auto-classifier has not placed yet stay in \"Not yet sorted\" ({count} in this build), listed and searchable, not hidden.",
    "home.riskTitle": "Risk labels, always visible",
    "home.riskBody": "Risky skills are labeled, not removed. The label shows in lists and as a full-width seal on the skill page, never hidden in a fold. \"Unreviewed\" is a default, not a safety conclusion. Stars are a recognition signal only — never a safety signal. These lists stay in title order; search can optionally sort by ★ stars. See ★ Authors for author pages and total stars.",
    "risk.high": "HIGH RISK",
    "risk.medium": "MEDIUM RISK",
    "risk.low": "LOW RISK",
    "risk.unreviewed": "UNREVIEWED",
    "rail.title": "Agent quick view",
    "rail.spec": "Read the entry spec",
    "rail.specNote": "(no key)",
    "rail.staticApi": "Static API",
    "rail.staticApiNote": ", then fetch the entry's md URL (pinned raw original, sha256-verified)",
    "rail.mcp": "MCP (local)",
    "rail.mcpNote": "search_skills / get_skill / list_categories",
    "rail.hubNote": "and Hub MCP, zero-config for connected agents",
    "rail.submit": "Submit",
    "rail.submitBody": "Skills with attachments welcome, published after review. See Contributing.",
    "home.footer": "Skillpedia is proprietary (All Rights Reserved; see LICENSE). Skills live in the zixwei/Skillpedia repository; text submissions are published after review.",
    "search.title": "Search skills",
    "search.note": "Open a result to see its full-width risk seal before use. Results are ranked by search relevance by default; you can optionally sort them by ★ stars. Stars are a recognition signal only — not a safety signal.",
    "search.sort": "Sort results:",
    "search.relevance": "Relevance (default)",
    "search.mostStars": "★ Most stars",
    "search.sortNote": "Sorted by ★ stars among currently loaded results (recognition only — not a safety signal). Ties keep relevance order; \"Load more\" results join the sort when they load.",
    "pagefind.placeholder": "Search",
    "pagefind.clear": "Clear",
    "pagefind.loadMore": "Load more results",
    "pagefind.searchLabel": "Search this site",
    "pagefind.filtersLabel": "Filters",
    "pagefind.zeroResults": "No results for [SEARCH_TERM]",
    "pagefind.manyResults": "[COUNT] results for [SEARCH_TERM]",
    "pagefind.oneResult": "[COUNT] result for [SEARCH_TERM]",
    "pagefind.altSearch": "No results for [SEARCH_TERM]. Showing results for [DIFFERENT_TERM] instead",
    "pagefind.searchSuggestion": "No results for [SEARCH_TERM]. Try one of the following searches:",
    "pagefind.searching": "Searching for [SEARCH_TERM]...",
    "authors.title": "★ Authors",
    "authors.intro": "{authors} authors stated in SKILL.md frontmatter, covering {withauthor} of {total} skills. The other {withoutauthor} skills state no author and are not assigned to anyone.",
    "authors.note": "★ totals are the sum of an author's skill stars. Stars are a recognition signal only — not a safety signal. Check each skill's risk seal before use.",
    "authors.skillCount": "({count} skills)",
    "authors.totalStars": "★ {count} total",
    "author.skillsBy": "Skills by {name}",
    "author.intro": "{count} skills stated as authored by {name} in SKILL.md frontmatter.",
    "categories.title": "Categories",
    "categories.intro": "{count} skills, shelved for people browsing. Agents use their own machine categories through the API and MCP channels. {unsorted} skills are not sorted yet and stay in \"Not yet sorted\" below until the auto-classifier places them.",
    "category.unsortedNote": "These skills have not been sorted yet. They are listed and searchable, not hidden.",
    "list.browseTitle": "Browse skills",
    "list.page": "Page {page} of {pages}",
    "list.previous": "Previous",
    "list.next": "Next",
    "list.fetchOne": "Fetch one skill",
    "list.fetchOneNote": "(replace <slug>, URL-encoded)",
    "list.searchNoScrape": "Search without scraping",
    "list.risk": "Risk",
    "list.riskNoteBrowse": "Check the seal on each row. Unreviewed is a default, not a safety conclusion.",
    "list.riskNoteCategory": "Seal on each row; unreviewed is a default, not a safety conclusion.",
    "skill.category": "Category: {category}",
    "skill.notClassified": " (not yet classified)",
    "skill.tags": "Tags: {tags}",
    "skill.bylineStars": "total stars across {count} skills",
    "skill.recognitionOnly": "(recognition only — not a safety signal)",
    "skill.authorUnknown": "Author: not stated in SKILL.md frontmatter.",
    "skill.star": "★ Star",
    "skill.starTitle": "Star this skill: react with a thumbs-up on GitHub",
    "skill.starNote": "Stars are a recognition signal only — not a safety signal. Search can optionally sort by stars; lists stay in title order.",
    "skill.attachments": "Attachments",
    "skill.downloadWarning": "Download warning:",
    "skill.slug": "Slug",
    "skill.author": "Author",
    "skill.categoryLabel": "Category",
    "skill.tagsLabel": "Tags",
    "skill.fetchText": "Fetch the skill text",
    "skill.hubNote": "for connected agents",
    "skill.source": "Source",
    "skill.sourceLink": "SKILL.md on GitHub",
    "skill.railNote": "Hand it to an agent as-is: the skill text is self-contained. Check the risk seal above before anything runs.",
    "skill.improve": "Improve this skill on GitHub",
    "skill.reviewerNote": "Reviewer note: {note}",
    "skill.reviewedBy": "Reviewed by {by}",
    "skill.reviewedOn": " on {date}",
    "skill.declaredRisk": "Author-declared risk: {risk} (not a review).",
    "skill.totalStarsNote": "total stars (recognition only, not safety)",
    "submit.title": "Submit a skill with attachments",
    "submit.intro": "A skill is a SKILL.md text file. You may also attach reference files: scripts, images, videos, archives, binaries, and effect/result images. Attachments are stored in the Skillpedia repository itself, next to the skill, so they keep working without external links. External download links are not accepted.",
    "submit.riskWarning": "Risk warning:",
    "submit.how": "How submission works",
    "submit.step1": "Pick your attachment files below. This page checks them in your browser and builds the attachments.json manifest (name, size, sha256, description, risk label). Nothing is uploaded from this page.",
    "submit.step2": "Open a pull request that adds <slug>/SKILL.md, the files under <slug>/attachments/, and the manifest. Limits: at most {maxfiles} files, {maxfile} per file, {maxtotal} in total.",
    "submit.step3": "Review before publishing: CI audits the manifest against the files, and a reviewer checks the skill and its attachments. Scripts, archives, and binaries are labelled with a download warning on the skill page; risky skills are marked, not hidden.",
    "submit.build": "Build your attachments manifest",
    "submit.slug": "Skill slug",
    "submit.download": "Download attachments.json",
    "submit.openPr": "Open a pull request on GitHub",
    "submit.fixBefore": "Fix before submitting:",
    "submit.tooMany": "Too many files: {count} > {max}.",
    "submit.unsafeName": "Unsafe file name: {name}",
    "submit.overLimit": "{name} is {size}, over the {limit} limit.",
    "submit.totalOver": "Total {size} is over the {limit} limit.",
    "submit.manifestNote": "Add a one-line description per file in the downloaded manifest before opening the pull request. Put the files in {slug}/attachments/.",
    "submit.riskWord": "risk: {risk}",
    "shelf.security.label": "Security & Safety",
    "shelf.security.blurb": "Protect accounts, systems and data; find and fix weaknesses.",
    "shelf.money-business.label": "Money & Business",
    "shelf.money-business.blurb": "Finance, trading, accounting, and running a company day to day.",
    "shelf.design-media.label": "Design, Video & Media",
    "shelf.design-media.blurb": "Images, video, music, slides and anything visual or creative.",
    "shelf.marketing.label": "Marketing & Growth",
    "shelf.marketing.blurb": "SEO, social media, ads, sales and getting customers.",
    "shelf.ai-data.label": "AI & Data",
    "shelf.ai-data.blurb": "AI models, agents, prompts, databases and data analysis.",
    "shelf.software.label": "Software Development",
    "shelf.software.blurb": "Writing, testing and shipping code in any language or stack.",
    "shelf.cloud-it.label": "Cloud & IT Operations",
    "shelf.cloud-it.blurb": "Servers, cloud platforms, deployment and keeping systems up.",
    "shelf.research-science.label": "Research & Science",
    "shelf.research-science.blurb": "Papers, experiments, engineering and the natural sciences.",
    "shelf.legal-compliance.label": "Legal & Compliance",
    "shelf.legal-compliance.blurb": "Contracts, privacy, audits and meeting regulations.",
    "shelf.work-productivity.label": "Work & Productivity",
    "shelf.work-productivity.blurb": "Documents, notes, planning and everyday office tasks.",
    "shelf.not-yet-sorted.label": "Not yet sorted",
    "shelf.not-yet-sorted.blurb": "New skills the auto-classifier has not placed yet. Listed and searchable, not hidden.",
    "author.allAuthors": "← All authors",
    "category.allCategories": "← All categories",
    "author.note": "Stars are a recognition signal only — not a safety signal. Check the risk seal on each skill before use; \"unreviewed\" is a default, not a safety conclusion. Listed by title.",
    "author.intro2": "{count} skills stating this author in SKILL.md frontmatter · ★ {total} total stars across them.",
    "list.summary": "{count} skills · page {page} of {pages}. Listed by title. Stars are a recognition signal only — not a safety signal.",
    "risk.summary.high": "A human reviewer flagged this skill. Read the note and the full text before running anything it suggests.",
    "risk.summary.medium": "A human reviewer found steps that need your confirmation first. Read the note before use.",
    "risk.summary.low": "A human reviewer checked this skill and rated it low risk. Still read before you run.",
    "risk.summary.unreviewed": "No human has reviewed this skill yet. \"Unreviewed\" is a default, not a safety conclusion.",
    "risk.declaredSuffix": "· author-declared: {risk} (not a review)",
    "attachments.warning": "Contributor attachments may contain malicious scripts, binaries, or archives even after pre-publishing review. Download and open files only in an isolated, monitored environment. Verify file hashes and inspect contents before executing or extracting anything.",
    "contributing.title": "Contributing"
  },
  zh: {
    "nav.browse": "浏览技能",
    "nav.categories": "分类",
    "nav.authors": "作者",
    "nav.search": "搜索",
    "nav.submit": "提交技能",
    "nav.main": "主菜单",
    "nav.submitTitle": "欢迎附带附件，审核后发布",
    "nav.home": "← 首页",
    "lang.toggleLabel": "切换语言",
    "agent.strip": "面向智能体（无需密钥，无需登录）：",
    "home.tagline": "面向智能体的技能百科。",
    "home.logoTagline": "面向智能体的技能百科",
    "home.lede": "可复用技能的百科，优先为智能体编写，也便于人类阅读。每个技能都带有醒目的风险标签。",
    "home.searchPlaceholder": "搜索技能，例如威胁狩猎",
    "home.searchAria": "搜索技能",
    "home.count": "本构建包含 {count} 个技能（构建时从技能集合中统计），可免费阅读。",
    "home.browseByCategory": "按分类浏览",
    "home.shelfNote": "上方分类面向人类浏览。智能体通过 API 和 MCP 通道使用各自的机器分类。自动分类器尚未归类的技能会留在“尚未分类”中（本构建有 {count} 个），仍会列出并可搜索，不会被隐藏。",
    "home.riskTitle": "风险标签，始终可见",
    "home.riskBody": "有风险的技能会被标注，而非移除。标签会显示在列表中，并在技能页面以全宽印章展示，绝不会藏在折叠区域里。“未审核”只是默认状态，不代表安全结论。星标仅表示认可，绝不代表安全。这些列表保持按标题排序；搜索可选择按 ★ 星标数排序。作者页面和星标总数请见 ★ 作者。",
    "risk.high": "高风险",
    "risk.medium": "中风险",
    "risk.low": "低风险",
    "risk.unreviewed": "未审核",
    "rail.title": "智能体快速查看",
    "rail.spec": "阅读条目规范",
    "rail.specNote": "（无需密钥）",
    "rail.staticApi": "静态 API",
    "rail.staticApiNote": "，然后获取条目的 md URL（固定原始版本，已通过 sha256 校验）",
    "rail.mcp": "MCP（本地）",
    "rail.mcpNote": "search_skills / get_skill / list_categories",
    "rail.hubNote": "以及 Hub MCP，已连接的智能体零配置可用",
    "rail.submit": "提交",
    "rail.submitBody": "欢迎提交带附件的技能，审核后发布。请参阅“贡献指南”。",
    "home.footer": "Skillpedia 为专有项目（保留所有权利；见 LICENSE）。技能存放于 zixwei/Skillpedia 仓库；文本提交经审核后发布。",
    "search.title": "搜索技能",
    "search.note": "使用前请打开结果查看全宽风险印章。结果默认按搜索相关性排序；也可选择按 ★ 星标数排序。星标仅表示认可，不代表安全。",
    "search.sort": "排序结果：",
    "search.relevance": "相关性（默认）",
    "search.mostStars": "★ 星标最多",
    "search.sortNote": "在当前已加载结果中按 ★ 星标数排序（仅表示认可，不代表安全）。星标数相同时保持相关性顺序；点击“加载更多”后，新结果会加入排序。",
    "pagefind.placeholder": "搜索",
    "pagefind.clear": "清除",
    "pagefind.loadMore": "加载更多结果",
    "pagefind.searchLabel": "搜索本站",
    "pagefind.filtersLabel": "筛选",
    "pagefind.zeroResults": "未找到 [SEARCH_TERM] 的结果",
    "pagefind.manyResults": "[SEARCH_TERM] 的搜索结果有 [COUNT] 条",
    "pagefind.oneResult": "[SEARCH_TERM] 有 [COUNT] 条结果",
    "pagefind.altSearch": "未找到 [SEARCH_TERM] 的结果。改为显示 [DIFFERENT_TERM] 的结果",
    "pagefind.searchSuggestion": "未找到 [SEARCH_TERM] 的结果。请尝试以下搜索：",
    "pagefind.searching": "正在搜索 [SEARCH_TERM]…",
    "authors.title": "★ 作者",
    "authors.intro": "SKILL.md frontmatter 中注明的作者有 {authors} 位，覆盖 {total} 个技能中的 {withauthor} 个。其余 {withoutauthor} 个技能未注明作者，不归属任何人。",
    "authors.note": "★ 总数是作者各技能星标数之和。星标仅表示认可，不代表安全。使用前请查看每个技能的风险印章。",
    "authors.skillCount": "（{count} 个技能）",
    "authors.totalStars": "★ 共 {count}",
    "author.skillsBy": "{name} 的技能",
    "author.intro": "SKILL.md frontmatter 中注明由 {name} 创作的技能有 {count} 个。",
    "categories.title": "分类",
    "categories.intro": "共 {count} 个技能，分类供人类浏览。智能体通过 API 和 MCP 通道使用各自的机器分类。{unsorted} 个技能尚未分类，在自动分类器归类前会一直留在下方的“尚未分类”中。",
    "category.unsortedNote": "这些技能尚未分类。它们仍会列出并可搜索，不会被隐藏。",
    "list.browseTitle": "浏览技能",
    "list.page": "第 {page} 页，共 {pages} 页",
    "list.previous": "上一页",
    "list.next": "下一页",
    "list.fetchOne": "获取单个技能",
    "list.fetchOneNote": "（替换 <slug>，需进行 URL 编码）",
    "list.searchNoScrape": "无需抓取即可搜索",
    "list.risk": "风险",
    "list.riskNoteBrowse": "请查看每一行的印章。未审核只是默认状态，不代表安全结论。",
    "list.riskNoteCategory": "每一行都有印章；未审核只是默认状态，不代表安全结论。",
    "skill.category": "分类：{category}",
    "skill.notClassified": " （尚未分类）",
    "skill.tags": "标签：{tags}",
    "skill.bylineStars": "{count} 个技能的星标总数",
    "skill.recognitionOnly": "（仅表示认可，不代表安全）",
    "skill.authorUnknown": "作者：SKILL.md frontmatter 中未注明。",
    "skill.star": "★ 星标",
    "skill.starTitle": "给此技能加星：在 GitHub 上用点赞表情回应",
    "skill.starNote": "星标仅表示认可，不代表安全。搜索可选择按星标数排序；列表保持按标题排序。",
    "skill.attachments": "附件",
    "skill.downloadWarning": "下载警告：",
    "skill.slug": "slug",
    "skill.author": "作者",
    "skill.categoryLabel": "分类",
    "skill.tagsLabel": "标签",
    "skill.fetchText": "获取技能文本",
    "skill.hubNote": "供已连接的智能体使用",
    "skill.source": "来源",
    "skill.sourceLink": "GitHub 上的 SKILL.md",
    "skill.railNote": "可直接交给智能体使用：技能文本是自包含的。运行任何内容前，请先查看上方的风险印章。",
    "skill.improve": "在 GitHub 上改进此技能",
    "skill.reviewerNote": "审核备注：{note}",
    "skill.reviewedBy": "审核人：{by}",
    "skill.reviewedOn": " 于 {date}",
    "skill.declaredRisk": "作者声明的风险：{risk}（非审核结论）。",
    "skill.totalStarsNote": "星标总数（仅表示认可，不代表安全）",
    "submit.title": "提交带附件的技能",
    "submit.intro": "技能是一个 SKILL.md 文本文件。你也可以附加参考文件：脚本、图片、视频、压缩包、二进制文件，以及效果/结果图片。附件存储在 Skillpedia 仓库本身，与技能放在一起，因此无需外部链接也能持续可用。不接受外部下载链接。",
    "submit.riskWarning": "风险警告：",
    "submit.how": "提交流程",
    "submit.step1": "在下方选择附件文件。本页面会在浏览器中检查文件并生成 attachments.json 清单（名称、大小、sha256、描述、风险标签）。此页面不会上传任何内容。",
    "submit.step2": "提交一个拉取请求，添加 <slug>/SKILL.md、<slug>/attachments/ 下的文件以及清单。限制：最多 {maxfiles} 个文件，单个文件不超过 {maxfile}，总计不超过 {maxtotal}。",
    "submit.step3": "发布前审核：CI 会根据文件核对清单，审核人员会检查技能及其附件。脚本、压缩包和二进制文件会在技能页面标注下载警告；有风险的技能会被标记，而非隐藏。",
    "submit.build": "生成附件清单",
    "submit.slug": "技能 slug",
    "submit.download": "下载 attachments.json",
    "submit.openPr": "在 GitHub 上发起拉取请求",
    "submit.fixBefore": "提交前请修正：",
    "submit.tooMany": "文件过多：{count} > {max}。",
    "submit.unsafeName": "不安全的文件名：{name}",
    "submit.overLimit": "{name} 为 {size}，超过 {limit} 的限制。",
    "submit.totalOver": "总计 {size}，超过 {limit} 的限制。",
    "submit.manifestNote": "发起拉取请求前，请在下载的清单中为每个文件添加一行描述。将文件放入 {slug}/attachments/。",
    "submit.riskWord": "风险：{risk}",
    "shelf.security.label": "安全与防护",
    "shelf.security.blurb": "保护账户、系统和数据；发现并修复薄弱点。",
    "shelf.money-business.label": "金融与商业",
    "shelf.money-business.blurb": "财务、交易、会计以及公司日常运营。",
    "shelf.design-media.label": "设计、视频与媒体",
    "shelf.design-media.blurb": "图像、视频、音乐、幻灯片以及任何视觉或创意内容。",
    "shelf.marketing.label": "营销与增长",
    "shelf.marketing.blurb": "SEO、社交媒体、广告、销售和获客。",
    "shelf.ai-data.label": "AI 与数据",
    "shelf.ai-data.blurb": "AI 模型、智能体、提示词、数据库和数据分析。",
    "shelf.software.label": "软件开发",
    "shelf.software.blurb": "用任何语言或技术栈编写、测试和发布代码。",
    "shelf.cloud-it.label": "云与 IT 运维",
    "shelf.cloud-it.blurb": "服务器、云平台、部署以及保障系统稳定运行。",
    "shelf.research-science.label": "研究与科学",
    "shelf.research-science.blurb": "论文、实验、工程和自然科学。",
    "shelf.legal-compliance.label": "法律与合规",
    "shelf.legal-compliance.blurb": "合同、隐私、审计以及满足法规要求。",
    "shelf.work-productivity.label": "工作与效率",
    "shelf.work-productivity.blurb": "文档、笔记、规划以及日常办公任务。",
    "shelf.not-yet-sorted.label": "尚未分类",
    "shelf.not-yet-sorted.blurb": "自动分类器尚未归类的技能。仍会列出并可搜索，不会被隐藏。",
    "author.allAuthors": "← 所有作者",
    "category.allCategories": "← 所有分类",
    "author.note": "星标仅是认可信号——并非安全信号。使用前请查看每个技能的风险标识；“未审核”是默认状态，并非安全结论。按标题列出。",
    "author.intro2": "{count} 个技能在 SKILL.md 前置元数据中声明该作者 · 共 ★ {total} 颗星。",
    "list.summary": "{count} 个技能 · 第 {page} 页，共 {pages} 页。按标题列出。星标仅是认可信号——并非安全信号。",
    "risk.summary.high": "人工审核员已标记此技能。在运行其建议的任何内容之前，请阅读说明和全文。",
    "risk.summary.medium": "人工审核员发现其中步骤需要您先确认。使用前请阅读说明。",
    "risk.summary.low": "人工审核员已检查此技能并评定为低风险。运行前仍请阅读。",
    "risk.summary.unreviewed": "尚无人审核此技能。“未审核”是默认状态，并非安全结论。",
    "risk.declaredSuffix": "· 作者声明：{risk}（并非审核）",
    "attachments.warning": "贡献者附件即使经过发布前审核，仍可能包含恶意脚本、二进制文件或压缩包。请仅在隔离且受监控的环境中下载并打开文件。在执行或解压任何内容之前，请验证文件哈希并检查内容。",
    "contributing.title": "参与贡献"
  },
};

// ---------------------------------------------------------------------------
// i18n helpers
// ---------------------------------------------------------------------------

/**
 * Resolve the active language.
 * Fallback order:
 *   1. Explicitly stored preference ('zh' or 'en', exact match only).
 *   2. Browser language: any string whose lowercased form starts with 'zh'
 *      resolves to 'zh'.
 *   3. Default 'en'.
 * Non-string inputs at either stage are safely ignored.
 */
export function resolveLang(stored, navigatorLanguage) {
  // 1. Stored value wins, but only if it is exactly a supported code.
  if (stored === 'zh' || stored === 'en') {
    return stored;
  }
  // 2. Fall back to the navigator language (must be a string).
  if (typeof navigatorLanguage === 'string') {
    const lower = navigatorLanguage.toLowerCase();
    if (lower.startsWith('zh')) return 'zh';
  }
  // 3. Final fallback.
  return 'en';
}

/**
 * Translate `key` for `lang`, interpolating `{name}` placeholders from `vars`.
 * Fallback order:
 *   1. STRINGS[lang] (falls back to STRINGS.en if `lang` is unsupported).
 *   2. STRINGS.en[key] if the selected dictionary lacks the key.
 *   3. The raw `key` itself as a last resort.
 * Placeholders whose name is missing from `vars` are left untouched.
 */
export function t(lang, key, vars) {
  const dict = LANGS.includes(lang) ? STRINGS[lang] : STRINGS.en;
  // Prefer the selected dictionary, then English, then the key itself.
  let value = dict[key] ?? STRINGS.en[key] ?? key;

  // Non-string templates (e.g. accidentally nested objects) pass through
  // unchanged so callers never crash on interpolation.
  if (typeof value !== 'string') {
    return value;
  }

  // Only plain objects participate in interpolation; anything else (null,
  // arrays, functions, primitives) is ignored and placeholders stay intact.
  if (vars !== null && typeof vars === 'object' && !Array.isArray(vars)) {
    value = value.replace(/\{([A-Za-z0-9_]+)\}/g, (match, name) => {
      if (Object.prototype.hasOwnProperty.call(vars, name)) {
        return String(vars[name]);
      }
      // Missing variable: leave the {name} placeholder untouched.
      return match;
    });
  }

  return value;
}

/**
 * Build the translation bundle Pagefind expects, delegating each label to
 * t() so the same fallback order (lang -> en -> raw key) applies uniformly.
 */
export function pagefindTranslations(lang) {
  return {
    placeholder: t(lang, 'pagefind.placeholder'),
    clear_search: t(lang, 'pagefind.clear'),
    load_more: t(lang, 'pagefind.loadMore'),
    search_label: t(lang, 'pagefind.searchLabel'),
    filters_label: t(lang, 'pagefind.filtersLabel'),
    zero_results: t(lang, 'pagefind.zeroResults'),
    many_results: t(lang, 'pagefind.manyResults'),
    one_result: t(lang, 'pagefind.oneResult'),
    alt_search: t(lang, 'pagefind.altSearch'),
    search_suggestion: t(lang, 'pagefind.searchSuggestion'),
    searching: t(lang, 'pagefind.searching'),
  };
}
