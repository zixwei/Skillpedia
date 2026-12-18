import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  STRINGS,
  resolveLang,
  t,
  pagefindTranslations,
} from '../src/lib/i18n.mjs';

const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
const CJK_RE = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/;

function placeholderNames(value) {
  const names = new Set();
  for (const match of value.matchAll(/\{([^{}]+)\}/g)) {
    names.add(match[1]);
  }
  return [...names].sort();
}

function collectFiles(dir, extension) {
  const out = [];
  if (!fs.existsSync(dir)) return out;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(full, extension));
    } else if (entry.isFile() && entry.name.endsWith(extension)) {
      out.push(full);
    }
  }

  return out;
}

function extractI18nKeys(source) {
  const keys = [];

  const i18nRe = /\bdata-i18n\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  for (const match of source.matchAll(i18nRe)) {
    const value = match[1] ?? match[2];
    if (value) keys.push(value.trim());
  }

  const attrRe = /\bdata-i18n-attr\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  for (const match of source.matchAll(attrRe)) {
    const value = match[1] ?? match[2];
    for (const part of value.split(';')) {
      const trimmed = part.trim();
      if (!trimmed) continue;

      const colon = trimmed.indexOf(':');
      if (colon === -1) continue;

      const key = trimmed.slice(colon + 1).trim();
      if (key) keys.push(key);
    }
  }

  return keys;
}

test('en/zh have the same key sets and no empty values', () => {
  const enKeys = Object.keys(STRINGS.en).sort();
  const zhKeys = Object.keys(STRINGS.zh).sort();

  assert.deepEqual(zhKeys, enKeys);

  for (const [lang, dict] of [
    ['en', STRINGS.en],
    ['zh', STRINGS.zh],
  ]) {
    for (const [key, value] of Object.entries(dict)) {
      assert.equal(typeof value, 'string', `${lang}.${key} must be a string`);
      assert.ok(value.trim().length > 0, `${lang}.${key} must not be empty`);
    }
  }
});

test('zh values are predominantly CJK and required UI labels are localized', () => {
  const NON_CJK_ALLOWLIST = new Set(['Skillpedia']);

  const entries = Object.entries(STRINGS.zh).filter(
    ([, value]) => !NON_CJK_ALLOWLIST.has(value),
  );
  assert.ok(entries.length > 0);

  const cjkCount = entries.filter(([, value]) => CJK_RE.test(value)).length;
  assert.ok(
    cjkCount / entries.length >= 0.9,
    `expected at least 90% CJK zh values, got ${cjkCount}/${entries.length}`,
  );

  for (const key of [
    'risk.high',
    'risk.medium',
    'risk.low',
    'risk.unreviewed',
  ]) {
    assert.ok(hasOwn(STRINGS.zh, key), `missing zh key ${key}`);
    assert.ok(CJK_RE.test(STRINGS.zh[key]), `zh.${key} should contain CJK`);
  }

  const navKeys = Object.keys(STRINGS.zh).filter((key) =>
    key.startsWith('nav.'),
  );
  assert.ok(navKeys.length > 0, 'expected nav.* zh keys');

  for (const key of navKeys) {
    assert.ok(CJK_RE.test(STRINGS.zh[key]), `zh.${key} should contain CJK`);
  }
});

test('placeholder parity between en and zh per key', () => {
  for (const key of Object.keys(STRINGS.en)) {
    assert.deepEqual(
      placeholderNames(STRINGS.zh[key]),
      placeholderNames(STRINGS.en[key]),
      `placeholder mismatch for ${key}`,
    );
  }
});

test('resolveLang matrix', () => {
  assert.equal(resolveLang('zh', 'en-US'), 'zh');
  assert.equal(resolveLang('en', 'zh-CN'), 'en');
  assert.equal(resolveLang('fr', 'zh-TW'), 'zh');
  assert.equal(resolveLang(null, 'ZH-Hans'), 'zh');
  assert.equal(resolveLang(null, 'en'), 'en');
  assert.equal(resolveLang(null, null), 'en');
  assert.equal(resolveLang(undefined, undefined), 'en');
  assert.equal(resolveLang(123, {}), 'en');
});

test('t interpolation, missing vars, fallback and zh lookup', () => {
  const placeholderEntry = Object.entries(STRINGS.en).find(
    ([, value]) => placeholderNames(value).length > 0,
  );
  assert.ok(placeholderEntry, 'expected at least one en string with a placeholder');

  const [key, template] = placeholderEntry;
  const names = placeholderNames(template);
  const vars = Object.fromEntries(
    names.map((name) => [name, `VALUE_${name}`]),
  );

  const expected = template.replace(/\{([^{}]+)\}/g, (match, name) =>
    hasOwn(vars, name) ? vars[name] : match,
  );

  assert.equal(t('en', key, vars), expected);
  assert.equal(t('en', key, {}), template);
  assert.equal(t('en', 'definitely.missing.key'), 'definitely.missing.key');
  assert.equal(t('fr', 'nav.search'), STRINGS.en['nav.search']);
  assert.notEqual(t('zh', 'nav.search'), t('en', 'nav.search'));
});

test('pagefindTranslations returns the exact 11 non-empty keys', () => {
  const expectedKeys = [
    'placeholder',
    'clear_search',
    'load_more',
    'search_label',
    'filters_label',
    'zero_results',
    'many_results',
    'one_result',
    'alt_search',
    'search_suggestion',
    'searching',
  ].sort();

  for (const lang of ['zh', 'en']) {
    const translations = pagefindTranslations(lang);

    assert.equal(Object.keys(translations).length, 11);
    assert.deepEqual(Object.keys(translations).sort(), expectedKeys);

    for (const key of expectedKeys) {
      assert.equal(typeof translations[key], 'string');
      assert.ok(
        translations[key].trim().length > 0,
        `${lang}.${key} must be non-empty`,
      );
    }
  }
});

test('all data-i18n keys referenced by pages/docs exist in STRINGS.en', () => {
  const testDir = path.dirname(fileURLToPath(import.meta.url));
  const siteDir = path.resolve(testDir, '..');
  const pagesDir = path.join(siteDir, 'src/pages');
  const contributing = path.join(
    siteDir,
    'src/content/docs/contributing.mdx',
  );

  assert.ok(fs.existsSync(contributing), 'contributing.mdx must exist');

  const files = collectFiles(pagesDir, '.astro');
  files.push(contributing);

  const keys = new Set();
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    for (const key of extractI18nKeys(source)) {
      keys.add(key);
    }
  }

  assert.ok(keys.size > 0, 'expected i18n references');

  for (const key of keys) {
    assert.ok(
      hasOwn(STRINGS.en, key),
      `missing STRINGS.en key referenced in content: ${key}`,
    );
  }
});

test('required pages include LangToggle', () => {
  const testDir = path.dirname(fileURLToPath(import.meta.url));
  const siteDir = path.resolve(testDir, '..');

  const pages = [
    'src/pages/index.astro',
    'src/pages/search.astro',
    'src/pages/submit.astro',
    'src/pages/authors/index.astro',
    'src/pages/category/index.astro',
  ];

  for (const rel of pages) {
    const file = path.join(siteDir, rel);
    assert.ok(fs.existsSync(file), `${rel} must exist`);

    const source = fs.readFileSync(file, 'utf8');
    assert.ok(source.includes('LangToggle'), `${rel} must include LangToggle`);
  }
});
