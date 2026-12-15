/// <reference types="bun" />
/**
 * Takes the screenshots used by the Panduan pages, from a running Mustaka with the demo data.
 *
 *   bun run db:reset && bun run db:seed && bun run dev     (the mustaka repository, in another terminal)
 *   bun run docs:screenshots                               (here)
 *   bun run docs:screenshots record-panel workflow-editor  (only these)
 *
 * It drives the local Google Chrome (no browser download) and writes PNGs to public/images/guide.
 * MUSTAKA_URL, MUSTAKA_EMAIL and MUSTAKA_PASSWORD override the defaults, which match the seed.
 */
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, type Page } from 'playwright-core';

const BASE = process.env.MUSTAKA_URL ?? 'http://localhost:3000';
const EMAIL = process.env.MUSTAKA_EMAIL ?? 'admin@mustaka.test';
const PASSWORD = process.env.MUSTAKA_PASSWORD ?? process.env.SEED_PASSWORD ?? 'password';
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = resolve(import.meta.dir, '../public/images/guide');

interface Shot {
  name: string;
  path: string;
  /** signed out, for the sign-in page */
  anonymous?: boolean;
  developer?: boolean;
  /** what to do after the page settles, before the picture */
  act?: (page: Page) => Promise<void>;
}

const SHOTS: Shot[] = [
  { name: 'sign-in', path: '/sign-in', anonymous: true },
  { name: 'dashboard', path: '/dashboard' },
  { name: 'records-table', path: '/entity/student' },
  {
    name: 'record-panel',
    path: '/entity/student',
    act: async (page) => {
      await page.getByRole('button', { name: 'Lihat detail' }).first().click();
    },
  },
  {
    name: 'filter',
    path: '/entity/student',
    act: async (page) => {
      await page.getByRole('button', { name: 'Filter', exact: true }).click();
      await page.getByRole('button', { name: 'Tambah filter' }).click();
    },
  },
  {
    name: 'import-csv',
    path: '/entity/student',
    act: async (page) => {
      await page.getByRole('button', { name: 'Impor', exact: true }).click();
    },
  },
  { name: 'structure-canvas', path: '/structure', developer: true },
  {
    name: 'new-entity',
    path: '/entity/student',
    developer: true,
    act: async (page) => {
      await page.getByRole('button', { name: 'Buat', exact: true }).click();
      await page.getByRole('menuitem', { name: 'Entity' }).click();
    },
  },
  {
    name: 'developer-mode',
    path: '/entity/student',
    developer: true,
  },
  { name: 'workflow-list', path: '/workflow' },
  {
    name: 'workflow-editor',
    path: '/workflow',
    act: async (page) => {
      await page.getByText('Pendaftaran siswa baru').first().click();
      await page.getByRole('button', { name: 'Buka', exact: true }).first().click();
      await page.waitForURL(/\/workflow\/[0-9a-f-]{36}/);
    },
  },
  { name: 'forms', path: '/workflow/forms' },
  { name: 'executions', path: '/workflow/executions' },
  { name: 'tasks', path: '/tasks/semua' },
  {
    name: 'task-detail',
    path: '/tasks/semua',
    act: async (page) => {
      await page.getByText('Terima calon siswa?').first().click();
    },
  },
  { name: 'people', path: '/people' },
  { name: 'roles', path: '/people/roles' },
  { name: 'log', path: '/log' },
  { name: 'settings', path: '/settings/overview' },
  { name: 'organizations', path: '/settings/organization' },
];

async function settle(page: Page) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(800);
}

async function signIn(page: Page) {
  await page.goto(`${BASE}/sign-in`);
  await page.getByLabel('Email').fill(EMAIL);
  await page.locator('input#password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Masuk', exact: true }).click();
  await page.waitForURL((url) => !url.pathname.startsWith('/sign-in'));
}

const only = process.argv.slice(2);
const shots = only.length ? SHOTS.filter((s) => only.includes(s.name)) : SHOTS;
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME });
const options = { viewport: { width: 1440, height: 900 }, colorScheme: 'light' as const, locale: 'id-ID' };
const signedIn = await browser.newContext(options);
await signedIn.addInitScript(() => localStorage.setItem('theme', 'light'));
await signIn(await signedIn.newPage());

let failed = 0;
for (const shot of shots) {
  const context = shot.anonymous ? await browser.newContext(options) : signedIn;
  const page = await context.newPage();
  try {
    await page.goto(`${BASE}/`);
    await page.evaluate((on) => {
      localStorage.setItem('theme', 'light');
      if (on) localStorage.setItem('mustaka.developer', 'on');
      else localStorage.removeItem('mustaka.developer');
    }, Boolean(shot.developer));
    await page.goto(`${BASE}${shot.path}`);
    await settle(page);
    if (shot.act) {
      await shot.act(page);
      await settle(page);
    }
    await page.screenshot({ path: join(OUT, `${shot.name}.png`) });
    console.log(`[shot] ${shot.name}`);
  } catch (error) {
    failed++;
    console.error(`[shot] ${shot.name} failed: ${(error as Error).message.split('\n')[0]}`);
  } finally {
    await page.close();
    if (shot.anonymous) await context.close();
  }
}

await browser.close();
process.exit(failed ? 1 : 0);
