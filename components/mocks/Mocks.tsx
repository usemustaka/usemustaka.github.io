import type { CSSProperties } from 'react';
import { Icon } from '@/components/Icon';
import { L, type Lang } from '@/lib/i18n';
import { MODULES } from '@/lib/site';
import s from './Mocks.module.css';

// HTML stand-ins for product screenshots. Swap each one for a real screenshot when it arrives.
// The data is generic on purpose: customers, leave requests, stock, never one industry.

const CUSTOMERS = [
  { name: 'Rina Wulandari', city: 'Bandung', st: 'active', value: '12.400.000', at: '2m', tone: 1 },
  { name: 'Arif Rahman', city: 'Surabaya', st: 'review', value: '8.150.000', at: '18m', tone: 2 },
  { name: 'Citra Lestari', city: 'Jakarta', st: 'active', value: '21.900.000', at: '1h', tone: 3 },
  { name: 'Dimas Ardiansyah', city: 'Medan', st: 'new', value: '3.200.000', at: '2h', tone: 4 },
  { name: 'Fitri Nurhaliza', city: 'Makassar', st: 'active', value: '15.750.000', at: '3h', tone: 5 },
  { name: 'Galih Saputra', city: 'Semarang', st: 'active', value: '6.480.000', at: '5h', tone: 1 },
  { name: 'Hana Kurnia', city: 'Denpasar', st: 'review', value: '9.900.000', at: '1d', tone: 2 },
];

const initials = (n: string) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');

function Status({ lang, st }: { lang: Lang; st: string }) {
  const label = { active: L(lang, 'Aktif', 'Active'), review: L(lang, 'Ditinjau', 'In review'), new: L(lang, 'Baru', 'New') }[st];
  return <span className={s.status} data-st={st}>{label}</span>;
}

function Avatar({ name, tone }: { name: string; tone: number }) {
  return <span className={s.avatar} data-tone={tone}>{initials(name)}</span>;
}

/** The full app window shown on the laptop in the hero. Sized in em so it scales with its container. */
export function AppWindow({ lang }: { lang: Lang }) {
  return (
    <div className={s.app} data-tone="blue" role="img" aria-label={L(lang,
      'Tampilan Mustaka: tabel Pelanggan di tengah, detail Rina Wulandari terbuka di kanan dengan riwayat perubahan.',
      'Mustaka screen: the Customers table in the middle, Rina Wulandari open on the right with her change history.')}>
      <aside className={s.side}>
        <div className={s.sideOrg}><span className={s.orgDot}>M</span> Mustaka Demo</div>
        {MODULES.filter((m) => m.slug !== 'access').map((m) => (
          <span key={m.slug} className={s.sideItem} data-tone={m.tone} data-on={m.slug === 'data' || undefined}>
            <Icon name={m.icon} size={16} />
            {L(lang, m.name.id, m.name.en)}
            {m.slug === 'tasks' && <em className={s.swap}><span>5</span><span>4</span></em>}
          </span>
        ))}
      </aside>
      <div className={s.main}>
        <div className={s.top}>
          <span className={s.crumb}>{L(lang, 'Data', 'Data')} <i>/</i> <b>{L(lang, 'Pelanggan', 'Customers')}</b></span>
          <span className={s.search}><Icon name="solar:magnifer-linear" size={14} /> {L(lang, 'Cari apa saja', 'Search anything')} <kbd>⌘K</kbd></span>
        </div>
        <div className={s.tabs}>
          <span data-on>{L(lang, 'Semua', 'All')} <em>248</em></span>
          <span>{L(lang, 'Perlu ditinjau', 'Needs review')} <em>12</em></span>
          <span>{L(lang, 'Bulan ini', 'This month')} <em>37</em></span>
        </div>
        <div className={s.table}>
          <div className={s.thead}>
            <span>{L(lang, 'Nama', 'Name')}</span><span>{L(lang, 'Kota', 'City')}</span><span>Status</span><span>{L(lang, 'Nilai (Rp)', 'Value (IDR)')}</span><span>{L(lang, 'Diubah', 'Edited')}</span>
          </div>
          {CUSTOMERS.map((c, i) => (
            <div key={c.name} className={s.trow} data-on={i === 0 || undefined}>
              <span className={s.who}><Avatar name={c.name} tone={c.tone} />{c.name}</span>
              <span>{c.city}</span>
              {i === 1
                ? <span className={s.swap}><Status lang={lang} st={c.st} /><Status lang={lang} st="active" /></span>
                : <span><Status lang={lang} st={c.st} /></span>}
              {i === 0
                ? <span className={`${s.num} ${s.editCell}`}><span className={s.swap}><span>{c.value}</span><span>13.150.000</span></span></span>
                : <span className={s.num}>{c.value}</span>}
              <span className="muted">{c.at}</span>
            </div>
          ))}
        </div>
        <span className={s.appToast}><Icon name="solar:check-circle-bold" size={14} />{L(lang, 'Tersimpan', 'Saved')}</span>
      </div>
      <div className={s.panel}>
        <div className={s.panelHead}>
          <Avatar name="Rina Wulandari" tone={1} />
          <span><b>Rina Wulandari</b><small>{L(lang, 'Pelanggan sejak Mar 2024', 'Customer since Mar 2024')}</small></span>
        </div>
        <div className={s.panelTabs}><span data-on>{L(lang, 'Ringkasan', 'Summary')}</span><span>{L(lang, 'Terkait', 'Related')}</span><span>{L(lang, 'Riwayat', 'History')}</span></div>
        <dl className={s.fields}>
          <dt>Email</dt><dd>rina@contoh.id</dd>
          <dt>{L(lang, 'Kota', 'City')}</dt><dd>Bandung</dd>
          <dt>{L(lang, 'Penanggung jawab', 'Owner')}</dt><dd>Dedi K.</dd>
          <dt>Status</dt><dd><Status lang={lang} st="active" /></dd>
        </dl>
        <ul className={s.history}>
          <li className={s.newLog}><Icon name="solar:pen-new-square-bold-duotone" size={14} />{L(lang, 'Nilai diubah oleh Anda', 'Value changed by you')}<time>{L(lang, 'baru', 'now')}</time></li>
          <li><Icon name="solar:pen-new-square-bold-duotone" size={14} />{L(lang, 'Status diubah ke Aktif oleh Dedi', 'Status set to Active by Dedi')}<time>2m</time></li>
          <li><Icon name="solar:check-circle-bold" size={14} />{L(lang, 'Disetujui oleh Sari', 'Approved by Sari')}<time>1h</time></li>
          <li><Icon name="solar:clipboard-list-bold-duotone" size={14} />{L(lang, 'Masuk lewat formulir', 'Came in through a form')}<time>1d</time></li>
        </ul>
      </div>
      {/* a pointer that works the screen: edits a value, saves it, approves a review */}
      <span className={s.cursor} aria-hidden="true"><Icon name="solar:cursor-bold" size={22} /></span>
    </div>
  );
}

export function TableMock({ lang }: { lang: Lang }) {
  return (
    <div className={s.mini} data-tone="blue">
      <div className={s.grid}>
        <span className={s.gh}>{L(lang, 'Barang', 'Item')}</span><span className={s.gh}>{L(lang, 'Stok', 'Stock')}</span><span className={s.gh}>{L(lang, 'Gudang', 'Warehouse')}</span><span className={s.gh}>Status</span>
        {[
          [L(lang, 'Kertas A4', 'A4 paper'), '320', 'Jakarta', 'active'],
          [L(lang, 'Tinta printer', 'Printer ink'), '14', 'Bandung', 'review'],
          [L(lang, 'Kursi kerja', 'Office chair'), '42', 'Jakarta', 'active'],
          [L(lang, 'Map dokumen', 'Document folder'), '6', 'Surabaya', 'new'],
        ].map(([a, b, c, d], i) => (
          <div key={a} className={s.gr}>
            <span>{a}</span>
            <span className={s.num} data-cell={i === 1 || undefined}>{b}</span>
            <span>{c}</span>
            <span><Status lang={lang} st={d} /></span>
          </div>
        ))}
      </div>
      <span className={s.toast}><Icon name="solar:check-circle-bold" size={14} /> {L(lang, 'Tersimpan', 'Saved')} <u>{L(lang, 'Urungkan', 'Undo')}</u></span>
    </div>
  );
}

export function FlowMock({ lang }: { lang: Lang }) {
  const steps = [
    { icon: 'solar:clipboard-list-bold-duotone', tone: 'amber', t: L(lang, 'Pengajuan cuti masuk', 'Leave request arrives'), st: 'done' },
    { icon: 'solar:user-check-rounded-bold-duotone', tone: 'violet', t: L(lang, 'Minta persetujuan atasan', 'Ask the manager to approve'), st: 'run' },
    { icon: 'solar:letter-linear', tone: 'blue', t: L(lang, 'Kirim email ke karyawan', 'Email the employee'), st: 'wait' },
  ] as const;
  return (
    <div className={`${s.mini} ${s.flow}`}>
      {steps.map((x) => (
        <div key={x.t} className={s.node} data-st={x.st} data-tone={x.tone}>
          <span className={s.nodeIcon}><Icon name={x.icon} size={18} /></span>
          <span>{x.t}</span>
          <i className={s.nodeDot} />
        </div>
      ))}
    </div>
  );
}

export function ChartMock({ lang }: { lang: Lang }) {
  const bars = [42, 58, 50, 72, 64, 88];
  const months = L(lang, ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'], ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']);
  return (
    <div className={`${s.mini} ${s.chart}`} data-tone="pink">
      <div className={s.kpi}>
        <small>{L(lang, 'Penjualan bulan ini', 'Sales this month')}</small>
        <b>Rp 184 jt</b>
        <span className={s.up}>+12%</span>
      </div>
      <div className={s.bars}>
        {bars.map((h, i) => (
          <span key={months[i]} style={{ '--h': `${h}%` } as CSSProperties} data-on={i === bars.length - 1 || undefined}>
            <i>{months[i]}</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export function AssistantMock({ lang }: { lang: Lang }) {
  return (
    <div className={`${s.mini} ${s.chat}`} data-tone="indigo">
      <p className={s.me}>{L(lang, 'Buatkan formulir pengajuan cuti.', 'Make me a leave request form.')}</p>
      <div className={s.bot}>
        <span className={s.botHead}><Icon name="solar:magic-stick-3-bold-duotone" size={16} /> {L(lang, 'Asisten', 'Assistant')}</span>
        <p>{L(lang, 'Ini drafnya: 5 pertanyaan, jawaban masuk ke tabel Cuti.', 'Here is a draft: 5 questions, answers go to the Leave table.')}</p>
        <ul className={s.draft}>
          <li>{L(lang, 'Nama karyawan', 'Employee name')}</li>
          <li>{L(lang, 'Tanggal mulai dan selesai', 'Start and end date')}</li>
          <li>{L(lang, 'Alasan', 'Reason')}</li>
        </ul>
        <div className={s.botActions}>
          <span className={s.approve}>{L(lang, 'Setujui', 'Approve')}</span>
          <span>{L(lang, 'Ubah', 'Edit')}</span>
        </div>
      </div>
      <p className={s.note}><Icon name="solar:shield-check-bold-duotone" size={14} /> {L(lang, 'Belum ada yang berubah sampai Anda setuju', 'Nothing changes until you approve')}</p>
    </div>
  );
}

/** Three small assistant characters peeking up from the bottom edge: drawn for Mustaka, purely decorative. */
export function Crew() {
  return (
    <svg className={s.crew} viewBox="0 0 300 130" aria-hidden="true">
      <g className={s.bean}>
        <ellipse cx="72" cy="100" rx="38" ry="42" fill="#f472b6" />
        <g className={s.eyes}>
          <ellipse cx="60" cy="88" rx="7" ry="9" fill="#fff" />
          <ellipse cx="84" cy="88" rx="7" ry="9" fill="#fff" />
          <circle cx="62" cy="85" r="3.6" fill="#0b0c0e" />
          <circle cx="86" cy="85" r="3.6" fill="#0b0c0e" />
        </g>
      </g>
      <g className={s.dome}>
        <path d="M150 32c34 0 58 26 58 62v46H92V94c0-36 24-62 58-62Z" fill="#6366f1" />
        <path d="M150 32v-14" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" />
        <path className={s.spark} d="M150 2l3.4 8.6L162 14l-8.6 3.4L150 26l-3.4-8.6L138 14l8.6-3.4Z" fill="#fbbf24" />
        <g className={s.eyes}>
          <ellipse cx="134" cy="72" rx="9" ry="12" fill="#fff" />
          <ellipse cx="166" cy="72" rx="9" ry="12" fill="#fff" />
          <circle cx="137" cy="67" r="4.6" fill="#0b0c0e" />
          <circle cx="169" cy="67" r="4.6" fill="#0b0c0e" />
        </g>
        <path d="M142 92q8 7 16 0" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </g>
      <g className={s.cube}>
        <rect x="222" y="70" width="58" height="76" rx="22" fill="#fbbf24" transform="rotate(8 251 108)" />
        <g className={s.eyes}>
          <rect x="236" y="88" width="9" height="15" rx="4.5" fill="#0b0c0e" transform="rotate(8 251 108)" />
          <rect x="256" y="91" width="9" height="15" rx="4.5" fill="#0b0c0e" transform="rotate(8 251 108)" />
        </g>
      </g>
    </svg>
  );
}

export function InboxMock({ lang }: { lang: Lang }) {
  const items = [
    { t: L(lang, 'Cuti 3 hari, Arif Rahman', '3 days leave, Arif Rahman'), d: L(lang, 'Hari ini', 'Today'), late: true },
    { t: L(lang, 'Pembelian laptop baru', 'New laptop purchase'), d: L(lang, 'Besok', 'Tomorrow') },
    { t: L(lang, 'Perbaikan data pelanggan', 'Customer data fix'), d: L(lang, '18 Des', 'Dec 18') },
  ];
  return (
    <div className={`${s.mini} ${s.inbox}`} data-tone="green">
      {items.map((x) => (
        <div key={x.t} className={s.task}>
          <Icon name="solar:inbox-bold-duotone" size={16} />
          <span>{x.t}</span>
          <em data-late={x.late || undefined}>{x.d}</em>
        </div>
      ))}
    </div>
  );
}

export function FormMock({ lang }: { lang: Lang }) {
  return (
    <div className={`${s.mini} ${s.form}`} data-tone="amber">
      <div className={s.phone}>
        <b>{L(lang, 'Pendaftaran acara', 'Event sign-up')}</b>
        <label>{L(lang, 'Nama lengkap', 'Full name')}<span /></label>
        <label>Email<span /></label>
        <span className={s.submit}>{L(lang, 'Kirim', 'Submit')}</span>
      </div>
      <span className={s.qr}><Icon name="solar:qr-code-bold-duotone" size={44} /></span>
    </div>
  );
}

export function AccessMock({ lang }: { lang: Lang }) {
  const rows = [
    { role: 'Admin', v: ['edit', 'edit', 'edit'] },
    { role: L(lang, 'Atasan', 'Manager'), v: ['edit', 'view', 'view'] },
    { role: L(lang, 'Staf', 'Staff'), v: ['view', 'view', 'hide'] },
  ];
  const icon = { edit: 'solar:pen-new-square-bold-duotone', view: 'solar:eye-bold-duotone', hide: 'solar:lock-password-bold-duotone' } as const;
  return (
    <div className={`${s.mini} ${s.access}`} data-tone="teal">
      <span />
      <span className={s.gh}>{L(lang, 'Nama', 'Name')}</span>
      <span className={s.gh}>{L(lang, 'Kontak', 'Contact')}</span>
      <span className={s.gh}>{L(lang, 'Gaji', 'Salary')}</span>
      {rows.map((r) => (
        <div key={r.role} className={s.gr}>
          <b>{r.role}</b>
          {r.v.map((v, i) => <span key={i} className={s.perm} data-p={v}><Icon name={icon[v as keyof typeof icon]} size={16} /></span>)}
        </div>
      ))}
    </div>
  );
}

export function LogMock({ lang }: { lang: Lang }) {
  const rows = [
    { who: 'Dedi K.', t: L(lang, 'mengubah Status pelanggan Rina Wulandari', 'changed the status of customer Rina Wulandari'), at: '09.41', tag: L(lang, 'Data', 'Data'), tone: 'blue' },
    { who: 'Sari P.', t: L(lang, 'menyetujui cuti Arif Rahman', 'approved leave for Arif Rahman'), at: '09.12', tag: 'Workflow', tone: 'violet' },
    { who: 'Admin', t: L(lang, 'memberi peran Atasan ke Galih Saputra', 'gave Galih Saputra the Manager role'), at: '08.55', tag: L(lang, 'Akses', 'Access'), tone: 'teal' },
  ];
  return (
    <div className={`${s.mini} ${s.log}`}>
      {rows.map((r) => (
        <div key={r.t} className={s.logRow}>
          <time>{r.at}</time>
          <span><b>{r.who}</b> {r.t}</span>
          <em data-tone={r.tone}>{r.tag}</em>
        </div>
      ))}
    </div>
  );
}

export function PeopleMock({ lang }: { lang: Lang }) {
  return (
    <div className={`${s.mini} ${s.people}`} data-tone="orange">
      <div className={s.personHead}>
        <Avatar name="Sari Pratiwi" tone={3} />
        <span><b>Sari Pratiwi</b><small>{L(lang, 'Satu catatan, tiga peran', 'One record, three roles')}</small></span>
      </div>
      <div className={s.chips}>
        <span>{L(lang, 'Karyawan', 'Employee')}</span><span>{L(lang, 'Pelanggan', 'Customer')}</span><span>{L(lang, 'Relawan', 'Volunteer')}</span>
      </div>
      <p className={s.dup}><Icon name="solar:users-group-rounded-bold-duotone" size={14} /> {L(lang, '1 kemungkinan data ganda ditemukan', '1 possible duplicate found')} <u>{L(lang, 'Gabungkan', 'Merge')}</u></p>
    </div>
  );
}
