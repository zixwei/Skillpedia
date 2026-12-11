// Downloads, validates and caches the Skillpedia index (api/index.json).
//
// Data strategy (why no snapshot is bundled in the npm package):
// - The index is ~10 MB and changes with every merge to main; a bundled
//   copy would be stale the day it ships and would force an npm release
//   for every content change.
// - get_skill needs the network anyway (skill text is not bundled), so a
//   bundled index would buy little offline value.
// So: download on first use, cache on disk, revalidate with ETag /
// Last-Modified after the TTL (default 24h), and keep using the cached
// copy if the network fails. SKILLPEDIA_OFFLINE=1 uses the cache only.
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { join } from 'node:path';

export const INDEX_SCHEMA = 'skillpedia-index/1';
const MAX_INDEX_BYTES = 64 * 1024 * 1024;
// After a failed refresh, try again this soon instead of waiting a full TTL.
const RETRY_AFTER_FAILURE_MS = 10 * 60 * 1000;

/** Throws unless `doc` looks like a Skillpedia index this version understands. */
export function validateIndex(doc) {
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) {
    throw new Error('index is not a JSON object');
  }
  if (doc.schema !== INDEX_SCHEMA) {
    throw new Error(
      `unsupported index schema ${JSON.stringify(doc.schema)} (this skillpedia-mcp understands ${INDEX_SCHEMA}); update skillpedia-mcp`,
    );
  }
  if (!Array.isArray(doc.skills)) throw new Error('index has no skills array');
  for (const s of doc.skills) {
    if (!s || typeof s.slug !== 'string' || s.slug === '') {
      throw new Error('index contains an entry without a slug');
    }
  }
  return doc;
}

export class IndexStore {
  /**
   * @param {{ config: ReturnType<import('./config.mjs').loadConfig>,
   *           fetchImpl?: typeof fetch, now?: () => number, log?: (m: string) => void }} opts
   */
  constructor({ config, fetchImpl = globalThis.fetch, now = () => Date.now(), log = () => {} }) {
    this.config = config;
    this.fetchImpl = fetchImpl;
    this.now = now;
    this.log = log;
    this.current = null;
    this.inflight = null;
  }

  get cacheFile() {
    return join(this.config.cacheDir, 'index.json');
  }

  get metaFile() {
    return join(this.config.cacheDir, 'index.meta.json');
  }

  /**
   * The current index. Loads once, then re-checks after the TTL. Concurrent
   * callers share one load.
   * @returns {Promise<{ doc: any, url: string, fetchedAt: number, checkedAt: number, source: string, warning?: string }>}
   */
  async get() {
    if (this.current && this.now() - this.current.checkedAt < this.config.ttlMs) {
      return this.current;
    }
    if (!this.inflight) {
      this.inflight = this.load(this.current)
        .then((loaded) => {
          this.current = loaded;
          return loaded;
        })
        .finally(() => {
          this.inflight = null;
        });
    }
    return this.inflight;
  }

  async readCache() {
    try {
      const meta = JSON.parse(await readFile(this.metaFile, 'utf8'));
      const doc = validateIndex(JSON.parse(await readFile(this.cacheFile, 'utf8')));
      if (typeof meta.fetchedAt !== 'number' || typeof meta.url !== 'string') return null;
      return { doc, url: meta.url, etag: meta.etag ?? null, lastModified: meta.lastModified ?? null, fetchedAt: meta.fetchedAt };
    } catch {
      return null; // no cache, or a broken one: treat as absent
    }
  }

  async writeCache(text, entry) {
    await mkdir(this.config.cacheDir, { recursive: true });
    const tmp = `${this.cacheFile}.${process.pid}.tmp`;
    await writeFile(tmp, text);
    await rename(tmp, this.cacheFile);
    await this.writeMeta(entry);
  }

  async writeMeta(entry) {
    await mkdir(this.config.cacheDir, { recursive: true });
    const meta = { url: entry.url, etag: entry.etag, lastModified: entry.lastModified, fetchedAt: entry.fetchedAt };
    const tmp = `${this.metaFile}.${process.pid}.tmp`;
    await writeFile(tmp, JSON.stringify(meta));
    await rename(tmp, this.metaFile);
  }

  async load(previous) {
    const url = this.config.indexUrl;
    const cached = previous ?? (await this.readCache());
    const usable = cached && cached.url === url ? cached : null;
    const now = this.now();

    if (this.config.offline) {
      if (usable) return { ...usable, checkedAt: now, source: 'cache (offline mode)' };
      throw new Error(`SKILLPEDIA_OFFLINE=1 but there is no cached index in ${this.config.cacheDir}; run once online first`);
    }
    if (usable && now - usable.fetchedAt < this.config.ttlMs) {
      return { ...usable, checkedAt: now, source: 'cache' };
    }

    try {
      const headers = { accept: 'application/json' };
      if (usable?.etag) headers['if-none-match'] = usable.etag;
      if (usable?.lastModified) headers['if-modified-since'] = usable.lastModified;
      const res = await this.fetchImpl(url, {
        headers,
        signal: AbortSignal.timeout(this.config.timeoutMs),
      });
      if (res.status === 304 && usable) {
        const entry = { ...usable, fetchedAt: now, checkedAt: now, source: 'cache (revalidated)' };
        await this.writeMeta(entry).catch((err) => this.log(`could not update cache metadata: ${err.message}`));
        return entry;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const declared = Number(res.headers.get('content-length') ?? 0);
      if (declared > MAX_INDEX_BYTES) throw new Error(`index is too large (${declared} bytes)`);
      const text = await res.text();
      if (text.length > MAX_INDEX_BYTES) throw new Error(`index is too large (${text.length} chars)`);
      const doc = validateIndex(JSON.parse(text));
      const entry = {
        doc,
        url,
        etag: res.headers.get('etag'),
        lastModified: res.headers.get('last-modified'),
        fetchedAt: now,
        checkedAt: now,
        source: 'network',
      };
      await this.writeCache(text, entry).catch((err) => this.log(`could not write cache: ${err.message}`));
      return entry;
    } catch (err) {
      if (usable) {
        const warning = `index refresh failed (${err.message}); using the cached index fetched ${new Date(usable.fetchedAt).toISOString()}`;
        this.log(warning);
        const checkedAt = now - Math.max(0, this.config.ttlMs - RETRY_AFTER_FAILURE_MS);
        return { ...usable, checkedAt, source: 'cache (stale)', warning };
      }
      throw new Error(`could not download the Skillpedia index from ${url}: ${err.message}`);
    }
  }
}
