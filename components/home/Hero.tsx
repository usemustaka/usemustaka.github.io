import { Icon } from '@/components/Icon';
import { L, type Lang } from '@/lib/i18n';
import { LINKS } from '@/lib/site';
import s from './Hero.module.css';

/** A dotted stage that opens from the centre; four product cards land from the sides, then the words rise.
    The cards show real parts of Mustaka (a table, an approval, the assistant, a dashboard), not decoration. */
export function Hero({ lang }: { lang: Lang }) {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={s.stage}>
        <div className={`${s.deco} ${s.tl}`} aria-hidden="true">
          <div className={s.card}>
            <p className={s.cardHead}><Icon name="solar:database-bold-duotone" size={16} />{L(lang, 'Pelanggan', 'Customers')}</p>
            <div className={s.rows}>
              <span><i data-tone="1">RW</i>Rina Wulandari<em data-st="ok">{L(lang, 'Aktif', 'Active')}</em></span>
              <span><i data-tone="2">AR</i>Arif Rahman<b className={s.swap}><em data-st="warn">{L(lang, 'Ditinjau', 'Review')}</em><em data-st="ok">{L(lang, 'Aktif', 'Active')}</em></b></span>
              <span><i data-tone="3">CL</i>Citra Lestari<em data-st="ok">{L(lang, 'Aktif', 'Active')}</em></span>
            </div>
          </div>
          <span className={`${s.tile} ${s.tileCheck}`}><Icon name="solar:check-circle-bold" size={36} /></span>
        </div>

        <div className={`${s.deco} ${s.tr}`} aria-hidden="true">
          <span className={`${s.tile} ${s.tileClock}`}><Icon name="solar:clock-circle-bold-duotone" size={36} /></span>
          <div className={s.card}>
            <p className={`${s.cardHead} ${s.padLeft}`}>{L(lang, 'Persetujuan', 'Approval')}</p>
            <div className={s.inner}>
              <b>{L(lang, 'Pengajuan cuti 3 hari', '3 days of leave')}</b>
              <small>Arif Rahman</small>
              <span className={s.chip}><Icon name="solar:clock-circle-linear" size={13} />{L(lang, 'Tenggat hari ini, 12.00', 'Due today, 12:00')}</span>
              <span className={s.actions}><b>{L(lang, 'Setujui', 'Approve')}</b><u>{L(lang, 'Tolak', 'Reject')}</u></span>
            </div>
          </div>
        </div>

        <div className={`${s.deco} ${s.bl}`} aria-hidden="true">
          <div className={s.card}>
            <p className={s.cardHead}><Icon name="solar:magic-stick-3-bold-duotone" size={16} />{L(lang, 'Asisten AI', 'AI Assistant')}</p>
            <p className={s.ask}>{L(lang, 'Buatkan formulir pengajuan cuti.', 'Make a leave request form.')}</p>
            <div className={s.inner}>
              <small>{L(lang, 'Draf siap: 5 pertanyaan.', 'Draft ready: 5 questions.')}</small>
              <span className={s.actions}><b>{L(lang, 'Setujui', 'Approve')}</b><u>{L(lang, 'Ubah', 'Edit')}</u></span>
            </div>
          </div>
        </div>

        <div className={`${s.deco} ${s.br}`} aria-hidden="true">
          <div className={s.card}>
            <p className={s.cardHead}><Icon name="solar:pie-chart-2-bold-duotone" size={16} />{L(lang, 'Dasbor', 'Dashboard')}</p>
            <div className={s.inner}>
              <small>{L(lang, 'Penjualan bulan ini', 'Sales this month')}</small>
              <b className={s.kpi}>Rp 184 jt <em>+12%</em></b>
              <span className={s.bars}>{[40, 55, 48, 70, 62, 88].map((h) => <i key={h} style={{ height: `${h}%` }} />)}</span>
            </div>
          </div>
          <span className={`${s.tile} ${s.tileLock}`}><Icon name="solar:shield-keyhole-bold-duotone" size={36} /></span>
        </div>

        <div className={s.center}>
          <span className={s.pill}>
            <Icon name="solar:shield-keyhole-bold-duotone" size={16} />
            {L(lang, 'Data milik Anda, sepenuhnya', 'Your data, fully yours')}
          </span>
          <h1 id="hero-title" className={s.title}>
            {L(lang, 'Data dan pekerjaan Anda,', 'Your data and your work,')}
            <span>{L(lang, ' rapi di satu tempat.', ' neatly in one place.')}</span>
          </h1>
          <p className={s.sub}>
            {L(lang,
              'Tabel, formulir, persetujuan, tugas, dan laporan dalam satu aplikasi. Anda yang memegang datanya, Anda yang menentukan siapa boleh melihat.',
              'Tables, forms, approvals, tasks, and reports in one app. You hold the data, and you decide who gets to see it.')}
          </p>
          <div className={`btn-row ${s.ctas}`}>
            <a className="btn btn--primary btn--lg" href={LINKS.register}>
              {L(lang, 'Mulai sekarang', 'Get started')}
              <Icon name="solar:arrow-right-linear" size={18} />
            </a>
            <a className="btn btn--secondary btn--lg" href={L(lang, LINKS.demo.id, LINKS.demo.en)}>{L(lang, 'Minta demo', 'Request a demo')}</a>
          </div>
          <ul className={s.points}>
            <li>{L(lang, 'Untuk kebutuhan apa pun', 'For any kind of work')}</li>
            <li>{L(lang, 'Di server sendiri atau Mustaka Cloud', 'Your server or Mustaka Cloud')}</li>
            <li>{L(lang, 'Asisten AI opsional', 'Optional AI assistant')}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
