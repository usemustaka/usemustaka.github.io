import type { CSSProperties } from 'react';
import { Icon, type IconName } from '@/components/Icon';
import { LogoMark } from '@/components/Logo';
import { L, type Lang } from '@/lib/i18n';
import { MODULES, type Tone } from '@/lib/site';
import s from './Mocks.module.css';

// HTML stand-ins for product screenshots. Swap each one for a real screenshot when it arrives.
// The data is generic on purpose: customers, leave requests, stock, never one industry.

const initials = (n: string) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');

function Status({ lang, st }: { lang: Lang; st: string }) {
  const label = { active: L(lang, 'Aktif', 'Active'), review: L(lang, 'Ditinjau', 'In review'), new: L(lang, 'Baru', 'New') }[st];
  return <span className={s.status} data-st={st}>{label}</span>;
}

function Avatar({ name, tone }: { name: string; tone: number }) {
  return <span className={s.avatar} data-tone={tone}>{initials(name)}</span>;
}

/** The full app window shown on the laptop in the hero, drawn after the real Mustaka screens (an icon rail, the
    menu, the work area, the side panel). It plays one conversation with the Assistant: the request is typed and sent,
    the Assistant thinks and types a draft (a table, a form and an approval flow), and nothing changes until you
    approve; approved changes land in the draft, because the Assistant never publishes (mustaka.md 3 and 4.9). Sized in em so it scales with its container; the pointer's
    path in Mocks.module.css is measured on this layout. */
export function AppWindow({ lang }: { lang: Lang }) {
  const sessions: { group: string; items: { t: string; on?: boolean }[] }[] = [
    { group: L(lang, 'Hari ini', 'Today'), items: [
      { t: L(lang, 'Formulir pengajuan cuti', 'Leave request form'), on: true },
      { t: L(lang, 'Cari cuti bulan ini', 'Find this month’s leave') },
    ] },
    { group: L(lang, 'Minggu ini', 'This week'), items: [
      { t: L(lang, 'Tabel inventaris kantor', 'Office inventory table') },
      { t: L(lang, 'Alur pembelian barang', 'Purchase approval flow') },
      { t: L(lang, 'Ringkas laporan bulanan', 'Sum up the monthly report') },
    ] },
  ];
  const changes: { icon: IconName; t: string; d: string }[] = [
    { icon: 'solar:database-linear', t: L(lang, 'Tabel Cuti', 'Leave table'), d: L(lang, '5 kolom', '5 columns') },
    { icon: 'solar:clipboard-list-linear', t: L(lang, 'Formulir Pengajuan cuti', 'Leave request form'), d: L(lang, '5 pertanyaan', '5 questions') },
    { icon: 'solar:routing-2-linear', t: L(lang, 'Alur persetujuan atasan', 'Manager approval flow'), d: L(lang, '2 langkah', '2 steps') },
  ];
  // the five questions the Assistant announces; the Leave table gets the same five columns
  const fields: { t: string; kind: 'text' | 'select' | 'date' | 'area'; hint: string; icon?: IconName }[] = [
    { t: L(lang, 'Nama karyawan', 'Employee name'), kind: 'text', hint: L(lang, 'Nama lengkap', 'Full name') },
    { t: L(lang, 'Jenis cuti', 'Leave type'), kind: 'select', hint: L(lang, 'Pilih jenis cuti', 'Choose a type'), icon: 'solar:alt-arrow-down-linear' },
    { t: L(lang, 'Tanggal mulai', 'Start date'), kind: 'date', hint: L(lang, 'hh/bb/tttt', 'dd/mm/yyyy'), icon: 'solar:calendar-linear' },
    { t: L(lang, 'Tanggal selesai', 'End date'), kind: 'date', hint: L(lang, 'hh/bb/tttt', 'dd/mm/yyyy'), icon: 'solar:calendar-linear' },
    { t: L(lang, 'Alasan', 'Reason'), kind: 'area', hint: L(lang, 'Tulis alasan cuti…', 'Write the reason…') },
  ];
  const dot = (st: string, t: string) => <span className={s.dotSt} data-st={st}>{t}</span>;
  const ask = L(lang, 'Buatkan formulir pengajuan cuti untuk karyawan.', 'Make a leave request form for our staff.');
  const reply = L(lang, 'Ini drafnya: 5 pertanyaan, jawaban masuk ke tabel Cuti, lalu atasan diminta menyetujui.', 'Here is a draft: 5 questions, answers go to the Leave table, then the manager is asked to approve.');
  // the reply is typed word by word: each word carries its place, the CSS staggers them
  const typed = reply.split(' ').map((w, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{w} </span>);
  return (
    <div className={s.app} role="img" aria-label={L(lang,
      'Tampilan Mustaka: Asisten AI mengusulkan tabel, formulir, dan alur persetujuan cuti, dan menunggu persetujuan Anda sebelum ada yang berubah.',
      'Mustaka screen: the AI Assistant proposes a leave table, form, and approval flow, and waits for your approval before anything changes.')}>
      <nav className={s.rail}>
        <span className={s.railLogo}><LogoMark /></span>
        <span className={s.railItem}><Icon name="solar:chart-square-linear" size={18} /></span>
        <span className={s.railItem}><Icon name="solar:database-linear" size={18} /></span>
        <span className={s.railItem}><Icon name="solar:routing-2-linear" size={18} /></span>
        <span className={s.railItem}><Icon name="solar:checklist-minimalistic-linear" size={18} /><em className={s.swap}><span>5</span><span>4</span></em></span>
        <span className={s.railItem} data-on><Icon name="solar:magic-stick-3-linear" size={18} /></span>
        <span className={s.railGap} />
        <span className={s.railItem}><Icon name="solar:history-linear" size={18} /></span>
        <span className={s.railItem}><Icon name="solar:settings-linear" size={18} /></span>
        <span className={s.railMe}>D</span>
      </nav>

      <aside className={s.side}>
        <div className={s.sideOrg}><span className={s.orgDot}>MD</span><b>Mustaka Demo</b><Icon name="solar:sort-vertical-linear" size={14} /></div>
        <span className={s.sideNew}><Icon name="solar:add-circle-linear" size={14} />{L(lang, 'Sesi baru', 'New session')}</span>
        {sessions.map((g) => (
          <div key={g.group} className={s.sideGroup}>
            <small>{g.group}</small>
            {g.items.map((m) => (
              <span key={m.t} className={s.sideItem} data-on={m.on || undefined}><Icon name="solar:chat-round-line-linear" size={16} /><span>{m.t}</span></span>
            ))}
          </div>
        ))}
        <span className={s.sideFoot}><Icon name="solar:double-alt-arrow-left-linear" size={14} />{L(lang, 'Ciutkan navigasi', 'Collapse menu')}</span>
      </aside>

      <div className={s.main}>
        <div className={s.top}>
          <span className={s.ghost}><Icon name="solar:sidebar-minimalistic-linear" size={16} /></span>
          <span className={s.tab}><Icon name="solar:magic-stick-3-linear" size={14} />{L(lang, 'Formulir pengajuan cuti', 'Leave request form')}</span>
          <span className={s.topActions}>
            <span className={s.btn}><Icon name="solar:history-linear" size={14} />{L(lang, 'Riwayat', 'History')}</span>
          </span>
        </div>
        <div className={s.thread}>
          {/* before the first message: the empty chat, as the app opens a new session */}
          <div className={s.empty}>
            <span className={s.emptyMark}><Icon name="solar:magic-stick-3-linear" size={20} /></span>
            <b>{L(lang, 'Apa yang ingin Anda buat hari ini?', 'What would you like to build today?')}</b>
            <small>{L(lang, 'Minta tabel, formulir, atau alur. Tidak ada yang berubah sebelum Anda setuju.', 'Ask for a table, a form, or a flow. Nothing changes until you approve.')}</small>
          </div>
          <p className={s.msgMe}>{ask}</p>
          <div className={`${s.msgBot} ${s.thinking}`}>
            <span className={s.botMark}><Icon name="solar:magic-stick-3-linear" size={14} /></span>
            <span className={s.dots}>{L(lang, 'Berpikir', 'Thinking')}<i /><i /><i /></span>
          </div>
          <div className={`${s.msgBot} ${s.answer}`}>
            <span className={s.botMark}><Icon name="solar:magic-stick-3-linear" size={14} /></span>
            <div className={s.botBody}>
              <p className={s.typed}>{typed}</p>
              <div className={s.proposal}>
                <span className={s.proposalHead}>{L(lang, 'Usulan perubahan', 'Proposed changes')} <em>3</em></span>
                {changes.map((c) => (
                  <span key={c.t} className={s.change}>
                    <Icon name="solar:add-square-linear" size={14} className={s.plus} />
                    <span className={s.logo}><Icon name={c.icon} size={14} /></span>
                    <b>{c.t}</b>
                    <small>{c.d}</small>
                  </span>
                ))}
                <span className={s.proposalActions}>
                  <span className={s.btn}><Icon name="solar:pen-linear" size={14} />{L(lang, 'Ubah', 'Edit')}</span>
                  <span className={`${s.btnDark} ${s.approve}`}>
                    <Icon name="solar:check-read-linear" size={14} />
                    <span className={s.swap}><span>{L(lang, 'Setujui', 'Approve')}</span><span>{L(lang, 'Disetujui', 'Approved')}</span></span>
                  </span>
                </span>
              </div>
              <p className={s.safe}><Icon name="solar:shield-check-linear" size={13} />{L(lang, 'Belum ada yang berubah sampai Anda setuju.', 'Nothing changes until you approve.')}</p>
            </div>
          </div>
          <div className={`${s.msgBot} ${s.newLog}`}>
            <span className={s.botMark}><Icon name="solar:magic-stick-3-linear" size={14} /></span>
            <p className={s.botBody}>{L(lang, 'Disetujui. Perubahan masuk ke draf, terbitkan kapan Anda siap.', 'Approved. The changes are in your draft; publish whenever you are ready.')}</p>
          </div>
        </div>
        <div className={s.composer}>
          <span className={s.field}>
            <span className={s.hint}>{L(lang, 'Tanya atau minta sesuatu…', 'Ask or request something…')}</span>
            <span className={s.typing}>{ask}</span>
          </span>
          <Icon name="solar:paperclip-linear" size={14} />
          <span className={s.send}><Icon name="solar:arrow-up-linear" size={14} /></span>
        </div>
        <span className={s.appToast}><Icon name="solar:check-circle-bold" size={14} />{L(lang, 'Usulan disetujui', 'Proposal approved')}</span>
      </div>

      <div className={s.panel}>
        <div className={s.panelBar}><b>{L(lang, 'Pratinjau draf', 'Draft preview')}</b><Icon name="solar:close-linear" size={15} /></div>
        {/* until the Assistant proposes something there is no draft to preview */}
        <div className={`${s.empty} ${s.panelEmpty}`}>
          <span className={s.emptyMark}><Icon name="solar:document-add-linear" size={20} /></span>
          <b>{L(lang, 'Belum ada draf', 'No draft yet')}</b>
          <small>{L(lang, 'Usulan dari Asisten akan tampil di sini.', 'What the Assistant proposes shows up here.')}</small>
        </div>
        <div className={s.panelHead}>
          <span className={`${s.logo} ${s.logoLg}`}><Icon name="solar:clipboard-list-linear" size={20} /></span>
          <span>
            <b>{L(lang, 'Pengajuan cuti', 'Leave request')}</b>
            <small className={s.swap}>{dot('warn', L(lang, 'Menunggu persetujuan', 'Waiting for approval'))}{dot('ok', L(lang, 'Masuk ke draf', 'In the draft'))}</small>
          </span>
        </div>
        <div className={s.panelTabs}><span data-on>{L(lang, 'Formulir', 'Form')}</span><span>{L(lang, 'Tabel', 'Table')}</span><span>{L(lang, 'Alur', 'Flow')}</span></div>
        <div className={s.fields}>
          {/* each question drawn as its own kind of control: text, a dropdown, dates, a text area */}
          {fields.map((f) => (
            <label key={f.t}>
              {f.t}
              <span data-kind={f.kind}><em>{f.hint}</em>{f.icon && <Icon name={f.icon} size={14} />}</span>
            </label>
          ))}
          <span className={s.submitPreview}>{L(lang, 'Kirim pengajuan', 'Send request')}</span>
        </div>
      </div>
      {/* a pointer that works the screen: approves the proposal, then checks the draft */}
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
      <span className={s.toast}><Icon name="solar:check-circle-bold" size={14} />{L(lang, 'Tersimpan', 'Saved')}</span>
    </div>
  );
}

type Step = { icon: IconName; tone: Tone; t: string; st: 'done' | 'run' | 'wait' };

/** Steps one after another, the first done, the second running, the rest waiting. */
function Steps({ steps }: { steps: Step[] }) {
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

/** A workflow on its canvas: a leave form reaches the manager, who approves it; the rejected branch waits unused.
    Nodes sit at percent positions and the SVG draws the links in the same 0 to 100 space, centre to centre, behind
    the nodes. A narrow card stacks the tree top to bottom, a wide one lays it out left to right (container query). */
export function FlowMock({ lang }: { lang: Lang }) {
  const nodes: { id: string; icon: IconName; t: string; meta?: string }[] = [
    { id: 'form', icon: 'solar:clipboard-list-linear', t: L(lang, 'Formulir cuti', 'Leave form'), meta: L(lang, '3 hari', '3 days') },
    { id: 'boss', icon: 'solar:user-check-rounded-linear', t: L(lang, 'Atasan', 'Manager') },
    { id: 'ok', icon: 'solar:check-read-linear', t: L(lang, 'Disetujui', 'Approved') },
    { id: 'no', icon: 'solar:close-circle-linear', t: L(lang, 'Ditolak', 'Rejected') },
  ];
  const link = (d: string, idle?: boolean) => <path d={d} className={idle ? s.idle : s.live} vectorEffect="non-scaling-stroke" />;
  return (
    <div className={`${s.mini} ${s.canvas}`} role="img" aria-label={L(lang,
      'Workflow: formulir cuti masuk ke atasan lalu disetujui; cabang ditolak tidak terpakai.',
      'Workflow: a leave form goes to the manager and is approved; the rejected branch stays unused.')}>
      <div className={s.board}>
        <svg className={s.links} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <g className={s.wide}>{link('M16 50H46')}{link('M46 50H63V24H80')}{link('M63 50V76H80', true)}</g>
          <g className={s.tall}>{link('M50 14V44')}{link('M50 44V62H26V80')}{link('M50 62H74V80', true)}</g>
        </svg>
        {nodes.map((n) => (
          <span key={n.id} className={s.cnode} data-id={n.id}>
            <Icon name={n.icon} size={15} />
            {n.t}
            {n.meta && <small>{n.meta}</small>}
            {n.id === 'ok' && <i className={s.tick} />}
          </span>
        ))}
      </div>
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
          <li>{L(lang, 'Jenis cuti', 'Leave type')}</li>
          <li>{L(lang, 'Tanggal mulai', 'Start date')}</li>
          <li>{L(lang, 'Tanggal selesai', 'End date')}</li>
          <li>{L(lang, 'Alasan', 'Reason')}</li>
        </ul>
        <div className={s.botActions}>
          <span className={s.btnDark}>{L(lang, 'Setujui', 'Approve')}</span>
          <span className={s.btn}>{L(lang, 'Ubah', 'Edit')}</span>
        </div>
      </div>
      <p className={s.note}><Icon name="solar:shield-check-bold-duotone" size={14} /> {L(lang, 'Belum ada yang berubah sampai Anda setuju', 'Nothing changes until you approve')}</p>
    </div>
  );
}

/** Three small assistant bots peeking up from the bottom edge: soft bodies, glowing capsule eyes, no faces
    beyond that. Drawn for Mustaka, purely decorative. */
export function Crew() {
  const eye = (x: number, y: number, h: number, r: number) => (
    <rect x={x} y={y} width={h * 0.46} height={h} rx={h * 0.23} fill="#fff" transform={`rotate(${r} ${x + h * 0.23} ${y + h / 2})`} />
  );
  return (
    <svg className={s.crew} viewBox="0 0 300 130" aria-hidden="true">
      <g className={s.bean} transform="rotate(-8 64 110)">
        <circle cx="64" cy="104" r="34" fill="#14b8a6" />
        <g className={s.eyes}>{eye(49, 82, 22, 14)}{eye(67, 82, 22, 14)}</g>
      </g>
      <g className={s.dome}>
        <path d="M150 26c30 0 52 10 58 38 4 20 2 40 2 76H90c0-36-2-56 2-76 6-28 28-38 58-38Z" fill="#6366f1" />
        <path d="M150 26c30 0 52 10 58 38 4 20 2 40 2 76H90c0-36-2-56 2-76 6-28 28-38 58-38Z" fill="url(#crew-shine)" />
        <g className={s.eyes}>{eye(126, 52, 36, 12)}{eye(156, 52, 36, 12)}</g>
      </g>
      <g className={s.cube} transform="rotate(7 248 110)">
        <path d="M248 66c20 0 34 16 36 36 1 12 0 24 0 38h-72c0-16-2-28 0-40 3-20 16-34 36-34Z" fill="#f59e0b" />
        <g className={s.eyes}>{eye(232, 84, 24, 14)}{eye(252, 84, 24, 14)}</g>
      </g>
      <defs>
        <radialGradient id="crew-shine" cx="0.3" cy="0.2" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** One inbox for every request: notifications stream in, the newest on top with its own button. */
export function InboxMock({ lang }: { lang: Lang }) {
  const notes = [
    { who: 'Arif Rahman', tone: 2, t: L(lang, 'Tugas baru: setujui cuti', 'New task: approve leave'), d: L(lang, 'Arif Rahman, 3 hari, menunggu Anda', 'Arif Rahman, 3 days, waiting for you'), at: L(lang, 'baru', 'now'), open: true },
    { who: 'Sari Putri', tone: 5, t: L(lang, 'Sari menyetujui pembelian', 'Sari approved a purchase'), d: L(lang, 'Laptop kantor, bagian Umum', 'Office laptop, General affairs'), at: '4m' },
    { who: 'Dedi Kurnia', tone: 3, t: L(lang, 'Data pelanggan diperbarui', 'Customer data updated'), d: L(lang, '12 baris diubah oleh Dedi', '12 rows changed by Dedi'), at: '12m' },
  ];
  return (
    <div className={`${s.mini} ${s.inbox}`}>
      {notes.map((n) => (
        <div key={n.t} className={s.note}>
          <Avatar name={n.who} tone={n.tone} />
          <span className={s.noteText}>
            <b>{n.t}{!n.open && <time>{n.at}</time>}</b>
            <small>{n.d}</small>
          </span>
          {n.open && <span className={s.btnDark}>{L(lang, 'Buka', 'Open')}</span>}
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
        <span className={`${s.btnDark} ${s.submit}`}>{L(lang, 'Kirim', 'Submit')}</span>
      </div>
      <span className={s.qr}><Icon name="solar:qr-code-bold" size={48} /></span>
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

/** Every change on record: a timeline of who did what and when, the newest on top with the value it changed. */
export function LogMock({ lang }: { lang: Lang }) {
  const rows = [
    { who: 'Dedi Kurnia', tone: 3, t: L(lang, 'mengubah Status Rina Wulandari', 'changed the status of Rina Wulandari'), at: '09.41', diff: true },
    { who: 'Sari Putri', tone: 5, t: L(lang, 'menyetujui cuti Arif Rahman', 'approved leave for Arif Rahman'), at: '09.12' },
    { who: 'Admin', tone: 1, t: L(lang, 'memberi peran Atasan ke Galih Saputra', 'gave Galih Saputra the Manager role'), at: '08.55' },
  ];
  return (
    <div className={`${s.mini} ${s.log}`}>
      {rows.map((r) => (
        <div key={r.t} className={s.logRow}>
          <Avatar name={r.who} tone={r.tone} />
          <span className={s.logText}>
            <span><b>{r.who.split(' ')[0]}</b> {r.t}</span>
            {r.diff && (
              <span className={s.diff}>
                <s>{L(lang, 'Prospek', 'Lead')}</s>
                <Icon name="solar:arrow-right-linear" size={12} />
                <Status lang={lang} st="active" />
              </span>
            )}
          </span>
          <time>{r.at}</time>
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

/* ---------- the questions' illustrations: one small scene per answer */

/** What it is for: the answer's own examples. */
export function UsesMock({ lang }: { lang: Lang }) {
  const uses = [
    { icon: 'solar:users-group-rounded-bold-duotone', tone: 'blue', t: L(lang, 'Pelanggan', 'Customers') },
    { icon: 'solar:box-bold-duotone', tone: 'amber', t: L(lang, 'Stok', 'Stock') },
    { icon: 'solar:calendar-bold-duotone', tone: 'green', t: L(lang, 'Cuti karyawan', 'Staff leave') },
    { icon: 'solar:clipboard-list-bold-duotone', tone: 'violet', t: L(lang, 'Pendaftaran', 'Sign-ups') },
    { icon: 'solar:wallet-money-bold-duotone', tone: 'pink', t: L(lang, 'Pengajuan dana', 'Expense requests') },
    { icon: 'solar:add-circle-bold-duotone', tone: 'slate', t: L(lang, 'Dan banyak lagi', 'And much more') },
  ] as const;
  return (
    <div className={`${s.mini} ${s.uses}`}>
      {uses.map((u) => (
        <span key={u.t} className={s.use} data-tone={u.tone}><Icon name={u.icon} size={22} />{u.t}</span>
      ))}
    </div>
  );
}

/** Old data: a spreadsheet comes in, its columns are matched, the rows to fix are flagged. */
export function ImportMock({ lang }: { lang: Lang }) {
  const cols = [[L(lang, 'Nama', 'Name'), L(lang, 'Nama', 'Name')], [L(lang, 'Kota', 'City'), L(lang, 'Kota', 'City')], [L(lang, 'No. HP', 'Mobile'), L(lang, 'Telepon', 'Phone')]];
  return (
    <div className={`${s.mini} ${s.sheet}`} data-tone="blue">
      <span className={s.file}><Icon name="solar:file-text-bold-duotone" size={18} /> {L(lang, 'pelanggan.xlsx', 'customers.xlsx')}<em>{L(lang, '248 baris', '248 rows')}</em></span>
      <div className={s.map}>
        {cols.map(([a, b]) => (
          <span key={a + b}><i>{a}</i><Icon name="solar:arrow-right-linear" size={14} /><b>{b}</b><Icon name="solar:check-circle-bold" size={16} className={s.ok} /></span>
        ))}
      </div>
      <p className={s.dup}><Icon name="solar:danger-triangle-bold-duotone" size={14} /> {L(lang, '2 baris perlu diperbaiki', '2 rows need fixing')} <u>{L(lang, 'Lihat', 'Show')}</u></p>
    </div>
  );
}

/** Where the data lives: your server or Mustaka Cloud, backed up every day. */
export function WhereMock({ lang }: { lang: Lang }) {
  return (
    <div className={`${s.mini} ${s.where}`}>
      <span className={s.place} data-tone="violet"><Icon name="solar:server-square-bold-duotone" size={30} /><b>{L(lang, 'Server sendiri', 'Your own server')}</b></span>
      <span className={s.or}>{L(lang, 'atau', 'or')}</span>
      <span className={s.place} data-tone="blue"><Icon name="solar:cloud-bold-duotone" size={30} /><b>Mustaka Cloud</b></span>
      <p className={s.note}><Icon name="solar:shield-check-bold-duotone" size={14} /> {L(lang, 'Cadangan otomatis setiap hari', 'Backed up automatically every day')}</p>
    </div>
  );
}

/** AI is optional: the switch is off and everything else keeps working. */
export function AiOffMock({ lang }: { lang: Lang }) {
  const rest = MODULES.filter((m) => m.slug !== 'assistant').slice(0, 4);
  return (
    <div className={`${s.mini} ${s.sheet}`} data-tone="indigo">
      <div className={s.setting}>
        <Icon name="solar:magic-stick-3-bold-duotone" size={20} />
        <span><b>{L(lang, 'Asisten AI', 'AI Assistant')}</b><small>{L(lang, 'Mati untuk semua orang', 'Off for everyone')}</small></span>
        <i className={s.switch} />
      </div>
      <div className={s.running}>
        {rest.map((m) => (
          <span key={m.slug} data-tone={m.tone}><Icon name={m.icon} size={16} />{L(lang, m.name.id, m.name.en)}<Icon name="solar:check-circle-bold" size={14} className={s.ok} /></span>
        ))}
      </div>
    </div>
  );
}

/** The price: three ways to run it, each priced on request. */
export function PriceMock({ lang }: { lang: Lang }) {
  const plans = [
    { icon: 'solar:cloud-bold-duotone', tone: 'blue', t: 'Cloud' },
    { icon: 'solar:server-square-bold-duotone', tone: 'violet', t: 'Self-host' },
    { icon: 'solar:buildings-2-bold-duotone', tone: 'orange', t: 'Enterprise' },
  ] as const;
  return (
    <div className={`${s.mini} ${s.sheet}`} data-tone="amber">
      {plans.map((p) => (
        <span key={p.t} className={s.plan} data-tone={p.tone}><Icon name={p.icon} size={20} /><b>{p.t}</b><em className={s.btn}>{L(lang, 'Minta penawaran', 'Request a quote')}</em></span>
      ))}
    </div>
  );
}

/** What Mustaka is: the scattered spreadsheet, chat and monthly report, brought into one place. */
export function TogetherMock({ lang }: { lang: Lang }) {
  const loose = [
    { icon: 'brand:google-sheets', tone: 'green', t: 'Spreadsheet', r: '-6deg' },
    { icon: 'logos:whatsapp-icon', tone: 'green', t: L(lang, 'Persetujuan di chat', 'Approvals in chat'), r: '4deg' },
    { icon: 'brand:google-docs', tone: 'blue', t: L(lang, 'Laporan bulanan', 'Monthly report'), r: '-3deg' },
  ] as const;
  const one = [L(lang, 'Data', 'Data'), L(lang, 'Persetujuan', 'Approvals'), L(lang, 'Laporan', 'Reports')];
  return (
    <div className={`${s.mini} ${s.together}`}>
      <div className={s.loose}>
        {loose.map((x) => (
          <span key={x.t} data-tone={x.tone} style={{ rotate: x.r }}><Icon name={x.icon} size={18} />{x.t}</span>
        ))}
      </div>
      <Icon name="solar:arrow-right-linear" size={22} className={s.into} />
      <div className={s.one}>
        <b><LogoMark className={s.oneMark} /> Mustaka</b>
        {one.map((t) => <span key={t}>{t}<Icon name="solar:check-circle-bold" size={14} className={s.ok} /></span>)}
      </div>
    </div>
  );
}

/** One app on a laptop, a tablet and a phone, drawn like the hero's screen: the laptop shows the rail, the menu and
    the table; the tablet the table alone; the phone the rows as cards. The devices overlap like a product shot and
    are sized in container units, so the set scales as one on any screen. The second row turns from review to
    active on all three at once: the same data, current everywhere. */
export function DevicesMock() {
  const rows = (n: number) => ['ok', 'warn', 'ok', 'new', 'ok', 'ok', 'ok'].slice(0, n).map((st, i) => <i key={i} data-st={st} />);
  return (
    <div className={`${s.mini} ${s.devices}`}>
      <div className={s.laptop}>
        <div className={s.bezel}>
          <div className={s.scr}>
            <span className={s.dRail}><b /></span>
            <span className={s.dSide}><b /><b data-on /><b /><b /><b /></span>
            <span className={s.dMain}><span className={s.dBar} /><span className={s.dRows}>{rows(7)}</span></span>
          </div>
        </div>
        <span className={s.base} />
      </div>
      <div className={s.tablet}>
        <div className={s.bezel}>
          <div className={s.scr}><span className={s.dMain}><span className={s.dBar} /><span className={s.dRows}>{rows(7)}</span></span></div>
        </div>
      </div>
      <div className={s.phoneDevice}>
        <div className={s.bezel}>
          <div className={s.scr}><span className={s.dMain}><span className={s.dBar} /><span className={s.dRows} data-cards>{rows(4)}</span></span></div>
        </div>
      </div>
    </div>
  );
}

/** How to start: ask for a demo, see it for your needs, then run it on the cloud or your own server. */
export function StartMock({ lang }: { lang: Lang }) {
  return (
    <Steps steps={[
      { icon: 'solar:letter-bold-duotone', tone: 'amber', t: L(lang, 'Minta demo', 'Request a demo'), st: 'done' },
      { icon: 'solar:presentation-graph-bold-duotone', tone: 'violet', t: L(lang, 'Demo sesuai kebutuhan Anda', 'A demo for your needs'), st: 'run' },
      { icon: 'solar:rocket-2-bold-duotone', tone: 'blue', t: L(lang, 'Mulai di Cloud atau server sendiri', 'Start on the cloud or your own server'), st: 'wait' },
    ]} />
  );
}
