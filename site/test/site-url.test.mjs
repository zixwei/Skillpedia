// SITE_URL + SITE_BASE threading (Amplify root-base deploys must not
// leak the GitHub Pages origin into api/index.json or llms.txt).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveSiteUrl } from '../src/lib/site-url.mjs';

test('defaults to GitHub Pages origin + /Skillpedia base', () => {
  assert.equal(resolveSiteUrl({}), 'https://zixwei.github.io/Skillpedia/');
});

test('root base (Amplify) puts URLs at the configured origin root', () => {
  assert.equal(
    resolveSiteUrl({ SITE_URL: 'https://main.example.amplifyapp.com', SITE_BASE: '/' }),
    'https://main.example.amplifyapp.com/',
  );
  assert.equal(
    resolveSiteUrl({ SITE_URL: 'https://main.example.amplifyapp.com/', SITE_BASE: '' }),
    'https://main.example.amplifyapp.com/',
  );
});

test('custom base is joined once, with or without slashes', () => {
  assert.equal(
    resolveSiteUrl({ SITE_URL: 'https://example.com/', SITE_BASE: 'docs/' }),
    'https://example.com/docs/',
  );
});
