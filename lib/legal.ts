export type LegalBlock = string | { list: string[] };
export type LegalSection = { id: string; heading: string; body: LegalBlock[] };
export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] };

export const privacy: { id: LegalDoc; en: LegalDoc } = {
  en: {
    title: "Privacy Policy",
    updated: "[TBD: effective date]",
    intro:
      "This policy explains what personal data we collect when you use Mustaka, why we collect it, how we protect it, and what choices and rights you have. We have tried to keep it short and clear. If anything is unclear, write to us at info@sekeco.id.",
    sections: [
      {
        id: "who-we-are",
        heading: "1. Who we are",
        body: [
          "Mustaka is an app for managing data and work. It is provided by [TBD: legal entity name], registered at [TBD: registered address]. In this policy, 'we', 'us', and 'our' mean that company. 'You' means anyone who visits our website or uses Mustaka.",
          "Our data protection officer can be reached at [TBD: data protection officer contact]. You can also contact us at any time at info@sekeco.id.",
          "We follow Indonesia's Personal Data Protection Law (Law No. 27 of 2022 on Personal Data Protection). Where this policy uses words like 'controller' and 'processor', they have the meaning given in that law.",
        ],
      },
      {
        id: "scope",
        heading: "2. Scope",
        body: [
          "This policy covers three things, and our role is different in each:",
          {
            list: [
              "Our marketing website. This is the public site that describes Mustaka. It collects almost nothing (see section 12).",
              "Mustaka Cloud. This is an account at cloud.mustaka.id, where we run the servers, updates, and backups for you. For the data your organisation puts into Mustaka, your organisation is the controller (the party that decides why and how the data is used) and we are the processor (the party that handles the data on its behalf and on its instructions). For account and billing data, we are the controller.",
              "Self-host. This is when your organisation installs Mustaka on its own server. In that case your data stays on your server and never reaches us, so we process none of the data you store in Mustaka. We only hold the contact, licence, and billing details we need to deal with your organisation.",
            ],
          },
          "If your organisation uses Mustaka, it may have its own privacy notice that explains how it uses the data it keeps in Mustaka. For questions about that data, please contact your organisation first. We will help it respond.",
        ],
      },
      {
        id: "data-we-collect",
        heading: "3. Data we collect",
        body: [
          "Account data. When you or your organisation create a Mustaka Cloud account, we collect your name, email address, organisation name, role, and sign-in details. If you turn on two-step verification, we store what is needed for it to work, such as recovery codes and a list of your trusted devices. Passwords are never stored in readable form.",
          "Data you store. This is everything your organisation puts into Mustaka: tables, form answers (including answers to public forms shared by link or QR code), approvals, tasks, dashboards, People directory entries, and files. On Cloud, we keep this data only to run the service for your organisation. On Self-host, we never see it.",
          "Usage and log data. Mustaka records every change in an append-only log (a record that can be added to but not edited or erased). The log shows who did what and when. We also keep technical records needed to run and secure the service, such as sign-in times, device and browser type, IP address, and active sessions.",
          "Communications. If you email us, ask for support, or ask for a quote, we keep your messages and the contact details you give us so we can reply and keep a record of what was agreed.",
          "The marketing site. Our marketing website does not use analytics or tracking cookies. It only saves your choice of light or dark theme in your own browser (see section 12). Like any website, the server that delivers the pages may briefly handle your IP address to send them to you.",
        ],
      },
      {
        id: "how-we-use-data",
        heading: "4. How we use it and the legal basis",
        body: [
          "We only use personal data when the law allows it. The main reasons and their legal basis are:",
          {
            list: [
              "To provide Mustaka, run your account, and give support. Basis: performing our agreement with you or your organisation.",
              "To keep Mustaka secure, prevent misuse, and investigate problems. Basis: our legitimate interest in running a safe service, and in some cases our legal obligations.",
              "To bill your organisation and keep financial records. Basis: performing our agreement and meeting legal obligations such as tax rules.",
              "To reply to your messages and send you important notices about the service, such as changes to these documents or security alerts. Basis: performing our agreement, or our legitimate interest.",
              "To meet legal duties, such as answering a lawful request from an authority. Basis: legal obligation.",
              "Anything else, such as optional updates about new features. Basis: your consent, which you can withdraw at any time.",
            ],
          },
          "For data your organisation stores in Mustaka Cloud, we act only on your organisation's instructions. Your organisation is responsible for having a legal basis for that data.",
          "We do not sell personal data. We do not use the data you store in Mustaka for advertising.",
        ],
      },
      {
        id: "ai-assistant",
        heading: "5. AI Assistant",
        body: [
          "Mustaka has an optional AI Assistant. Mustaka works fully without it. Your organisation's admins decide whether it is switched on and which AI models it uses.",
          "The Assistant only guides and proposes. Every change it suggests waits for a person to approve it. It never exports, imports, deletes, publishes, activates, or sends anything.",
          "When someone uses the Assistant, the relevant content of their request (for example the question and the data needed to answer it) is sent to a third-party AI model provider chosen by your admin. That provider processes the content to produce a reply. Which provider is used, and where it processes data, depends on your admin's choice. On Self-host, this content goes from your server to the provider your admin chose, not through us.",
          "Assistant sessions are stored, and use of the Assistant is recorded in the log, so your organisation can review what was asked and proposed.",
          "If you do not want your data sent to an AI provider, ask your admin to switch the Assistant off or to limit who can use it.",
        ],
      },
      {
        id: "sharing-and-subprocessors",
        heading: "6. Sharing and subprocessors",
        body: [
          "We share personal data only when needed, and only with:",
          {
            list: [
              "Subprocessors. These are companies that help us run Mustaka Cloud, such as hosting providers. They may only use the data to provide their service to us, under written terms that require them to protect it. Our current list is: [TBD: subprocessor list].",
              "AI model providers, but only when your organisation uses the AI Assistant and only the provider your admin chose (see section 5).",
              "Third-party services your organisation connects to Mustaka. If your admins set up an integration, data flows to that service on your organisation's instructions.",
              "Professional advisers, such as lawyers and accountants, under a duty of confidentiality.",
              "Authorities, when the law requires it. We check that each request is lawful.",
              "A buyer or successor, if our business is merged, sold, or restructured. This policy would continue to protect your data.",
            ],
          },
          "We will tell customers before we add or replace a subprocessor that handles Cloud customer data, so they have a chance to raise concerns.",
        ],
      },
      {
        id: "storage-and-transfers",
        heading: "7. Where data is stored and international transfers",
        body: [
          "Mustaka Cloud data is stored with [TBD: hosting provider] in [TBD: server location].",
          "Some of our subprocessors, and the AI model provider your admin chooses, may process data in other countries. When personal data leaves Indonesia, we make sure the transfer is allowed by law, for example because the receiving country offers an adequate level of protection, because suitable safeguards such as binding contract terms are in place, or because you have given your consent.",
          "On Self-host, your organisation decides where its data is stored.",
        ],
      },
      {
        id: "retention",
        heading: "8. Retention",
        body: [
          "We keep personal data only for as long as we need it for the reasons in this policy, or as long as the law requires.",
          {
            list: [
              "Account data: while the account is active, and for [TBD: account data retention period] after it closes.",
              "Data your organisation stores on Cloud: for as long as your organisation keeps it there. When the agreement ends, your organisation can export it, after which we delete it within [TBD: deletion period after termination].",
              "Log records: kept for a set period for each category of activity, then moved to monthly archives and removed when that period ends. Your organisation's admins can see the retention rules that apply.",
              "Backups: we keep 7 daily, 4 weekly, and 6 monthly backup copies. Deleted data can stay in a backup until that copy is replaced, which can take up to about six months.",
              "Billing records and communications: for as long as tax and other laws require, which is [TBD: billing record retention period].",
            ],
          },
        ],
      },
      {
        id: "security",
        heading: "9. Security",
        body: [
          "We protect data with technical and organisational measures. In Mustaka these include:",
          {
            list: [
              "An append-only log of every change, with retention per category and monthly archives.",
              "Access control per role, per row, and per field, so people only see what they are allowed to see.",
              "Separation of data between organisations.",
              "Encryption of stored service credentials (for example passwords or keys for connected services). These are never sent back to the browser.",
              "Two-step verification (a code from an authenticator app, also called TOTP, on top of your password), with recovery codes and trusted devices.",
              "Separate sessions for each device, which you can sign out one by one.",
              "Daily backups (7 daily, 4 weekly, 6 monthly copies) with restores that we test.",
              "Blocking of outgoing connections to private networks, so the service cannot be tricked into reaching internal systems.",
            ],
          },
          "Whether Cloud data is encrypted at rest (while stored on disk): [TBD: encryption at rest on Cloud].",
          "No system is perfectly secure. If a data breach affects your personal data, we will inform you, your organisation, and the authorities as required by law.",
          "On Self-host, your organisation is responsible for the security of its own server.",
        ],
      },
      {
        id: "your-rights",
        heading: "10. Your rights",
        body: [
          "You have rights over your personal data. Subject to the conditions in the law, you can:",
          {
            list: [
              "Access: ask whether we hold your data and get a copy of it.",
              "Correction: ask us to fix data that is wrong or incomplete. In Mustaka, the 'My data' view lets you see your own record and propose corrections.",
              "Deletion: ask us to delete your data when we no longer have a reason to keep it.",
              "Restriction: ask us to pause the use of your data, for example while a correction is checked.",
              "Portability: get your data in a common, machine-readable format, or ask us to send it to another provider where possible.",
              "Objection: object to uses based on our legitimate interest, or to decisions made only by automated means that significantly affect you.",
              "Withdraw consent: where we rely on your consent, you can withdraw it at any time. This does not affect what was done before.",
              "Complaint: complain to the authority responsible for personal data protection in Indonesia, or in your own country.",
            ],
          },
          "To use these rights, email info@sekeco.id. We may need to confirm your identity first. We will reply within the time the law allows.",
          "If your request is about data your organisation stores in Mustaka Cloud, we will pass it to your organisation, because it decides how that data is used. We will help it respond.",
          "Depending on where you live, other local laws may give you extra rights.",
        ],
      },
      {
        id: "children",
        heading: "11. Children",
        body: [
          "Mustaka is a tool for organisations and is not meant for children. We do not knowingly collect personal data from children for our own purposes.",
          "If an organisation uses Mustaka to handle data about children (for example a school), that organisation is responsible for getting consent from a parent or guardian where the law requires it.",
          "If you believe a child has given us personal data directly, contact us and we will delete it.",
        ],
      },
      {
        id: "cookies-and-local-storage",
        heading: "12. Cookies and local storage",
        body: [
          "Our marketing website does not use analytics, advertising, or tracking cookies.",
          "It saves one thing in your browser: whether you chose the light or dark theme. This is stored in your browser's local storage (a small space on your own device), it is not sent to us, and it is used only to show the site the way you like it. You can remove it at any time by clearing your browser's site data.",
          "The Mustaka app itself (Cloud or Self-host) uses the cookies and storage needed to keep you signed in, remember trusted devices, and keep the service secure. These are necessary for the app to work and are not used for tracking or advertising.",
        ],
      },
      {
        id: "changes",
        heading: "13. Changes",
        body: [
          "We may update this policy from time to time. When we do, we will change the effective date at the top. If a change is significant, we will tell customers by email or in the app before it takes effect.",
        ],
      },
      {
        id: "contact",
        heading: "14. Contact",
        body: [
          "For any question about this policy or your personal data, contact us:",
          {
            list: [
              "Email: info@sekeco.id",
              "Data protection officer: [TBD: data protection officer contact]",
              "Post: [TBD: legal entity name], [TBD: registered address]",
            ],
          },
        ],
      },
    ],
  },
  id: {
    title: "Kebijakan Privasi",
    updated: "[TBD: tanggal berlaku]",
    intro:
      "Kebijakan ini menjelaskan data pribadi apa yang kami kumpulkan saat Anda menggunakan Mustaka, alasan kami mengumpulkannya, cara kami melindunginya, serta pilihan dan hak yang Anda miliki. Kami berusaha membuatnya singkat dan jelas. Jika ada yang kurang jelas, silakan hubungi kami di info@sekeco.id.",
    sections: [
      {
        id: "who-we-are",
        heading: "1. Siapa kami",
        body: [
          "Mustaka adalah aplikasi untuk mengelola data dan pekerjaan. Mustaka disediakan oleh [TBD: nama badan hukum], yang terdaftar di [TBD: alamat terdaftar]. Dalam kebijakan ini, 'kami' berarti perusahaan tersebut. 'Anda' berarti siapa pun yang mengunjungi situs web kami atau menggunakan Mustaka.",
          "Pejabat pelindungan data pribadi kami dapat dihubungi melalui [TBD: kontak pejabat pelindungan data pribadi]. Anda juga dapat menghubungi kami kapan saja di info@sekeco.id.",
          "Kami mengikuti Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP). Istilah seperti 'pengendali' dan 'prosesor' dalam kebijakan ini memiliki arti sesuai undang-undang tersebut.",
        ],
      },
      {
        id: "scope",
        heading: "2. Cakupan",
        body: [
          "Kebijakan ini mencakup tiga hal, dan peran kami berbeda pada masing-masing:",
          {
            list: [
              "Situs web pemasaran kami. Ini adalah situs publik yang menjelaskan Mustaka. Situs ini hampir tidak mengumpulkan data apa pun (lihat bagian 12).",
              "Mustaka Cloud. Ini adalah akun di cloud.mustaka.id, tempat kami menjalankan server, pembaruan, dan cadangan untuk Anda. Untuk data yang dimasukkan organisasi Anda ke Mustaka, organisasi Anda adalah pengendali (pihak yang menentukan tujuan dan cara data digunakan) dan kami adalah prosesor (pihak yang mengolah data atas nama dan sesuai instruksi pengendali). Untuk data akun dan penagihan, kami adalah pengendali.",
              "Self-host. Ini berarti organisasi Anda memasang Mustaka di servernya sendiri. Dalam hal ini data Anda tetap berada di server Anda dan tidak pernah sampai kepada kami, sehingga kami tidak memproses data apa pun yang Anda simpan di Mustaka. Kami hanya menyimpan data kontak, lisensi, dan penagihan yang kami perlukan untuk berhubungan dengan organisasi Anda.",
            ],
          },
          "Jika organisasi Anda menggunakan Mustaka, organisasi tersebut mungkin memiliki pemberitahuan privasi sendiri yang menjelaskan cara organisasi menggunakan data yang disimpannya di Mustaka. Untuk pertanyaan tentang data tersebut, silakan hubungi organisasi Anda terlebih dahulu. Kami akan membantu organisasi Anda menanggapinya.",
        ],
      },
      {
        id: "data-we-collect",
        heading: "3. Data yang kami kumpulkan",
        body: [
          "Data akun. Saat Anda atau organisasi Anda membuat akun Mustaka Cloud, kami mengumpulkan nama, alamat email, nama organisasi, peran, dan data masuk Anda. Jika Anda mengaktifkan verifikasi dua langkah, kami menyimpan hal yang diperlukan agar fitur itu berfungsi, seperti kode pemulihan dan daftar perangkat tepercaya Anda. Kata sandi tidak pernah disimpan dalam bentuk yang dapat dibaca.",
          "Data yang Anda simpan. Ini adalah semua yang dimasukkan organisasi Anda ke Mustaka: tabel, jawaban formulir (termasuk jawaban formulir publik yang dibagikan melalui tautan atau kode QR), persetujuan, tugas, dasbor, entri direktori People, dan berkas. Di Cloud, kami menyimpan data ini hanya untuk menjalankan layanan bagi organisasi Anda. Di Self-host, kami tidak pernah melihatnya.",
          "Data penggunaan dan log. Mustaka mencatat setiap perubahan dalam log yang hanya dapat ditambah (catatan yang bisa ditambahkan tetapi tidak bisa diubah atau dihapus). Log ini menunjukkan siapa melakukan apa dan kapan. Kami juga menyimpan catatan teknis yang diperlukan untuk menjalankan dan mengamankan layanan, seperti waktu masuk, jenis perangkat dan peramban, alamat IP, dan sesi yang aktif.",
          "Komunikasi. Jika Anda mengirim email kepada kami, meminta bantuan, atau meminta penawaran harga, kami menyimpan pesan Anda dan data kontak yang Anda berikan agar kami dapat membalas dan menyimpan catatan atas apa yang telah disepakati.",
          "Situs web pemasaran. Situs web pemasaran kami tidak menggunakan analitik atau cookie pelacak. Situs ini hanya menyimpan pilihan tema terang atau gelap Anda di peramban Anda sendiri (lihat bagian 12). Seperti situs web pada umumnya, server yang mengirimkan halaman mungkin menangani alamat IP Anda sebentar untuk mengirimkan halaman tersebut kepada Anda.",
        ],
      },
      {
        id: "how-we-use-data",
        heading: "4. Cara kami menggunakannya dan dasar hukumnya",
        body: [
          "Kami hanya menggunakan data pribadi jika diizinkan oleh hukum. Tujuan utama dan dasar hukumnya adalah:",
          {
            list: [
              "Menyediakan Mustaka, mengelola akun Anda, dan memberikan bantuan. Dasar: pemenuhan perjanjian dengan Anda atau organisasi Anda.",
              "Menjaga keamanan Mustaka, mencegah penyalahgunaan, dan menyelidiki masalah. Dasar: kepentingan yang sah kami untuk menjalankan layanan yang aman, dan dalam beberapa hal kewajiban hukum kami.",
              "Menagih organisasi Anda dan menyimpan catatan keuangan. Dasar: pemenuhan perjanjian dan pemenuhan kewajiban hukum, seperti ketentuan perpajakan.",
              "Membalas pesan Anda dan mengirim pemberitahuan penting tentang layanan, seperti perubahan dokumen ini atau peringatan keamanan. Dasar: pemenuhan perjanjian atau kepentingan yang sah kami.",
              "Memenuhi kewajiban hukum, seperti menanggapi permintaan yang sah dari instansi berwenang. Dasar: kewajiban hukum.",
              "Hal lain, seperti kabar opsional tentang fitur baru. Dasar: persetujuan Anda, yang dapat Anda tarik kapan saja.",
            ],
          },
          "Untuk data yang disimpan organisasi Anda di Mustaka Cloud, kami hanya bertindak sesuai instruksi organisasi Anda. Organisasi Anda bertanggung jawab memastikan adanya dasar hukum untuk data tersebut.",
          "Kami tidak menjual data pribadi. Kami tidak menggunakan data yang Anda simpan di Mustaka untuk iklan.",
        ],
      },
      {
        id: "ai-assistant",
        heading: "5. AI Assistant",
        body: [
          "Mustaka memiliki AI Assistant yang bersifat opsional. Mustaka tetap berfungsi penuh tanpanya. Admin organisasi Anda yang menentukan apakah fitur ini diaktifkan dan model AI mana yang digunakan.",
          "Assistant hanya memandu dan mengusulkan. Setiap perubahan yang diusulkannya menunggu persetujuan manusia. Assistant tidak pernah mengekspor, mengimpor, menghapus, menerbitkan, mengaktifkan, atau mengirim apa pun.",
          "Saat seseorang menggunakan Assistant, isi permintaan yang relevan (misalnya pertanyaan dan data yang diperlukan untuk menjawabnya) dikirim ke penyedia model AI pihak ketiga yang dipilih oleh admin Anda. Penyedia tersebut memproses isi itu untuk menghasilkan jawaban. Penyedia yang digunakan, dan lokasi pemrosesannya, bergantung pada pilihan admin Anda. Di Self-host, isi ini dikirim dari server Anda langsung ke penyedia yang dipilih admin Anda, tidak melalui kami.",
          "Sesi Assistant disimpan, dan penggunaan Assistant dicatat dalam log, sehingga organisasi Anda dapat meninjau apa yang ditanyakan dan diusulkan.",
          "Jika Anda tidak ingin data Anda dikirim ke penyedia AI, mintalah admin Anda untuk menonaktifkan Assistant atau membatasi siapa saja yang dapat menggunakannya.",
        ],
      },
      {
        id: "sharing-and-subprocessors",
        heading: "6. Berbagi data dan subprosesor",
        body: [
          "Kami hanya membagikan data pribadi jika diperlukan, dan hanya kepada:",
          {
            list: [
              "Subprosesor. Ini adalah perusahaan yang membantu kami menjalankan Mustaka Cloud, seperti penyedia hosting. Mereka hanya boleh menggunakan data untuk memberikan layanannya kepada kami, berdasarkan perjanjian tertulis yang mewajibkan mereka melindungi data tersebut. Daftar kami saat ini: [TBD: daftar subprosesor].",
              "Penyedia model AI, tetapi hanya jika organisasi Anda menggunakan AI Assistant dan hanya penyedia yang dipilih admin Anda (lihat bagian 5).",
              "Layanan pihak ketiga yang dihubungkan organisasi Anda ke Mustaka. Jika admin Anda memasang integrasi, data mengalir ke layanan tersebut sesuai instruksi organisasi Anda.",
              "Penasihat profesional, seperti pengacara dan akuntan, yang terikat kewajiban kerahasiaan.",
              "Instansi berwenang, jika diwajibkan oleh hukum. Kami memeriksa bahwa setiap permintaan sah.",
              "Pembeli atau penerus, jika usaha kami digabungkan, dijual, atau direstrukturisasi. Kebijakan ini akan tetap melindungi data Anda.",
            ],
          },
          "Kami akan memberi tahu pelanggan sebelum menambah atau mengganti subprosesor yang menangani data pelanggan Cloud, sehingga pelanggan memiliki kesempatan untuk menyampaikan keberatan.",
        ],
      },
      {
        id: "storage-and-transfers",
        heading: "7. Lokasi penyimpanan data dan transfer ke luar negeri",
        body: [
          "Data Mustaka Cloud disimpan pada [TBD: penyedia hosting] di [TBD: lokasi server].",
          "Sebagian subprosesor kami, serta penyedia model AI yang dipilih admin Anda, mungkin memproses data di negara lain. Jika data pribadi dikirim ke luar wilayah Indonesia, kami memastikan transfer tersebut diizinkan oleh hukum, misalnya karena negara penerima memiliki tingkat pelindungan yang setara, karena tersedia pelindungan yang memadai seperti ketentuan kontrak yang mengikat, atau karena Anda telah memberikan persetujuan.",
          "Di Self-host, organisasi Anda yang menentukan lokasi penyimpanan datanya.",
        ],
      },
      {
        id: "retention",
        heading: "8. Masa penyimpanan",
        body: [
          "Kami hanya menyimpan data pribadi selama diperlukan untuk tujuan dalam kebijakan ini, atau selama diwajibkan oleh hukum.",
          {
            list: [
              "Data akun: selama akun aktif, dan selama [TBD: masa simpan data akun] setelah akun ditutup.",
              "Data yang disimpan organisasi Anda di Cloud: selama organisasi Anda menyimpannya di sana. Saat perjanjian berakhir, organisasi Anda dapat mengekspor datanya, lalu kami menghapusnya dalam waktu [TBD: jangka waktu penghapusan setelah pengakhiran].",
              "Catatan log: disimpan selama jangka waktu tertentu untuk setiap kategori aktivitas, lalu dipindahkan ke arsip bulanan dan dihapus saat jangka waktu itu berakhir. Admin organisasi Anda dapat melihat aturan masa simpan yang berlaku.",
              "Cadangan: kami menyimpan 7 salinan harian, 4 salinan mingguan, dan 6 salinan bulanan. Data yang sudah dihapus dapat tetap berada di cadangan sampai salinan itu diganti, yang dapat memakan waktu hingga sekitar enam bulan.",
              "Catatan penagihan dan komunikasi: selama diwajibkan oleh ketentuan perpajakan dan peraturan lain, yaitu [TBD: masa simpan catatan penagihan].",
            ],
          },
        ],
      },
      {
        id: "security",
        heading: "9. Keamanan",
        body: [
          "Kami melindungi data dengan langkah teknis dan organisasi. Di Mustaka, langkah tersebut meliputi:",
          {
            list: [
              "Log yang hanya dapat ditambah untuk setiap perubahan, dengan masa simpan per kategori dan arsip bulanan.",
              "Pengaturan akses per peran, per baris, dan per kolom, sehingga setiap orang hanya melihat apa yang boleh dilihatnya.",
              "Pemisahan data antarorganisasi.",
              "Enkripsi kredensial layanan yang disimpan (misalnya kata sandi atau kunci untuk layanan yang terhubung). Kredensial ini tidak pernah dikirim kembali ke peramban.",
              "Verifikasi dua langkah (kode dari aplikasi autentikator, disebut juga TOTP, sebagai tambahan kata sandi), dengan kode pemulihan dan perangkat tepercaya.",
              "Sesi terpisah untuk setiap perangkat, yang dapat Anda keluarkan satu per satu.",
              "Cadangan harian (7 salinan harian, 4 mingguan, 6 bulanan) dengan pemulihan yang kami uji.",
              "Pemblokiran koneksi keluar ke jaringan privat, agar layanan tidak dapat diperdaya untuk mengakses sistem internal.",
            ],
          },
          "Apakah data Cloud dienkripsi saat disimpan di disk: [TBD: enkripsi data tersimpan di Cloud].",
          "Tidak ada sistem yang sepenuhnya aman. Jika terjadi kegagalan pelindungan data yang memengaruhi data pribadi Anda, kami akan memberi tahu Anda, organisasi Anda, dan instansi berwenang sesuai ketentuan hukum.",
          "Di Self-host, organisasi Anda bertanggung jawab atas keamanan servernya sendiri.",
        ],
      },
      {
        id: "your-rights",
        heading: "10. Hak Anda",
        body: [
          "Anda memiliki hak atas data pribadi Anda. Dengan memperhatikan syarat dalam undang-undang, Anda dapat:",
          {
            list: [
              "Akses: menanyakan apakah kami menyimpan data Anda dan memperoleh salinannya.",
              "Perbaikan: meminta kami memperbaiki data yang salah atau tidak lengkap. Di Mustaka, tampilan 'My data' memungkinkan Anda melihat catatan Anda sendiri dan mengusulkan perbaikan.",
              "Penghapusan: meminta kami menghapus data Anda jika kami tidak lagi memiliki alasan untuk menyimpannya.",
              "Pembatasan: meminta kami menunda penggunaan data Anda, misalnya selama permintaan perbaikan sedang diperiksa.",
              "Portabilitas: memperoleh data Anda dalam format umum yang dapat dibaca mesin, atau meminta kami mengirimkannya ke penyedia lain jika memungkinkan.",
              "Keberatan: menolak penggunaan data yang didasarkan pada kepentingan yang sah kami, atau keputusan yang dibuat hanya secara otomatis dan berdampak besar bagi Anda.",
              "Penarikan persetujuan: jika kami mengandalkan persetujuan Anda, Anda dapat menariknya kapan saja. Hal ini tidak memengaruhi pemrosesan yang telah dilakukan sebelumnya.",
              "Pengaduan: mengajukan pengaduan kepada lembaga yang berwenang di bidang pelindungan data pribadi di Indonesia, atau di negara Anda.",
            ],
          },
          "Untuk menggunakan hak tersebut, kirim email ke info@sekeco.id. Kami mungkin perlu memastikan identitas Anda terlebih dahulu. Kami akan menanggapi dalam jangka waktu yang ditetapkan hukum.",
          "Jika permintaan Anda menyangkut data yang disimpan organisasi Anda di Mustaka Cloud, kami akan meneruskannya kepada organisasi Anda, karena organisasi Anda yang menentukan cara data tersebut digunakan. Kami akan membantu organisasi Anda menanggapinya.",
          "Bergantung pada tempat tinggal Anda, hukum setempat lainnya mungkin memberi Anda hak tambahan.",
        ],
      },
      {
        id: "children",
        heading: "11. Anak",
        body: [
          "Mustaka adalah alat untuk organisasi dan tidak ditujukan bagi anak. Kami tidak dengan sengaja mengumpulkan data pribadi anak untuk kepentingan kami sendiri.",
          "Jika suatu organisasi menggunakan Mustaka untuk mengelola data anak (misalnya sekolah), organisasi tersebut bertanggung jawab memperoleh persetujuan orang tua atau wali sebagaimana diwajibkan oleh hukum.",
          "Jika Anda yakin seorang anak telah memberikan data pribadi langsung kepada kami, hubungi kami dan kami akan menghapusnya.",
        ],
      },
      {
        id: "cookies-and-local-storage",
        heading: "12. Cookie dan penyimpanan lokal",
        body: [
          "Situs web pemasaran kami tidak menggunakan cookie analitik, iklan, atau pelacak.",
          "Situs ini menyimpan satu hal di peramban Anda: apakah Anda memilih tema terang atau gelap. Pilihan ini disimpan di penyimpanan lokal peramban Anda (ruang kecil di perangkat Anda sendiri), tidak dikirim kepada kami, dan hanya digunakan untuk menampilkan situs sesuai pilihan Anda. Anda dapat menghapusnya kapan saja dengan membersihkan data situs di peramban Anda.",
          "Aplikasi Mustaka sendiri (Cloud maupun Self-host) menggunakan cookie dan penyimpanan yang diperlukan agar Anda tetap masuk, mengingat perangkat tepercaya, dan menjaga keamanan layanan. Cookie ini diperlukan agar aplikasi berfungsi dan tidak digunakan untuk pelacakan atau iklan.",
        ],
      },
      {
        id: "changes",
        heading: "13. Perubahan",
        body: [
          "Kami dapat memperbarui kebijakan ini dari waktu ke waktu. Jika demikian, kami akan mengubah tanggal berlaku di bagian atas. Jika perubahannya penting, kami akan memberi tahu pelanggan melalui email atau di dalam aplikasi sebelum perubahan berlaku.",
        ],
      },
      {
        id: "contact",
        heading: "14. Kontak",
        body: [
          "Untuk pertanyaan apa pun tentang kebijakan ini atau data pribadi Anda, hubungi kami:",
          {
            list: [
              "Email: info@sekeco.id",
              "Pejabat pelindungan data pribadi: [TBD: kontak pejabat pelindungan data pribadi]",
              "Surat: [TBD: nama badan hukum], [TBD: alamat terdaftar]",
            ],
          },
        ],
      },
    ],
  },
};

export const terms: { id: LegalDoc; en: LegalDoc } = {
  en: {
    title: "Terms of Service",
    updated: "[TBD: effective date]",
    intro:
      "These terms are the rules for using Mustaka, whether through Mustaka Cloud or by installing it on your own server. Please read them carefully. If you have questions, write to us at info@sekeco.id.",
    sections: [
      {
        id: "agreement",
        heading: "1. Agreement",
        body: [
          "These terms are an agreement between you and [TBD: legal entity name] ('we', 'us', 'our'). By creating an account, installing Mustaka, or using it in any way, you agree to these terms.",
          "If you use Mustaka on behalf of an organisation, you confirm that you have the authority to accept these terms for it. In that case 'you' means the organisation.",
          "If your organisation has signed a separate written agreement or quote with us, that document applies together with these terms. If the two conflict, the signed document wins.",
          "Our Privacy Policy explains how we handle personal data and forms part of these terms.",
        ],
      },
      {
        id: "definitions",
        heading: "2. Definitions",
        body: [
          "In these terms:",
          {
            list: [
              "'Mustaka' or 'the Service' means our app for managing data and work, including tables, forms, approval workflows, the Tasks inbox, dashboards, the People directory, the audit Log, and the optional AI Assistant.",
              "'Mustaka Cloud' means Mustaka provided through an account at cloud.mustaka.id, where we run the servers, updates, and backups.",
              "'Self-host' means Mustaka installed and run by you on your own server.",
              "'Your Data' means any data you or your users put into Mustaka.",
              "'User' means a person you allow to use Mustaka under your account or installation.",
              "'Agreement' means these terms together with any signed quote or written agreement between you and us.",
            ],
          },
        ],
      },
      {
        id: "accounts",
        heading: "3. Accounts",
        body: [
          "You must give accurate information when you create an account and keep it up to date.",
          "You are responsible for your account and for what your Users do in Mustaka. Keep sign-in details secret. We strongly recommend that every User turns on two-step verification.",
          "Your admins control who has access and what each User can see and do. Remove access for people who should no longer have it.",
          "Tell us straight away at info@sekeco.id if you think someone has used your account without permission.",
        ],
      },
      {
        id: "mustaka-cloud",
        heading: "4. Mustaka Cloud",
        body: [
          "If you use Mustaka Cloud, we host Mustaka for you. We run the servers, apply updates, and make daily backups.",
          "We may improve or change Mustaka Cloud over time. If a change removes an important feature you rely on, we will tell you in advance where we reasonably can.",
          "For Your Data on Mustaka Cloud, you are the controller and we are the processor, as explained in our Privacy Policy. We handle Your Data only to provide the Service and on your instructions.",
        ],
      },
      {
        id: "self-host-licence",
        heading: "5. Self-host licence",
        body: [
          "Mustaka is closed-source software. That means the source code is not public, and you receive a licence to use it, not ownership of it.",
          "If you choose Self-host, we grant you a limited, non-exclusive, non-transferable licence to install and use Mustaka on your own servers for your internal purposes. The exact scope (for example the number of Users, installations, or the licence period) is set out in your quote or agreement.",
          "You may not:",
          {
            list: [
              "copy Mustaka, except as needed to install, run, and back it up under your licence;",
              "reverse engineer, decompile, or try to extract the source code, except where the law expressly allows it despite this restriction;",
              "sell, rent, lend, or resell Mustaka;",
              "sublicense Mustaka or let third parties use it outside your licence;",
              "remove or change any notices about ownership or licensing.",
            ],
          },
          "On Self-host, you are responsible for your server, its security, its backups, and installing the updates we provide. Your Data stays on your server and never reaches us.",
        ],
      },
      {
        id: "your-data",
        heading: "6. Your data",
        body: [
          "You own Your Data. We claim no ownership of it.",
          "You give us a limited permission to store, copy, process, and display Your Data only as needed to provide, secure, and support the Service for you. We do not use Your Data for any other purpose, and we do not sell it.",
          "You are responsible for Your Data: that you have the right to collect it, that you have a legal basis to process it, and that it does not break the law or anyone else's rights.",
          "On Self-host, this permission does not apply, because we do not receive Your Data.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "7. Acceptable use",
        body: [
          "You and your Users must not use Mustaka to:",
          {
            list: [
              "break any law or help anyone else do so;",
              "store or share content that is illegal, harmful, or infringes someone else's rights;",
              "collect personal data without a lawful basis, including through public forms;",
              "send spam or deceive people, for example with fake forms that ask for passwords or payment details;",
              "upload viruses or other harmful code;",
              "try to get around security, access data you are not allowed to see, or test our systems for weaknesses without our written permission;",
              "put an unreasonable load on Mustaka Cloud or disrupt other customers.",
            ],
          },
          "If we find a breach of these rules, we may take reasonable steps, including removing content or suspending access, as described in section 13.",
        ],
      },
      {
        id: "ai-assistant",
        heading: "8. AI Assistant",
        body: [
          "The AI Assistant is optional. Mustaka works fully without it. Your admins can switch it off and choose which AI models it uses.",
          "The Assistant only guides and proposes. Every change it suggests waits for a person to approve it. It never exports, imports, deletes, publishes, activates, or sends anything.",
          "When the Assistant is used, the relevant content of the request is sent to the third-party AI model provider your admin chose. That provider's own terms may apply. You are responsible for deciding whether to use the Assistant and what data your Users share with it.",
          "AI can make mistakes. Check the Assistant's suggestions before you approve them. You are responsible for the changes you approve.",
          "Assistant sessions are stored and Assistant use is logged.",
        ],
      },
      {
        id: "fees-and-payment",
        heading: "9. Fees and payment",
        body: [
          "Fees for Mustaka Cloud and Self-host licences are set out in your quote or agreement. Current fees: [TBD: fees].",
          "Unless your quote or agreement says otherwise, invoices are due within [TBD: payment terms], and fees do not include taxes, which you must pay where they apply.",
          "If a payment is late, we may remind you and, after giving notice, suspend the Service until the payment is made.",
          "Fees already paid are not refundable unless your agreement or the law says otherwise.",
        ],
      },
      {
        id: "availability-backups-support",
        heading: "10. Availability, backups, and support",
        body: [
          "We work to keep Mustaka Cloud available and reliable, but we do not promise that it will always be available or free of errors. There is no service level agreement (a written promise about uptime or response times) unless we have agreed one with you in writing.",
          "On Mustaka Cloud we make daily backups and keep 7 daily, 4 weekly, and 6 monthly copies. We test that backups can be restored. You can also export Your Data yourself.",
          "Support is provided by email at info@sekeco.id. We aim to reply within a reasonable time.",
          "Sometimes we need to carry out maintenance. Where we can, we will plan it at quiet times and tell you in advance.",
        ],
      },
      {
        id: "intellectual-property",
        heading: "11. Intellectual property and trademarks",
        body: [
          "Mustaka, including its software, design, documentation, and the Mustaka name and logo, belongs to us or our licensors and is protected by intellectual property laws. These terms do not transfer any of these rights to you, other than the limited rights to use the Service set out here.",
          "You may not use our name, logo, or trademarks without our written permission, except to refer to Mustaka accurately.",
          "If you send us ideas or feedback, we may use them freely, without any obligation to you.",
        ],
      },
      {
        id: "third-party-services",
        heading: "12. Third-party services and integrations",
        body: [
          "Mustaka can connect to services run by other companies, such as the AI model providers used by the Assistant or other tools your admins set up.",
          "Those services are not ours. Their own terms and privacy policies apply, and we are not responsible for how they work or how they handle data.",
          "When you connect a service, you allow Mustaka to exchange data with it as you have set up. Credentials you store for these services are encrypted and never sent back to the browser.",
        ],
      },
      {
        id: "suspension-and-termination",
        heading: "13. Suspension and termination",
        body: [
          "You may stop using Mustaka at any time. Any minimum period or notice period in your quote or agreement still applies.",
          "We may suspend or end your access if you seriously or repeatedly break these terms, if you do not pay, if the law requires it, or if your use puts the Service or other customers at risk. Where reasonable, we will warn you first and give you a chance to fix the problem.",
          "When the Agreement ends:",
          {
            list: [
              "On Mustaka Cloud, you can export Your Data for [TBD: export period after termination]. After that period we delete Your Data, except for copies in backups, which are removed as those copies are replaced, and anything we must keep by law.",
              "On Self-host, you must stop using Mustaka and remove it from your servers, unless your agreement says otherwise. Your Data stays with you.",
            ],
          },
          "Sections that by their nature should continue after the Agreement ends (such as ownership, payment owed, disclaimers, limitation of liability, and governing law) will continue.",
        ],
      },
      {
        id: "disclaimers",
        heading: "14. Disclaimers",
        body: [
          "Except as expressly stated in these terms or in a signed agreement, Mustaka is provided 'as is' and 'as available'. To the extent the law allows, we make no other promises, for example that Mustaka will suit a particular purpose or never have errors.",
          "You are responsible for how you use Mustaka and for checking that it fits your needs, including any rules that apply to your organisation.",
          "Nothing in these terms limits rights you have under consumer protection or other laws that cannot be excluded.",
        ],
      },
      {
        id: "limitation-of-liability",
        heading: "15. Limitation of liability",
        body: [
          "To the extent the law allows, we are not liable for indirect or consequential losses, such as lost profits, lost revenue, lost business, or loss of goodwill.",
          "To the extent the law allows, our total liability under the Agreement is limited to the fees you paid us for the Service in the 12 months before the event that caused the claim.",
          "These limits do not apply to liability that cannot be limited by law, such as liability for fraud or wilful misconduct.",
        ],
      },
      {
        id: "governing-law",
        heading: "16. Governing law and disputes",
        body: [
          "These terms are governed by the laws of the Republic of Indonesia.",
          "If a dispute arises, we will first try to settle it in good faith by talking with each other. If it cannot be settled within a reasonable time, it will be resolved by [TBD: competent court].",
        ],
      },
      {
        id: "changes",
        heading: "17. Changes",
        body: [
          "We may update these terms from time to time. When we do, we will change the effective date at the top. If a change is significant, we will tell you by email or in the app before it takes effect.",
          "If you keep using Mustaka after the changes take effect, you accept the new terms. If you do not agree, you may stop using Mustaka before then.",
        ],
      },
      {
        id: "contact",
        heading: "18. Contact",
        body: [
          "For questions about these terms, contact us:",
          {
            list: [
              "Email: info@sekeco.id",
              "Post: [TBD: legal entity name], [TBD: registered address]",
            ],
          },
        ],
      },
    ],
  },
  id: {
    title: "Ketentuan Layanan",
    updated: "[TBD: tanggal berlaku]",
    intro:
      "Ketentuan ini adalah aturan penggunaan Mustaka, baik melalui Mustaka Cloud maupun dengan memasangnya di server Anda sendiri. Mohon baca dengan saksama. Jika ada pertanyaan, silakan hubungi kami di info@sekeco.id.",
    sections: [
      {
        id: "agreement",
        heading: "1. Persetujuan",
        body: [
          "Ketentuan ini adalah perjanjian antara Anda dan [TBD: nama badan hukum] ('kami'). Dengan membuat akun, memasang Mustaka, atau menggunakannya dengan cara apa pun, Anda menyetujui ketentuan ini.",
          "Jika Anda menggunakan Mustaka atas nama suatu organisasi, Anda menyatakan bahwa Anda berwenang menerima ketentuan ini untuk organisasi tersebut. Dalam hal itu, 'Anda' berarti organisasi tersebut.",
          "Jika organisasi Anda telah menandatangani perjanjian tertulis atau penawaran harga tersendiri dengan kami, dokumen tersebut berlaku bersama ketentuan ini. Jika keduanya bertentangan, dokumen yang ditandatangani yang berlaku.",
          "Kebijakan Privasi kami menjelaskan cara kami menangani data pribadi dan merupakan bagian dari ketentuan ini.",
        ],
      },
      {
        id: "definitions",
        heading: "2. Definisi",
        body: [
          "Dalam ketentuan ini:",
          {
            list: [
              "'Mustaka' atau 'Layanan' berarti aplikasi kami untuk mengelola data dan pekerjaan, termasuk tabel, formulir, alur persetujuan, kotak masuk Tasks, dasbor, direktori People, Log audit, dan AI Assistant yang bersifat opsional.",
              "'Mustaka Cloud' berarti Mustaka yang disediakan melalui akun di cloud.mustaka.id, tempat kami menjalankan server, pembaruan, dan cadangan.",
              "'Self-host' berarti Mustaka yang dipasang dan dijalankan oleh Anda di server Anda sendiri.",
              "'Data Anda' berarti semua data yang dimasukkan Anda atau Pengguna Anda ke Mustaka.",
              "'Pengguna' berarti orang yang Anda izinkan menggunakan Mustaka di bawah akun atau instalasi Anda.",
              "'Perjanjian' berarti ketentuan ini beserta penawaran harga yang ditandatangani atau perjanjian tertulis antara Anda dan kami.",
            ],
          },
        ],
      },
      {
        id: "accounts",
        heading: "3. Akun",
        body: [
          "Anda wajib memberikan informasi yang benar saat membuat akun dan selalu memperbaruinya.",
          "Anda bertanggung jawab atas akun Anda dan atas tindakan Pengguna Anda di Mustaka. Jaga kerahasiaan data masuk. Kami sangat menyarankan setiap Pengguna mengaktifkan verifikasi dua langkah.",
          "Admin Anda mengatur siapa yang memiliki akses dan apa yang dapat dilihat serta dilakukan setiap Pengguna. Cabut akses orang yang tidak lagi berhak.",
          "Segera beri tahu kami di info@sekeco.id jika Anda menduga ada orang yang menggunakan akun Anda tanpa izin.",
        ],
      },
      {
        id: "mustaka-cloud",
        heading: "4. Mustaka Cloud",
        body: [
          "Jika Anda menggunakan Mustaka Cloud, kami menjalankan Mustaka untuk Anda. Kami mengelola server, menerapkan pembaruan, dan membuat cadangan harian.",
          "Kami dapat menyempurnakan atau mengubah Mustaka Cloud dari waktu ke waktu. Jika suatu perubahan menghapus fitur penting yang Anda andalkan, kami akan memberi tahu Anda sebelumnya sejauh hal itu wajar dapat dilakukan.",
          "Untuk Data Anda di Mustaka Cloud, Anda adalah pengendali dan kami adalah prosesor, sebagaimana dijelaskan dalam Kebijakan Privasi kami. Kami menangani Data Anda hanya untuk menyediakan Layanan dan sesuai instruksi Anda.",
        ],
      },
      {
        id: "self-host-licence",
        heading: "5. Lisensi Self-host",
        body: [
          "Mustaka adalah perangkat lunak bersumber tertutup (closed-source). Artinya kode sumbernya tidak dibuka untuk umum, dan Anda menerima lisensi untuk menggunakannya, bukan kepemilikan atasnya.",
          "Jika Anda memilih Self-host, kami memberi Anda lisensi terbatas, noneksklusif, dan tidak dapat dialihkan untuk memasang dan menggunakan Mustaka di server Anda sendiri untuk keperluan internal Anda. Cakupan pastinya (misalnya jumlah Pengguna, jumlah instalasi, atau masa lisensi) ditetapkan dalam penawaran harga atau perjanjian Anda.",
          "Anda tidak boleh:",
          {
            list: [
              "menyalin Mustaka, kecuali sejauh diperlukan untuk memasang, menjalankan, dan mencadangkannya sesuai lisensi Anda;",
              "melakukan rekayasa balik, dekompilasi, atau upaya lain untuk memperoleh kode sumber, kecuali jika hukum secara tegas mengizinkannya meskipun ada larangan ini;",
              "menjual, menyewakan, meminjamkan, atau menjual kembali Mustaka;",
              "memberikan sublisensi Mustaka atau mengizinkan pihak ketiga menggunakannya di luar lisensi Anda;",
              "menghapus atau mengubah pemberitahuan tentang kepemilikan atau lisensi.",
            ],
          },
          "Di Self-host, Anda bertanggung jawab atas server Anda, keamanannya, cadangannya, dan pemasangan pembaruan yang kami sediakan. Data Anda tetap berada di server Anda dan tidak pernah sampai kepada kami.",
        ],
      },
      {
        id: "your-data",
        heading: "6. Data Anda",
        body: [
          "Data Anda adalah milik Anda. Kami tidak mengklaim kepemilikan atasnya.",
          "Anda memberi kami izin terbatas untuk menyimpan, menyalin, memproses, dan menampilkan Data Anda hanya sejauh diperlukan untuk menyediakan, mengamankan, dan mendukung Layanan bagi Anda. Kami tidak menggunakan Data Anda untuk tujuan lain, dan kami tidak menjualnya.",
          "Anda bertanggung jawab atas Data Anda: bahwa Anda berhak mengumpulkannya, bahwa Anda memiliki dasar hukum untuk memprosesnya, dan bahwa data tersebut tidak melanggar hukum atau hak orang lain.",
          "Di Self-host, izin ini tidak berlaku karena kami tidak menerima Data Anda.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "7. Penggunaan yang diperbolehkan",
        body: [
          "Anda dan Pengguna Anda tidak boleh menggunakan Mustaka untuk:",
          {
            list: [
              "melanggar hukum atau membantu orang lain melakukannya;",
              "menyimpan atau membagikan konten yang melanggar hukum, merugikan, atau melanggar hak orang lain;",
              "mengumpulkan data pribadi tanpa dasar hukum, termasuk melalui formulir publik;",
              "mengirim spam atau menipu orang, misalnya dengan formulir palsu yang meminta kata sandi atau data pembayaran;",
              "mengunggah virus atau kode berbahaya lainnya;",
              "mencoba menembus pengamanan, mengakses data yang tidak boleh Anda lihat, atau menguji kelemahan sistem kami tanpa izin tertulis dari kami;",
              "membebani Mustaka Cloud secara tidak wajar atau mengganggu pelanggan lain.",
            ],
          },
          "Jika kami menemukan pelanggaran atas aturan ini, kami dapat mengambil langkah yang wajar, termasuk menghapus konten atau menangguhkan akses, sebagaimana dijelaskan di bagian 13.",
        ],
      },
      {
        id: "ai-assistant",
        heading: "8. AI Assistant",
        body: [
          "AI Assistant bersifat opsional. Mustaka tetap berfungsi penuh tanpanya. Admin Anda dapat menonaktifkannya dan memilih model AI yang digunakan.",
          "Assistant hanya memandu dan mengusulkan. Setiap perubahan yang diusulkannya menunggu persetujuan manusia. Assistant tidak pernah mengekspor, mengimpor, menghapus, menerbitkan, mengaktifkan, atau mengirim apa pun.",
          "Saat Assistant digunakan, isi permintaan yang relevan dikirim ke penyedia model AI pihak ketiga yang dipilih admin Anda. Ketentuan penyedia tersebut mungkin berlaku. Anda bertanggung jawab memutuskan apakah akan menggunakan Assistant dan data apa yang dibagikan Pengguna Anda kepadanya.",
          "AI dapat keliru. Periksa usulan Assistant sebelum Anda menyetujuinya. Anda bertanggung jawab atas perubahan yang Anda setujui.",
          "Sesi Assistant disimpan dan penggunaan Assistant dicatat dalam log.",
        ],
      },
      {
        id: "fees-and-payment",
        heading: "9. Biaya dan pembayaran",
        body: [
          "Biaya Mustaka Cloud dan lisensi Self-host ditetapkan dalam penawaran harga atau perjanjian Anda. Biaya saat ini: [TBD: biaya].",
          "Kecuali penawaran harga atau perjanjian Anda menyatakan lain, tagihan wajib dibayar dalam waktu [TBD: jangka waktu pembayaran], dan biaya belum termasuk pajak, yang wajib Anda bayar jika berlaku.",
          "Jika pembayaran terlambat, kami dapat mengingatkan Anda dan, setelah memberikan pemberitahuan, menangguhkan Layanan sampai pembayaran dilakukan.",
          "Biaya yang telah dibayar tidak dapat dikembalikan, kecuali perjanjian Anda atau hukum menyatakan lain.",
        ],
      },
      {
        id: "availability-backups-support",
        heading: "10. Ketersediaan, cadangan, dan dukungan",
        body: [
          "Kami berupaya menjaga Mustaka Cloud tetap tersedia dan andal, tetapi kami tidak menjamin bahwa layanan akan selalu tersedia atau bebas dari kesalahan. Tidak ada perjanjian tingkat layanan (SLA, yaitu janji tertulis tentang waktu aktif atau waktu tanggapan) kecuali telah kami sepakati dengan Anda secara tertulis.",
          "Di Mustaka Cloud kami membuat cadangan harian dan menyimpan 7 salinan harian, 4 salinan mingguan, dan 6 salinan bulanan. Kami menguji bahwa cadangan dapat dipulihkan. Anda juga dapat mengekspor Data Anda sendiri.",
          "Dukungan diberikan melalui email di info@sekeco.id. Kami berupaya membalas dalam waktu yang wajar.",
          "Sesekali kami perlu melakukan pemeliharaan. Jika memungkinkan, kami akan menjadwalkannya pada waktu yang sepi dan memberi tahu Anda sebelumnya.",
        ],
      },
      {
        id: "intellectual-property",
        heading: "11. Kekayaan intelektual dan merek dagang",
        body: [
          "Mustaka, termasuk perangkat lunak, desain, dokumentasi, serta nama dan logo Mustaka, adalah milik kami atau pemberi lisensi kami dan dilindungi oleh hukum kekayaan intelektual. Ketentuan ini tidak mengalihkan hak tersebut kepada Anda, selain hak terbatas untuk menggunakan Layanan yang diatur di sini.",
          "Anda tidak boleh menggunakan nama, logo, atau merek dagang kami tanpa izin tertulis dari kami, kecuali untuk menyebut Mustaka secara akurat.",
          "Jika Anda mengirimkan gagasan atau masukan kepada kami, kami dapat menggunakannya dengan bebas tanpa kewajiban apa pun kepada Anda.",
        ],
      },
      {
        id: "third-party-services",
        heading: "12. Layanan pihak ketiga dan integrasi",
        body: [
          "Mustaka dapat terhubung ke layanan yang dijalankan perusahaan lain, seperti penyedia model AI yang digunakan Assistant atau alat lain yang dipasang admin Anda.",
          "Layanan tersebut bukan milik kami. Ketentuan dan kebijakan privasi masing-masing layanan berlaku, dan kami tidak bertanggung jawab atas cara kerja layanan tersebut atau cara layanan itu menangani data.",
          "Saat Anda menghubungkan suatu layanan, Anda mengizinkan Mustaka bertukar data dengan layanan itu sesuai pengaturan Anda. Kredensial yang Anda simpan untuk layanan tersebut dienkripsi dan tidak pernah dikirim kembali ke peramban.",
        ],
      },
      {
        id: "suspension-and-termination",
        heading: "13. Penangguhan dan pengakhiran",
        body: [
          "Anda dapat berhenti menggunakan Mustaka kapan saja. Jangka waktu minimum atau masa pemberitahuan dalam penawaran harga atau perjanjian Anda tetap berlaku.",
          "Kami dapat menangguhkan atau mengakhiri akses Anda jika Anda melanggar ketentuan ini secara serius atau berulang, tidak membayar, jika diwajibkan oleh hukum, atau jika penggunaan Anda membahayakan Layanan atau pelanggan lain. Jika wajar, kami akan memperingatkan Anda terlebih dahulu dan memberi kesempatan untuk memperbaiki masalahnya.",
          "Saat Perjanjian berakhir:",
          {
            list: [
              "Di Mustaka Cloud, Anda dapat mengekspor Data Anda selama [TBD: masa ekspor setelah pengakhiran]. Setelah masa itu, kami menghapus Data Anda, kecuali salinan di cadangan yang akan terhapus seiring penggantian salinan tersebut, dan data yang wajib kami simpan menurut hukum.",
              "Di Self-host, Anda wajib berhenti menggunakan Mustaka dan menghapusnya dari server Anda, kecuali perjanjian Anda menyatakan lain. Data Anda tetap berada pada Anda.",
            ],
          },
          "Ketentuan yang menurut sifatnya harus tetap berlaku setelah Perjanjian berakhir (seperti kepemilikan, pembayaran yang terutang, penafian, batasan tanggung jawab, dan hukum yang berlaku) tetap berlaku.",
        ],
      },
      {
        id: "disclaimers",
        heading: "14. Penafian",
        body: [
          "Kecuali dinyatakan secara tegas dalam ketentuan ini atau dalam perjanjian yang ditandatangani, Mustaka disediakan 'sebagaimana adanya' dan 'sebagaimana tersedia'. Sejauh diizinkan hukum, kami tidak memberikan janji lain, misalnya bahwa Mustaka cocok untuk tujuan tertentu atau tidak pernah mengalami kesalahan.",
          "Anda bertanggung jawab atas cara Anda menggunakan Mustaka dan untuk memastikan Mustaka sesuai dengan kebutuhan Anda, termasuk aturan yang berlaku bagi organisasi Anda.",
          "Tidak ada bagian dari ketentuan ini yang membatasi hak Anda berdasarkan hukum perlindungan konsumen atau hukum lain yang tidak dapat dikesampingkan.",
        ],
      },
      {
        id: "limitation-of-liability",
        heading: "15. Batasan tanggung jawab",
        body: [
          "Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian tidak langsung atau kerugian lanjutan, seperti hilangnya laba, pendapatan, peluang usaha, atau reputasi.",
          "Sejauh diizinkan hukum, total tanggung jawab kami berdasarkan Perjanjian dibatasi sebesar biaya yang Anda bayarkan kepada kami untuk Layanan dalam 12 bulan sebelum peristiwa yang menimbulkan tuntutan.",
          "Batasan ini tidak berlaku untuk tanggung jawab yang tidak dapat dibatasi menurut hukum, seperti tanggung jawab atas penipuan atau kesengajaan.",
        ],
      },
      {
        id: "governing-law",
        heading: "16. Hukum yang berlaku dan penyelesaian sengketa",
        body: [
          "Ketentuan ini diatur oleh hukum Negara Republik Indonesia.",
          "Jika timbul sengketa, kami dan Anda akan terlebih dahulu berupaya menyelesaikannya secara musyawarah dengan iktikad baik. Jika tidak dapat diselesaikan dalam waktu yang wajar, sengketa akan diselesaikan melalui [TBD: pengadilan yang berwenang].",
        ],
      },
      {
        id: "changes",
        heading: "17. Perubahan",
        body: [
          "Kami dapat memperbarui ketentuan ini dari waktu ke waktu. Jika demikian, kami akan mengubah tanggal berlaku di bagian atas. Jika perubahannya penting, kami akan memberi tahu Anda melalui email atau di dalam aplikasi sebelum perubahan berlaku.",
          "Jika Anda tetap menggunakan Mustaka setelah perubahan berlaku, Anda dianggap menerima ketentuan yang baru. Jika Anda tidak setuju, Anda dapat berhenti menggunakan Mustaka sebelum perubahan berlaku.",
        ],
      },
      {
        id: "contact",
        heading: "18. Kontak",
        body: [
          "Untuk pertanyaan tentang ketentuan ini, hubungi kami:",
          {
            list: [
              "Email: info@sekeco.id",
              "Surat: [TBD: nama badan hukum], [TBD: alamat terdaftar]",
            ],
          },
        ],
      },
    ],
  },
};
