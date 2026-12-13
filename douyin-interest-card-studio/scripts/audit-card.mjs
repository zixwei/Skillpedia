#!/usr/bin/env node
/**
 * douyin-interest-card-studio — 15-Point Automated Tech-Lead Audit Script
 *
 * Usage:
 *   node scripts/audit-card.mjs /path/to/card-project
 *   node scripts/audit-card.mjs /path/to/card1 /path/to/card2
 *   node scripts/audit-card.mjs --audio-game /path/to/pitch-master
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const args = process.argv.slice(2);
const forceAudioGame = args.includes('--audio-game');
const targets = args.filter((a) => !a.startsWith('--'));

if (targets.length === 0) {
  console.error('Usage: node scripts/audit-card.mjs [--audio-game] <card-dir> [card-dir2 ...]');
  process.exit(1);
}

function walk(dir, exts = null, ignore = new Set(['node_modules', 'dist', 'dist-web', '.git', '.tmp', 'upload-assets', 'scripts'])) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignore.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full, exts, ignore));
    } else if (!exts || exts.some((e) => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

function read(p) {
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
}

function auditCard(dir) {
  const absDir = path.resolve(dir);
  const name = path.basename(absDir);
  const isAudioGame = forceAudioGame || /pitch|ear|music|sound|audio/i.test(name);
  const results = [];
  const check = (label, ok, detail = '') => results.push({ label, ok, detail });

  // 1. MySQL idempotent DDL + index
  const sqlFiles = walk(path.join(absDir, 'server/sql'), ['.sql']);
  const sqlAll = sqlFiles.map(read).join('\n');
  const hasIdempotentDDL = /CREATE TABLE IF NOT EXISTS/i.test(sqlAll);
  const hasIndex = /\b(INDEX|KEY)\b/i.test(sqlAll);
  check('MySQL idempotent DDL + index', sqlFiles.length > 0 && hasIdempotentDDL && hasIndex, sqlFiles.map((f) => path.basename(f)).join(', '));

  // 2. No MySQL LIMIT ? placeholder bug (breaks Douyin MySQL proxy prepared statements)
  const serverTs = walk(path.join(absDir, 'server/src'), ['.ts']);
  const limitParamHits = [];
  for (const f of serverTs) {
    if (/\bLIMIT\s+\?(?!\s*\w)/.test(read(f))) limitParamHits.push(path.relative(absDir, f));
  }
  check('No MySQL LIMIT ? placeholder bug', limitParamHits.length === 0, limitParamHits.join(', '));

  // 3. Backend routes (dy_card/data, summary, leaderboard, submit)
  const serverAll = serverTs.map(read).join('\n');
  const hasDyCard = /dy_card/.test(serverAll) && /@All\(['"]?(dy_card\/)?data['"]?\)|\/api\/dy_card\/data/.test(serverAll);
  const hasSummary = /@Get\(['"]summary['"]\)|\/summary/.test(serverAll);
  const hasLeaderboard = /@Get\(['"]leaderboard['"]\)|\/leaderboard/.test(serverAll);
  const hasSubmit = /@Post\(['"]submit['"]\)|\/submit/.test(serverAll);
  check('Backend routes (dy_card/summary/leaderboard/submit)', hasDyCard && hasSummary && hasLeaderboard && hasSubmit,
    `dy_card=${hasDyCard}, summary=${hasSummary}, leaderboard=${hasLeaderboard}, submit=${hasSubmit}`);

  // 4. OpenCard Lynx CSS (no 1-value flex:1;, 12px root radius)
  const ocCssFiles = walk(path.join(absDir, 'opencard/src'), ['.scss', '.css']);
  const flex1Hits = [];
  let hasBorderRadius12 = false;
  for (const f of ocCssFiles) {
    const c = read(f);
    if (/flex\s*:\s*1\s*;/.test(c)) flex1Hits.push(path.relative(absDir, f));
    if (/\.widget-root[\s\S]*?border-radius\s*:\s*12px/.test(c)) hasBorderRadius12 = true;
  }
  check('OpenCard Lynx CSS (no flex:1;, 12px root radius)', flex1Hits.length === 0 && hasBorderRadius12,
    `flex1Hits=[${flex1Hits.join(',')}], radius12=${hasBorderRadius12}`);

  // 5. OpenCard unique FMP flag & no nested .widget-body
  const ocTsxFiles = walk(path.join(absDir, 'opencard/src'), ['.tsx']);
  const ocTsxAll = ocTsxFiles.map(read).join('\n');
  const fmpMatches = ocTsxAll.match(/__lynx_timing_actual_fmp/g) || [];
  const widgetBodyMatches = ocTsxAll.match(/className=["'][^"']*widget-body[^"']*["']/g) || [];
  check('OpenCard FMP flag (==1) & no nested widget-body', fmpMatches.length === 1 && widgetBodyMatches.length <= 1,
    `fmpCount=${fmpMatches.length}, widgetBodyCount=${widgetBodyMatches.length}`);

  // 6. Multi-page routes & white navBarTextStyle
  const appConfig = read(path.join(absDir, 'src/app.config.ts'));
  const hasTwoRoutes = appConfig.includes('pages/index/index') && appConfig.includes('pages/play/index');
  const indexConfig = read(path.join(absDir, 'src/pages/index/index.config.ts'));
  const playConfig = read(path.join(absDir, 'src/pages/play/index.config.ts'));
  const hasNavStyle = /navigationBarTextStyle\s*:\s*['"](white|black)['"]/.test(indexConfig)
    && /navigationBarTextStyle\s*:\s*['"](white|black)['"]/.test(playConfig);
  check('Multi-page routes & navBarTextStyle configured', hasTwoRoutes && hasNavStyle,
    `routes=${hasTwoRoutes}, navStyle=${hasNavStyle}`);

  // 7. Lobby double refresh (useEffect + useDidShow)
  const indexTsx = read(path.join(absDir, 'src/pages/index/index.tsx'));
  const hasDoubleRefresh = /useEffect\s*\(/.test(indexTsx) && /useDidShow\s*\(/.test(indexTsx);
  check('Lobby useEffect + useDidShow double refresh', hasDoubleRefresh);

  // 8. Play page anti-squeeze header + SFX toggle + Lore card
  const playTsx = read(path.join(absDir, 'src/pages/play/index.tsx'));
  const hasAntiSqueeze = /min-w-0/.test(playTsx) && /flex-1/.test(playTsx) && /shrink-0/.test(playTsx) && /whitespace-nowrap/.test(playTsx);
  const hasSfxToggle = /音效|静音/.test(playTsx);
  const hasLore = /典故|口诀|乐理|出处|小知识|非遗|阵法|原理|历史|谱/.test(playTsx);
  check('Play page anti-squeeze + SFX toggle + Lore card', hasAntiSqueeze && hasSfxToggle && hasLore,
    `antiSqueeze=${hasAntiSqueeze}, sfxToggle=${hasSfxToggle}, lore=${hasLore}`);

  // 9. Zero arbitrary text-[Npx] & zero raw Taro Input in pages
  const pageFiles = walk(path.join(absDir, 'src/pages'), ['.tsx', '.ts']);
  const arbFontHits = [];
  const rawInputHits = [];
  for (const f of pageFiles) {
    const c = read(f);
    if (/text-\[\d+px\]/.test(c)) arbFontHits.push(path.relative(absDir, f));
    if (/import\s*\{[^}]*\bInput\b[^}]*\}\s*from\s*['"]@tarojs\/components['"]/.test(c)) rawInputHits.push(path.relative(absDir, f));
  }
  check('Zero arbitrary text-[Npx] & zero raw Taro Input', arbFontHits.length === 0 && rawInputHits.length === 0,
    `arbFont=[${arbFontHits.join(',')}], rawInput=[${rawInputHits.join(',')}]`);

  // 10. No duplicate "返回大厅" button in play page
  const hasBackInPlay = /返回大厅/.test(playTsx);
  check('No duplicate "返回大厅" button in play page', !hasBackInPlay, hasBackInPlay ? 'Found "返回大厅" in play/index.tsx' : '');

  // 11. No base64 audio data URI passed to InnerAudioContext
  const audioFiles = walk(path.join(absDir, 'src'), ['.ts', '.tsx']).concat(walk(path.join(absDir, 'opencard/src'), ['.ts', '.tsx']));
  const base64AudioHits = [];
  for (const f of audioFiles) {
    if (/data:audio\/(mpeg|mp3|wav);base64,/i.test(read(f))) base64AudioHits.push(path.relative(absDir, f));
  }
  check('No base64 audio data URI (InnerAudioContext rule)', base64AudioHits.length === 0, base64AudioHits.join(', '));

  // 12. feed/feed-card.json valid & BgmConfig compliant
  let feedOk = false;
  let feedDetail = '';
  try {
    const feed = JSON.parse(read(path.join(absDir, 'feed/feed-card.json')));
    const btn = feed.Button || feed.button || '';
    const bgm = feed.BgmConfig || {};
    const pageUrl = feed.PageURL || (Array.isArray(feed.ContentInfoList) && feed.ContentInfoList[0]?.PageURL) || '';
    const bgmOk = isAudioGame
      ? (bgm.auto_play === false && bgm.landing_behavior === 'pause')
      : (bgm.auto_play === true && bgm.landing_behavior === 'continue' && bgm.bgm_ducking_volume === 0.2);
    feedOk = btn.length > 0 && btn.length <= 6 && pageUrl.length > 0 && bgmOk;
    feedDetail = `Button="${btn}"(${btn.length}), bgmAuto=${bgm.auto_play}, bgmLanding=${bgm.landing_behavior}, duck=${bgm.bgm_ducking_volume}`;
  } catch (e) {
    feedDetail = e.message;
  }
  check('feed/feed-card.json valid & BgmConfig compliant', feedOk, feedDetail);

  // 13. basic-info.json valid (supports flat or MicroAppInfo schema)
  let basicOk = false;
  let basicDetail = '';
  try {
    const basic = JSON.parse(read(path.join(absDir, 'basic-info.json')));
    const info = basic.MicroAppInfo || basic;
    const rawAliases = info.searchAlias || [];
    const rawTags = info.searchTag || [];
    const aliases = typeof rawAliases === 'string' ? JSON.parse(rawAliases) : rawAliases;
    const tags = typeof rawTags === 'string' ? JSON.parse(rawTags) : rawTags;
    const aliasValid = Array.isArray(aliases) && aliases.length === 5 && aliases.every((a) => /^[\u4e00-\u9fa5]{2,6}$/.test(a));
    const tagValid = Array.isArray(tags) && tags.length === 5;
    basicOk = Boolean(info.appName && info.summary && aliasValid && tagValid);
    basicDetail = `appName="${info.appName}", aliases=${aliases.length}(valid=${aliasValid}), tags=${tags.length}`;
  } catch (e) {
    basicDetail = e.message;
  }
  check('basic-info.json valid (5 CN aliases + 5 tags)', basicOk, basicDetail);

  // 14. Card's own scripts/self-audit.mjs PASS (if present)
  const selfAuditPath = path.join(absDir, 'scripts/self-audit.mjs');
  if (fs.existsSync(selfAuditPath)) {
    try {
      const out = execSync(`node --no-warnings "${selfAuditPath}"`, { cwd: absDir, encoding: 'utf8', timeout: 20000 });
      check('Card scripts/self-audit.mjs PASS', true, (out.trim().split('\n').pop() || 'PASS').slice(0, 100));
    } catch (e) {
      check('Card scripts/self-audit.mjs PASS', false, (e.stdout || e.stderr || e.message).trim().split('\n').slice(-2).join(' | '));
    }
  } else {
    check('Card scripts/self-audit.mjs present', true, 'Skipped (no card-level self-audit.mjs)');
  }

  // 15. Workspace hygiene (no stray .png/.tmp/.log/DESIGN.md in project root)
  const rootEntries = fs.readdirSync(absDir);
  const stray = rootEntries.filter((n) => /\.(png|tmp|log)$/i.test(n) || n === 'DESIGN.md');
  check('Workspace hygiene (no stray root artifacts)', stray.length === 0, stray.length ? `Found: ${stray.join(', ')}` : 'Clean');

  return { name, results };
}

let anyFailed = false;
for (const t of targets) {
  const { name, results } = auditCard(t);
  const passed = results.filter((r) => r.ok).length;
  if (passed < results.length) anyFailed = true;
  console.log(`\n==================== ${name} (${passed}/${results.length}) ====================`);
  for (const r of results) {
    console.log(`${r.ok ? '✅' : '❌'} ${r.label}${r.detail ? ` — ${r.detail}` : ''}`);
  }
}

process.exit(anyFailed ? 1 : 0);
