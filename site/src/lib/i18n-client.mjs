import { LANG_STORAGE_KEY, STRINGS, resolveLang, t } from './i18n.mjs';

const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

export function currentLang() {
  let stored = null;
  try {
    if (typeof localStorage !== 'undefined') {
      stored = localStorage.getItem(LANG_STORAGE_KEY);
    }
  } catch {}

  const navigatorLanguage =
    typeof navigator !== 'undefined' ? navigator.language : undefined;

  return resolveLang(stored, navigatorLanguage);
}

export function applyLang(lang, root = document) {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  for (const el of root.querySelectorAll('[data-i18n]')) {
    const key = el.dataset.i18n;
    if (!key || !hasOwn(STRINGS.en, key)) continue;

    const vars = Object.create(null);
    const prefix = 'data-i18n-var-';
    for (const attr of el.attributes) {
      if (!attr.name.startsWith(prefix)) continue;
      const name = attr.name.slice(prefix.length);
      if (name) vars[name] = attr.value;
    }

    el.textContent = t(lang, key, vars);
  }

  for (const el of root.querySelectorAll('[data-i18n-attr]')) {
    const spec = el.dataset.i18nAttr;
    if (!spec) continue;

    for (const part of spec.split(';')) {
      const trimmed = part.trim();
      if (!trimmed) continue;

      const colon = trimmed.indexOf(':');
      if (colon === -1) continue;

      const attrName = trimmed.slice(0, colon).trim();
      const key = trimmed.slice(colon + 1).trim();
      if (!attrName || !key || !hasOwn(STRINGS.en, key)) continue;

      el.setAttribute(attrName, t(lang, key));
    }
  }

  for (const el of root.querySelectorAll('[data-lang-block]')) {
    el.hidden = el.dataset.langBlock !== lang;
  }

  for (const btn of root.querySelectorAll('[data-lang-toggle]')) {
    const labelEl = btn.querySelector('[data-lang-label]') || btn;
    labelEl.textContent = lang === 'zh' ? 'EN' : '中文';
    btn.setAttribute('aria-label', t(lang, 'lang.toggleLabel'));
  }

  const titleKey = document.body?.dataset.i18nTitle;
  if (titleKey && hasOwn(STRINGS.en, titleKey)) {
    const suffix = document.body.dataset.i18nTitleSuffix;
    document.title = t(lang, titleKey) + (suffix ? ` — ${suffix}` : '');
  }
}

export function initI18n() {
  if (document.documentElement.dataset.spI18n) {
    return currentLang();
  }
  document.documentElement.dataset.spI18n = '1';

  let lang = currentLang();
  applyLang(lang);

  document.addEventListener('click', (e) => {
    const btn = e.target?.closest?.('[data-lang-toggle]');
    if (!btn) return;

    lang = lang === 'zh' ? 'en' : 'zh';

    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      }
    } catch {}

    applyLang(lang);
    window.dispatchEvent(new CustomEvent('sp-lang', { detail: { lang } }));
  });

  return lang;
}
