import { Icon, type IconName } from '@/components/Icon';
import { href, L, type Lang } from '@/lib/i18n';
import { LINKS, type Tone } from '@/lib/site';
import s from './Questions.module.css';

type Group = { icon: IconName; tone: Tone; title: string; items: { q: string; a: string }[] };

/** The questions and answers, also read by the site search. */
export function questionGroups(lang: Lang): Group[] {
  return [
    {
      icon: 'solar:play-circle-bold-duotone',
      tone: 'green',
      title: L(lang, 'Mulai', 'Getting started'),
      items: [
        { q: L(lang, 'Perlu bisa coding?', 'Do I need to code?'), a: L(lang, 'Tidak. Semua diatur lewat tampilan di browser, semudah mengisi formulir.', 'No. Everything is set up on screen in your browser, as easy as filling in a form.') },
        { q: L(lang, 'Bisa dipakai untuk apa saja?', 'What can I use it for?'), a: L(lang, 'Hampir semua yang melibatkan data dan persetujuan: pelanggan, stok, cuti karyawan, pendaftaran, pengajuan dana, dan banyak lagi.', 'Almost anything with data and approvals: customers, stock, staff leave, sign-ups, expense requests, and much more.') },
        { q: L(lang, 'Bisa pindahkan data lama?', 'Can I bring my old data?'), a: L(lang, 'Bisa. Unggah file dari Excel atau spreadsheet, cocokkan kolomnya, dan Mustaka memberi tahu baris mana yang perlu diperbaiki.', 'Yes. Upload a file from Excel or any spreadsheet, match the columns, and Mustaka tells you which rows need fixing.') },
        { q: L(lang, 'Jalan di ponsel?', 'Does it work on a phone?'), a: L(lang, 'Ya. Tampilannya menyesuaikan layar kecil, dan formulir bisa diisi dari ponsel lewat tautan atau QR.', 'Yes. The screens adapt to small displays, and forms can be filled in on a phone through a link or QR code.') },
      ],
    },
    {
      icon: 'solar:shield-keyhole-bold-duotone',
      tone: 'teal',
      title: L(lang, 'Data dan privasi', 'Data and privacy'),
      items: [
        { q: L(lang, 'Di mana data saya disimpan?', 'Where is my data kept?'), a: L(lang, 'Di server Anda sendiri kalau memasang sendiri, atau di Mustaka Cloud. Cadangan dibuat setiap hari.', 'On your own server if you install it yourself, or on Mustaka Cloud. Backups are made every day.') },
        { q: L(lang, 'Siapa yang bisa melihat data saya?', 'Who can see my data?'), a: L(lang, 'Hanya orang yang Anda beri akses, dan masing-masing hanya melihat bagiannya.', 'Only the people you give access to, and each of them sees only their part.') },
      ],
    },
    {
      icon: 'solar:magic-stick-3-bold-duotone',
      tone: 'indigo',
      title: L(lang, 'Asisten AI', 'AI Assistant'),
      items: [
        { q: L(lang, 'Wajib pakai AI?', 'Do I have to use AI?'), a: L(lang, 'Tidak. Mustaka berjalan penuh tanpa AI, dan admin bisa mematikan Asisten.', 'No. Mustaka works fully without AI, and admins can switch the assistant off.') },
        { q: L(lang, 'Bisakah AI mengubah data sendiri?', 'Can the AI change data on its own?'), a: L(lang, 'Tidak. Asisten hanya mengusulkan. Tidak ada yang berubah sebelum Anda menyetujuinya.', 'No. The assistant only proposes. Nothing changes until you approve it.') },
      ],
    },
    {
      icon: 'solar:wallet-money-bold-duotone',
      tone: 'amber',
      title: L(lang, 'Harga', 'Pricing'),
      items: [
        { q: L(lang, 'Berapa harganya?', 'How much does it cost?'), a: L(lang, `Tergantung cara pakai dan kebutuhan Anda. Tulis ke ${LINKS.email} untuk penawaran.`, `It depends on how you run it and what you need. Write to ${LINKS.email} for a quote.`) },
        { q: L(lang, 'Apakah open source?', 'Is it open source?'), a: L(lang, 'Tidak. Mustaka adalah produk closed-source.', 'No. Mustaka is a closed-source product.') },
      ],
    },
  ];
}

/** Questions and answers as a card grid: every answer is visible, nothing to expand. */
export function Questions({ lang }: { lang: Lang }) {
  const groups = questionGroups(lang);
  return (
    <section className="section" id="questions">
      <div className={`container ${s.layout}`}>
        <div className={s.aside}>
          <span className="eyebrow">{L(lang, 'Tanya jawab', 'Questions')}</span>
          <h2 className="h-section">{L(lang, 'Yang sering ditanyakan.', 'What people ask us.')}</h2>
          <p className="lead">{L(lang, 'Tidak menemukan jawabannya? Kami senang membantu.', 'Not finding your answer? We are happy to help.')}</p>
          <div className="btn-row">
            <a className="btn btn--primary btn--icon" href={`mailto:${LINKS.email}`}>
              {L(lang, 'Hubungi kami', 'Contact us')}
              <span className="btn__icon"><Icon name="solar:letter-linear" size={16} /></span>
            </a>
            <a className="btn btn--secondary" href={href(lang, 'docs/getting-started')}>Docs</a>
          </div>
        </div>
        <div className={s.groups} data-stagger>
          {groups.map((g) => (
            <div key={g.title} className={s.group} data-tone={g.tone}>
              <p className={s.groupTitle}><Icon name={g.icon} size={20} /> {g.title}</p>
              <div className={s.cards}>
                {g.items.map((i) => (
                  <article key={i.q} className={s.card}>
                    <h3>{i.q}</h3>
                    <p className="muted">{i.a}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
