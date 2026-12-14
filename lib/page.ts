import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import type { Metadata } from 'next';

// The page copy lives in content/*.html, written by tools/build.py from mustaka.md.
// These helpers run only at build time: every page is rendered once and exported to out/.

export type Lang = 'id' | 'en';
export const SUBPAGES = ['fitur', 'keamanan', 'preset-sekolah', 'preset-kepegawaian', 'untuk-pesantren', 'untuk-yayasan'];

const ROOT = process.cwd();
const BODY = /<body>([\s\S]*?)<script type="module" src="(?:\.\.\/)?assets\/system\.js">/;

export function route(lang: Lang, name: string) {
  if (name === 'index') return lang === 'en' ? '/en/' : '/';
  return (lang === 'en' ? '/en/' : '/') + name + '/';
}

// content/ is written for loose files (fitur.html, ../assets/...); the export serves clean routes from the root.
function absolutize(html: string, lang: Lang) {
  return html
    .replace(/(href|src)="(?:\.\.\/)?assets\//g, '$1="/assets/')
    .replace(/href="(\.\.\/|en\/)?([\w-]+)\.html(#[^"]*)?"/g, (_m, pre: string | undefined, name: string, hash = '') => {
      const to: Lang = pre === 'en/' ? 'en' : pre === '../' ? 'id' : lang;
      return `href="${route(to, name)}${hash}"`;
    });
}

function decode(s: string) {
  return s.replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, '’').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

export function loadPage(lang: Lang, name: string) {
  const raw = readFileSync(path.join(ROOT, 'content', lang === 'en' ? 'en' : '', `${name}.html`), 'utf8');
  const body = raw.match(BODY)?.[1];
  if (!body) throw new Error(`content/${lang}/${name}.html: no <body> before system.js`);
  const meta = (re: RegExp) => decode(raw.match(re)?.[1] ?? '');
  const metadata: Metadata = {
    title: meta(/<title>([\s\S]*?)<\/title>/),
    description: meta(/<meta name="description" content="([^"]*)"/),
    openGraph: {
      type: 'website',
      title: meta(/<meta property="og:title" content="([^"]*)"/),
      description: meta(/<meta property="og:description" content="([^"]*)"/),
    },
    twitter: { card: 'summary' },
    alternates: { languages: { id: route('id', name), en: route('en', name) } },
  };
  return { body: absolutize(body, lang), metadata };
}

// Content hash on an asset URL, so browsers never keep an old copy after a deploy.
export function v(asset: string) {
  const hash = createHash('sha1').update(readFileSync(path.join(ROOT, 'public', asset))).digest('hex').slice(0, 8);
  return `/${asset}?v=${hash}`;
}
