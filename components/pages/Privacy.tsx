import type { CSSProperties, ReactNode } from 'react';
import { privacyPoints } from '@/components/home/Home';
import h from '@/components/home/Hero.module.css';
import home from '@/components/home/Home.module.css';
import { Icon, type IconName } from '@/components/Icon';
import { L, href, type Lang } from '@/lib/i18n';
import { LINKS, type Tone } from '@/lib/site';
import s from './Privacy.module.css';
import c from './PrivacyStage.module.css';

/** Privacy and security: where the data lives, who sees what, and how it stays safe on Cloud, Self-host, and Enterprise. */
export function Privacy({ lang }: { lang: Lang }) {
  return (
    <>
      <Stage lang={lang} />
      <Access lang={lang} />
      <Modes lang={lang} />
      <Protect lang={lang} />
      <Updates lang={lang} />
      <Documents lang={lang} />
    </>
  );
}

const SPOTS = [['7%', '18%', '-10deg'], ['14%', '60%', '8deg'], ['5%', '84%', '-4deg'], ['88%', '14%', '9deg'], ['93%', '52%', '-8deg'], ['84%', '82%', '5deg']];

function Stage({ lang }: { lang: Lang }) {
  const modes = [
    { id: 'cloud', icon: 'solar:cloud-bold-duotone' as IconName, tone: 'blue', name: 'Cloud' },
    { id: 'self-host', icon: 'solar:server-square-bold-duotone' as IconName, tone: 'green', name: 'Self-host' },
    { id: 'enterprise', icon: 'solar:buildings-2-bold-duotone' as IconName, tone: 'orange', name: 'Enterprise' },
  ];
  return (
    <section className={`section ${s.top}`} data-entrance>
      <div className="container">
        <div className={`${c.stage} ${s.stage}`} data-tone="teal">
          <div className={c.tiles} aria-hidden="true">
            {privacyPoints(lang).map((p, i) => (
              <span key={p.t} className={c.tile} data-tone={p.tone} style={{ '--x': SPOTS[i][0], '--y': SPOTS[i][1], '--r': SPOTS[i][2], '--d': `${i * -1.3}s`, '--dx': parseFloat(SPOTS[i][0]) < 50 ? '-160px' : '160px', '--i': i } as CSSProperties}>
                <Icon name={p.icon} size={34} />
              </span>
            ))}
          </div>
          <div className={c.center}>
            <span className={h.badge}>
              <Icon name="solar:shield-keyhole-bold-duotone" size={16} />
              {L(lang, 'Privasi dan keamanan', 'Privacy and security')}
            </span>
            <h1 className={`${h.title} ${c.title}`}>
              {L(lang, 'Data Anda,', 'Your data,')}
              <span className={h.line}>
                <span className={h.pill} aria-hidden="true">
                  <span className={h.chevrons}>
                    <Icon name="solar:alt-arrow-right-bold" size={40} />
                    <Icon name="solar:alt-arrow-right-bold" size={40} />
                    <Icon name="solar:alt-arrow-right-bold" size={40} />
                  </span>
                  <span className={h.knob}>
                    <span className={h.lockOpen}><Icon name="solar:lock-keyhole-minimalistic-unlocked-bold" size={40} /></span>
                    <span className={h.lockShut}><Icon name="solar:lock-keyhole-minimalistic-bold" size={40} /></span>
                  </span>
                </span>
                {L(lang, ' aturan Anda.', ' your rules.')}
              </span>
            </h1>
            <p className={h.sub}>
              {L(lang, 'Anda yang memegang ', 'You hold ')}
              <mark className={h.markSoft}>{L(lang, 'datanya', 'the data')}</mark>
              {L(lang, ', Anda yang menentukan ', ', and you decide ')}
              <mark className={h.markDark}>{L(lang, 'siapa boleh melihat', 'who gets to see it')}</mark>.
            </p>
            <nav className={s.jump} aria-label={L(lang, 'Cara pakai', 'Ways to run it')}>
              {modes.map((m) => (
                <a key={m.id} href={`#${m.id}`} data-tone={m.tone}>
                  <Icon name={m.icon} size={20} />
                  {m.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Who sees what: the same table seen by three roles in turn, columns and rows locking as the role changes. */
function Access({ lang }: { lang: Lang }) {
  const roles = ['Admin', L(lang, 'Keuangan', 'Finance'), L(lang, 'Staf', 'Staff')];
  const rows = [
    { name: 'Rina Wijaya', unit: L(lang, 'Penjualan', 'Sales'), pay: '12.500.000', phone: '0812 4410 22', mine: true },
    { name: 'Bayu Pratama', unit: L(lang, 'Penjualan', 'Sales'), pay: '9.800.000', phone: '0813 9022 51', mine: true },
    { name: 'Sari Lestari', unit: L(lang, 'Gudang', 'Warehouse'), pay: '8.200.000', phone: '0857 3318 06', mine: false },
    { name: 'Dimas Arya', unit: L(lang, 'Keuangan', 'Finance'), pay: '11.000.000', phone: '0821 7754 90', mine: false },
  ];
  const points: { icon: IconName; t: string; d: string }[] = [
    { icon: 'solar:users-group-rounded-bold-duotone', t: L(lang, 'Per peran', 'By role'), d: L(lang, 'Tentukan peran mana yang boleh melihat, menambah, mengubah, atau mengarsipkan data.', 'Decide which roles can view, add, edit, or archive data.') },
    { icon: 'solar:eye-closed-bold-duotone', t: L(lang, 'Per kolom', 'By column'), d: L(lang, 'Sembunyikan kolom tertentu, atau buat hanya bisa dibaca.', 'Hide a column, or make it read only.') },
    { icon: 'solar:list-check-bold-duotone', t: L(lang, 'Per baris', 'By row'), d: L(lang, 'Batasi ke data organisasinya, data buatannya, atau data dirinya sendiri.', "Limit people to their organisation's rows, the rows they created, or their own record.") },
    { icon: 'solar:user-check-bold-duotone', t: L(lang, 'Bisa diperiksa', 'Easy to check'), d: L(lang, 'Lihat sebagai orang lain tanpa bisa mengubah apa pun, dan cek dari mana sebuah izin berasal.', 'View as someone else without changing anything, and check where a permission comes from.') },
  ];
  const lock = <span className={s.lock}><Icon name="solar:lock-keyhole-minimalistic-bold" size={14} /></span>;

  return (
    <section className="section" id="access">
      <div className={`container ${s.split}`}>
        <div className={s.copy}>
          <span className="eyebrow" data-tone="teal"><Icon name="solar:shield-user-bold-duotone" size={18} /> {L(lang, 'Akses', 'Access')}</span>
          <h2 className="h-section">{L(lang, 'Setiap orang melihat bagiannya saja.', 'Everyone sees only their part.')}</h2>
          <p className="lead">{L(lang, 'Atur akses sampai ke kolom tertentu.', 'Set access down to a single column.')}</p>
          <ul className={s.points}>
            {points.map((p) => (
              <li key={p.t} data-tone="teal">
                <Icon name={p.icon} size={24} />
                <div><h3>{p.t}</h3><p className="muted">{p.d}</p></div>
              </li>
            ))}
          </ul>
          <p className={s.fine}>{L(lang, 'Aturannya dijaga di database, bukan hanya disembunyikan di layar.', 'The rules are enforced in the database, not just hidden on screen.')}</p>
        </div>

        {/* wrapped: the scroll reveal's blur and lift land on this box, not on the demo itself */}
        <div>
          <figure className={s.demo} aria-label={L(lang, 'Tabel yang sama dilihat oleh tiga peran', 'The same table seen by three roles')}>
            <div className={s.roles} role="presentation">
              <span className={s.viewAs}>{L(lang, 'Lihat sebagai', 'View as')}</span>
              {roles.map((r, i) => <span key={r} className={s.role} data-step={i + 1}>{r}</span>)}
            </div>
            <div className={s.table}>
              <div className={`${s.row} ${s.headRow}`}>
                <span>{L(lang, 'Nama', 'Name')}</span>
                <span className={s.unit}>{L(lang, 'Divisi', 'Unit')}</span>
                <span>{L(lang, 'Gaji', 'Salary')}</span>
                <span>{L(lang, 'Telepon', 'Phone')}</span>
              </div>
              {rows.map((r) => (
                <div key={r.name} className={s.row} data-other={r.mine ? undefined : ''}>
                  <span className={s.name}><i>{r.name[0]}</i>{r.name}</span>
                  <span className={s.unit}>{r.unit}</span>
                  <span className={s.cell} data-hide="3"><b>{r.pay}</b>{lock}</span>
                  <span className={s.cell} data-hide="23"><b>{r.phone}</b>{lock}</span>
                </div>
              ))}
            </div>
            <figcaption className={s.caption}>
              <span data-step="1">{L(lang, 'Admin melihat semuanya.', 'Admin sees everything.')}</span>
              <span data-step="2">{L(lang, 'Keuangan tidak melihat nomor telepon.', 'Finance does not see phone numbers.')}</span>
              <span data-step="3">{L(lang, 'Staf hanya melihat divisinya, tanpa gaji.', 'Staff see only their unit, without salaries.')}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Cloud, Self-host, Enterprise: where the data lives and what keeps it safe there. */
function Modes({ lang }: { lang: Lang }) {
  const modes: { id: string; tone: Tone; icon: IconName; name: string; h: string; d?: string; items: string[]; cta: string; url: string; visual: ReactNode }[] = [
    {
      id: 'cloud', tone: 'blue', icon: 'solar:cloud-bold-duotone', name: 'Cloud',
      h: L(lang, 'Mulai tanpa memasang apa pun.', 'Start without installing anything.'),
      d: L(lang, 'Kami urus server, pembaruan, dan cadangan.', 'We run the servers, updates, and backups.'),
      items: [
        L(lang, 'Kami menjalankan servernya, Anda tetap yang mengatur siapa melihat apa.', 'We run the servers, and you still decide who sees what.'),
        L(lang, 'Data setiap organisasi terpisah dari organisasi lain.', "Each organisation's data is kept apart from the others."),
        L(lang, 'Cadangan dibuat setiap hari.', 'Backups are made every day.'),
        L(lang, 'Verifikasi dua langkah dan kendali perangkat yang masuk.', 'Two-step verification and control over signed-in devices.'),
      ],
      cta: L(lang, 'Minta demo', 'Request a demo'), url: LINKS.demo, visual: <CloudVisual />,
    },
    {
      id: 'self-host', tone: 'green', icon: 'solar:server-square-bold-duotone', name: 'Self-host',
      h: L(lang, 'Pasang di server sendiri.', 'Install it on your own server.'),
      d: L(lang, 'Data tidak pernah keluar dari server Anda.', 'Your data never leaves it.'),
      items: [
        L(lang, 'Pasang dengan satu perintah dan installer yang memandu.', 'Install with one command and a guided installer.'),
        L(lang, 'HTTPS otomatis, dengan domain Anda sendiri.', 'Automatic HTTPS, on your own domain.'),
        // docs, self-host/backups: every day at 02:00, keeping 7 daily, 4 weekly and 6 monthly
        L(lang, 'Cadangan harian (7 harian, 4 mingguan, 6 bulanan) dengan pemulihan yang sudah diuji.', 'Daily backups (7 daily, 4 weekly, 6 monthly) with tested restores.'),
        L(lang, 'Panel kesehatan server: penyimpanan, antrean, cadangan, sertifikat.', 'A server health panel: storage, queues, backups, certificates.'),
      ],
      cta: L(lang, 'Minta penawaran', 'Request a quote'), url: LINKS.demo, visual: <ServerVisual />,
    },
    {
      id: 'enterprise', tone: 'orange', icon: 'solar:buildings-2-bold-duotone', name: 'Enterprise',
      h: L(lang, 'Banyak unit dalam satu sistem dan kebutuhan khusus.', 'Many units in one system, and special requirements.'),
      items: [
        L(lang, 'Susun unit sebanyak dan sedalam yang Anda perlukan.', 'Arrange as many units, as deep, as you need.'),
        L(lang, 'Data tiap unit terpisah; unit induk bisa melihat unit di bawahnya.', 'Each unit keeps its data apart; a parent unit can see the units below it.'),
        L(lang, 'Peran dibuat sekali dan berlaku di semua unit.', 'Roles are set once and apply in every unit.'),
        L(lang, 'Logo per unit dan pindah unit dengan sekali klik.', 'A logo per unit, and one click to switch units.'),
      ],
      cta: L(lang, 'Hubungi kami', 'Contact us'), url: LINKS.demo, visual: <TreeVisual />,
    },
  ];

  return (
    <>
      {modes.map((m, i) => (
        <section key={m.id} id={m.id} className={`section ${i % 2 ? '' : 'section--soft'}`} data-tone={m.tone}>
          <div className="container">
            {i === 0 && (
              <div className={`head head--center ${s.modesHead}`}>
                <span className="eyebrow" data-tone="blue"><Icon name="solar:server-square-bold-duotone" size={18} /> {L(lang, 'Tempat data', 'Where data lives')}</span>
                <h2 className="h-section">{L(lang, 'Pilih tempatnya.', 'Choose where it lives.')}</h2>
                <p className="lead">{L(lang, 'Di server sendiri atau di Mustaka Cloud.', 'On your own server or on Mustaka Cloud.')}</p>
              </div>
            )}
            <div className={s.mode} data-flip={i % 2 || undefined}>
              <div className={s.modeBody}>
                <span className="eyebrow" data-tone={m.tone}><Icon name={m.icon} size={18} /> {m.name}</span>
                <h3 className="h-section">{m.h}</h3>
                {m.d && <p className="lead">{m.d}</p>}
                <ul>
                  {m.items.map((x) => <li key={x}><Icon name="solar:check-circle-bold" size={20} />{x}</li>)}
                </ul>
                <a className={`link ${s.modeLink}`} href={m.url}>{m.cta} <Icon name="solar:arrow-right-linear" size={18} /></a>
              </div>
              <div className={s.visual} aria-hidden="true"><div className={s.visualInner}>{m.visual}</div></div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

/* the three visuals: drawn in the card's tone, moving only when motion is welcome */

function CloudVisual() {
  return (
    <div className={s.cloud}>
      <span className={s.cloudIcon}><Icon name="solar:cloud-bold-duotone" size={40} /></span>
      <svg viewBox="0 0 240 70" className={s.wires}>
        <path d="M120 4 C120 40 40 30 40 66" pathLength={100} />
        <path d="M120 4 L120 66" pathLength={100} />
        <path d="M120 4 C120 40 200 30 200 66" pathLength={100} data-blocked />
      </svg>
      <div className={s.people}>
        <span><Icon name="solar:user-check-bold-duotone" size={22} /></span>
        <span><Icon name="solar:user-check-bold-duotone" size={22} /></span>
        <span data-blocked><Icon name="solar:lock-keyhole-minimalistic-bold" size={18} /></span>
      </div>
    </div>
  );
}

function ServerVisual() {
  return (
    <div className={s.server}>
      <div className={s.box}>
        <span className={s.boxLabel}><Icon name="solar:server-square-bold-duotone" size={36} /></span>
        <i /><i /><i />
        <span className={s.shield}><Icon name="solar:shield-check-bold" size={22} /></span>
      </div>
    </div>
  );
}

function TreeVisual() {
  const nodes = [[120, 14, 0], [60, 56, 1], [180, 56, 1], [30, 98, 2], [90, 98, 2], [150, 98, 2], [210, 98, 2]] as const;
  return (
    <svg viewBox="0 0 240 112" className={s.tree}>
      {[[120, 14, 60, 56], [120, 14, 180, 56], [60, 56, 30, 98], [60, 56, 90, 98], [180, 56, 150, 98], [180, 56, 210, 98]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1 + 8} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2 - 8}`} pathLength={100} style={{ '--i': i < 2 ? 0 : 1 } as CSSProperties} />
      ))}
      {nodes.map(([x, y, depth], i) => (
        <rect key={i} x={x - 16} y={y - 8} width={32} height={16} rx={6} style={{ '--i': depth } as CSSProperties} />
      ))}
    </svg>
  );
}

function Protect({ lang }: { lang: Lang }) {
  return (
    <section className="section">
      <div className="container">
        <div className="head head--center">
          <span className="eyebrow" data-tone="teal"><Icon name="solar:shield-keyhole-bold-duotone" size={18} /> {L(lang, 'Privasi', 'Privacy')}</span>
          <h2 className="h-section">{L(lang, 'Privasi sejak awal.', 'Private from the start.')}</h2>
          <p className="lead">{L(lang, 'Pasang di server sendiri atau pakai Mustaka Cloud. Data tetap milik Anda.', 'Run it on your own server or use Mustaka Cloud. Your data stays yours.')}</p>
        </div>
        <ul className={home.privacyGrid} data-stagger>
          {privacyPoints(lang).map((p) => (
            <li key={p.t} data-tone={p.tone}>
              <Icon name={p.icon} size={28} className={s.pointIcon} />
              <h3>{p.t}</h3>
              <p className="muted">{p.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Updating a self-hosted server: backed up first, and if it fails the old version keeps running (mustaka.md 6; docs, self-host/updating). */
function Updates({ lang }: { lang: Lang }) {
  // the four steps of docs, self-host/updating (maintenance mode is optional there, so it is left out)
  const steps = [
    L(lang, 'Cadangkan dulu', 'Back up first'),
    L(lang, 'Ambil versi baru', 'Get the new version'),
    L(lang, 'Tarik image dan nyalakan', 'Pull the image and start'),
    L(lang, 'Periksa kesehatan', 'Check health'),
  ];
  return (
    <section className="section">
      <div className="container">
        <div className={s.updates} data-tone="green">
          <div className={s.updatesHead}>
            <span className="eyebrow" data-tone="green"><Icon name="solar:refresh-circle-bold-duotone" size={18} /> Self-host</span>
            <h2 className="h-section">{L(lang, 'Perbarui dengan aman. Bila gagal, versi lama tetap berjalan.', 'Update safely. If it fails, the old version keeps running.')}</h2>
            <p className="lead">{L(lang, 'Cadangkan dulu, ambil versi baru, lalu periksa. Perubahan database berjalan otomatis dan hanya menambah, jadi versi lama tetap melayani selama pembaruan.', 'Back up first, get the new version, then check. Database changes run on their own and only add, so the old version keeps serving during the update.')}</p>
          </div>
          <ol className={s.steps}>
            {steps.map((t, i) => (
              <li key={t} style={{ '--i': i } as CSSProperties}>
                <span className={s.dot}>{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <p className={s.rollback}>
            <Icon name="solar:undo-left-round-bold-duotone" size={20} />
            {/* docs, self-host/updating: a failed migration is undone and the old version keeps running; nothing restores a backup on its own */}
            {L(lang, 'Pembaruan gagal? Perubahan database dibatalkan dan versi lama tetap berjalan.', 'Update failed? The database change is undone and the old version keeps running.')}
          </p>
        </div>
      </div>
    </section>
  );
}

function Documents({ lang }: { lang: Lang }) {
  return (
    <section className={`section ${s.docsWrap}`}>
      <div className="container">
        <div className={s.docs}>
          <a href={href(lang, 'privacy-policy')} data-tone="slate">
            <Icon name="solar:document-text-bold-duotone" size={28} />
            <span><b>{L(lang, 'Kebijakan Privasi', 'Privacy Policy')}</b><small>{L(lang, 'Data apa yang kami kumpulkan dan hak Anda.', 'What data we collect and your rights.')}</small></span>
            <Icon name="solar:arrow-right-linear" size={20} />
          </a>
          <a href={href(lang, 'legal')} data-tone="slate">
            <Icon name="solar:document-bold-duotone" size={28} />
            <span><b>{L(lang, 'Ketentuan Layanan', 'Terms of Service')}</b><small>{L(lang, 'Aturan pakai Mustaka Cloud dan Self-host.', 'The rules for Mustaka Cloud and Self-host.')}</small></span>
            <Icon name="solar:arrow-right-linear" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
