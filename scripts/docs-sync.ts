/// <reference types="bun" />
/**
 * Copies Markdown documents of the product repository (usemustaka/mustaka) into content/docs so
 * Fumadocs can serve them.
 *
 * The documents stay where they are in that repository (docs/, GLOSSARY.md, ...) and remain the only
 * source of truth. That repository is private, so the build cannot read it: the copies are committed
 * here, and refreshed by running this script against a local checkout. Each copy gets frontmatter
 * (title from its first `# heading`, the source path for the "edit" link), and every relative
 * link is rewritten: to the copied page when the target is published here, otherwise to the file
 * on GitHub.
 *
 *   bun run docs:sync                      sync once, from ../mustaka
 *   bun run docs:sync --watch              sync, then again on every change
 *   MUSTAKA_DIR=/path/to/mustaka bun run docs:sync
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, watch, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative, resolve } from 'node:path';

const DOCS_ROOT = resolve(import.meta.dir, '..');
/** the product repository's checkout: by default next to this one */
const REPO_ROOT = resolve(process.env.MUSTAKA_DIR ?? join(DOCS_ROOT, '../mustaka'));
const CONTENT = join(DOCS_ROOT, 'content/docs');
const GITHUB = 'https://github.com/usemustaka/mustaka';
const BRANCH = 'main';

interface Section {
  /** folder under content/docs, fully generated */
  slug: string;
  /** a section is a layout tab: title, one-line description and Lucide icon name */
  title: string;
  description: string;
  icon: string;
  /** repository path → page name inside the section */
  files: Record<string, string>;
  /** whole folders, each .md becomes a page with the same name, or the English one given in `names` */
  dirs?: string[];
  /** file name in a folder of `dirs` → page name, so routes stay English */
  names?: Record<string, string>;
  /** page names that come first in the sidebar, in this order; the rest follow by name */
  first?: string[];
  /** the section's first page, generated: an introduction and the list of its pages */
  index: { title: string; intro: string };
  /** the tab and its first page in English; the documents themselves are Indonesian and are shown as they are */
  en: { title: string; description: string; index: { title: string; intro: string } };
  /** page name → one-line description (the documents carry none) */
  describe?: Record<string, string>;
  /** sidebar title of a page: the default is the document's heading */
  pageTitle?: (heading: string, name: string) => string;
  /** reshapes a page's body after its links are rewritten */
  transform?: (body: string, name: string) => string;
}

const SECTIONS: Section[] = [
  {
    slug: 'operations',
    en: {
      title: 'Operations',
      description: 'Backup and restore',
      index: {
        title: 'Overview',
        intro: 'For the operator who runs one Mustaka instance per client: restoring and testing backups. Installing and updating are under Get started › Self-host. Every command runs on the server.',
      },
    },
    title: 'Operasi',
    description: 'Cadangan dan pemulihan',
    icon: 'Server',
    files: {},
    dirs: ['docs/operasi'],
    names: { 'cadangan-dan-pemulihan': 'backup-and-restore' },
    describe: { 'backup-and-restore': 'Cadangan harian, pemulihan penuh di mesin kosong, uji pulih, dan daftar periksa kuartalan.' },
    index: {
      title: 'Ringkasan',
      intro: 'Panduan untuk operator yang merawat satu instance Mustaka per klien: memulihkan dan menguji cadangan. Memasang dan memperbarui ada di Mulai › Self-host. Semua perintah dijalankan di server.',
    },
  },
  {
    slug: 'development',
    en: {
      title: 'Development',
      description: 'Coding standards, migrations, web app',
      index: { title: 'Overview', intro: 'How the code is written and how the database changes.' },
    },
    title: 'Pengembangan',
    description: 'Standar kode, migrasi, aplikasi web',
    icon: 'Code',
    index: {
      title: 'Ringkasan',
      intro: 'Untuk developer yang mengubah kode Mustaka: aturan yang dijaga saat review, cara kerja migrasi sistem, dan aplikasi web.',
    },
    files: {
      'CODING_STANDARDS.md': 'coding-standards',
      'packages/db/MIGRATIONS.md': 'migrations',
      'apps/web/README.md': 'web-app',
    },
    describe: {
      'coding-standards': 'Aturan kode yang dinilai saat review, di luar yang dijaga alat.',
      migrations: 'Cara membaca, menambah, dan mencari migrasi sistem.',
      'web-app': 'Menjalankan, skrip, dan komponen aplikasi web.',
    },
    // apps/web/README.md is headed with its package name
    pageTitle: (heading, name) => (name === 'web-app' ? 'Aplikasi web' : heading),
  },
  {
    slug: 'reference',
    en: {
      title: 'Reference',
      description: 'Glossary of terms',
      index: { title: 'Overview', intro: 'The terms used in the product and in the code.' },
    },
    title: 'Referensi',
    description: 'Glosarium istilah',
    icon: 'BookA',
    index: {
      title: 'Ringkasan',
      intro: 'Istilah yang dipakai di produk dan di kode.',
    },
    files: {
      'GLOSSARY.md': 'glossary',
    },
    describe: { glossary: 'Istilah yang dipakai di produk dan di kode, dengan arti dan yang dihindari.' },
    // GLOSSARY.md is headed "# Mustaka"
    pageTitle: (heading, name) => (name === 'glossary' ? 'Glosarium' : heading),
    transform: (body, name) => (name === 'glossary' ? glossaryTables(body) : body),
  },
];

/**
 * GLOSSARY.md writes each term as `**Term**:`, its meaning on the next lines and an `_Avoid_:` line.
 * On the site each run of terms becomes one table: Istilah, Arti, Hindari. Anything else is left as it is.
 */
function glossaryTables(body: string): string {
  const cell = (text: string) => text.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|').trim();
  const out: string[] = [];
  let rows: string[] = [];
  const flush = () => {
    if (rows.length) out.push(['| Istilah | Arti | Hindari |', '|---|---|---|', ...rows].join('\n'));
    rows = [];
  };
  for (const block of body.split(/\n{2,}/)) {
    const term = /^\*\*(.+?)\*\*:\s*\n([\s\S]*)$/.exec(block.trim());
    if (!term) {
      flush();
      out.push(block);
      continue;
    }
    const [, name, rest] = term;
    const avoid = /\n?_Avoid_:\s*(.*)$/.exec(rest);
    const meaning = avoid ? rest.slice(0, avoid.index) : rest;
    rows.push(`| **${cell(name)}** | ${cell(meaning)} | ${avoid ? cell(avoid[1]) : ''} |`);
  }
  flush();
  return out.join('\n\n');
}

interface Page {
  source: string; // repository path, posix
  section: Section;
  name: string;
}

function collectPages(): Page[] {
  const pages: Page[] = [];
  for (const section of SECTIONS) {
    for (const [source, name] of Object.entries(section.files)) {
      pages.push({ source, section, name });
    }
    for (const dir of section.dirs ?? []) {
      const files = readdirSync(join(REPO_ROOT, dir)).filter((f) => f.endsWith('.md')).sort();
      for (const file of files) {
        const base = file.replace(/\.md$/, '');
        pages.push({ source: posix.join(dir, file), section, name: section.names?.[base] ?? base });
      }
    }
  }
  return pages;
}

function destOf(page: Page): string {
  return posix.join(page.section.slug, `${page.name}.md`);
}

/** Splits the first `# heading` off the document. */
function splitTitle(markdown: string, source: string): { title: string; body: string } {
  const match = /^# (.+)\r?\n/m.exec(markdown);
  if (!match) throw new Error(`${source}: no "# heading" to use as the page title`);
  return {
    title: match[1].trim(),
    body: (markdown.slice(0, match.index) + markdown.slice(match.index + match[0].length)).replace(/^\s+/, ''),
  };
}

function rewriteLinks(body: string, page: Page, bySource: Map<string, Page>): string {
  const fromDir = posix.dirname(page.source);
  const destDir = posix.dirname(destOf(page));
  // [text](target) outside code: Markdown in these documents never nests parentheses in targets.
  return mapOutsideCode(body, (text) =>
    text.replace(/\]\(([^)\s]+)\)/g, (whole, target: string) => {
      if (/^([a-z]+:|#|\/)/i.test(target)) return whole;
      const [path, hash = ''] = target.split('#');
      const repoPath = posix.normalize(posix.join(fromDir, path)).replace(/\/$/, '');
      const anchor = hash ? `#${hash}` : '';

      const linked = bySource.get(repoPath);
      if (linked) return `](${relativeLink(destDir, destOf(linked))}${anchor})`;

      const section = SECTIONS.find((s) => s.dirs?.includes(repoPath));
      if (section) return `](${relativeLink(destDir, posix.join(section.slug, 'index.md'))}${anchor})`;

      const absolute = join(REPO_ROOT, repoPath);
      const kind = existsSync(absolute) && statSync(absolute).isDirectory() ? 'tree' : 'blob';
      if (!existsSync(absolute)) console.warn(`[sync] ${page.source}: link to missing ${repoPath}`);
      return `](${GITHUB}/${kind}/${BRANCH}/${repoPath}${anchor})`;
    }),
  );
}

function relativeLink(fromDir: string, to: string): string {
  const rel = posix.relative(fromDir, to);
  return rel.startsWith('.') ? rel : `./${rel}`;
}

/** Applies `fn` to the parts of the document that are not fenced code blocks or inline code. */
function mapOutsideCode(markdown: string, fn: (text: string) => string): string {
  return markdown
    .split(/(^```[\s\S]*?^```)/m)
    .map((chunk, i) => (i % 2 === 1 ? chunk : chunk.split(/(`[^`\n]*`)/).map((part, j) => (j % 2 === 1 ? part : fn(part))).join('')))
    .join('');
}

function frontmatter(fields: Record<string, string>): string {
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  return `---\n${lines.join('\n')}\n---\n\n`;
}

function write(path: string, content: string) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

export function sync() {
  const pages = collectPages();
  const bySource = new Map(pages.map((p) => [p.source, p]));

  for (const section of SECTIONS) rmSync(join(CONTENT, section.slug), { recursive: true, force: true });

  const titles = new Map<Page, string>();
  for (const page of pages) {
    const raw = readFileSync(join(REPO_ROOT, page.source), 'utf8');
    const { title: heading, body } = splitTitle(raw, page.source);
    const title = page.section.pageTitle?.(heading, page.name) ?? heading;
    titles.set(page, title);
    write(
      join(CONTENT, destOf(page)),
      frontmatter({ title, ...(page.section.describe?.[page.name] ? { description: page.section.describe[page.name] } : {}), source: page.source }) + (page.section.transform ?? ((text: string) => text))(rewriteLinks(body, page, bySource), page.name),
    );
  }

  for (const section of SECTIONS) {
    const rank = (p: Page) => {
      const i = section.first?.indexOf(p.name) ?? -1;
      return i === -1 ? Infinity : i;
    };
    const own = pages.filter((p) => p.section === section).sort((a, b) => rank(a) - rank(b));
    const names = own.map((p) => p.name);
    {
      const list = own.map((p) => `- [${titles.get(p)}](./${p.name}.md)`).join('\n');
      write(
        join(CONTENT, section.slug, 'index.md'),
        frontmatter({ title: section.index.title, description: section.description }) + `${section.index.intro}\n\n${list}\n`,
      );
    }
    {
      const list = own.map((p) => `- [${titles.get(p)}](./${p.name}.md)`).join('\n');
      write(
        join(CONTENT, section.slug, 'index.en.md'),
        frontmatter({ title: section.en.index.title, description: section.en.description }) +
          `${section.en.index.intro}\n\nThese documents are written in Indonesian.\n\n${list}\n`,
      );
      write(
        join(CONTENT, section.slug, 'meta.en.json'),
        `${JSON.stringify({ title: section.en.title, description: section.en.description, icon: section.icon, root: true, pages: ['index', ...names] }, null, 2)}\n`,
      );
    }
    write(
      join(CONTENT, section.slug, 'meta.json'),
      `${JSON.stringify({ title: section.title, description: section.description, icon: section.icon, root: true, pages: ['index', ...names] }, null, 2)}\n`,
    );
  }

  console.log(`[sync] ${pages.length} documents → ${relative(DOCS_ROOT, CONTENT)}`);
  return pages;
}

if (import.meta.main) {
  if (!existsSync(join(REPO_ROOT, 'GLOSSARY.md'))) {
    console.error(`[sync] no Mustaka checkout at ${REPO_ROOT}: set MUSTAKA_DIR`);
    process.exit(1);
  }
  const pages = sync();

  if (process.argv.includes('--watch')) {
    const watched = new Set(pages.map((p) => dirname(join(REPO_ROOT, p.source))));
    let timer: Timer | undefined;
    for (const dir of watched) {
      watch(dir, (_event, file) => {
        if (!file?.endsWith('.md')) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          try {
            sync();
          } catch (error) {
            console.error(`[sync] ${(error as Error).message}`);
          }
        }, 100);
      });
    }
    console.log(`[sync] watching ${watched.size} folders`);
  }
}
