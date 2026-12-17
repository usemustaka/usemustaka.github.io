import type { ReactNode } from 'react';
import { Icon, type IconName } from '@/components/Icon';
import { AccessMock, AiOffMock, AssistantMock, DevicesMock, ImportMock, LogMock, PriceMock, StartMock, TableMock, TogetherMock, UsesMock, WhereMock } from '@/components/mocks/Mocks';
import { href, L, type Lang } from '@/lib/i18n';
import { LINKS, type Tone } from '@/lib/site';
import s from './Questions.module.css';

/** a: the answer; a blank line starts a new paragraph. art: the little scene drawn below it. */
type Item = { q: string; a: string; art: ReactNode };
type Group = { icon: IconName; tone: Tone; title: string; items: Item[] };

/** The questions and answers, also read by the site search. Written for people who are not technical: what
    Mustaka is for and how it fits their day, never how it is built (mustaka.md 2.5). Facts from mustaka.md 4 and 6. */
export function questionGroups(lang: Lang): Group[] {
  return [
    {
      icon: 'solar:play-circle-bold-duotone',
      tone: 'green',
      title: L(lang, 'Mulai', 'Getting started'),
      items: [
        {
          q: L(lang, 'Mustaka itu apa?', 'What is Mustaka?'),
          a: L(lang,
            'Aplikasi untuk mengelola data dan pekerjaan di satu tempat: tabel data, formulir, persetujuan, tugas, dan laporan.\n\nMustaka menyatukan yang biasanya tercecer: data di spreadsheet, persetujuan di chat, dan laporan yang dibuat ulang tiap akhir bulan.',
            'An app to run your data and your work in one place: tables, forms, approvals, tasks, and reports.\n\nMustaka brings together what usually ends up scattered: data in spreadsheets, approvals in chat, and reports rebuilt every month.'),
          art: <TogetherMock lang={lang} />,
        },
        {
          q: L(lang, 'Cocok untuk siapa?', 'Who is it for?'),
          a: L(lang,
            'Untuk usaha, tim, dan organisasi yang mengurus data dan persetujuan setiap hari: pelanggan, stok, cuti karyawan, pendaftaran, pengajuan dana, dan banyak lagi.',
            'For businesses, teams, and organisations that handle data and approvals every day: customers, stock, staff leave, sign-ups, expense requests, and much more.'),
          art: <UsesMock lang={lang} />,
        },
        {
          q: L(lang, 'Apakah sulit dipelajari?', 'Is it hard to learn?'),
          a: L(lang,
            'Tidak. Tabelnya terasa seperti spreadsheet yang sudah Anda kenal: ketik langsung di sel, dan semuanya tersimpan sendiri.\n\nAnda juga bisa mulai dari preset yang sudah jalan, misalnya Kepegawaian, lalu menyesuaikannya.',
            'No. The tables feel like the spreadsheets you already know: type straight into a cell and everything saves itself.\n\nYou can also start from a ready-made preset, such as HR, and adjust it to fit.'),
          art: <TableMock lang={lang} />,
        },
        {
          q: L(lang, 'Bisa pindahkan data dari Excel?', 'Can I bring my data from Excel?'),
          a: L(lang,
            'Bisa. Unggah file dari Excel atau spreadsheet, cocokkan kolomnya, dan Mustaka memberi tahu baris mana yang perlu diperbaiki.',
            'Yes. Upload a file from Excel or any spreadsheet, match the columns, and Mustaka tells you which rows need fixing.'),
          art: <ImportMock lang={lang} />,
        },
        {
          q: L(lang, 'Bisa dibuka di HP dan tablet?', 'Does it work on phones and tablets?'),
          a: L(lang,
            'Bisa. Tampilannya menyesuaikan layar laptop, tablet, dan HP. Formulir juga bisa diisi dari HP lewat tautan atau QR.',
            'Yes. The screens adapt to laptops, tablets, and phones. Forms can be filled in on a phone through a link or QR code.'),
          art: <DevicesMock />,
        },
      ],
    },
    {
      icon: 'solar:shield-keyhole-bold-duotone',
      tone: 'teal',
      title: L(lang, 'Data dan privasi', 'Data and privacy'),
      items: [
        {
          q: L(lang, 'Di mana data saya disimpan?', 'Where is my data kept?'),
          a: L(lang,
            'Di server Anda sendiri kalau memasang sendiri, atau di Mustaka Cloud. Cadangan dibuat setiap hari.',
            'On your own server if you install it yourself, or on Mustaka Cloud. Backups are made every day.'),
          art: <WhereMock lang={lang} />,
        },
        {
          q: L(lang, 'Siapa yang bisa melihat data saya?', 'Who can see my data?'),
          a: L(lang,
            'Hanya orang yang Anda beri akses, dan masing-masing hanya melihat bagiannya.',
            'Only the people you give access to, and each of them sees only their part.'),
          art: <AccessMock lang={lang} />,
        },
        {
          q: L(lang, 'Bagaimana kalau ada yang salah mengubah data?', 'What if someone changes something by mistake?'),
          a: L(lang,
            'Perubahan bisa diurungkan, dan semuanya tercatat: siapa mengubah apa dan kapan. Cadangan juga dibuat setiap hari.',
            'Changes can be undone, and everything is on record: who changed what and when. Backups are made every day too.'),
          art: <LogMock lang={lang} />,
        },
      ],
    },
    {
      icon: 'solar:magic-stick-3-bold-duotone',
      tone: 'indigo',
      title: L(lang, 'Asisten AI', 'AI Assistant'),
      items: [
        {
          q: L(lang, 'Wajib pakai AI?', 'Do I have to use AI?'),
          a: L(lang,
            'Tidak. Mustaka berjalan penuh tanpa AI, dan admin bisa mematikan Asisten.',
            'No. Mustaka works fully without AI, and admins can switch the assistant off.'),
          art: <AiOffMock lang={lang} />,
        },
        {
          q: L(lang, 'Bisakah AI mengubah data sendiri?', 'Can the AI change data on its own?'),
          a: L(lang,
            'Tidak. Asisten hanya mengusulkan. Tidak ada yang berubah sebelum Anda menyetujuinya.',
            'No. The assistant only proposes. Nothing changes until you approve it.'),
          art: <AssistantMock lang={lang} />,
        },
      ],
    },
    {
      icon: 'solar:wallet-money-bold-duotone',
      tone: 'amber',
      title: L(lang, 'Harga', 'Pricing'),
      items: [
        {
          q: L(lang, 'Berapa harganya?', 'How much does it cost?'),
          a: L(lang,
            `Tergantung cara pakai dan kebutuhan Anda. Tulis ke ${LINKS.email} untuk penawaran.`,
            `It depends on how you run it and what you need. Write to ${LINKS.email} for a quote.`),
          art: <PriceMock lang={lang} />,
        },
        {
          q: L(lang, 'Bagaimana cara mulai?', 'How do I get started?'),
          a: L(lang,
            `Minta demo lewat ${LINKS.email}. Kami tunjukkan Mustaka sesuai kebutuhan Anda, lalu Anda pilih memakai Mustaka Cloud atau server sendiri.`,
            `Request a demo through ${LINKS.email}. We show you Mustaka for your needs, then you choose Mustaka Cloud or your own server.`),
          art: <StartMock lang={lang} />,
        },
      ],
    },
  ];
}

/** Questions and answers as large drop-downs across the page: native <details> sharing one name, so one answer
    is open at a time and it works without JavaScript; the first starts open. An answer can run to several
    paragraphs; each has a small illustration below it, drawn from the product mocks. */
export function Questions({ lang }: { lang: Lang }) {
  const items = questionGroups(lang).flatMap((g) => g.items.map((i) => ({ ...i, group: g })));
  return (
    <section className="section" id="questions">
      <div className="container">
        <div className={s.head}>
          <div className={s.intro}>
            <span className="eyebrow" data-tone="orange"><Icon name="solar:question-circle-bold-duotone" size={18} /> {L(lang, 'Tanya jawab', 'Questions')}</span>
            <h2 className="h-section">{L(lang, 'Yang sering ditanyakan.', 'What people ask us.')}</h2>
            <p className="lead">{L(lang, 'Tidak menemukan jawabannya? Kami senang membantu.', 'Not finding your answer? We are happy to help.')}</p>
          </div>
          <div className="btn-row">
            <a className="btn btn--primary btn--icon" href={`mailto:${LINKS.email}`}>
              {L(lang, 'Hubungi kami', 'Contact us')}
              <span className="btn__icon"><Icon name="solar:letter-linear" size={16} /></span>
            </a>
            <a className="btn btn--secondary" href={href(lang, 'docs/getting-started')}>Docs</a>
          </div>
        </div>

        <div className={s.list} data-stagger>
          {items.map((i, n) => (
            <details key={i.q} className={s.item} name="faq" open={n === 0} data-tone={i.group.tone}>
              <summary>
                <span className={s.ask}>
                  <span className={s.tag}><Icon name={i.group.icon} size={16} />{i.group.title}</span>
                  <h3>{i.q}</h3>
                </span>
                <span className={s.toggle} aria-hidden="true"><Icon name="solar:alt-arrow-down-linear" size={22} /></span>
              </summary>
              <div className={s.body}>
                <div className={s.answer}>
                  {i.a.split('\n\n').map((p) => <p key={p}>{p}</p>)}
                </div>
                <div className={s.art} aria-hidden="true">{i.art}</div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
