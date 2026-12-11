// Runtime configuration, from environment variables only (an MCP client
// starts this server with `npx skillpedia-mcp` and an env block).
//
//   SKILLPEDIA_BASE_URL         site root (default https://zixwei.github.io/Skillpedia/)
//                               https only; http allowed for localhost (tests)
//   SKILLPEDIA_CACHE_DIR        where index.json is cached
//                               (default: $XDG_CACHE_HOME or ~/.cache, or
//                               %LOCALAPPDATA% on Windows, + /skillpedia-mcp)
//   SKILLPEDIA_INDEX_TTL_HOURS  re-check the index after this long (default 24)
//   SKILLPEDIA_OFFLINE=1        never download; use the cached index only
//   SKILLPEDIA_RAW_FALLBACK=0   do not fall back to raw.githubusercontent.com
//                               when the site copy of a skill is unavailable
//   SKILLPEDIA_TIMEOUT_MS       per-request timeout (default 30000)
import { homedir } from 'node:os';
import { join } from 'node:path';

export const DEFAULT_BASE_URL = 'https://zixwei.github.io/Skillpedia/';
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/** Parse and check a base URL; always returns it with a trailing slash. */
export function normalizeBaseUrl(value) {
  let u;
  try {
    u = new URL(value);
  } catch {
    throw new Error(`SKILLPEDIA_BASE_URL is not a valid URL: ${value}`);
  }
  const ok = u.protocol === 'https:' || (u.protocol === 'http:' && LOCAL_HOSTS.has(u.hostname));
  if (!ok) throw new Error(`SKILLPEDIA_BASE_URL must use https (http only for localhost): ${value}`);
  u.search = '';
  u.hash = '';
  if (!u.pathname.endsWith('/')) u.pathname += '/';
  return u.href;
}

function defaultCacheDir(env, platform) {
  if (env.XDG_CACHE_HOME) return join(env.XDG_CACHE_HOME, 'skillpedia-mcp');
  if (platform === 'win32' && env.LOCALAPPDATA) return join(env.LOCALAPPDATA, 'skillpedia-mcp');
  return join(homedir(), '.cache', 'skillpedia-mcp');
}

function positiveNumber(name, raw, fallback) {
  if (raw === undefined || raw === '') return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) throw new Error(`${name} must be a number >= 0, got ${raw}`);
  return n;
}

export function loadConfig(env = process.env, platform = process.platform) {
  const baseUrl = normalizeBaseUrl(env.SKILLPEDIA_BASE_URL || DEFAULT_BASE_URL);
  return {
    baseUrl,
    indexUrl: new URL('api/index.json', baseUrl).href,
    cacheDir: env.SKILLPEDIA_CACHE_DIR || defaultCacheDir(env, platform),
    ttlMs: positiveNumber('SKILLPEDIA_INDEX_TTL_HOURS', env.SKILLPEDIA_INDEX_TTL_HOURS, 24) * 3600 * 1000,
    offline: env.SKILLPEDIA_OFFLINE === '1',
    rawFallback: env.SKILLPEDIA_RAW_FALLBACK !== '0',
    timeoutMs: positiveNumber('SKILLPEDIA_TIMEOUT_MS', env.SKILLPEDIA_TIMEOUT_MS, 30000) || 30000,
  };
}
