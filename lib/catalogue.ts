import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { IconName } from '@/components/Icon';
import type { Tone } from './site';

// The feature catalogue is read from section 4 of mustaka.md at build time, so no feature is typed by hand.

export type Status = 'Tersedia' | 'Menyusul';
export type Row = { id: string; en: string; status: Status };
export type Group = { gid: string; id: string; en: string; icon: IconName; tone: Tone; rows: Row[] };

const GROUP_EN = ['Building the structure', 'Data and tables', 'Access, roles, organisations', 'Workflow', 'Public forms',
  'Tasks and approvals', 'Dashboards and analytics', 'People', 'Sharing, real time, Assistant',
  'Log, accounts, settings, integrations, operations'];
const GROUP_ICON: IconName[] = ['solar:widget-4-bold-duotone', 'solar:database-bold-duotone', 'solar:shield-keyhole-bold-duotone',
  'solar:routing-2-bold-duotone', 'solar:clipboard-list-bold-duotone', 'solar:inbox-bold-duotone', 'solar:pie-chart-2-bold-duotone',
  'solar:users-group-rounded-bold-duotone', 'solar:magic-stick-3-bold-duotone', 'solar:settings-bold-duotone'];

// the page copy uses commas, not em dashes; markdown code ticks are not page text
const GROUP_TONE: Tone[] = ['indigo', 'blue', 'teal', 'violet', 'amber', 'green', 'pink', 'orange', 'indigo', 'slate'];

const clean = (t: string) => t.replace(/\s*[—–]\s*/g, ', ').replace(/`/g, '');

export function catalogue(): Group[] {
  const md = readFileSync(path.join(process.cwd(), 'mustaka.md'), 'utf8');
  const sec = md.slice(md.indexOf('## 4. Katalog Fitur Lengkap'), md.indexOf('## 5. Bank Copy'));
  return sec.split('\n### ').slice(1).map((g, i) => {
    const rows = g.split('\n')
      .filter((r) => r.startsWith('|') && !r.startsWith('| ---') && !r.includes('Fitur (ID)'))
      .map((r) => {
        const [id, en, status] = r.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
        return { id: clean(id), en: clean(en), status: status as Status };
      });
    return { gid: `g${i + 1}`, id: g.split('\n')[0].replace(/^4\.\d+\s+/, '').trim(), en: GROUP_EN[i], icon: GROUP_ICON[i], tone: GROUP_TONE[i], rows };
  });
}
