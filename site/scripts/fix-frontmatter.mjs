// Fix broken SKILL.md frontmatter in place.
// The dominant defect: an unquoted top-level plain scalar (usually
// `description:`, sometimes `compatibility:`) whose value contains ": ",
// which makes js-yaml reject the whole block and blocks Deploy via the
// audit gate. Fix: double-quote that value (escaping \ and "), then
// re-parse to verify. Anything else is reported as a leftover, untouched.
// The audit gate itself is NOT relaxed: a file this script cannot fix
// still fails audit and must be fixed by hand.
// Usage: node scripts/fix-frontmatter.mjs [--write]
// Without --write it only reports what it would do.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import yaml from 'js-yaml';

const MAX_QUOTE_ROUNDS = 8;
// Top-level `key: value` where value is a plain scalar containing ": "
// (or ending in ":"). A valid plain scalar cannot contain ": ", so in a
// block that already failed to parse such a line is the defect. Values
// that are already quoted or YAML structures are never touched.
const CANDIDATE = /^([A-Za-z0-9_-]+):[ \t]+(?![\"'\[{>|*&!#])(\S.*)$/;

function parseMapping(block) {
  const data = yaml.load(block);
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new Error('frontmatter is not a mapping');
  }
  return data;
}

// Pure helper (unit-tested): returns one of
//   { status: 'ok' }                        already parses
//   { status: 'fixed', content, quotedKeys } repaired, verified by re-parse
//   { status: 'leftover', reason }          not auto-fixable, untouched
export function fixFrontmatterContent(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { status: 'leftover', reason: 'no frontmatter block' };
  try {
    parseMapping(match[1]);
    return { status: 'ok' };
  } catch {
    // fall through to repair
  }
  const lines = match[1].split('\n').map((l) => l.replace(/\r$/, ''));
  const quotedKeys = [];
  for (let round = 0; round < MAX_QUOTE_ROUNDS; round++) {
    const idx = lines.findIndex((line) => {
      const m = line.match(CANDIDATE);
      return m && (m[2].includes(': ') || m[2].endsWith(':'));
    });
    if (idx === -1) break;
    const [, key, value] = lines[idx].match(CANDIDATE);
    const escaped = value.trimEnd().replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    lines[idx] = `${key}: "${escaped}"`;
    quotedKeys.push(key);
    try {
      parseMapping(lines.join('\n'));
      const newContent = content.replace(match[0], `---\n${lines.join('\n')}\n---`);
      return { status: 'fixed', content: newContent, quotedKeys };
    } catch {
      // keep quoting further candidate lines
    }
  }
  let reason = 'unparseable, no quotable plain-scalar line';
  try {
    parseMapping(lines.join('\n'));
  } catch (err) {
    reason = err.message.split('\n')[0].slice(0, 120);
  }
  return { status: 'leftover', reason };
}

async function main() {
  const repoRoot = new URL('../..', import.meta.url).pathname;
  const write = process.argv.includes('--write');
  const entries = await readdir(repoRoot, { withFileTypes: true });
  const skillDirs = entries
    .filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'site' && e.name !== 'node_modules' && e.name !== '_lib' && e.name !== 'docs')
    .map((e) => e.name);

  let wouldFix = 0;
  let fixed = 0;
  let alreadyOk = 0;
  const leftovers = [];
  const fixedFiles = [];

  for (const dir of skillDirs) {
    const file = join(repoRoot, dir, 'SKILL.md');
    let content;
    try {
      content = await readFile(file, 'utf8');
    } catch {
      continue;
    }
    const result = fixFrontmatterContent(content);
    if (result.status === 'ok') {
      alreadyOk++;
    } else if (result.status === 'fixed') {
      wouldFix++;
      fixedFiles.push(`${dir}/SKILL.md (${result.quotedKeys.join(', ')})`);
      if (write) {
        await writeFile(file, result.content, 'utf8');
        fixed++;
      }
    } else {
      leftovers.push(`${dir}: ${result.reason}`);
    }
  }

  console.log(JSON.stringify({
    alreadyOk, wouldFix, fixed, fixedFiles, leftoverCount: leftovers.length, leftovers,
  }, null, 1));
  // Non-zero when something remains unparseable, so automation can alert
  // instead of silently opening a partial fix PR.
  if (leftovers.length > 0) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
