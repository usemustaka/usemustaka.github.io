import type { IconName } from '@/components/Icon';

export const LINKS = {
  login: 'https://cloud.mustaka.id/sign-in',
  email: 'info@sekeco.id',
  demo: 'mailto:info@sekeco.id?subject=Mustaka%20demo%20request',
  quote: {
    id: 'mailto:info@sekeco.id?subject=Penawaran%20Mustaka',
    en: 'mailto:info@sekeco.id?subject=Mustaka%20quote',
  },
};

type Text = { id: string; en: string };

/** Icon colours (globals.css [data-tone]); icons are bright, text keeps the logo's colours. */
export type Tone = 'blue' | 'violet' | 'amber' | 'green' | 'pink' | 'indigo' | 'orange' | 'teal' | 'slate';

export type Module = {
  slug: string;
  icon: IconName;
  tone: Tone;
  name: Text;
  short: Text;
};

/** The product modules, in the order the navbar, footer, and features page show them. */
export const MODULES: Module[] = [
  { slug: 'data', icon: 'solar:database-bold-duotone', tone: 'blue', name: { id: 'Data', en: 'Data' }, short: { id: 'Tabel ala spreadsheet', en: 'Spreadsheet-style tables' } },
  { slug: 'workflow', icon: 'solar:routing-2-bold-duotone', tone: 'violet', name: { id: 'Workflow', en: 'Workflow' }, short: { id: 'Persetujuan otomatis', en: 'Approvals on autopilot' } },
  { slug: 'forms', icon: 'solar:clipboard-list-bold-duotone', tone: 'amber', name: { id: 'Formulir', en: 'Forms' }, short: { id: 'Tautan dan QR', en: 'Share by link or QR' } },
  { slug: 'tasks', icon: 'solar:inbox-bold-duotone', tone: 'green', name: { id: 'Tugas', en: 'Tasks' }, short: { id: 'Satu kotak masuk', en: 'One inbox for requests' } },
  { slug: 'dashboards', icon: 'solar:pie-chart-2-bold-duotone', tone: 'pink', name: { id: 'Dasbor', en: 'Dashboards' }, short: { id: 'Angka selalu terbaru', en: 'Always current numbers' } },
  { slug: 'assistant', icon: 'solar:magic-stick-3-bold-duotone', tone: 'indigo', name: { id: 'Asisten AI', en: 'AI Assistant' }, short: { id: 'Membantu, Anda memutuskan', en: 'Helps, you decide' } },
  { slug: 'people', icon: 'solar:users-group-rounded-bold-duotone', tone: 'orange', name: { id: 'Orang', en: 'People' }, short: { id: 'Satu orang, satu catatan', en: 'One person, one record' } },
  { slug: 'access', icon: 'solar:shield-keyhole-bold-duotone', tone: 'teal', name: { id: 'Akses dan privasi', en: 'Access and privacy' }, short: { id: 'Lihat bagiannya saja', en: 'Only what is theirs' } },
  { slug: 'log', icon: 'solar:history-bold-duotone', tone: 'slate', name: { id: 'Log', en: 'Log' }, short: { id: 'Semua perubahan tercatat', en: 'Every change on record' } },
];

// Built in: what Mustaka ships with. Everything in CONNECTED is reached through an HTTP request or a webhook,
// never claimed as a native integration (mustaka.md section 6).
export const CONNECTED: { icon: IconName; name: string }[] = [
  { icon: 'brand:google-docs', name: 'Google Docs' },
  { icon: 'brand:google-sheets', name: 'Google Sheets' },
  { icon: 'logos:slack-icon', name: 'Slack' },
  { icon: 'logos:telegram', name: 'Telegram' },
  { icon: 'logos:whatsapp-icon', name: 'WhatsApp' },
  { icon: 'logos:microsoft-teams', name: 'Microsoft Teams' },
  { icon: 'logos:discord-icon', name: 'Discord' },
  { icon: 'logos:google-gmail', name: 'Gmail' },
  { icon: 'logos:google-calendar', name: 'Google Calendar' },
  { icon: 'logos:google-meet', name: 'Google Meet' },
  { icon: 'logos:google-drive', name: 'Google Drive' },
  { icon: 'logos:notion-icon', name: 'Notion' },
  { icon: 'logos:airtable', name: 'Airtable' },
  { icon: 'logos:trello', name: 'Trello' },
  { icon: 'logos:asana-icon', name: 'Asana' },
  { icon: 'logos:jira', name: 'Jira' },
  { icon: 'logos:hubspot', name: 'HubSpot' },
  { icon: 'logos:shopify', name: 'Shopify' },
  { icon: 'logos:stripe', name: 'Stripe' },
  { icon: 'logos:mailchimp-freddie', name: 'Mailchimp' },
  { icon: 'logos:zoom-icon', name: 'Zoom' },
  { icon: 'logos:dropbox', name: 'Dropbox' },
  { icon: 'logos:github-icon', name: 'GitHub' },
  { icon: 'logos:openai-icon', name: 'OpenAI' },
];
