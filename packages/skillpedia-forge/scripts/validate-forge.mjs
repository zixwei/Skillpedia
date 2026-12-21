// Strongest offline Forge validation available without an Atlassian
// site: parse manifest.yml as YAML and assert the module structure
// Forge expects, cross-check action->function->handler exports in
// src/index.js, and assert the safety invariants (MCP tools have no
// confirmations input, egress allowlist, read-only Jira scope).
// Real `forge deploy` / install / Rovo / MCP smoke needs a site and
// stays UNKNOWN; this script says so instead of implying coverage.
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };

const manifest = yaml.load(
  await readFile(join(ROOT, 'manifest.yml'), 'utf8'));
const pkg = JSON.parse(
  await readFile(join(ROOT, 'package.json'), 'utf8'));
const indexSrc = await readFile(join(ROOT, 'src', 'index.js'), 'utf8');

check(manifest && typeof manifest === 'object', 'manifest is a mapping');
const modules = manifest?.modules ?? {};
const agents = modules['rovo:agent'] ?? [];
const mcps = modules['rovo:mcp'] ?? [];
const actions = modules.action ?? [];
const functions = modules.function ?? [];
check(agents.length === 1, 'exactly one rovo:agent');
check(mcps.length === 1, 'exactly one rovo:mcp');
check(actions.length >= 6, 'at least 6 actions (MCP + Rovo variants)');
check(functions.length === actions.length,
  'one function per action');

const actionByKey = new Map(actions.map((a) => [a.key, a]));
const fnByKey = new Map(functions.map((f) => [f.key, f]));
for (const a of actions) {
  check(typeof a.key === 'string' && a.key, 'action has key');
  check(typeof a.name === 'string' && a.name, `${a.key}: name`);
  check(typeof a.description === 'string' && a.description.trim(),
    `${a.key}: description`);
  check(['GET', 'POST', 'PUT', 'DELETE'].includes(a.actionVerb),
    `${a.key}: actionVerb`);
  check(a.inputs && typeof a.inputs === 'object',
    `${a.key}: inputs mapping`);
  for (const [name, input] of Object.entries(a.inputs ?? {})) {
    check(typeof input.title === 'string', `${a.key}.${name}: title`);
    check(['string', 'integer', 'number', 'boolean'].includes(input.type),
      `${a.key}.${name}: type`);
  }
  const fn = fnByKey.get(a.function);
  check(Boolean(fn), `${a.key}: function ${a.function} declared`);
  if (fn) {
    check(/^index\.[A-Za-z_$][\w$]*$/.test(fn.handler),
      `${a.key}: handler ${fn.handler}`);
    const exported = fn.handler.slice('index.'.length);
    check(new RegExp(`export async function ${exported}\\b`)
      .test(indexSrc), `${a.key}: src/index.js exports ${exported}`);
  }
}

// MCP surface: tools exist as actions and take NO confirmations.
const mcpTools = mcps[0]?.tools ?? [];
check(mcpTools.length === 3, 'rovo:mcp exposes 3 tools');
for (const tool of mcpTools) {
  const a = actionByKey.get(tool);
  check(Boolean(a), `mcp tool ${tool} is a declared action`);
  check(a && !('confirmations' in (a.inputs ?? {})),
    `mcp tool ${tool} must not accept confirmations`);
  check(!tool.endsWith('-rovo'), `mcp tool ${tool} is not a Rovo variant`);
}
// Rovo surface: agent actions are the *-rovo variants, with
// confirmations only where a package can be released.
const agentActions = agents[0]?.actions ?? [];
check(agentActions.length === 3, 'rovo:agent lists 3 actions');
for (const key of agentActions) {
  check(key.endsWith('-rovo'), `agent action ${key} is a Rovo variant`);
  check(actionByKey.has(key), `agent action ${key} declared`);
  check(!mcpTools.includes(key), `agent action ${key} not on MCP`);
}
check(Boolean(agents[0]?.prompt?.includes('three')),
  'agent prompt covers the three confirmations');
check((agents[0]?.conversationStarters ?? []).length >= 1,
  'agent has conversation starters');

check(JSON.stringify(manifest?.permissions?.scopes) ===
  JSON.stringify(['read:jira-work']),
  'only scope is read:jira-work');
check(JSON.stringify(
  manifest?.permissions?.external?.fetch?.backend) ===
  JSON.stringify(['https://zixwei.github.io',
    'https://raw.githubusercontent.com']),
  'egress allowlist is github.io index + raw SKILL.md bodies');
check(manifest?.app?.runtime?.name?.startsWith('nodejs'),
  'app runtime is nodejs');
check(pkg.license === 'UNLICENSED',
  'package.json license is UNLICENSED (root LICENSE is proprietary)');
check(pkg.private === true, 'package.json private');
check(Boolean(pkg.dependencies?.['@forge/api']),
  '@forge/api dependency declared');

if (errors.length) {
  console.error('validate-forge: FAIL');
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}
console.log(
  `validate-forge: PASS (${actions.length} actions, ` +
  `${mcpTools.length} MCP tools without confirmations, ` +
  `${agentActions.length} Rovo actions)`);
console.log(
  'validate-forge: UNKNOWN real forge deploy/install, Rovo ' +
  'conversation, MCP endpoint (needs an Atlassian site)');
