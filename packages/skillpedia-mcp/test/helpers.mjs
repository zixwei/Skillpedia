// Test fixtures: a tiny Skillpedia index plus a local HTTP server that
// serves it the way GitHub Pages serves the real static API.
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';

export const COMMIT = 'd'.repeat(40);
export const REPO = 'https://github.com/zixwei/Skillpedia';
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

const RAW_SKILLS = [
  {
    slug: 'alpha',
    name: 'Alpha Security Audit',
    description: 'Find security bugs in web apps with a checklist',
    tags: ['security', 'pentest'],
    category: 'security',
    text: '---\nname: Alpha Security Audit\ndescription: Find security bugs\n---\n\n# Alpha\n\n1. Read the scope.\n',
  },
  {
    slug: 'wechat-cover',
    name: 'aws-wechat-article-images',
    description: '公众号封面与配图生成，按文章标题与内容自动匹配画风',
    tags: ['公众号'],
    category: 'design-media',
    text: '---\nname: aws-wechat-article-images\n---\n\n# 公众号配图\n',
  },
  {
    slug: 'risky',
    name: 'Risky Deploy',
    description: 'Runs a shell script to deploy a server',
    tags: ['devops'],
    category: 'cloud-devops',
    declaredRisk: 'critical',
    scripts: ['scripts/deploy.sh'],
    scriptCount: 1,
    text: '---\nname: Risky Deploy\nrisk: critical\n---\n\nRun `scripts/deploy.sh`.\n',
  },
  {
    slug: 'grim:council',
    name: 'Grim Council',
    description: 'Plan work with a council of agent personas',
    tags: [],
    category: 'productivity',
    text: '---\nname: Grim Council\n---\n\nbody\n',
  },
  {
    slug: 'FreeToken-Bots',
    name: 'FreeToken Bots',
    description: 'Run trading bots',
    tags: ['bots'],
    category: 'productivity',
    text: '---\nname: FreeToken Bots\n---\n\nbots\n',
  },
];

export function trailer(slug, sha, commit = COMMIT) {
  return `\n<!-- skillpedia-api v1\nslug: ${slug}\ncommit: ${commit}\nsha256: ${sha}\nrisk: unreviewed (default, not a human review)\n-->\n`;
}

/** Index document + map of api paths to bodies, for a given site base URL. */
export function makeFixture(baseUrl) {
  const files = new Map();
  const skills = RAW_SKILLS.map(({ text, ...s }) => {
    const buf = Buffer.from(text, 'utf8');
    const sha = sha256(buf);
    const enc = encodeURIComponent(s.slug);
    files.set(`api/skills/${s.slug}.md`, Buffer.concat([buf, Buffer.from(trailer(s.slug, sha))]));
    files.set(`raw/${s.slug}`, buf);
    return {
      ...s,
      risk: 'unreviewed',
      url: `${baseUrl}skills/${enc}/`,
      md: `${baseUrl}api/skills/${enc}.md`,
      sha256: sha,
      bytes: buf.length,
    };
  });
  const doc = {
    schema: 'skillpedia-index/1',
    generatedAt: '2026-12-11T00:00:00.000Z',
    commit: COMMIT,
    commitSource: 'git',
    dirty: false,
    count: skills.length,
    site: baseUrl,
    repo: REPO,
    riskDefault: 'unreviewed',
    skills,
  };
  files.set('api/index.json', Buffer.from(JSON.stringify(doc)));
  return { doc, files };
}

/**
 * Serve a fixture under /Skillpedia/ on 127.0.0.1 with ETag support.
 * @returns {Promise<{ baseUrl: string, requests: string[], files: Map<string, Buffer>, doc: any, close: () => Promise<void> }>}
 */
export async function startFixtureServer() {
  const requests = [];
  let state;
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    requests.push(url.pathname);
    const prefix = '/Skillpedia/';
    if (!url.pathname.startsWith(prefix)) {
      res.writeHead(404).end();
      return;
    }
    const rel = url.pathname.slice(prefix.length).split('/').map(decodeURIComponent).join('/');
    const body = state.files.get(rel);
    if (!body) {
      res.writeHead(404).end('not found');
      return;
    }
    const etag = `"${sha256(body).slice(0, 16)}"`;
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, { etag }).end();
      return;
    }
    res.writeHead(200, { etag, 'content-length': body.length }).end(body);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}/Skillpedia/`;
  state = makeFixture(baseUrl);
  return {
    baseUrl,
    requests,
    files: state.files,
    doc: state.doc,
    close: () => new Promise((resolve) => server.close(() => resolve())),
  };
}

/** A fetch() stand-in that answers from a map of URL -> Response factory. */
export function mockFetch(routes) {
  const calls = [];
  const impl = async (url, init = {}) => {
    calls.push({ url: String(url), headers: init.headers ?? {} });
    const route = routes[String(url)];
    if (!route) return new Response('not found', { status: 404 });
    return route(init);
  };
  impl.calls = calls;
  return impl;
}
