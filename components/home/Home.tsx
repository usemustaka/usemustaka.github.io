import type { CSSProperties, ReactNode } from 'react';
import { Cta } from '@/components/Cta';
import { Icon, type IconName } from '@/components/Icon';
import { AccessMock, AppWindow, AssistantMock, ChartMock, FlowMock, FormMock, InboxMock, LogMock, TableMock } from '@/components/mocks/Mocks';
import { L, href, type Lang } from '@/lib/i18n';
import { LINKS } from '@/lib/site';
import s from './Home.module.css';
import { Questions } from './Questions';

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Explain lang={lang} />
      <Bento lang={lang} />
      <Assistant lang={lang} />
      <Privacy lang={lang} />
      <Pricing lang={lang} />
      <Questions lang={lang} />
      <Cta lang={lang} />
    </>
  );
}

function Hero({ lang }: { lang: Lang }) {
  return (
    <section className={s.hero}>
      <div className={`container ${s.heroText}`}>
        <span className={s.pill}>
          <Icon name="solar:shield-keyhole-bold-duotone" size={16} />
          {L(lang, 'Data milik Anda, sepenuhnya', 'Your data, fully yours')}
        </span>
        <h1 className="h-display">{L(lang, 'Data dan pekerjaan Anda, rapi di satu tempat.', 'Your data and your work, neatly in one place.')}</h1>
        <p className="lead">
          {L(lang,
            'Catat, atur, dan pakai data Anda sendiri: tabel, formulir, persetujuan, tugas, dan laporan dalam satu aplikasi. Anda yang memegang datanya, Anda yang menentukan siapa boleh melihat.',
            'Record, organise, and use your own data: tables, forms, approvals, tasks, and reports in one app. You hold the data, and you decide who gets to see it.')}
        </p>
        <div className={`btn-row ${s.heroCtas}`}>
          <a className="btn btn--primary btn--lg" href={LINKS.register}>
            {L(lang, 'Mulai sekarang', 'Get started')}
            <Icon name="solar:arrow-right-linear" size={18} />
          </a>
          <a className="btn btn--secondary btn--lg" href={L(lang, LINKS.demo.id, LINKS.demo.en)}>{L(lang, 'Minta demo', 'Request a demo')}</a>
        </div>
        <p className={s.heroNote}>{L(lang, 'Di server sendiri atau di Mustaka Cloud.', 'On your own server or on Mustaka Cloud.')}</p>
      </div>
      <div className={`container ${s.laptopWrap}`}>
        <div className={s.laptop}>
          <div className={s.lid}>
            <div className={s.screen}><AppWindow lang={lang} /></div>
          </div>
          <div className={s.base}><span /></div>
        </div>
      </div>
    </section>
  );
}

function Explain({ lang }: { lang: Lang }) {
  const points: { icon: IconName; t: string; d: string }[] = [
    {
      icon: 'solar:widget-4-bold-duotone',
      t: L(lang, 'Atur sesuai cara kerja Anda', 'Shaped around how you work'),
      d: L(lang, 'Buat tabel, formulir, dan alur persetujuan sendiri, tanpa menunggu siapa pun.', 'Make your own tables, forms, and approval flows without waiting on anyone.'),
    },
    {
      icon: 'solar:bolt-bold-duotone',
      t: L(lang, 'Kerja harian lebih cepat', 'Faster everyday work'),
      d: L(lang, 'Ubah data seperti di spreadsheet, semua permintaan masuk ke satu kotak, angka terbaru selalu siap.', 'Edit like a spreadsheet, every request lands in one inbox, and the latest numbers are always ready.'),
    },
    {
      icon: 'solar:lock-keyhole-bold-duotone',
      t: L(lang, 'Privasi sejak awal', 'Private from the start'),
      d: L(lang, 'Pasang di server sendiri atau pakai Mustaka Cloud. Data tetap milik Anda.', 'Run it on your own server or use Mustaka Cloud. Your data stays yours.'),
    },
  ];
  return (
    <section className="section" id="about">
      <div className={`container ${s.explain}`}>
        <div className={s.explainHead}>
          <span className="eyebrow">{L(lang, 'Apa itu Mustaka', 'What Mustaka is')}</span>
          <h2 className="h-section">{L(lang, 'Satu aplikasi untuk semua yang biasanya tercecer.', 'One app for everything that usually ends up scattered.')}</h2>
          <p className="lead">
            {L(lang,
              'Data di spreadsheet, persetujuan di chat, laporan dibuat ulang tiap bulan. Mustaka menyatukannya, dan Anda bisa mengubah bentuknya sendiri kapan pun.',
              'Data in spreadsheets, approvals in chat, reports rebuilt every month. Mustaka brings it together, and you can reshape it yourself whenever you need.')}
          </p>
        </div>
        <ul className={s.points}>
          {points.map((p) => (
            <li key={p.t}>
              <span className={s.pointIcon}><Icon name={p.icon} size={24} /></span>
              <div>
                <h3>{p.t}</h3>
                <p className="muted">{p.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Cell = { area: string; visual: ReactNode; t: string; d: string; accent?: boolean };

function Bento({ lang }: { lang: Lang }) {
  // DOM order is the reading order (order-first); the grid areas only place the cards on wide screens
  const cells: Cell[] = [
    { area: 'data', visual: <TableMock lang={lang} />, t: L(lang, 'Tabel yang terasa seperti spreadsheet', 'Tables that feel like a spreadsheet'), d: L(lang, 'Tempel dari Excel, ubah langsung di sel, tersimpan otomatis.', 'Paste from Excel, edit right in the cell, saved as you go.') },
    { area: 'flow', visual: <FlowMock lang={lang} />, t: L(lang, 'Persetujuan yang berjalan sendiri', 'Approvals that run themselves'), d: L(lang, 'Atur siapa menyetujui dan apa yang terjadi sesudahnya.', 'Set who approves and what happens next.') },
    { area: 'chart', visual: <ChartMock lang={lang} />, t: L(lang, 'Angka yang selalu terbaru', 'Numbers that stay current'), d: L(lang, 'Grafik dan ringkasan tanpa rumus rumit.', 'Charts and summaries without complex formulas.') },
    { area: 'ai', visual: <AssistantMock lang={lang} />, accent: true, t: L(lang, 'Asisten AI yang menunggu persetujuan Anda', 'An AI assistant that waits for your OK'), d: L(lang, 'Minta dibuatkan formulir atau alur. Tidak ada yang berubah sebelum Anda setuju.', 'Ask for a form or a flow. Nothing changes until you agree.') },
    { area: 'inbox', visual: <InboxMock lang={lang} />, t: L(lang, 'Satu kotak masuk untuk semua permintaan', 'One inbox for every request'), d: L(lang, 'Lengkap dengan tenggat, komentar, dan riwayat.', 'With due dates, comments, and history.') },
    { area: 'form', visual: <FormMock lang={lang} />, t: L(lang, 'Formulir dengan tautan dan QR', 'Forms with a link and a QR code'), d: L(lang, 'Jawaban langsung masuk ke tabel Anda.', 'Answers land straight in your table.') },
    { area: 'access', visual: <AccessMock lang={lang} />, t: L(lang, 'Setiap orang melihat bagiannya saja', 'Everyone sees only their part'), d: L(lang, 'Atur akses sampai ke kolom tertentu.', 'Set access down to a single column.') },
    { area: 'log', visual: <LogMock lang={lang} />, t: L(lang, 'Semua perubahan tercatat', 'Every change on record'), d: L(lang, 'Siapa mengubah apa dan kapan, bisa dicari kapan saja.', 'Who changed what and when, searchable any time.') },
  ];
  return (
    <section className={`section section--soft ${s.bentoSection}`} aria-label={L(lang, 'Kemampuan Mustaka', 'What Mustaka can do')}>
      <div className={`container ${s.bento}`}>
        {cells.map((c) => (
          <figure key={c.area} className={s.cell} style={{ gridArea: c.area } as CSSProperties}>
            <div className={s.visual} data-accent={c.accent || undefined}>{c.visual}</div>
            <figcaption>
              <h3>{c.t}</h3>
              <p className="muted">{c.d}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={`container ${s.bentoMore}`}>
        <a className="link" href={href(lang, 'features')}>{L(lang, 'Lihat semua fitur', 'See every feature')} <Icon name="solar:arrow-right-linear" size={18} /></a>
      </div>
    </section>
  );
}

function Assistant({ lang }: { lang: Lang }) {
  const points: { icon: IconName; t: string; d: string }[] = [
    { icon: 'solar:chat-round-dots-bold-duotone', t: L(lang, 'Tanya dan diantar', 'Ask and be shown'), d: L(lang, 'Tanyakan di mana sesuatu berada, Asisten membawa Anda ke sana.', 'Ask where something is and the assistant takes you there.') },
    { icon: 'solar:pen-new-square-bold-duotone', t: L(lang, 'Minta disiapkan', 'Ask for a draft'), d: L(lang, 'Minta tabel, formulir, atau alur baru. Asisten menyiapkan drafnya.', 'Ask for a new table, form, or flow. The assistant prepares the draft.') },
    { icon: 'solar:verified-check-bold-duotone', t: L(lang, 'Anda yang memutuskan', 'You decide'), d: L(lang, 'Tidak ada yang berubah sebelum Anda setuju. Asisten tidak bisa menghapus, mengirim, atau menerbitkan.', 'Nothing changes until you agree. It cannot delete, send, or publish.') },
    { icon: 'solar:settings-bold-duotone', t: L(lang, 'Opsional', 'Optional'), d: L(lang, 'Mustaka berjalan penuh tanpa AI, dan admin bisa mematikannya.', 'Mustaka works fully without AI, and admins can switch it off.') },
  ];
  return (
    <section className="section" id="assistant">
      <div className={`container ${s.split}`}>
        <div>
          <div className="head">
            <span className="eyebrow"><Icon name="solar:magic-stick-3-bold-duotone" size={18} /> {L(lang, 'Asisten AI', 'AI Assistant')}</span>
            <h2 className="h-section">{L(lang, 'Asisten yang membantu, bukan mengambil alih.', 'An assistant that helps, not one that takes over.')}</h2>
          </div>
          <ul className={s.list}>
            {points.map((p) => (
              <li key={p.t}>
                <Icon name={p.icon} size={22} className={s.listIcon} />
                <div><h3>{p.t}</h3><p className="muted">{p.d}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.stage}>
          <div className={s.stageCard}><AssistantMock lang={lang} /></div>
        </div>
      </div>
    </section>
  );
}

function Privacy({ lang }: { lang: Lang }) {
  const items: { icon: IconName; t: string; d: string }[] = [
    { icon: 'solar:server-square-bold-duotone', t: L(lang, 'Pilih tempatnya', 'Choose where it lives'), d: L(lang, 'Di server sendiri atau di Mustaka Cloud.', 'On your own server or on Mustaka Cloud.') },
    { icon: 'solar:shield-user-bold-duotone', t: L(lang, 'Anda yang memberi akses', 'You hand out access'), d: L(lang, 'Setiap orang hanya melihat yang menjadi bagiannya.', 'Each person sees only what is theirs to see.') },
    { icon: 'solar:key-minimalistic-bold-duotone', t: L(lang, 'Rahasia tetap terkunci', 'Secrets stay locked'), d: L(lang, 'Kata sandi layanan disimpan terenkripsi dan tidak pernah ditampilkan lagi.', 'Service passwords are stored encrypted and never shown again.') },
    { icon: 'solar:history-bold-duotone', t: L(lang, 'Selalu ada jejaknya', 'Always a trail'), d: L(lang, 'Setiap perubahan tercatat.', 'Every change is recorded.') },
    { icon: 'solar:refresh-circle-bold-duotone', t: L(lang, 'Cadangan setiap hari', 'Backed up daily'), d: L(lang, 'Data dicadangkan otomatis dan bisa dipulihkan.', 'Data is backed up automatically and can be restored.') },
    { icon: 'solar:smartphone-2-bold-duotone', t: L(lang, 'Akun terlindungi', 'Protected accounts'), d: L(lang, 'Verifikasi dua langkah dan kendali perangkat yang masuk.', 'Two-step verification and control over signed-in devices.') },
  ];
  return (
    <section className={`section ${s.privacy}`} id="privacy">
      <div className="container">
        <div className="head head--center">
          <span className="eyebrow"><Icon name="solar:shield-keyhole-bold-duotone" size={18} /> {L(lang, 'Privasi', 'Privacy')}</span>
          <h2 className="h-section">{L(lang, 'Data Anda, aturan Anda.', 'Your data, your rules.')}</h2>
          <p className="lead">{L(lang, 'Privasi bukan tambahan. Mustaka dibuat agar data tetap di tangan Anda.', 'Privacy is not an add-on. Mustaka is built so your data stays in your hands.')}</p>
        </div>
        <ul className={s.privacyGrid}>
          {items.map((i) => (
            <li key={i.t}>
              <Icon name={i.icon} size={28} className={s.privacyIcon} />
              <h3>{i.t}</h3>
              <p className="muted">{i.d}</p>
            </li>
          ))}
        </ul>
        <p className={s.privacyMore}>
          <a className="link" href={href(lang, 'privacy')}>{L(lang, 'Baca Kebijakan Privasi', 'Read the Privacy Policy')} <Icon name="solar:arrow-right-linear" size={18} /></a>
        </p>
      </div>
    </section>
  );
}

function Pricing({ lang }: { lang: Lang }) {
  const plans = [
    {
      icon: 'solar:cloud-bold-duotone' as IconName,
      name: 'Cloud',
      featured: true,
      d: L(lang, 'Mulai tanpa memasang apa pun.', 'Start without installing anything.'),
      items: [
        L(lang, 'Kami urus server, pembaruan, dan cadangan', 'We run the servers, updates, and backups'),
        L(lang, 'Semua fitur Mustaka', 'Every Mustaka feature'),
        L(lang, 'Asisten AI opsional', 'Optional AI assistant'),
        L(lang, 'Masuk dari mana saja', 'Sign in from anywhere'),
      ],
      cta: { label: L(lang, 'Mulai sekarang', 'Get started'), url: LINKS.register },
    },
    {
      icon: 'solar:server-square-bold-duotone' as IconName,
      name: 'Self-host',
      d: L(lang, 'Pasang di server Anda sendiri.', 'Run it on your own server.'),
      items: [
        L(lang, 'Data tidak pernah keluar dari server Anda', 'Your data never leaves your server'),
        L(lang, 'Pemasangan dengan satu perintah', 'Installs with one command'),
        L(lang, 'Cadangan harian dan pembaruan yang aman', 'Daily backups and safe updates'),
        L(lang, 'Pakai domain sendiri', 'Use your own domain'),
      ],
      cta: { label: L(lang, 'Minta penawaran', 'Request a quote'), url: L(lang, LINKS.quote.id, LINKS.quote.en) },
    },
    {
      icon: 'solar:buildings-2-bold-duotone' as IconName,
      name: 'Enterprise',
      d: L(lang, 'Untuk organisasi dengan banyak unit.', 'For organisations with many units.'),
      items: [
        L(lang, 'Banyak unit dalam satu sistem', 'Many units in one system'),
        L(lang, 'Cloud atau server sendiri', 'Cloud or your own server'),
        L(lang, 'Kebutuhan khusus dibahas bersama', 'Special needs worked out together'),
        L(lang, 'Dukungan langsung lewat email', 'Direct support by email'),
      ],
      cta: { label: L(lang, 'Hubungi kami', 'Contact us'), url: `mailto:${LINKS.email}` },
    },
  ];
  return (
    <section className="section section--soft" id="pricing">
      <div className="container">
        <div className="head head--center">
          <span className="eyebrow">{L(lang, 'Harga', 'Pricing')}</span>
          <h2 className="h-section">{L(lang, 'Pilih cara memakai Mustaka.', 'Choose how you run Mustaka.')}</h2>
          <p className="lead">{L(lang, 'Semua paket berisi aplikasi yang sama. Bedanya hanya di mana Mustaka berjalan dan siapa yang mengurusnya.', 'Every plan is the same app. The only difference is where Mustaka runs and who looks after it.')}</p>
        </div>
        <div className={s.plans}>
          {plans.map((p) => (
            <article key={p.name} className={s.plan} data-featured={p.featured || undefined}>
              {p.featured && <span className={s.badge}>{L(lang, 'Paling mudah', 'Easiest start')}</span>}
              <span className={s.planIcon}><Icon name={p.icon} size={26} /></span>
              <h3>{p.name}</h3>
              <p className="muted">{p.d}</p>
              <ul>
                {p.items.map((i) => (
                  <li key={i}><Icon name="solar:check-circle-bold" size={18} className={s.check} />{i}</li>
                ))}
              </ul>
              <a className={`btn ${p.featured ? 'btn--primary' : 'btn--secondary'}`} href={p.cta.url}>{p.cta.label}</a>
            </article>
          ))}
        </div>
        <p className={s.planNote}>{L(lang, `Harga menyesuaikan kebutuhan. Hubungi ${LINKS.email} untuk penawaran.`, `Pricing depends on your needs. Write to ${LINKS.email} for a quote.`)}</p>
      </div>
    </section>
  );
}
