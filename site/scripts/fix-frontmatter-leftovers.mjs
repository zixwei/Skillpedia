// Manual fixes for the 10 frontmatter leftovers the bulk fixer could not
// handle. Each fix is verified by re-parsing with js-yaml before writing.
// Usage: node scripts/fix-frontmatter-leftovers.mjs [--write]
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import yaml from 'js-yaml';

const REPO_ROOT = new URL('../..', import.meta.url).pathname;
const WRITE = process.argv.includes('--write');

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

function parseBlock(block) {
  const data = yaml.load(block);
  if (typeof data !== 'object' || data === null) throw new Error('not a mapping');
  return data;
}

async function fixFile(dir, fn) {
  const file = join(REPO_ROOT, dir, 'SKILL.md');
  const content = await readFile(file, 'utf8');
  const out = fn(content);
  if (out === null) return { dir, status: 'no-change' };
  // Verify: the new frontmatter block must parse.
  const m = out.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return { dir, status: 'FAIL: no frontmatter block after fix' };
  try {
    parseBlock(m[1]);
  } catch (err) {
    return { dir, status: `FAIL: still unparseable: ${err.message.split('\n')[0]}` };
  }
  if (WRITE) await writeFile(file, out, 'utf8');
  return { dir, status: WRITE ? 'fixed' : 'would-fix' };
}

const results = [];

// 1. codexqa-testcase-generator: fold the indented continuation line
//    ("Former skill name: ...") into a quoted description.
results.push(await fixFile('codexqa-testcase-generator', (content) => {
  const lines = content.split('\n');
  // lines[0] = '---', lines[1] = 'name: ...', lines[2] = 'description: ...',
  // lines[3] = '  Former skill name: testcase-generation.'
  if (!/^description:\s/.test(lines[2])) return null;
  if (lines[3].trim() !== 'Former skill name: testcase-generation.') return null;
  const value = lines[2].replace(/^description:\s*/, '');
  lines[2] = `description: "${esc(value)} Former skill name: testcase-generation."`;
  lines.splice(3, 1);
  return lines.join('\n');
}));

// 2. Four files with a leading HTML provenance comment before the
//    frontmatter: move the comment to just after the closing ---.
for (const dir of ['deploy-pipecat-cloud', 'gmaps-scraper', 'init-pipecat', 'pipecat-talk']) {
  results.push(await fixFile(dir, (content) => {
    const m = content.match(/^(<!--[\s\S]*?-->)\n\n(---\r?\n[\s\S]*?\r?\n---\n)/);
    if (!m) return null;
    return content.replace(m[0], `${m[2]}\n${m[1]}\n\n`);
  }));
}

// 3. mobile / osint: delete the duplicated `subdomain:` line (2nd occurrence).
for (const [dir, key] of [['mobile', 'mobile'], ['osint', 'osint']]) {
  results.push(await fixFile(dir, (content) => {
    const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!m) return null;
    const lines = m[1].split('\n');
    const idx = [];
    lines.forEach((l, i) => { if (l.trim() === `subdomain: ${key}`) idx.push(i); });
    if (idx.length !== 2) return null;
    lines.splice(idx[1], 1);
    return content.replace(m[0], `---\n${lines.join('\n')}\n---`);
  }));
}

// 4. Three roblox files: quote the single offending sources list item.
//    The offending line is identified by its line number inside the
//    frontmatter block (1-based): character-design 12, design-and-launch 53,
//    feel-audio-vfx 29.
for (const [dir, n] of [['roblox-character-design', 12], ['roblox-design-and-launch', 53], ['roblox-feel-audio-vfx', 29]]) {
  results.push(await fixFile(dir, (content) => {
    const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!m) return null;
    const lines = m[1].split('\n');
    const line = lines[n - 1];
    const lm = line.match(/^(\s*- )(.*)$/);
    if (!lm) return null;
    lines[n - 1] = `${lm[1]}"${esc(lm[2])}"`;
    return content.replace(m[0], `---\n${lines.join('\n')}\n---`);
  }));
}

console.log(JSON.stringify(results, null, 1));
