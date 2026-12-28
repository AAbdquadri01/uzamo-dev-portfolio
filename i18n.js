const SUPPORTED_LANGS = ['en', 'de', 'hi', 'zh', 'es', 'fr', 'pt', 'ja', 'ko', 'ar', 'yo'];
const STORAGE_KEY = 'uzamoth_lang';
const cache = {};
let activeLocaleDict = {};

function t(key, fallback = '') {
  if (Object.prototype.hasOwnProperty.call(activeLocaleDict, key)) {
    return activeLocaleDict[key];
  }
  return fallback;
}

async function loadLocale(lang) {
  if (cache[lang]) return cache[lang];

  const url = new URL(`./locales/${lang}.json`, window.location.href);
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} loading ${url.pathname}`);
  }

  const data = await res.json();
  cache[lang] = data;
  return data;
}

function applyTranslationsToDOM(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(activeLocaleDict, key)) {
      el.textContent = activeLocaleDict[key];
    }
  });

  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (Object.prototype.hasOwnProperty.call(activeLocaleDict, key)) {
      el.placeholder = activeLocaleDict[key];
    }
  });

  root.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const key = el.dataset.i18nAriaLabel;
    if (Object.prototype.hasOwnProperty.call(activeLocaleDict, key)) {
      el.setAttribute('aria-label', activeLocaleDict[key]);
    }
  });
}

async function applyLanguage(lang) {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';

  try {
    const [enDict, activeDict] = await Promise.all([
      loadLocale('en').catch(() => ({})),
      safeLang === 'en' ? Promise.resolve({}) : loadLocale(safeLang),
    ]);

    activeLocaleDict = { ...enDict, ...activeDict };

    if (activeLocaleDict['meta.title']) {
      document.title = activeLocaleDict['meta.title'];
    }

    applyTranslationsToDOM(document);

    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEY, safeLang);

    document.querySelectorAll('#lang-switcher, #lang-switcher-mobile').forEach((select) => {
      if ([...select.options].some((opt) => opt.value === safeLang)) {
        select.value = safeLang;
      }
    });

    window.dispatchEvent(new CustomEvent('i18n:changed', { detail: { lang: safeLang, dict: activeLocaleDict } }));
  } catch (err) {
    console.error(`[i18n] Failed to apply "${safeLang}":`, err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  const browserLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
  const initial = saved || (SUPPORTED_LANGS.includes(browserLang) ? browserLang : 'en');

  applyLanguage(initial);

  document.querySelectorAll('#lang-switcher, #lang-switcher-mobile').forEach((select) => {
    select.addEventListener('change', (e) => applyLanguage(e.target.value));
  });
});
