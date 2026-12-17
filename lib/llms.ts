import { href } from './i18n';
import { PAGES, SITE } from './meta';
import { LINKS, MODULES } from './site';

/** The product half of /llms.txt and /llms-full.txt: what Mustaka is, the facts an answer may quote, the pages, and
    the modules. Facts are the brief's allowed claims only (mustaka.md §6): no prices, no customer counts, AI never
    changes data on its own, integrations beyond Email, HTTP Request and Webhook go through HTTP or Webhook. */
export function siteLlms() {
  const home = PAGES.index;
  const pages = Object.entries(PAGES).map(([page, c]) =>
    `- [${c.title.en}](${SITE}${href('en', page)}): ${c.description.en} Indonesian: ${SITE}${href('id', page)}`);
  const modules = MODULES.map((m) => `- ${m.name.en} (${m.name.id}): ${m.short.en}`);
  return `# Mustaka

> ${home.description.en}

Mustaka is a closed-source app to run your data and your work in one place: tables, forms, approvals, tasks, dashboards, and reports. The site is in Indonesian at ${SITE}/ and in English at ${SITE}/en/.

## Key facts

- Runs on Mustaka Cloud or on your own server (self-host); the data stays yours.
- The AI Assistant is optional. It proposes tables, forms, and flows, and nothing changes until a person approves.
- Built-in integrations: Email (SMTP, Resend), HTTP Request, and Webhook. Other services connect through HTTP Request or Webhook.
- Realtime updates, a full log of every change, access per person, two-step verification, and daily backups (7 daily, 4 weekly, 6 monthly) that can be restored.
- Self-hosted updates: back up, get the new version, pull the image and start, check. Database changes only add; if an update fails, the change is undone and the old version keeps running. There is no automatic rollback.
- Ready-made presets: School and HR (Kepegawaian).
- No public prices. Demos and quotes through ${LINKS.email}.

## Pages

${pages.join('\n')}

## Modules

${modules.join('\n')}
`;
}

/** joins the product half and the docs' own llms text, whose top heading becomes a section */
export async function withSite(docs: Response) {
  // the docs' links are site-relative; absolute ones still work once the file is read away from the site
  const text = (await docs.text()).replace(/^# .*\n/, '## Documentation\n').replaceAll('](/', `](${SITE}/`);
  return new Response(`${siteLlms()}\n${text}`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
