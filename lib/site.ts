import type { IconName } from '@/components/Icon';

export const LINKS = {
  docs: 'https://app.mustaka.id/docs',
  login: 'https://app.mustaka.id/login',
  register: 'https://app.mustaka.id/register',
  email: 'info@sekeco.id',
  demo: {
    id: 'mailto:info@sekeco.id?subject=Minta%20demo%20Mustaka',
    en: 'mailto:info@sekeco.id?subject=Mustaka%20demo%20request',
  },
  quote: {
    id: 'mailto:info@sekeco.id?subject=Penawaran%20Mustaka',
    en: 'mailto:info@sekeco.id?subject=Mustaka%20quote',
  },
};

type Text = { id: string; en: string };

export type Module = {
  slug: string;
  icon: IconName;
  name: Text;
  short: Text;
};

/** The product modules, in the order the navbar, footer, and features page show them. */
export const MODULES: Module[] = [
  { slug: 'data', icon: 'solar:database-bold-duotone', name: { id: 'Data', en: 'Data' }, short: { id: 'Tabel ala spreadsheet', en: 'Spreadsheet-style tables' } },
  { slug: 'workflow', icon: 'solar:routing-2-bold-duotone', name: { id: 'Workflow', en: 'Workflow' }, short: { id: 'Persetujuan otomatis', en: 'Approvals on autopilot' } },
  { slug: 'forms', icon: 'solar:clipboard-list-bold-duotone', name: { id: 'Formulir', en: 'Forms' }, short: { id: 'Tautan dan QR', en: 'Share by link or QR' } },
  { slug: 'tasks', icon: 'solar:inbox-bold-duotone', name: { id: 'Tugas', en: 'Tasks' }, short: { id: 'Satu kotak masuk', en: 'One inbox for requests' } },
  { slug: 'dashboards', icon: 'solar:pie-chart-2-bold-duotone', name: { id: 'Dasbor', en: 'Dashboards' }, short: { id: 'Angka selalu terbaru', en: 'Always current numbers' } },
  { slug: 'assistant', icon: 'solar:magic-stick-3-bold-duotone', name: { id: 'Asisten AI', en: 'AI Assistant' }, short: { id: 'Membantu, Anda memutuskan', en: 'Helps, you decide' } },
  { slug: 'people', icon: 'solar:users-group-rounded-bold-duotone', name: { id: 'Orang', en: 'People' }, short: { id: 'Satu orang, satu catatan', en: 'One person, one record' } },
  { slug: 'access', icon: 'solar:shield-keyhole-bold-duotone', name: { id: 'Akses dan privasi', en: 'Access and privacy' }, short: { id: 'Lihat bagiannya saja', en: 'Only what is theirs' } },
  { slug: 'log', icon: 'solar:history-bold-duotone', name: { id: 'Log', en: 'Log' }, short: { id: 'Semua perubahan tercatat', en: 'Every change on record' } },
];
