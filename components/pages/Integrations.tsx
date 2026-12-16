import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import { href, L, type Lang } from '@/lib/i18n';
import { CONNECTED } from '@/lib/site';
import { Hub, INTEGRATION_MAP } from './Hub';
import s from './Integrations.module.css';

/** The integrations section of the Features page: the map, services reached through HTTP or Webhook, and how to connect. */
export function Integrations({ lang }: { lang: Lang }) {
  // each step pictured as the screen it happens on; the three light up in turn, 3 s each (--d phases them)
  const steps: { t: string; d: string; art: ReactNode }[] = [
    {
      t: L(lang, 'Simpan kunci layanannya', 'Save the service key'),
      d: L(lang, 'Kunci disimpan terenkripsi dan tidak pernah ditampilkan lagi.', 'Keys are stored encrypted and never shown again.'),
      art: (
        <div className={s.vault}>
          <span className={s.vaultHead}><Icon name="logos:whatsapp-icon" size={16} />{L(lang, 'Kredensial WhatsApp', 'WhatsApp credential')}<em>Bearer</em></span>
          <span className={s.secret}>
            <Icon name="solar:lock-keyhole-minimalistic-linear" size={15} />
            <i>{'•'.repeat(14)}</i>
            <b>3f9a</b>
          </span>
          <span className={s.sealed}><Icon name="solar:shield-check-bold" size={14} />{L(lang, 'Tersimpan terenkripsi', 'Stored encrypted')}</span>
        </div>
      ),
    },
    {
      t: L(lang, 'Tambahkan ke alur kerja', 'Add it to a flow'),
      d: L(lang, 'Pilih langkah kirim email, kirim data, atau terima data.', 'Pick a step to send email, send data, or receive data.'),
      art: (
        <div className={s.pick}>
          <span className={s.pickNode}><Icon name="solar:clipboard-list-linear" size={15} />{L(lang, 'Formulir dikirim', 'Form submitted')}</span>
          <span className={s.pickAdd}><Icon name="solar:add-circle-linear" size={16} /></span>
          <span className={s.pickMenu}>
            <span><Icon name="solar:letter-linear" size={15} />{L(lang, 'Kirim email', 'Send email')}</span>
            <span data-on><Icon name="solar:global-linear" size={15} />HTTP Request</span>
            <span><Icon name="solar:plug-circle-linear" size={15} />Webhook</span>
          </span>
        </div>
      ),
    },
    {
      t: L(lang, 'Coba, lalu aktifkan', 'Test, then switch on'),
      d: L(lang, 'Lihat hasilnya dulu dengan aman sebelum benar-benar berjalan.', 'See the result safely before it runs for real.'),
      art: (
        <div className={s.run}>
          <span className={s.runHead}><Icon name="solar:play-circle-linear" size={15} />{L(lang, 'Uji aman', 'Safe test')}<em>{L(lang, 'tidak ada yang ditulis', 'nothing is written')}</em></span>
          <span className={s.runRow}><Icon name="solar:check-circle-bold" size={14} />{L(lang, 'Formulir dikirim', 'Form submitted')}</span>
          <span className={s.runRow}><Icon name="solar:check-circle-bold" size={14} />HTTP Request<em>200 OK</em></span>
          <span className={s.runSwitch}>{L(lang, 'Aktif', 'Active')}<i /></span>
        </div>
      ),
    },
  ];

  return (
    <section className="section section--soft" id="integrations">
      <div className="container">
        <div className="head head--center">
          <span className="eyebrow" data-tone="blue"><Icon name="solar:plug-circle-bold-duotone" size={18} /> {L(lang, 'Integrasi', 'Integrations')}</span>
          <h2 className="h-section">{L(lang, 'Terhubung dengan layanan yang sudah Anda pakai.', 'Connect to the tools you already use.')}</h2>
          <p className="lead">{L(lang, 'Kirim email, terima data dari aplikasi lain, dan teruskan kabar ke tempat tim Anda bekerja.', 'Send email, take in data from other apps, and pass updates to wherever your team works.')}</p>
        </div>
        <Hub lang={lang} branches={INTEGRATION_MAP} caption={L(lang,
          'Email, HTTP Request, dan Webhook sudah bawaan. Layanan lain terhubung lewat HTTP Request atau Webhook, bukan integrasi bawaan.',
          'Email, HTTP Request, and Webhook are built in. Other services connect through HTTP Request or Webhook; they are not built-in integrations.')} />

        <div className={s.sub}>
          <span className="eyebrow" data-tone="blue"><Icon name="solar:global-bold-duotone" size={18} /> {L(lang, 'Terhubung lewat HTTP atau Webhook', 'Connects through HTTP or Webhook')}</span>
          <h3>{L(lang, 'Aplikasi yang bisa dihubungkan.', 'Apps you can connect.')}</h3>
          <p className="muted">{L(lang, 'Layanan berikut bisa dihubungkan lewat langkah HTTP Request atau Webhook di alur kerja. Ini bukan integrasi bawaan.', 'These services can be connected with an HTTP Request or Webhook step in a flow. They are not built-in integrations.')}</p>
        </div>
        {/* phones show the first eight; a CSS-only toggle (checkbox + label) reveals the rest, so this stays a server component */}
        <div className={s.connected}>
          <input type="checkbox" id="connected-all" className={`sr-only ${s.toggle}`} />
          <ul className={s.grid} data-stagger>
            {CONNECTED.map((c) => (
              <li key={c.name}>
                <span className={s.tile}><Icon name={c.icon} size={26} /></span>
                {c.name}
              </li>
            ))}
            <li className={s.more}>
              <span className={s.tile}><Icon name="solar:menu-dots-bold" size={22} /></span>
              {L(lang, 'Lainnya', 'And more')}
            </li>
          </ul>
          <label htmlFor="connected-all" className={`btn btn--secondary ${s.expand}`}>
            <span className={s.closed}>{L(lang, 'Lihat semua', 'Show all')}</span>
            <span className={s.open}>{L(lang, 'Lihat lebih sedikit', 'Show less')}</span>
            <Icon name="solar:alt-arrow-down-linear" size={18} />
          </label>
        </div>
        <p className={s.legal}>{L(lang, 'Nama dan logo adalah merek dagang pemiliknya masing-masing. Mustaka tidak berafiliasi dengan mereka.', 'Names and logos are trademarks of their owners. Mustaka is not affiliated with them.')}</p>

        <div className={s.sub}>
          <span className="eyebrow" data-tone="green"><Icon name="solar:checklist-minimalistic-bold-duotone" size={18} /> {L(lang, 'Cara menghubungkan', 'How to connect')}</span>
          <h3>{L(lang, 'Tiga langkah.', 'Three steps.')}</h3>
        </div>
        <ol className={s.steps} data-stagger>
          {steps.map((x, i) => (
            <li key={x.t} style={{ '--d': `${i === 0 ? 0 : -(9 - 3 * i)}s` } as CSSProperties}>
              <div className={s.stepArt} aria-hidden="true">{x.art}</div>
              <div className={s.stepText}>
                <span className={s.stepNo}>{i + 1}</span>
                <h4>{x.t}</h4>
                <p className="muted">{x.d}</p>
              </div>
              {i < steps.length - 1 && <span className={s.stepArrow} aria-hidden="true"><Icon name="solar:arrow-right-linear" size={14} /></span>}
            </li>
          ))}
        </ol>
        <div className={s.foot}>
          <p className="muted"><Icon name="solar:shield-check-bold-duotone" size={18} /> {L(lang, 'Mustaka otomatis menolak koneksi ke jaringan internal Anda, jadi alur kerja tidak bisa dipakai untuk mengintip sistem lain.', 'Mustaka automatically blocks connections to your internal network, so a flow cannot be used to peek into other systems.')}</p>
          <a className="link" href={href(lang, 'docs/getting-started')}>{L(lang, 'Panduan lengkap di Docs', 'Full guide in the docs')} <Icon name="solar:arrow-right-linear" size={16} /></a>
        </div>
      </div>
    </section>
  );
}
