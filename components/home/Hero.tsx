import { Icon, type IconName } from '@/components/Icon';
import { href, L, type Lang } from '@/lib/i18n';
import { LINKS } from '@/lib/site';
import s from './Hero.module.css';

const APPS: { icon: IconName; name: string }[] = [
  { icon: 'brand:google-docs', name: 'Google Docs' },
  { icon: 'brand:google-sheets', name: 'Google Sheets' },
  { icon: 'logos:whatsapp-icon', name: 'WhatsApp' },
  { icon: 'logos:telegram', name: 'Telegram' },
];

/** A dotted stage that opens from the centre; four product cards land from the sides, then the words rise.
    The cards show real parts of Mustaka (a workflow, an approval, the assistant, the integrations), not decoration. */
export function Hero({ lang }: { lang: Lang }) {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={s.stage} data-tone="green">
        <div className={`${s.deco} ${s.tl}`} aria-hidden="true">
          <div className={s.card} data-tone="violet">
            <p className={s.cardHead} data-tone="violet"><Icon name="solar:routing-2-bold-duotone" size={16} />Workflow</p>
            {/* a flow the user builds themselves: steps in a chain, and room for one more */}
            <div className={`${s.rows} ${s.flow}`}>
              <span data-tone="amber"><Icon name="solar:clipboard-list-bold-duotone" size={18} />{L(lang, 'Formulir dikirim', 'Form submitted')}</span>
              <span data-tone="green"><Icon name="solar:check-circle-bold-duotone" size={18} />{L(lang, 'Minta persetujuan', 'Ask for approval')}</span>
              <span data-tone="blue"><Icon name="solar:bell-bold-duotone" size={18} />{L(lang, 'Beri tahu tim', 'Notify the team')}</span>
              <span className={s.add}><Icon name="solar:add-circle-linear" size={16} />{L(lang, 'Tambah langkah', 'Add a step')}</span>
            </div>
          </div>
          <span className={`${s.tile} ${s.tileCheck}`} data-tone="green"><Icon name="solar:check-circle-bold" size={36} /></span>
        </div>

        <div className={`${s.deco} ${s.tr}`} aria-hidden="true">
          <span className={`${s.tile} ${s.tileClock}`} data-tone="amber"><Icon name="solar:clock-circle-bold-duotone" size={36} /></span>
          <div className={s.card} data-tone="green">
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
          <div className={s.card} data-tone="indigo">
            <p className={s.cardHead} data-tone="indigo"><Icon name="solar:magic-stick-3-bold-duotone" size={16} />{L(lang, 'Asisten AI', 'AI Assistant')}</p>
            <p className={s.ask}>{L(lang, 'Buatkan formulir pengajuan cuti.', 'Make a leave request form.')}</p>
            <div className={s.inner}>
              <small>{L(lang, 'Draf siap: 5 pertanyaan.', 'Draft ready: 5 questions.')}</small>
              <span className={s.actions}><b>{L(lang, 'Setujui', 'Approve')}</b><u>{L(lang, 'Ubah', 'Edit')}</u></span>
            </div>
          </div>
        </div>

        <div className={`${s.deco} ${s.br}`} aria-hidden="true">
          <div className={s.card} data-tone="blue">
            <p className={`${s.cardHead} ${s.padLeft}`}>{L(lang, 'Integrasi', 'Integrations')}</p>
            <div className={s.apps}>
              {APPS.map((a) => <span key={a.name} title={a.name}><Icon name={a.icon} size={28} /></span>)}
            </div>
            {/* mustaka.md section 6: these connect through HTTP Request or Webhook, never claimed as built in */}
            <small className={s.via}>{L(lang, 'Lewat HTTP Request atau Webhook', 'Through HTTP Request or Webhook')}</small>
          </div>
          <span className={`${s.tile} ${s.tileLock}`} data-tone="blue"><Icon name="solar:plug-circle-bold-duotone" size={36} /></span>
        </div>

        <div className={s.center}>
          <span className={s.badge}>
            <Icon name="solar:shield-keyhole-bold-duotone" size={16} />
            {L(lang, 'Data milik Anda, sepenuhnya', 'Your data, fully yours')}
          </span>
          <h1 id="hero-title" className={s.title}>
            {L(lang, 'Data dan pekerjaan Anda,', 'Your data and your work,')}
            <span className={s.line}>
              {/* a locked capsule: the data goes in and stays private */}
              {/* the lock opens on the left, slides right along the capsule, and shuts: your data, locked in */}
              <span className={s.pill} aria-hidden="true">
                <span className={s.chevrons}>
                  <Icon name="solar:alt-arrow-right-bold" size={40} />
                  <Icon name="solar:alt-arrow-right-bold" size={40} />
                  <Icon name="solar:alt-arrow-right-bold" size={40} />
                </span>
                <span className={s.knob}>
                  <span className={s.lockOpen}><Icon name="solar:lock-keyhole-minimalistic-unlocked-bold" size={40} /></span>
                  <span className={s.lockShut}><Icon name="solar:lock-keyhole-minimalistic-bold" size={40} /></span>
                </span>
              </span>
              {L(lang, ' rapi di satu tempat.', ' neatly in one place.')}
            </span>
          </h1>
          <p className={s.sub}>
            {L(lang, 'Catat, atur, dan pakai data Anda sendiri: ', 'Record, organise, and use your own data: ')}
            <mark className={s.markSoft}>{L(lang, 'tabel', 'tables')}</mark>
            {L(lang, ', formulir, persetujuan, tugas, dan ', ', forms, approvals, tasks, and ')}
            <mark className={s.markDark}>{L(lang, 'laporan', 'reports')}</mark>
            {L(lang,
              ' dalam satu aplikasi. Anda yang memegang datanya, Anda yang menentukan siapa boleh melihat.',
              ' in one app. You hold the data, and you decide who gets to see it.')}
          </p>
          <div className={`btn-row ${s.ctas}`}>
            <a className="btn btn--primary btn--lg btn--icon" href={LINKS.demo}>
              {L(lang, 'Minta demo', 'Request a demo')}
              <span className="btn__icon"><Icon name="solar:arrow-right-up-linear" size={18} /></span>
            </a>
            <a className="btn btn--secondary btn--lg" href={href(lang, 'features')}>{L(lang, 'Semua fitur', 'All features')}</a>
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
