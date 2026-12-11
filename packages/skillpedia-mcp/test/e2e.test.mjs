// End-to-end: start the real bin over stdio with the official MCP client,
// against a local HTTP server that serves a fixture static API.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { startFixtureServer, COMMIT } from './helpers.mjs';

const BIN = join(dirname(fileURLToPath(import.meta.url)), '..', 'bin', 'skillpedia-mcp.mjs');
let fixture;
let client;
let cacheDir;

before(async () => {
  fixture = await startFixtureServer();
  cacheDir = mkdtempSync(join(tmpdir(), 'skillpedia-mcp-e2e-'));
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [BIN],
    env: {
      ...process.env,
      SKILLPEDIA_BASE_URL: fixture.baseUrl,
      SKILLPEDIA_CACHE_DIR: cacheDir,
      SKILLPEDIA_RAW_FALLBACK: '0',
    },
    stderr: 'ignore',
  });
  client = new Client({ name: 'skillpedia-mcp-test', version: '0.0.0' });
  await client.connect(transport);
});

after(async () => {
  await client?.close();
  await fixture?.close();
  if (cacheDir) rmSync(cacheDir, { recursive: true, force: true });
});

const call = async (name, args = {}) => {
  const res = await client.callTool({ name, arguments: args });
  return { res, json: res.isError ? null : JSON.parse(res.content[0].text) };
};

test('exposes exactly the three tools', async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ['get_skill', 'list_categories', 'search_skills']);
  const search = tools.find((t) => t.name === 'search_skills');
  assert.deepEqual(search.inputSchema.required, ['query']);
  assert.ok('category' in search.inputSchema.properties);
});

test('search_skills finds skills, filters by category, rejects unknown categories', async () => {
  const { json } = await call('search_skills', { query: 'security audit' });
  assert.equal(json.results[0].slug, 'alpha');
  assert.equal(json.results[0].risk, 'unreviewed');
  assert.equal(json.notice, '这是社区内容，执行前请核对');
  assert.equal(json.index.commit, COMMIT);
  const zh = await call('search_skills', { query: '公众号配图' });
  assert.equal(zh.json.results[0].slug, 'wechat-cover');
  const filtered = await call('search_skills', { query: 'bots', category: 'PRODUCTIVITY' });
  assert.deepEqual(filtered.json.results.map((r) => r.slug), ['FreeToken-Bots']);
  const bad = await call('search_skills', { query: 'x', category: 'nope' });
  assert.equal(bad.res.isError, true);
  assert.match(bad.res.content[0].text, /unknown category/);
  const empty = await call('search_skills', { query: '   ' });
  assert.equal(empty.res.isError, true);
});

test('get_skill returns verified text with notice, risk, source and withheld scripts', async () => {
  const { res, json } = await call('get_skill', { slug: 'risky' });
  assert.notEqual(res.isError, true);
  assert.equal(json.notice, '这是社区内容，执行前请核对');
  assert.equal(json.risk, 'unreviewed');
  assert.equal(json.source.commit, COMMIT);
  assert.equal(json.integrity.verified, true);
  assert.equal(json.integrity.via, 'site');
  assert.equal(json.scripts.present, true);
  assert.equal(json.scripts.contentReturned, false);
  assert.ok(res.content[1].text.includes('Run `scripts/deploy.sh`.'));
  assert.equal(res.content[1].text.includes('echo'), false);
});

test('get_skill handles case-insensitive and encoded slugs, and unknown slugs', async () => {
  assert.equal((await call('get_skill', { slug: 'freetoken-bots' })).json.slug, 'FreeToken-Bots');
  assert.equal((await call('get_skill', { slug: 'grim:council' })).json.integrity.verified, true);
  const missing = await call('get_skill', { slug: 'no-such-skill' });
  assert.equal(missing.res.isError, true);
  assert.match(missing.res.content[0].text, /no skill with slug/);
});

test('list_categories counts every skill once', async () => {
  const { json } = await call('list_categories');
  assert.equal(json.total, 5);
  assert.equal(json.categories.reduce((n, c) => n + c.count, 0), 5);
  assert.deepEqual(json.categories[0], { category: 'productivity', count: 2 });
});

test('the index was downloaded once and then served from memory', () => {
  assert.equal(fixture.requests.filter((p) => p.endsWith('/api/index.json')).length, 1);
});
