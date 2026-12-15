import type { CSSProperties } from 'react';
import { Icon, type IconName } from '@/components/Icon';
import { LogoMark } from '@/components/Logo';
import { L, type Lang } from '@/lib/i18n';
import type { Tone } from '@/lib/site';
import s from './Hub.module.css';

type Node = { id: string; en: string; icon: IconName; x: number; y: number };
export type Branch = Node & { tone: Tone; kids: Node[]; tag?: { id: string; en: string } };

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

// what Mustaka talks to: Email is built in, everything else goes through HTTP Request or Webhook
const BUILT = { id: 'Bawaan', en: 'Built in' };
const HTTP = { id: 'Lewat HTTP', en: 'Through HTTP' };
export const INTEGRATION_MAP: Branch[] = [
  { id: 'Email', en: 'Email', icon: 'solar:letter-bold-duotone', tone: 'blue', tag: BUILT, x: 330, y: 190, kids: [
    { id: 'SMTP', en: 'SMTP', icon: 'solar:server-square-bold-duotone', x: 130, y: 130 },
    { id: 'Resend', en: 'Resend', icon: 'logos:resend-icon', x: 130, y: 250 },
  ] },
  { id: 'Data masuk', en: 'Incoming data', icon: 'solar:inbox-in-bold-duotone', tone: 'violet', tag: { id: 'Lewat Webhook', en: 'Through Webhook' }, x: 330, y: 410, kids: [
    { id: 'Shopify', en: 'Shopify', icon: 'logos:shopify', x: 130, y: 350 },
    { id: 'GitHub', en: 'GitHub', icon: 'logos:github-icon', x: 130, y: 470 },
  ] },
  { id: 'Chat', en: 'Chat', icon: 'solar:chat-round-dots-bold-duotone', tone: 'green', tag: HTTP, x: 670, y: 190, kids: [
    { id: 'Slack', en: 'Slack', icon: 'logos:slack-icon', x: 870, y: 130 },
    { id: 'WhatsApp', en: 'WhatsApp', icon: 'logos:whatsapp-icon', x: 870, y: 250 },
  ] },
  { id: 'Dokumen', en: 'Documents', icon: 'solar:document-text-bold-duotone', tone: 'amber', tag: HTTP, x: 670, y: 410, kids: [
    { id: 'Google Drive', en: 'Google Drive', icon: 'logos:google-drive', x: 870, y: 350 },
    { id: 'Notion', en: 'Notion', icon: 'logos:notion-icon', x: 870, y: 470 },
  ] },
];

/** Mustaka in the centre, four branches round it, each with two leaves: the presets map or the integrations map. */
export function Hub({ lang, branches, caption }: { lang: Lang; branches: Branch[]; caption: string }) {
  return (
    <figure className={s.hub} data-tone="violet">
      <div className={s.board}>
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
            <span className={`${s.node} ${s.spoke}`} style={at(b)}><Icon name={b.icon} size={20} />{L(lang, b.id, b.en)}{b.tag && <small className={s.tag}>{L(lang, b.tag.id, b.tag.en)}</small>}</span>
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
