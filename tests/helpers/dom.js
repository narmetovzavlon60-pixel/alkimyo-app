import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const indexHtmlPath = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'index.html');
const indexHtml = readFileSync(indexHtmlPath, 'utf8');
const bodyHtml = indexHtml.replace(/[\s\S]*<body>/, '').replace(/<\/body>[\s\S]*/, '');

/** Renders the real index.html markup so modules can query their elements. */
export function mountAppMarkup() {
  document.body.innerHTML = bodyHtml.replace(/<script[\s\S]*?<\/script>/g, '');
}

/** Minimal App stand-in providing the surface the feature modules rely on. */
export function createAppStub(lang = 'uz') {
  return {
    currentLang: lang,
    haptic: () => {},
    t: (key) => key
  };
}
