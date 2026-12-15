import type { CSSProperties } from 'react';
import { Icon, type IconName } from '@/components/Icon';
import { LogoMark } from '@/components/Logo';
import { L, type Lang } from '@/lib/i18n';
import type { Tone } from '@/lib/site';
import s from './Hub.module.css';

type Node = { id: string; en: string; icon: IconName; x: number; y: number };
export type Branch = Node & { tone: Tone; kids: Node[] };

// positions on a 1000 x 600 board; the core sits at 500, 300
const CORE = { x: 500, y: 300 };
export const PRESET_MAP: Branch[] = [
  { id: 'Klinik', en: 'Clinic', icon: 'solar:stethoscope-bold-duotone', tone: 'teal', x: 330, y: 190, kids: [
    { id: 'Pasien', en: 'Patients', icon: 'solar:user-rounded-bold-duotone', x: 130, y: 130 },
    { id: 'Stok obat', en: 'Medicine stock', icon: 'solar:box-bold-duotone', x: 130, y: 250 },
  ] },
  { id: 'Yayasan', en: 'Foundation', icon: 'solar:hand-heart-bold-duotone', tone: 'pink', x: 330, y: 410, kids: [
    { id: 'Donasi', en: 'Donations', icon: 'solar:hand-money-bold-duotone', x: 130, y: 350 },
    { id: 'Relawan', en: 'Volunteers', icon: 'solar:users-group-rounded-bold-duotone', x: 130, y: 470 },
  ] },
  { id: 'Sekolah', en: 'School', icon: 'solar:square-academic-cap-bold-duotone', tone: 'blue', x: 670, y: 190, kids: [
    { id: 'Siswa', en: 'Students', icon: 'solar:users-group-two-rounded-bold-duotone', x: 870, y: 130 },
    { id: 'Izin siswa', en: 'Student leave', icon: 'solar:document-text-bold-duotone', x: 870, y: 250 },
  ] },
  { id: 'Kepegawaian', en: 'HR', icon: 'solar:case-round-bold-duotone', tone: 'orange', x: 670, y: 410, kids: [
    { id: 'Cuti', en: 'Leave', icon: 'solar:calendar-bold-duotone', x: 870, y: 350 },
    { id: 'Absensi', en: 'Attendance', icon: 'solar:clock-circle-bold-duotone', x: 870, y: 470 },
  ] },
];

// a soft S between two points, flat where it leaves each node
const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y}C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
};

const at = (n: { x: number; y: number }) => ({ '--x': `${n.x / 10}%`, '--y': `${n.y / 6}%` }) as CSSProperties;

// the apps Mustaka reaches through HTTP Request or Webhook, spaced round the core on an ellipse
const APPS: [IconName, string, Tone][] = [
  ['logos:google-gmail', 'Gmail', 'pink'],
  ['logos:google-drive', 'Google Drive', 'amber'],
  ['logos:google-calendar', 'Google Calendar', 'blue'],
  ['logos:google-meet', 'Google Meet', 'green'],
  ['logos:slack-icon', 'Slack', 'violet'],
  ['logos:whatsapp-icon', 'WhatsApp', 'green'],
  ['logos:telegram', 'Telegram', 'blue'],
  ['logos:microsoft-teams', 'Microsoft Teams', 'indigo'],
  ['logos:notion-icon', 'Notion', 'slate'],
  ['logos:shopify', 'Shopify', 'green'],
  ['logos:zoom-icon', 'Zoom', 'blue'],
  ['logos:github-icon', 'GitHub', 'slate'],
];
export const INTEGRATION_MAP: Branch[] = APPS.map(([icon, name, tone], i) => {
  const a = ((-75 + i * 30) * Math.PI) / 180;
  return { id: name, en: name, icon, tone, x: Math.round(500 + 390 * Math.cos(a)), y: Math.round(300 + 235 * Math.sin(a)), kids: [] };
});

/** Mustaka in the centre, branches round it: four kinds of organisation with their data, or the apps it connects to. */
export function Hub({ lang, branches, caption }: { lang: Lang; branches: Branch[]; caption: string }) {
  return (
    <figure className={s.hub} data-tone="violet">
      <div className={s.board} data-flat={branches.every((b) => !b.kids.length) || undefined}>
        <svg className={s.lines} viewBox="0 0 1000 600" aria-hidden="true">
          {branches.map((b, i) => (
            <g key={b.id} data-tone={b.tone} style={{ '--d': `${i * -0.7}s` } as CSSProperties}>
              <path d={curve(CORE, b)} />
              <path className={s.flow} d={curve(CORE, b)} pathLength={100} />
              {b.kids.map((k) => (
                <g key={k.id}>
                  <path d={curve(b, k)} />
                  <path className={s.flow} d={curve(b, k)} pathLength={100} />
                </g>
              ))}
            </g>
          ))}
        </svg>

        <span className={s.core} style={at(CORE)}><LogoMark className={s.mark} />Mustaka</span>

        {branches.map((b) => (
          <div key={b.id} className={s.branch} data-tone={b.tone}>
            <span className={b.kids.length ? `${s.node} ${s.spoke}` : s.node} style={at(b)}><Icon name={b.icon} size={20} />{L(lang, b.id, b.en)}</span>
            <div className={s.kids}>
              {b.kids.map((k) => (
                <span key={k.id} className={s.node} style={at(k)}><Icon name={k.icon} size={18} />{L(lang, k.id, k.en)}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className={s.caption}>{caption}</figcaption>
    </figure>
  );
}
