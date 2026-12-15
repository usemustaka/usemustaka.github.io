import { Icon, type IconName } from '@/components/Icon';
import { L, type Lang } from '@/lib/i18n';
import { CONNECTED, LINKS, type Tone } from '@/lib/site';
import s from './Integrations.module.css';

export function Integrations({ lang }: { lang: Lang }) {
  const builtIn: { icon: IconName; tone?: Tone; name: string; d: string }[] = [
    { icon: 'solar:letter-bold-duotone', tone: 'blue', name: L(lang, 'Email (SMTP)', 'Email (SMTP)'), d: L(lang, 'Kirim email dari server email Anda sendiri, misalnya untuk kabar persetujuan.', 'Send email from your own mail server, for example to share approval news.') },
    { icon: 'logos:resend-icon', name: 'Resend', d: L(lang, 'Kirim email lewat Resend tanpa mengurus server email.', 'Send email through Resend without running a mail server.') },
    { icon: 'logos:webhooks', name: 'Webhook', d: L(lang, 'Terima data dari aplikasi lain dan mulai alur kerja secara otomatis.', 'Receive data from other apps and start a flow automatically.') },
    { icon: 'solar:global-bold-duotone', tone: 'teal', name: 'HTTP Request', d: L(lang, 'Kirim atau ambil data dari layanan lain di tengah alur kerja.', 'Send or fetch data from other services in the middle of a flow.') },
  ];
  const steps = [
    { icon: 'solar:key-minimalistic-bold-duotone' as IconName, tone: 'amber' as Tone, t: L(lang, 'Simpan kunci layanannya', 'Save the service key'), d: L(lang, 'Kunci disimpan terenkripsi dan tidak pernah ditampilkan lagi.', 'Keys are stored encrypted and never shown again.') },
    { icon: 'solar:routing-2-bold-duotone' as IconName, tone: 'violet' as Tone, t: L(lang, 'Tambahkan ke alur kerja', 'Add it to a flow'), d: L(lang, 'Pilih langkah kirim email, kirim data, atau terima data.', 'Pick a step to send email, send data, or receive data.') },
    { icon: 'solar:play-circle-bold-duotone' as IconName, tone: 'green' as Tone, t: L(lang, 'Coba, lalu aktifkan', 'Test, then switch on'), d: L(lang, 'Lihat hasilnya dulu dengan aman sebelum benar-benar berjalan.', 'See the result safely before it runs for real.') },
  ];

  return (
    <>
      <section className={s.hero}>
        <div className="container">
          <div className="head head--center">
            <span className="eyebrow">{L(lang, 'Integrasi', 'Integrations')}</span>
            <h1 className="h-page">{L(lang, 'Terhubung dengan layanan yang sudah Anda pakai.', 'Connect to the tools you already use.')}</h1>
            <p className="lead">{L(lang, 'Kirim email, terima data dari aplikasi lain, dan teruskan kabar ke tempat tim Anda bekerja.', 'Send email, take in data from other apps, and pass updates to wherever your team works.')}</p>
          </div>
          <div className={s.cloud} aria-hidden="true" data-stagger>
            {CONNECTED.slice(0, 12).map((c) => (
              <span key={c.name} className={s.tile}><Icon name={c.icon} size={30} /></span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="head">
            <span className="eyebrow">{L(lang, 'Bawaan', 'Built in')}</span>
            <h2 className="h-section">{L(lang, 'Siap dipakai tanpa pemasangan.', 'Ready to use, nothing to install.')}</h2>
          </div>
          <div className={s.builtIn} data-stagger>
            {builtIn.map((b) => (
              <article key={b.name} className={s.card} data-tone={b.tone}>
                <span className={s.logo}><Icon name={b.icon} size={28} /></span>
                <h3>{b.name}</h3>
                <p className="muted">{b.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head">
            <span className="eyebrow">{L(lang, 'Terhubung lewat HTTP atau Webhook', 'Connects through HTTP or Webhook')}</span>
            <h2 className="h-section">{L(lang, 'Dan layanan lain yang punya akses data.', 'And other services that can share data.')}</h2>
            <p className="lead">{L(lang, 'Layanan berikut bisa dihubungkan lewat langkah HTTP Request atau Webhook di alur kerja. Ini bukan integrasi bawaan.', 'These services can be connected with an HTTP Request or Webhook step in a flow. They are not built-in integrations.')}</p>
          </div>
          <ul className={s.grid} data-stagger>
            {CONNECTED.map((c) => (
              <li key={c.name}>
                <span className={s.tile}><Icon name={c.icon} size={26} /></span>
                {c.name}
              </li>
            ))}
          </ul>
          <p className={s.legal}>{L(lang, 'Nama dan logo adalah merek dagang pemiliknya masing-masing. Mustaka tidak berafiliasi dengan mereka.', 'Names and logos are trademarks of their owners. Mustaka is not affiliated with them.')}</p>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="head">
            <span className="eyebrow">{L(lang, 'Cara menghubungkan', 'How to connect')}</span>
            <h2 className="h-section">{L(lang, 'Tiga langkah, tanpa menulis kode.', 'Three steps, no code to write.')}</h2>
          </div>
          <ol className={s.steps} data-stagger>
            {steps.map((x, i) => (
              <li key={x.t} data-tone={x.tone}>
                <span className={s.stepNo}>{i + 1}</span>
                <Icon name={x.icon} size={28} className={s.stepIcon} />
                <h3>{x.t}</h3>
                <p className="muted">{x.d}</p>
              </li>
            ))}
          </ol>
          <div className={s.foot}>
            <p className="muted"><Icon name="solar:shield-check-bold-duotone" size={18} /> {L(lang, 'Mustaka otomatis menolak koneksi ke jaringan internal Anda, jadi alur kerja tidak bisa dipakai untuk mengintip sistem lain.', 'Mustaka automatically blocks connections to your internal network, so a flow cannot be used to peek into other systems.')}</p>
            <a className="link" href={LINKS.docs}>{L(lang, 'Panduan lengkap di Docs', 'Full guide in the docs')} <Icon name="solar:arrow-right-up-linear" size={16} /></a>
          </div>
        </div>
      </section>

    </>
  );
}
