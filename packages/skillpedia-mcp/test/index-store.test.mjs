import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, existsSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { IndexStore, validateIndex } from '../src/index-store.mjs';
import { makeFixture, mockFetch } from './helpers.mjs';

const BASE = 'https://example.test/Skillpedia/';
const INDEX_URL = `${BASE}api/index.json`;
const { files } = makeFixture(BASE);
const HOUR = 3600 * 1000;

function setup({ ttlHours = 24, offline = false } = {}) {
  const cacheDir = mkdtempSync(join(tmpdir(), 'skillpedia-mcp-cache-'));
  const config = { baseUrl: BASE, indexUrl: INDEX_URL, cacheDir, ttlMs: ttlHours * HOUR, offline, timeoutMs: 5000 };
  return { config, cacheDir, done: () => rmSync(cacheDir, { recursive: true, force: true }) };
}
const okIndex = () => new Response(files.get('api/index.json'), { status: 200, headers: { etag: '"v1"' } });

test('downloads once, writes the cache, then serves from cache within the TTL', async () => {
  const { config, cacheDir, done } = setup();
  try {
    let now = 1_000_000;
    const f = mockFetch({ [INDEX_URL]: okIndex });
    const a = new IndexStore({ config, fetchImpl: f, now: () => now });
    const first = await a.get();
    assert.equal(first.source, 'network');
    assert.equal(first.doc.skills.length, 5);
    assert.ok(existsSync(join(cacheDir, 'index.json')));
    const [x, y] = await Promise.all([a.get(), a.get()]);
    assert.equal(x, y);
    assert.equal(f.calls.length, 1);
    // a new process (new store) within the TTL reads the disk cache, no network
    now += HOUR;
    const b = new IndexStore({ config, fetchImpl: f, now: () => now });
    assert.equal((await b.get()).source, 'cache');
    assert.equal(f.calls.length, 1);
  } finally {
    done();
  }
});

test('revalidates with ETag after the TTL (304)', async () => {
  const { config, done } = setup({ ttlHours: 1 });
  try {
    let now = 1_000_000;
    let calls = 0;
    const f = mockFetch({
      [INDEX_URL]: (init) => {
        calls++;
        if (calls === 1) return okIndex();
        assert.equal(init.headers['if-none-match'], '"v1"');
        return new Response(null, { status: 304 });
      },
    });
    const store = new IndexStore({ config, fetchImpl: f, now: () => now });
    await store.get();
    now += 2 * HOUR;
    const again = await store.get();
    assert.equal(again.source, 'cache (revalidated)');
    assert.equal(again.doc.skills.length, 5);
  } finally {
    done();
  }
});

test('keeps working from a stale cache when the network fails', async () => {
  const { config, done } = setup({ ttlHours: 1 });
  try {
    let now = 1_000_000;
    let fail = false;
    const f = mockFetch({
      [INDEX_URL]: () => {
        if (fail) throw new TypeError('fetch failed');
        return okIndex();
      },
    });
    const logs = [];
    await new IndexStore({ config, fetchImpl: f, now: () => now }).get();
    fail = true;
    now += 2 * HOUR;
    const store = new IndexStore({ config, fetchImpl: f, now: () => now, log: (m) => logs.push(m) });
    const stale = await store.get();
    assert.equal(stale.source, 'cache (stale)');
    assert.match(stale.warning, /fetch failed/);
    assert.equal(logs.length, 1);
  } finally {
    done();
  }
});

test('no cache + no network is a clear error', async () => {
  const { config, done } = setup();
  try {
    const f = mockFetch({ [INDEX_URL]: () => { throw new TypeError('fetch failed'); } });
    await assert.rejects(new IndexStore({ config, fetchImpl: f }).get(), /could not download the Skillpedia index/);
  } finally {
    done();
  }
});

test('offline mode uses the cache only', async () => {
  const { config, done } = setup({ offline: true });
  try {
    const f = mockFetch({ [INDEX_URL]: okIndex });
    await assert.rejects(new IndexStore({ config, fetchImpl: f }).get(), /SKILLPEDIA_OFFLINE=1/);
    await new IndexStore({ config: { ...config, offline: false }, fetchImpl: f }).get();
    const off = await new IndexStore({ config, fetchImpl: f }).get();
    assert.equal(off.source, 'cache (offline mode)');
    assert.equal(f.calls.length, 1);
  } finally {
    done();
  }
});

test('rejects an index with an unknown schema and ignores a corrupt cache', async () => {
  assert.throws(() => validateIndex({ schema: 'other/9', skills: [] }), /unsupported index schema/);
  assert.throws(() => validateIndex({ schema: 'skillpedia-index/1', skills: [{}] }), /without a slug/);
  const { config, cacheDir, done } = setup();
  try {
    writeFileSync(join(cacheDir, 'index.json'), '{broken');
    writeFileSync(join(cacheDir, 'index.meta.json'), JSON.stringify({ url: INDEX_URL, fetchedAt: Date.now() }));
    const f = mockFetch({ [INDEX_URL]: okIndex });
    assert.equal((await new IndexStore({ config, fetchImpl: f }).get()).source, 'network');
  } finally {
    done();
  }
});
