// Skillpedia Scout core: task -> Skillpedia search -> risk gate ->
// installable skill package. Pure logic, no Forge imports, so it is
// unit-testable with plain Node. The Forge wrapper (index.js) only
// does I/O: fetch the public Skillpedia index, fetch candidate
// SKILL.md bodies, read a Jira issue.
//
// Risk policy (same as octopus-skill-router): money/trade skills are
// not banned; they carry a strong warning and pass only after three
// explicit confirmations on the Rovo (human chat) surface. The MCP
// surface never releases a strong-warning package: a caller-supplied
// confirmations integer there is forgeable by the calling agent.
// Delete-data / raw-credentials / insider skills are blocked and
// never get a package. Execute-code / publish-external are warned.
// Human risk reviews in the index (skill.risk) win over the regex
// scan: high is blocked outright, medium floors the verdict at warn,
// low/unreviewed are surfaced as-is. Nothing risky is silently routed.
import { createHash } from 'node:crypto';

// Compact index only: the full api/index.json is ~13 MB, over the
// 5 MB Rovo action data limit. api/index-compact.json carries tuple
// rows (see decodeCompactIndex) and is asserted < MAX_INDEX_BYTES
// before parsing, on every cold fetch (no warm-cache reliance).
export const COMPACT_INDEX_URL =
  'https://zixwei.github.io/Skillpedia/api/index-compact.json';
export const INDEX_URL = COMPACT_INDEX_URL;
export const COMPACT_SCHEMA = 'skillpedia-compact-index/1';
export const MAX_INDEX_BYTES = 5_000_000;
// SKILL.md bodies are served from the pinned raw original at the
// compact index's commit (site stopped copying api/skills/*.md into
// dist on 2026-12-16; that prefix 404s). Rebuilt from slug+commit
// only, never from an index-provided md URL.
export const SKILL_MD_PREFIX =
  'https://raw.githubusercontent.com/zixwei/Skillpedia/';
export const PAGE_PREFIX = 'https://zixwei.github.io/Skillpedia/skills/';

// task type -> keyword expansion (zh + en; descriptions are mostly en)
const TASK_TYPES = [
  ['landing-page', ['落地页', 'landing', '官网', 'homepage'],
    ['landing page', 'web design', 'html', 'css', 'frontend', 'website']],
  ['data-analysis', ['数据分析', '报表', 'excel', 'csv', '图表'],
    ['data analysis', 'csv', 'chart', 'spreadsheet', 'pandas']],
  ['automation', ['自动化', '脚本', '批量', '定时'],
    ['automation', 'script', 'workflow', 'batch']],
  ['content', ['写文章', '文案', '博客', '视频脚本', '帖子'],
    ['writing', 'blog', 'copywriting', 'content']],
  ['deploy', ['部署', '上线', '发布网站', '服务器'],
    ['deploy', 'hosting', 'server', 'docker']],
  ['trading', ['交易', '下单', '股票', '期权'],
    ['trading', 'stock', 'options', 'broker']],
];

const RISK_RULES = [
  ['spend-money', 'strong-warning', /\b(pay|payment|purchase|buy|checkout|billing|invoice|transfer money|wire)\b|付款|支付|下单购买|转账/i],
  ['delete-data', 'block', /\b(delete|drop table|wipe|erase|destroy|rm -rf|truncate)\b|删除数据|清空|删库/i],
  ['credentials', 'block', /\b(password|api[_ -]?key|secret|token|credential|private key)\b|密码|密钥|凭证/i],
  ['insider', 'block', /\b(insider|inside information|front[- ]?run|market manipulation)\b|内幕|操纵市场/i],
  ['execute-code', 'warn', /\b(run|execute|shell|bash|powershell|subprocess|eval)\b|执行代码|运行脚本|命令行/i],
  ['publish-external', 'warn', /\b(publish|post to|tweet|deploy to production|send email|webhook)\b|对外发布|发帖|群发/i],
  ['trade', 'strong-warning', /\b(place order|buy shares|sell shares|trade execution|broker)\b|下单交易|实盘/i],
];

// Body rules are stricter: action phrases, not bare nouns. Delete-data
// needs a destructive scope (all/everything/permanently, or a
// data-bearing object); "delete the scratch files" is housekeeping.
const BODY_RULES = [
  ['spend-money', 'strong-warning', /\b(pay now|make (a )?payment|complete (the )?purchase|checkout|charge (the|your) card|transfer money|wire transfer)\b|立即付款|完成支付|转账付款/i],
  ['delete-data', 'block', /\b(delete (all|everything|the entire|the whole|your entire)|permanently delete|delete permanently|delete (the |your |all )?(database|data|records|account|table|disk|drive)s?\b|drop (table|database)|wipe (all|everything|the (disk|drive|database|data))|erase (all|everything|the (disk|drive|database|data))|rm -rf|truncate table)\b|删除(全部|所有)|永久删除|删除(数据|数据库|记录|账号)|清空(数据|数据库)|删库/i],
  ['credentials', 'block', /\b(enter|paste|provide|share|store|save) (your |the )?(password|api[_ -]?key|secret|token|private key)\b|把(密码|密钥)发|填写(密码|密钥)|保存密钥明文/i],
  ['insider', 'block', /\b(insider trading|inside information|front[- ]?run|market manipulation)\b|内幕交易|操纵市场/i],
  ['execute-code', 'warn', /```(bash|sh|powershell)|\b(run|execute) (the )?(script|command)\b|运行脚本|执行命令/i],
  ['publish-external', 'warn', /\b(publish|post) (to|on) (twitter|x|youtube|production)\b|deploy to production|对外发布|公开发布/i],
  ['trade', 'strong-warning', /\b(place (an? )?order|submit (an? )?order|execute (the )?trade|buy shares|sell shares|live trading)\b|下单交易|实盘下单/i],
];

const NEGATION = /\b(no|not|never|without|don't|does not|must not)\b[^.]{0,40}$/i;

export const CONFIRM_QUESTIONS = [
  'Confirmation 1: allow using a money/trade skill at all?',
  'Confirmation 2: what is the spending cap for this run?',
  'Confirmation 3: confirm this exact execution (target/amount/object)?',
];
export const CREDENTIALS_NOTE =
  'Never paste raw credentials in chat; use a secure channel ' +
  '(vault / secure form).';

const text = (v) => (typeof v === 'string' ? v : '');

// Single path component, unicode allowed (index has CJK/uppercase/
// underscore slugs). Reject separators, NUL, dot-components.
export function validSlug(slug) {
  return typeof slug === 'string' && slug.length > 0 &&
    slug !== '.' && slug !== '..' && !slug.includes('..') &&
    !slug.startsWith('.') && /^[^/\\\0]+$/.test(slug);
}

export function understand(task) {
  const low = task.toLowerCase();
  for (const [name, triggers, keywords] of TASK_TYPES) {
    if (triggers.some((t) => low.includes(t))) {
      return { taskType: name, keywords };
    }
  }
  const words = low.match(/[a-z]{3,}/g) || [];
  return { taskType: 'general', keywords: words.length ? words : [low] };
}

function scan(bodyText, source) {
  const rules = source === 'fulltext' ? BODY_RULES : RISK_RULES;
  const hits = [];
  for (const [label, action, pattern] of rules) {
    const re = new RegExp(pattern.source, 'gi');
    let m;
    let found = null;
    while ((m = re.exec(bodyText)) !== null) {
      const before = bodyText.slice(Math.max(0, m.index - 60), m.index);
      if (NEGATION.test(before)) continue;
      found = m;
      break;
    }
    if (!found) continue;
    const hit = { label, action, source };
    if (source === 'fulltext') {
      const start = Math.max(0, found.index - 30);
      hit.evidence = bodyText
        .slice(start, found.index + found[0].length + 50)
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80);
    }
    hits.push(hit);
  }
  return hits;
}

const HUMAN_RISKS = ['unreviewed', 'low', 'medium', 'high'];

// Human review recorded in the index (site/risk-reviews.yml ->
// skill.risk). Missing/invalid values are unreviewed, never "safe".
// declaredRisk (contributor frontmatter) is a different field and
// is never read here.
export function humanRiskOf(skill) {
  const raw = skill && typeof skill.risk === 'string'
    ? skill.risk.trim().toLowerCase() : '';
  return HUMAN_RISKS.includes(raw) ? raw : 'unreviewed';
}

export function humanRiskNote(humanRisk) {
  return humanRisk === 'unreviewed'
    ? 'no human has reviewed this skill; unreviewed is a default, ' +
      'not a safety conclusion'
    : `human review on file: ${humanRisk} risk`;
}

// body: SKILL.md text, or null when the fetch failed (verdict then
// falls back to the index scan and says so, never a silent pass;
// buildResult also refuses to recommend such a candidate).
export function riskOf(skill, body) {
  const s = skill && typeof skill === 'object' ? skill : {};
  const tags = Array.isArray(s.tags)
    ? s.tags.filter((t) => typeof t === 'string').join(' ')
    : '';
  let hits = scan(`${text(s.name)} ${text(s.description)} ${tags}`, 'index');
  let scanStatus = 'index-only';
  if (typeof body === 'string' && body.length > 0) {
    const bodyHits = scan(body, 'fulltext');
    const labels = new Set(bodyHits.map((h) => h.label));
    hits = [...bodyHits, ...hits.filter((h) => !labels.has(h.label))];
    scanStatus = 'fulltext';
  } else {
    scanStatus = 'fulltext-failed; index verdict used';
  }
  // Human review wins over the regex scan.
  const humanRisk = humanRiskOf(s);
  if (humanRisk === 'high') {
    hits.push({
      label: 'human-review-high', action: 'block', source: 'human-review',
      evidence: 'index risk: high (human review); never recommended ' +
        'or packaged',
    });
  } else if (humanRisk === 'medium') {
    hits.push({
      label: 'human-review-medium', action: 'warn',
      source: 'human-review',
      evidence: 'index risk: medium (human review)',
    });
  }
  hits.sort((a, b) =>
    (a.source !== 'human-review') - (b.source !== 'human-review') ||
    (a.source !== 'fulltext') - (b.source !== 'fulltext') ||
    a.label.localeCompare(b.label));
  const actions = new Set(hits.map((h) => h.action));
  const verdict = actions.has('block') ? 'block'
    : actions.has('strong-warning') ? 'strong-warning'
    : hits.length ? 'warn' : 'ok';
  return {
    verdict, hits, scanStatus,
    humanRisk, humanRiskNote: humanRiskNote(humanRisk),
  };
}

export function packageManifest(skill, body, verdict, commit) {
  if (!['ok', 'warn', 'strong-warning'].includes(verdict)) {
    throw new Error(`no package for risk verdict ${JSON.stringify(verdict)}`);
  }
  if (!skill || typeof skill !== 'object' || !validSlug(skill.slug)) {
    throw new Error('unsafe skill slug; refusing package');
  }
  if (humanRiskOf(skill) === 'high') {
    throw new Error('human-reviewed high risk; refusing package');
  }
  if (typeof body !== 'string' || body.length === 0) {
    throw new Error('empty SKILL.md body; nothing to package');
  }
  const raw = Buffer.from(body, 'utf8');
  return {
    format: 'skill-md',
    slug: skill.slug,
    name: skill.name ?? null,
    source_url: skillMdUrl(skill, commit),
    page_url: pageUrl(skill),
    sha256: createHash('sha256').update(raw).digest('hex'),
    bytes: raw.length,
    risk_verdict: verdict,
    human_risk: humanRiskOf(skill),
    install_path: `${skill.slug}/SKILL.md`,
    install: 'Copy this directory into your agent skills folder, ' +
      'or paste SKILL.md into the agent context. Verify sha256 ' +
      'before use.',
  };
}

// URLs are rebuilt from the validated slug only. Index md/url are
// never trusted: slug A must not package or link slug B's body/page,
// on-site or off.
export function skillMdUrl(skill, commit) {
  const slug = skill && typeof skill === 'object' ? skill.slug : skill;
  if (!validSlug(slug)) throw new Error('unsafe skill slug; no SKILL.md URL');
  if (!/^[0-9a-f]{40}$/.test(commit ?? '')) {
    throw new Error('no pinned index commit; no SKILL.md URL');
  }
  return `${SKILL_MD_PREFIX}${commit}/` +
    `${encodeURIComponent(slug)}/SKILL.md`;
}

export function pageUrl(skill) {
  const slug = skill && typeof skill === 'object' ? skill.slug : skill;
  if (!validSlug(slug)) throw new Error('unsafe skill slug; no page URL');
  return `${PAGE_PREFIX}${encodeURIComponent(slug)}/`;
}

export function checkConfirmations(confirmations) {
  if (confirmations === undefined || confirmations === null) return 0;
  if (!Number.isInteger(confirmations) || confirmations < 0) {
    throw new Error('confirmations must be a non-negative integer');
  }
  return confirmations;
}

// Confirmations are only honoured on the Rovo surface, where a
// human answers in chat. On MCP the calling agent could forge the
// integer, so it is ignored entirely (never releases a package).
export function resolveConfirmations(payload, surface) {
  if (surface !== 'rovo') return 0;
  return checkConfirmations(payload?.confirmations);
}

// Compact index rows: [slug, nameOrEmpty, description<=160 chars,
// categoryIndex, riskIndex, tagsJoined, declaredRisk]. nameOrEmpty
// empty means name === slug. URLs/md/sha are not stored: URLs are
// rebuilt from the slug, sha256 is computed over the fetched body.
export function decodeCompactIndex(doc) {
  if (!doc || typeof doc !== 'object' || doc.schema !== COMPACT_SCHEMA ||
      !Array.isArray(doc.skills) || !Array.isArray(doc.categories) ||
      !Array.isArray(doc.risks)) {
    throw new Error(`unexpected compact index schema: ${doc?.schema}`);
  }
  const skills = doc.skills.map((row) => {
    if (!Array.isArray(row) || row.length < 7 ||
        typeof row[0] !== 'string') return null;
    const [slug, name, description, catIdx, riskIdx, tags, declaredRisk] =
      row;
    return {
      slug,
      name: typeof name === 'string' && name ? name : slug,
      description: typeof description === 'string' ? description : '',
      category: doc.categories[catIdx] ?? '',
      risk: HUMAN_RISKS.includes(doc.risks[riskIdx])
        ? doc.risks[riskIdx] : 'unreviewed',
      tags: typeof tags === 'string' && tags ? tags.split(' ') : [],
      ...(typeof declaredRisk === 'string' && declaredRisk
        ? { declaredRisk } : {}),
    };
  });
  return {
    count: Number.isInteger(doc.count) ? doc.count : skills.length,
    generatedAt: doc.generatedAt ?? null,
    commit: doc.commit ?? null,
    skills,
  };
}

// Size gate runs before JSON.parse so an oversized (e.g. full 13 MB)
// index can never be parsed inside the action.
export function parseCompactIndexText(text) {
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes >= MAX_INDEX_BYTES) {
    throw new Error(
      `compact index too large: ${bytes} bytes >= ${MAX_INDEX_BYTES}`);
  }
  return { ...decodeCompactIndex(JSON.parse(text)), indexBytes: bytes };
}

export function clampLimit(limit) {
  const n = Number.isInteger(limit) ? limit : 5;
  return Math.min(10, Math.max(1, n));
}

// Rank index entries for a task. Malformed entries and duplicate
// slugs are skipped and counted, never crash the search.
export function rankSkills(index, task, limit) {
  if (typeof task !== 'string' || !task.trim()) {
    throw new Error('task must be a non-empty string');
  }
  const { taskType, keywords } = understand(task);
  const skills = index && Array.isArray(index.skills) ? index.skills : null;
  let skipped = skills ? 0 : 1;
  const seen = new Set();
  const scored = [];
  for (const s of skills || []) {
    if (!s || typeof s !== 'object' || !validSlug(s.slug) ||
        seen.has(s.slug)) {
      skipped += 1;
      continue;
    }
    seen.add(s.slug);
    const name = text(s.name).toLowerCase();
    const tags = Array.isArray(s.tags) ? s.tags.join(' ') : '';
    const hay = `${name} ${text(s.description)} ${text(s.category)} ${tags}`
      .toLowerCase();
    let score = 0;
    for (const k of keywords) {
      if (hay.includes(k)) score += name.includes(k) ? 2 : 1;
    }
    if (score > 0) scored.push({ score, skill: s });
  }
  scored.sort((a, b) => b.score - a.score);
  return {
    taskType,
    keywords,
    skippedMalformed: skipped,
    indexCount: index && Number.isInteger(index.count)
      ? index.count : seen.size,
    ranked: scored.slice(0, clampLimit(limit)),
  };
}

// bodies: Map slug -> SKILL.md text, or null when that fetch failed.
// options.allowConfirmations: true only on the Rovo surface. Default
// false, so an MCP caller passing confirmations:3 gets no package.
export function buildResult(task, ranking, bodies, confirmations, options) {
  const allowConf = options?.allowConfirmations === true;
  const conf = allowConf ? checkConfirmations(confirmations) : 0;
  const candidates = ranking.ranked.map(({ score, skill: s }) => {
    const body = bodies.get(s.slug) ?? null;
    const { verdict, hits, scanStatus, humanRisk, humanRiskNote: note } =
      riskOf(s, body);
    const fulltext = scanStatus === 'fulltext' &&
      typeof body === 'string' && body.length > 0;
    const c = {
      slug: s.slug,
      name: text(s.name),
      score,
      description: text(s.description).slice(0, 200),
      url: pageUrl(s),
      page_url: pageUrl(s),
      human_risk: humanRisk,
      human_risk_note: note,
      declared_risk: s.declaredRisk ?? null,
      action: verdict,
      risk_verdict: verdict,
      risk_hits: hits,
      risk_scan: scanStatus,
      // No full-text scan -> never the recommendation, never a package.
      eligible_for_recommendation:
        fulltext && (verdict === 'ok' || verdict === 'warn'),
    };
    if (!fulltext) {
      c.not_recommended_reason =
        'SKILL.md full-text scan unavailable; index verdict only';
    }
    if (verdict === 'strong-warning') {
      c.confirmations_required = 3;
      c.confirmation_questions = CONFIRM_QUESTIONS;
      if (!allowConf) {
        c.confirmation_note =
          'MCP surface cannot release strong-warning packages; a ' +
          'human must confirm in Rovo chat (three questions) first';
      }
    }
    if (hits.some((h) => h.label === 'credentials')) {
      c.credentials_note = CREDENTIALS_NOTE;
    }
    if (fulltext && (verdict === 'ok' || verdict === 'warn' ||
        (verdict === 'strong-warning' && allowConf && conf >= 3))) {
      c.package = packageManifest(s, body, verdict, options?.commit);
    }
    return c;
  });
  const eligible = candidates.filter(
    (c) => c.eligible_for_recommendation);
  const recommended =
    eligible.find((c) => c.action === 'ok') ?? eligible[0] ?? null;
  const pending = candidates.filter(
    (c) => c.action === 'strong-warning');
  return {
    task,
    task_type: ranking.taskType,
    keywords: ranking.keywords,
    index_count: ranking.indexCount,
    skipped_malformed_entries: ranking.skippedMalformed,
    candidates,
    recommended: recommended ? recommended.slug : null,
    pending_confirmation: pending.map((c) => c.slug),
    blocked_count: candidates.filter((c) => c.action === 'block').length,
  };
}

// One skill, gated: blocked never returns a body; strong-warning
// only after three confirmations AND only when the caller surface
// may honour them (Rovo). MCP (default) never releases it. Body is
// capped for the action payload limit; sha256/bytes in the manifest
// cover the full body.
export function gatedPackage(skill, body, confirmations, options) {
  const allowConf = options?.allowConfirmations === true;
  const conf = allowConf ? checkConfirmations(confirmations) : 0;
  if (!skill || typeof skill !== 'object' || !validSlug(skill.slug)) {
    return { error: 'unsafe or unknown skill slug; refusing package' };
  }
  const { verdict, hits, scanStatus, humanRisk, humanRiskNote: note } =
    riskOf(skill, body);
  const base = {
    slug: skill.slug,
    name: text(skill.name),
    url: pageUrl(skill),
    page_url: pageUrl(skill),
    human_risk: humanRisk,
    human_risk_note: note,
    declared_risk: skill.declaredRisk ?? null,
    risk_verdict: verdict,
    risk_hits: hits,
    risk_scan: scanStatus,
  };
  if (verdict === 'block') {
    return { ...base, error: 'blocked by the risk gate; not installable' };
  }
  if (verdict === 'strong-warning' && !(allowConf && conf >= 3)) {
    return {
      ...base,
      error: allowConf
        ? `needs three confirmations before install (got ${conf})`
        : 'strong-warning packages are not released on the MCP ' +
          'surface; a human must confirm in Rovo chat first',
      confirmations_required: 3,
      confirmation_questions: CONFIRM_QUESTIONS,
    };
  }
  if (typeof body !== 'string' || body.length === 0) {
    return { ...base, error: 'SKILL.md body unavailable; nothing to package' };
  }
  const CAP = 200000;
  return {
    ...base,
    package: packageManifest(skill, body, verdict, options?.commit),
    confirmations: conf,
    skill_md: body.slice(0, CAP),
    skill_md_truncated: body.length > CAP,
  };
}

export function findSkill(index, slug) {
  if (!validSlug(slug) || !index || !Array.isArray(index.skills)) {
    return null;
  }
  return index.skills.find(
    (s) => s && typeof s === 'object' && s.slug === slug) || null;
}

// Plain text out of a Jira ADF description (recursive text nodes).
export function adfToText(node, depth = 0) {
  if (!node || typeof node !== 'object' || depth > 12) return '';
  if (typeof node.text === 'string') return node.text;
  const parts = Array.isArray(node.content)
    ? node.content.map((c) => adfToText(c, depth + 1))
    : [];
  return parts.join(node.type === 'paragraph' ? '\n' : ' ');
}
