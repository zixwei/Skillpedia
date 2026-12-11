// Fix broken SKILL.md frontmatter in place.
// The dominant defect (497 of 506): an unquoted `description:` value on
// line 2 containing ": " which makes js-yaml reject the block.
// Fix: double-quote the description value (escaping \ and ").
// Everything else is reported, not touched.
// Usage: node scripts/fix-frontmatter.mjs [--write]
// Without --write it only reports what it would do.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import yaml from 'js-yaml';

const REPO_ROOT = new URL('../..', import.meta.url).pathname;
const WRITE = process.argv.includes('--write');

const entries = await readdir(REPO_ROOT, { withFileTypes: true });
const skillDirs = entries
  .filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'site' && e.name !== 'node_modules' && e.name !== '_lib' && e.name !== 'docs')
  .map((e) => e.name);

let wouldFix = 0;
let fixed = 0;
let leftovers = [];
let alreadyOk = 0;

for (const dir of skillDirs) {
  const file = join(REPO_ROOT, dir, 'SKILL.md');
  let content;
  try {
    content = await readFile(file, 'utf8');
  } catch {
    continue;
  }
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    leftovers.push(`${dir}: no frontmatter block`);
    continue;
  }
  let data;
  try {
    data = yaml.load(match[1]);
    if (typeof data !== 'object' || data === null) throw new Error('not a mapping');
    alreadyOk++;
    continue;
  } catch (err) {
    // Only auto-fix: error on line 2 and line 2 is a description entry.
    const lines = match[1].split('\n');
    const line2 = lines[1] ?? '';
    const isLine2 = /\(2:\d+\)/.test(err.message) && /^description:\s/.test(line2);
    if (!isLine2) {
      leftovers.push(`${dir}: ${err.message.split('\n')[0].slice(0, 100)}`);
      continue;
    }
    const value = line2.replace(/^description:\s*/, '');
    // Do not touch values that are already quoted or are YAML structures.
    if (/^["'\[{]/.test(value.trim())) {
      leftovers.push(`${dir}: line2 description already quoted/structured, not touched`);
      continue;
    }
    const escaped = value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    lines[1] = `description: "${escaped}"`;
    const newBlock = lines.join('\n');
    // Verify the fixed block parses.
    try {
      const check = yaml.load(newBlock);
      if (typeof check !== 'object' || check === null) throw new Error('not a mapping');
    } catch (err2) {
      leftovers.push(`${dir}: fix did not parse: ${err2.message.split('\n')[0].slice(0, 100)}`);
      continue;
    }
    wouldFix++;
    if (WRITE) {
      const newContent = content.replace(match[0], `---\n${newBlock}\n---`);
      await writeFile(file, newContent, 'utf8');
      fixed++;
    }
  }
}

console.log(JSON.stringify({
  alreadyOk, wouldFix, fixed, leftoverCount: leftovers.length, leftovers,
}, null, 1));
