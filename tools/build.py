"""Build the Mustaka sub-pages and the English site from index.html and mustaka.md.

Run from the project root:  python tools/build.py

- index.html (Indonesian) is the source of the shared head, header and footer.
- fitur.html, preset-sekolah.html, preset-kepegawaian.html, keamanan.html are written in Indonesian at the root.
- en/ gets the same five pages in English (index from TRANS below, the rest from the EN copy in mustaka.md).
- The feature catalogue is read from section 4 of mustaka.md, so no feature is typed by hand.
Edit index.html or this file, then run it again; never edit the generated files by hand.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def stamp_assets():
    """Put a content hash on site.css and site.js in index.html, so browsers never keep an old copy."""
    import hashlib
    path = os.path.join(ROOT, 'index.html')
    html = open(path, encoding='utf-8').read()
    for name in ('site.css', 'site.js'):
        h = hashlib.sha1(open(os.path.join(ROOT, 'assets', name), 'rb').read()).hexdigest()[:8]
        html = re.sub(r'assets/' + re.escape(name) + r'(\?v=\w+)?"', f'assets/{name}?v={h}"', html)
    open(path, 'w', encoding='utf-8', newline='\n').write(html)


stamp_assets()
SRC = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
BRIEF = open(os.path.join(ROOT, 'mustaka.md'), encoding='utf-8').read()
PAGES = ['index.html', 'fitur.html', 'preset-sekolah.html', 'preset-kepegawaian.html', 'untuk-pesantren.html', 'untuk-yayasan.html', 'keamanan.html']


def nodash(t):
    return re.sub(r'\s*—\s*', ', ', t)


# ---------------------------------------------------------------- English for index (text, aria and diagram labels)
TRANS = [
    ('Langsung ke konten', 'Skip to content'),
    ('Data dengan relasi dan rumus', 'Data with relations and formulas'),
    ('Persetujuan di kanvas', 'Approvals on a canvas'),
    ('Angka tanpa SQL', 'Numbers without SQL'),
    ('Satu kotak masuk persetujuan', 'One inbox for approvals'),
    ('Satu orang, satu catatan', 'One person, one record'),
    ('Semua perubahan tercatat', 'Every change recorded'),
    ('Semua fitur dan statusnya', 'Every feature and its status'),
    ('Siap dipasang, bebas diubah', 'Ready to install, free to change'),
    ('Rakit, jalankan, dan ubah sistem administrasi Anda', 'Build, run, and change your admin system'),
    ('Rakit, jalankan, dan ubah', 'Build, run, and change'),
    ('sistem administrasi Anda', 'your admin system'),
    ('Platform low-code untuk sekolah, yayasan, klinik, dan lembaga lain. Tanpa koding, data tetap di server Anda.',
     'The low-code platform for schools, foundations, clinics, and every other institution. No code, and your data stays on your server.'),
    ('Kalau prosesnya bisa ditulis di kertas, kemungkinan besar bisa dirakit di Mustaka.',
     'If you can sketch the process on paper, you can probably assemble it in Mustaka.'),
    ('Kenapa Mustaka', 'Why Mustaka'),
    ('Aplikasinya ada, tapi bukan milik Anda', 'You run on software. It just isn’t yours'),
    ('Aplikasi vendor kaku.', 'Vendor apps are rigid.'),
    ('Tiap formulir atau persetujuan baru jadi tiket, penawaran harga, dan satu kuartal menunggu. Software custom mahal dibuat, lebih mahal lagi diubah.',
     'Every new form, field, or approval becomes a ticket, a quote, and a quarter. Custom software is expensive to build and even more expensive to change.'),
    ('Akses tidak bisa dijelaskan.', 'Nobody can explain access.'),
    ('Semua punya akun, tapi tidak ada yang tahu siapa boleh melihat baris dan field mana.',
     'Everyone has a login, but nobody can say who may see which rows or which fields.'),
    ('Perubahan tanpa jejak.', 'Changes leave no trace.'),
    ('Saat data berubah, tidak ada catatan siapa, kapan, dan kenapa. Proses asli hidup di spreadsheet dan grup WhatsApp.',
     'When data changes, there is no record of who, when, or why. The real process lives in spreadsheets and WhatsApp groups.'),
    ('Empat langkah dari ide ke sistem.', 'Four steps from idea to system.'),
    ('Semua di browser, tanpa koding.', 'All in the browser, no code.'),
    ('Rakit entity dan field', 'Model entities and fields'),
    ('Tambah field, relasi, dan aturan wajib di Mode Developer. Semua masuk Draf, ditinjau dampaknya, lalu diterbitkan.',
     'Add fields, relations, and required rules in Developer Mode. Everything goes into a Draft, is reviewed for impact, then published.'),
    ('Otomatiskan persetujuan', 'Automate approvals'),
    ('Susun pemicu, persetujuan, email, dan HTTP request di kanvas. Setiap eksekusi tercatat dan bisa diulang.',
     'Arrange triggers, approvals, email, and HTTP requests on a canvas. Every run is logged and can be retried.'),
    ('Jalankan pekerjaan harian', 'Run the daily work'),
    ('Staf bekerja di tabel ala spreadsheet dan satu kotak masuk Tugas, dengan pembaruan langsung tanpa memuat ulang.',
     'Staff work in a spreadsheet-grade grid and one Tasks inbox, with live updates and no reloads.'),
    ('Ukur hasilnya tanpa SQL', 'Measure results without SQL'),
    ('Pilih entity dan ukurannya, dasbor menghitung angka untuk tiap pembaca, lalu drill sampai ke barisnya.',
     'Pick an entity and a measure; the dashboard computes the number for each reader and drills down to the rows.'),
    ('Terhubung lewat email, HTTP, dan webhook', 'Connected through email, HTTP, and webhooks'),
    ('Panggil API layanan lain lewat HTTP Request, terima data lewat webhook dan formulir publik. Kredensial terenkripsi; rahasia tidak pernah kembali ke browser dan tidak pernah masuk ke data workflow.',
     'Call other services’ APIs with HTTP Request; take data in through webhooks and public forms. Credentials are encrypted; secrets never return to the browser and never appear in workflow data.'),
    ('</span>Formulir publik + QR<', '</span>Public forms + QR<'), ('</span>Jadwal<', '</span>Schedules<'),
    ('</span>Impor &amp; ekspor CSV<', '</span>CSV import &amp; export<'), ('</span>Notifikasi<', '</span>Notifications<'),
    ('Jelajahi fitur', 'Explore capabilities'),
    ('<li>Untuk lembaga apa pun</li><li>Sistem sekolah termasuk sebagai Preset</li><li>Closed-source, dipasang di server Anda</li>',
     '<li>Ready for any institution</li><li>School system included as a Preset</li><li>Closed-source, deployed on your server</li>'),
    ('Perubahan struktur masuk ke satu Draf bersama, ditinjau dampaknya, lalu diterbitkan dengan migrasi yang tercatat. Tidak ada perubahan diam-diam ke data yang sedang dipakai.',
     'Structure changes go into one shared draft, are reviewed for impact, then published with a recorded migration. Nothing silently changes the data people are using.'),
    ('Mustaka dibanding cara yang biasa dipakai', 'Mustaka against the usual ways'),
    ('Perbandingan kualitatif dari kebutuhan administrasi sehari-hari.', 'A qualitative comparison of everyday administrative needs.'),
    ('Lihat semua fitur', 'See all capabilities'),
    ('Mengikuti proses sendiri', 'Follows your own process'),
    ('Sampai datanya besar', 'Until data grows'),
    ('Sampai prosesnya berubah', 'Until the process changes'),
    ('Ubah tanpa coding', 'Change without code'),
    ('Izin per baris dan per field', 'Row and field permissions'),
    ('Persetujuan dan otomasi', 'Approvals and automation'),
    ('Laporan tanpa SQL', 'Reports without SQL'),
    ('Audit lengkap', 'Full audit'),
    ('Data di server sendiri', 'Data on your own server'),
    ('Banyak unit dalam satu sistem', 'Many units in one system'),
    ('Software custom', 'Custom software'),
    ('Aplikasi vendor', 'Vendor app'),
    ('Ya, mahal', 'Yes, costly'),
    ('Izin per peran, baris, dan field', 'Permissions by role, row, and field'),
    ('Wali kelas hanya melihat siswa di kelas yang dia ajar, orang tua hanya melihat keluarganya. Batasnya ditegakkan row-level security PostgreSQL.',
     'Homeroom teachers see only the classes they teach; parents see only their family. PostgreSQL row-level security enforces the boundary.'),
    ('Field bisa disembunyikan atau hanya-baca per peran', 'Fields can be hidden or read-only per role'),
    ('Setiap perubahan masuk Log yang hanya bisa ditambah', 'Every change goes into an append-only Log'),
    ('Verifikasi dua langkah dan sesi per perangkat', 'Two-factor authentication and per-device sessions'),
    ('Preset Sekolah dan Kepegawaian siap dipasang', 'School and HR presets, ready to install'),
    ('Preset membawa entity, peran, izin, menu, contoh workflow, formulir, dan dasbor. Setelah dipasang, semuanya jadi rakitan biasa milik Anda. ', 'Presets bring entities, roles, permissions, menus, example workflows, forms, and dashboards. Once installed, everything becomes your own assembly. '),
    ('Preset membawa entity, peran, izin, menu, contoh workflow, formulir, dan dasbor. Setelah dipasang, semuanya jadi rakitan biasa milik Anda. Lembaga lain merakit miliknya dengan mesin yang sama.',
     'Presets bring entities, roles, permissions, menus, example workflows, forms, and dashboards. Once installed, everything becomes your own assembly. Every other institution assembles its own on the same engine.'),
    ('Lembaga lain merakit miliknya dengan mesin yang sama: <a class="link" href="untuk-pesantren.html">pesantren</a> dan <a class="link" href="untuk-yayasan.html">yayasan</a>.',
     'Every other institution assembles its own on the same engine: <a class="link" href="untuk-pesantren.html">pesantren</a> and <a class="link" href="untuk-yayasan.html">foundations</a>.'),
    ('Pilih cara menjalankan Mustaka', 'Choose how to run Mustaka'),
    ('Akses dan penawaran lewat demo. Data tetap di server Anda; cadangan dan pemulihan bagian dari produk.',
     'Access and quotes come through a demo. Data stays on your server; backups and restores are part of the product.'),
    ('Dipasang di server lembaga Anda.', 'Installed on your institution’s server.'),
    ('Minta penawaran', 'Request a quote'),
    ('Satu folder, satu compose, satu .env', 'One folder, one compose file, one .env'),
    ('Installer menanyakan domain dan akun admin', 'An installer that asks for your domain and admin account'),
    ('HTTPS otomatis, domain sendiri kalau mau', 'Automatic HTTPS, your own domain if you want it'),
    ('Cadangan harian 02.00: 7 harian, 4 mingguan, 6 bulanan', 'Daily backups at 02:00: 7 daily, 4 weekly, 6 monthly'),
    ('Satu skrip pembaruan dengan rollback', 'One update script with rollback'),
    ('Instance Mustaka yang kami kelola.', 'A Mustaka instance we manage.'),
    ('Mesin dan modul yang sama dengan server sendiri', 'The same engine and modules as on your own server'),
    ('Tidak perlu menyiapkan server', 'No server to set up'),
    ('Cadangan harian dengan pemulihan teruji', 'Daily backups with tested restores'),
    ('Panel kesehatan: penyimpanan, antrean, cadangan, versi', 'Health panel: storage, queue, backups, version'),
    ('Mulai dari sistem yang sudah jalan.', 'Start from a working system.'),
    ('Lihat Preset Sekolah', 'See the School preset'),
    ('Preset Sekolah: 7 contoh workflow, 3 formulir, 2 dasbor', 'School preset: 7 example workflows, 3 forms, 2 dashboards'),
    ('Preset Kepegawaian: 3 workflow, formulir cuti, dasbor', 'HR preset: 3 workflows, a leave form, a dashboard'),
    ('Bisa digabung, entity bersama tidak ditimpa', 'Presets compose; shared entities are never overwritten'),
    ('Bebas diubah setelah dipasang', 'Fully editable after install'),
    ('Pertanyaan yang sering diajukan', 'Frequently asked questions'),
    ('Tidak menemukan jawabannya? Tim kami membalas lewat email.', 'Can’t find your answer? Our team replies by email.'),
    ('Tidak menemukan jawabannya?', 'Can’t find your answer?'),
    ('Kirim pertanyaan', 'Send a question'),
    ('Apakah perlu coding?', 'Do I need to code?'),
    ('Tidak. Semua dirakit di browser: entity, field, relasi, rumus, workflow, formulir, dan dasbor. Tidak ada Extension, tidak ada script.',
     'No. Everything is assembled in the browser: entities, fields, relations, formulas, workflows, forms, and dashboards. No extensions, no scripts.'),
    ('Apakah ini ERP?', 'Is this an ERP?'),
    ('Bukan ERP siap pakai. Ini platform untuk merakit sistem administrasi Anda sendiri. Kalau butuh titik awal, pasang Preset Sekolah atau Kepegawaian lalu ubah.',
     'Not a ready-made ERP. It is a platform for assembling your own admin system. For a starting point, install the School or HR preset and change it.'),
    ('Bisa untuk lembaga selain sekolah?', 'Does it work beyond schools?'),
    ('Bisa. Sekolah hanya Preset pertama. Klinik, toko, perusahaan, yayasan, dan instansi lain memakai mesin yang sama.',
     'Yes. School is only the first preset. Clinics, shops, companies, foundations, and agencies use the same engine.'),
    ('Di mana data disimpan?', 'Where is the data stored?'),
    ('Di database PostgreSQL dan folder penyimpanan pada server Anda, atau pada instance cloud terkelola. Cadangan harian disimpan di server yang sama; salinan keluar server adalah langkah tambahan yang disarankan.',
     'In a PostgreSQL database and a storage folder on your server, or on a managed cloud instance. Daily backups stay on the same server; an off-server copy is a recommended extra step.'),
    ('Apakah open source?', 'Is it open source?'),
    ('Tidak. Mustaka closed-source. Untuk akses, demo, dan penawaran:', 'No. Mustaka is closed-source. For access, demos, and quotes:'),
    ('Bisa impor data lama?', 'Can I import existing data?'),
    ('Bisa. Impor CSV/TSV/TXT per entity dengan templat yang bisa diunduh, pemetaan kolom, dan laporan baris yang gagal.',
     'Yes. Import CSV/TSV/TXT per entity with downloadable templates, column mapping, and a report of failed rows.'),
    ('Bisa ubah struktur nanti?', 'Can I change the structure later?'),
    ('Bisa. Perubahan masuk ke Draf, ditinjau dampaknya, lalu diterbitkan dengan migrasi tercatat. "Hapus" berarti arsip; hapus permanen hanya oleh Super Admin.',
     'Yes. Changes go into a Draft, are reviewed for impact, then published with a recorded migration. "Delete" means archive; permanent deletion is for the Super Admin only.'),
    ('Bagaimana keamanan aksesnya?', 'How is access secured?'),
    ('Peran × entity × aksi, izin field, cakupan baris lewat jalur relasi, semuanya ditegakkan di database dengan row-level security. Ada 2FA, kontrol perangkat, dan Log.',
     'Role × entity × action, field permissions, and row scopes through relation paths, all enforced in the database with row-level security. Plus 2FA, device control, and the Log.'),
    ('Apakah wajib pakai AI?', 'Is AI required?'),
    ('Tidak. Sistem berjalan penuh tanpa AI. Asisten hanya pembantu: ia menuntun, menyorot, dan mengusulkan; perubahan tetap menunggu persetujuan manusia.',
     'No. The system works fully without AI. The Assistant only helps: it guides, highlights, and proposes; changes still wait for human approval.'),
    ('Apakah jalan di ponsel?', 'Does it work on phones?'),
    ('Ya. Antarmuka menyesuaikan layar kecil, dan tabel berubah menjadi daftar gaya kotak masuk.',
     'Yes. The interface adapts to small screens, and tables turn into inbox-style lists.'),
    ('Berapa lama pemasangan?', 'How long does installation take?'),
    ('Satu installer dan satu halaman setup. Dengan Preset Sekolah, instance langsung punya data, peran, formulir, dan dasbor.',
     'One installer and one setup page. With the School preset, the instance starts with data, roles, forms, and dashboards.'),
    ('Bagaimana dukungan?', 'How does support work?'),
    ('Lihat proses Anda berjalan di Mustaka', 'See your own process running in Mustaka'),
    ('Ceritakan cara kerja lembaga Anda hari ini. Kami tunjukkan proses yang sama sebagai entity, persetujuan, dan dasbor, langsung.',
     'Tell us how your institution works today. We will show you the same process as entities, approvals, and dashboards, live.'),
    ('Closed-source. Demo dan akses lewat info@sekeco.id.', 'Closed-source. Demo and access through info@sekeco.id.'),
    ('Kabar rilis Mustaka lewat email', 'Mustaka release news by email'),
    ('Tulis alamat email dengan @, misalnya tu@sekolah.sch.id.', 'Write an email address with an @, like office@school.example.'),
    ('© 2026 Mustaka. Nama dan tanda Mustaka adalah milik pemegang hak.', '© 2026 Mustaka. The Mustaka name and mark belong to their owner.'),
    ('&copy; 2026 Mustaka. Nama dan tanda Mustaka adalah milik pemegang hak.', '&copy; 2026 Mustaka. The Mustaka name and mark belong to their owner.'),
    ('Platform low-code untuk sistem administrasi. Closed-source, siap dipakai.', 'The low-code platform for administrative systems. Closed-source, ready to use.'),
    ('Preset Kepegawaian', 'HR preset'),
    ('Preset Sekolah', 'School preset'),
    ('Katalog fitur', 'Feature catalogue'),
    ('Untuk yayasan dan NGO', 'For foundations and NGOs'), ('Untuk pesantren', 'For pesantren'), ('Untuk lembaga', 'By institution'),
    ('Santri, halaqah, perizinan', 'Students, halaqah, permits'), ('Program, donasi, relawan', 'Programmes, donations, volunteers'),
    ('Siswa, kelas, izin siswa', 'Students, classes, leave'), ('Pegawai, cuti, absensi', 'Employees, leave, attendance'),
    ('Server sendiri', 'Your own server'),
    ('Cloud terkelola', 'Managed cloud'),
    ('Preset siap pakai', 'Ready-made presets'),
]
SHORT = [  # whole text nodes only, so mock UI words elsewhere stay put
    ('Produk', 'Product'), ('Merakit', 'Build'), ('Menjalankan', 'Run'), ('Dasbor', 'Dashboards'), ('Tugas', 'Tasks'),
    ('Orang', 'People'), ('Fitur', 'Features'), ('Keamanan', 'Security'), ('Preset', 'Presets'), ('Integrasi', 'Integrations'),
    ('Pemasangan', 'Installation'), ('Minta demo', 'Request a demo'), ('Kebutuhan', 'Need'), ('Tidak', 'No'), ('Ya', 'Yes'),
    ('Sebagian', 'Partly'), ('Terbatas', 'Limited'), ('Kadang', 'Sometimes'), ('Jarang', 'Rarely'), ('Modul', 'Modules'),
    ('Cara kerja', 'How it works'), ('Perbandingan', 'Comparison'), ('Kontak', 'Contact'), ('Langganan', 'Subscribe'),
    ('Lewat', 'Through'), ('Mustaka', 'Mustaka'),
]
ATTRS = [
    ('<p class="dcard__title">Tugas hari ini</p>', '<p class="dcard__title">Today\u2019s tasks</p>'),
    ('<p class="dcard__title">Persetujuan</p>', '<p class="dcard__title">Approvals</p>'),
    ('<b>Izin siswa</b><span>Aisyah Nur, kelas 7A</span>', '<b>Student leave</b><span>Aisyah Nur, class 7A</span>'),
    ('Tenggat hari ini, 12.00</span>', 'Due today, 12:00</span>'),
    ('<b>Tinjau Draf: Siswa</b>', '<b>Review draft: Students</b>'), ('<b>Terbitkan Draf: Kelas</b>', '<b>Publish draft: Classes</b>'),
    ('<small>14 Des</small>', '<small>Dec 14</small>'), ('<small>12 Des</small>', '<small>Dec 12</small>'), ('>+1 hari</em>', '>+1 day</em>'),
    ('<p class="dcard__title">Integrasi</p>', '<p class="dcard__title">Integrations</p>'),
    ('aria-label="Utama"', 'aria-label="Main"'), ('aria-label="Bahasa"', 'aria-label="Language"'),
    ('aria-label="Tautan footer"', 'aria-label="Footer links"'),
    ('aria-label="Perbandingan Mustaka dengan spreadsheet, aplikasi vendor, dan software custom"',
     'aria-label="Mustaka compared with spreadsheets, vendor apps, and custom software"'),
    ('aria-label="Mustaka membuka entity Siswa: daftar siswa di kiri, record Aisyah Nur dengan field dan riwayat perubahan di kanan"',
     'aria-label="Mustaka with the Students entity open: the list on the left, one record with its fields and change history on the right"'),
    ('"alt":"Formulir izin siswa masuk ke wali kelas lalu disetujui; cabang ditolak tidak terpakai."',
     '"alt":"A student leave form goes to the homeroom teacher and is approved; the rejected branch stays unused."'),
    ('"label":"Formulir izin"', '"label":"Leave form"'), ('"meta":"2 hari"', '"meta":"2 days"'),
    ('"label":"Wali kelas"', '"label":"Homeroom"'), ('"label":"Disetujui"', '"label":"Approved"'), ('"label":"Ditolak"', '"label":"Rejected"'),
    ('"alt":"Mustaka di tengah dengan Preset Sekolah, Preset Kepegawaian, klinik, dan yayasan beserta entity masing-masing."',
     '"alt":"Mustaka in the centre with the School and HR presets, a clinic, and a foundation, each with its entities."'),
    ('"label":"Sekolah"', '"label":"School"'), ('"label":"Kepegawaian"', '"label":"HR"'), ('"label":"Klinik"', '"label":"Clinic"'),
    ('"label":"Yayasan"', '"label":"Foundation"'), ('"label":"Siswa"', '"label":"Students"'), ('"label":"Izin siswa"', '"label":"Student leave"'),
    ('"label":"Cuti"', '"label":"Leave"'), ('"label":"Absensi"', '"label":"Attendance"'), ('"label":"Pasien"', '"label":"Patients"'),
    ('"label":"Stok obat"', '"label":"Medicine stock"'), ('"label":"Donasi"', '"label":"Donations"'), ('"label":"Relawan"', '"label":"Volunteers"'),
    ('subject=Minta%20demo%20Mustaka', 'subject=Mustaka%20demo%20request'),
    ('subject=Penawaran%20Mustaka%20server%20sendiri', 'subject=Mustaka%20quote%3A%20own%20server'),
    ('subject=Penawaran%20Mustaka%20cloud%20terkelola', 'subject=Mustaka%20quote%3A%20managed%20cloud'),
    ('subject=Pertanyaan%20tentang%20Mustaka', 'subject=Question%20about%20Mustaka'),
]


def to_en(html):
    for a, b in ATTRS:
        html = html.replace(a, b)
    for a, b in sorted(TRANS, key=lambda p: -len(p[0])):
        html = html.replace(a, b)
    for a, b in SHORT:
        html = re.sub(r'(>\s*)' + re.escape(a) + r'(\s*<)', r'\g<1>' + b.replace('\\', '\\\\') + r'\g<2>', html)
    html = re.sub(r'(<a class="nav__link" href="[^"]*">)Produk', r'\1Product', html)
    return html


# ---------------------------------------------------------------- shared pieces cut from index.html
HEAD = SRC[:SRC.index('<body>')]
HEADER = re.search(r'<header class="nav">.*?</header>', SRC, re.S).group(0)
FOOTER = re.search(r'<footer class="footer closing.*?</footer>', SRC, re.S).group(0)
TAIL = SRC[SRC.index('<script type="module" src="assets/system.js">'):]
MARK = re.search(r'<svg class="brand-mark".*?</svg>', SRC, re.S).group(0)


def lang_switch(html, page, lang):
    other_id = page if lang == 'id' else '../' + page
    other_en = 'en/' + page if lang == 'id' else page
    nav = (f'<nav class="lang" aria-label="{"Bahasa" if lang == "id" else "Language"}">\n'
           f'        <a href="{other_id}" hreflang="id" lang="id"{" aria-current=\"true\"" if lang == "id" else ""}>ID</a>\n'
           f'        <a href="{other_en}" hreflang="en" lang="en"{" aria-current=\"true\"" if lang == "en" else ""}>EN</a>\n'
           f'      </nav>')
    return re.sub(r'<nav class="lang".*?</nav>', lambda m: nav, html, count=1, flags=re.S)


def head(lang, page, title, desc):
    h = HEAD
    h = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', h)
    h = re.sub(r'(<meta name="description" content=")[^"]*', r'\g<1>' + desc, h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\g<1>' + title, h)
    h = re.sub(r'(<meta property="og:description" content=")[^"]*', r'\g<1>' + desc, h)
    h = h.replace('<html lang="id"', f'<html lang="{lang}"')
    alt = (f'<link rel="alternate" hreflang="id" href="{page if lang == "id" else "../" + page}">\n'
           f'<link rel="alternate" hreflang="en" href="{"en/" + page if lang == "id" else page}">\n')
    h = re.sub(r'<link rel="alternate" hreflang[^>]*>\n', '', h)
    return h.replace('<meta name="site-kind"', alt + '<meta name="site-kind"')


def anchors_to_index(html):
    # header and footer of a sub-page: section anchors point back at the index; #top and #contact stay on the page
    return re.sub(r'href="#(?!top"|contact")', 'href="index.html#', html)


def fix_paths(html):
    html = re.sub(r'(href|src)="assets/', r'\1="../assets/', html)
    return html.replace('href="favicon.svg"', 'href="../favicon.svg"')


def write(lang, page, html):
    if lang == 'en':
        html = fix_paths(html)
        os.makedirs(os.path.join(ROOT, 'en'), exist_ok=True)
        path = os.path.join(ROOT, 'en', page)
    else:
        path = os.path.join(ROOT, page)
    open(path, 'w', encoding='utf-8', newline='\n').write(html)
    return path


def page(lang, name, title, desc, main):
    hdr = anchors_to_index(HEADER)
    ftr = anchors_to_index(FOOTER)
    if lang == 'en':
        hdr, ftr = to_en(hdr), to_en(ftr)
    html = (head(lang, name, title, desc) + '<body>\n' + hdr + '\n\n<main id="top">\n' + main + '\n</main>\n\n'
            + ftr + '\n\n' + TAIL)
    return write(lang, name, lang_switch(html, name, lang))


# ---------------------------------------------------------------- small building blocks
def L(lang, id_, en):
    return id_ if lang == 'id' else en


def page_hero(pill, h1, lead, buttons=''):
    return f'''  <section class="section sec-auto page-hero" aria-labelledby="page-h">
    <div class="page-hero__card">
      <div class="wrap center-head">
        <span class="pill-label">{pill}</span>
        <h1 id="page-h">{h1}</h1>
        <p>{lead}</p>
        {('<div class="btn-row">' + buttons + '</div>') if buttons else ''}
      </div>
    </div>
  </section>'''


def demo_btn(lang):
    subj = L(lang, 'Minta%20demo%20Mustaka', 'Mustaka%20demo%20request')
    return f'<a class="btn btn--primary" href="mailto:info@sekeco.id?subject={subj}">{L(lang, "Minta demo", "Request a demo")}</a>'


CK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'


# ---------------------------------------------------------------- the feature catalogue, read from mustaka.md section 4
GROUP_EN = ['Building the structure', 'Data and tables', 'Access, roles, organisations', 'Workflow', 'Public forms',
            'Tasks and approvals', 'Dashboards and analytics', 'People', 'Sharing, real time, Assistant',
            'Log, accounts, settings, integrations, operations']


def catalogue():
    sec = BRIEF[BRIEF.index('## 4. Katalog Fitur Lengkap'):BRIEF.index('## 5. Bank Copy')]
    out = []
    for i, g in enumerate(re.split(r'\n### ', sec)[1:]):
        title = re.sub(r'^4\.\d+\s+', '', g.split('\n')[0]).strip()
        rows = []
        for r in g.split('\n'):
            if not r.startswith('|') or r.startswith('| ---') or 'Fitur (ID)' in r:
                continue
            c = [x.strip() for x in r.strip('|').split('|')]
            rows.append((nodash(c[0]).replace('`', ''), nodash(c[1]).replace('`', ''), c[2]))  # markdown code ticks are not page text
        out.append((f'g{i + 1}', title, GROUP_EN[i], rows))
    return out


GROUP_ICON = ['ui:layers', 'ui:table', 'ui:shield-check', 'ui:workflow', 'ui:clipboard-list', 'ui:inbox', 'ui:chart-column',
              'ui:users', 'ui:share-2', 'ui:server']


def fitur(lang):
    cat = catalogue()
    total = sum(len(r) for *_, r in cat)
    later = sum(1 for *_, rows in cat for r in rows if r[2] == 'Menyusul')
    now = total - later
    chips = ''.join(f'<a class="chip-link" href="#{gid}">{L(lang, t, te)}<span>{len(rows)}</span></a>' for gid, t, te, rows in cat)
    filt = (f'<div class="seg" role="group" aria-label="{L(lang, "Saring status", "Filter by status")}" data-filter-for="#katalog">'
            f'<button type="button" aria-pressed="true" data-filter="all">{L(lang, "Semua", "All")} <span>{total}</span></button>'
            f'<button type="button" aria-pressed="false" data-filter="Tersedia">{L(lang, "Tersedia", "Available")} <span>{now}</span></button>'
            f'<button type="button" aria-pressed="false" data-filter="Menyusul">{L(lang, "Menyusul", "Planned")} <span>{later}</span></button></div>')
    groups = []
    for gid, t, te, rows in cat:
        lis = ''.join(
            f'<li data-status="{st}"><span>{L(lang, a, b)}</span>'
            f'<em class="badge badge--{"now" if st == "Tersedia" else "later"}">{L(lang, st, "Available" if st == "Tersedia" else "Planned")}</em></li>'
            for a, b, st in rows)
        groups.append(f'''      <section class="fgroup" id="{gid}" aria-labelledby="{gid}-h">
        <div class="fgroup__head">
          <div class="ficons" aria-hidden="true"><span class="fic fic--main"><img data-icon="{GROUP_ICON[int(gid[1:]) - 1]}" src="assets/icons/{GROUP_ICON[int(gid[1:]) - 1].replace(':', '-')}.svg" alt=""></span><span class="fic fic--num">{len(rows)}</span>{'<span class="fic fic--later">' + str(sum(1 for r in rows if r[2] != 'Tersedia')) + '</span>' if any(r[2] != 'Tersedia' for r in rows) else ''}</div>
          <h2 id="{gid}-h">{L(lang, t, te)}</h2>
          <p>{len(rows)} {L(lang, "fitur", "features")} · {sum(1 for r in rows if r[2] == 'Tersedia')} {L(lang, "tersedia", "available")}{(' · ' + str(sum(1 for r in rows if r[2] != 'Tersedia')) + ' ' + L(lang, 'menyusul', 'planned')) if any(r[2] != 'Tersedia' for r in rows) else ''}</p>
        </div>
        <ul class="frows">{lis}</ul>
      </section>''')
    main = page_hero(L(lang, 'Katalog fitur', 'Feature catalogue'),
                     L(lang, 'Semua yang bisa dirakit di Mustaka', 'Everything you can assemble in Mustaka'),
                     L(lang, f'{now} fitur tersedia hari ini dan {later} masih dalam rencana. Sebagian fitur masih dalam rencana dan ditandai demikian.',
                       f'{now} capabilities available today and {later} on the roadmap. Some items are on the roadmap; they are marked as such.'),
                     demo_btn(lang))
    main += f'''
  <section class="section sec-auto" id="katalog" aria-label="{L(lang, 'Daftar fitur', 'Feature list')}">
    <div class="wrap">
      <div class="cat-bar">
        <nav class="chip-row" aria-label="{L(lang, 'Kelompok fitur', 'Feature groups')}">{chips}</nav>
        {filt}
      </div>
{chr(10).join(groups)}
    </div>
  </section>'''
    return page(lang, 'fitur.html',
                L(lang, 'Katalog fitur Mustaka: semua fitur dan statusnya', 'Mustaka feature catalogue: every capability and its status'),
                L(lang, f'{total} fitur Mustaka dalam 10 kelompok, dari merakit struktur sampai operasional, dengan status Tersedia atau Menyusul.',
                  f'{total} Mustaka capabilities in 10 groups, from building the structure to operations, each marked Available or Planned.'),
                main)


# ---------------------------------------------------------------- the two preset pages (mustaka.md section 6)
PRESETS = {
    'preset-sekolah.html': dict(
        id=dict(name='Preset Sekolah', lead='Mulai dari sistem sekolah yang sudah jalan, bukan layar kosong. Setelah dipasang, semuanya jadi rakitan biasa milik Anda.',
                entities=['Siswa', 'Pegawai', 'Kelas', 'Penempatan', 'Mapel', 'Penugasan mengajar', 'Pengaturan sekolah', 'Izin siswa'],
                roles='Dari kepala sekolah sampai wali murid',
                facts=[('Contoh workflow', '7'), ('Formulir', '3'), ('Dasbor', '2'), ('Tahun ajaran', 'Mulai Juli')],
                other=('preset-kepegawaian.html', 'Lihat Preset Kepegawaian')),
        en=dict(name='School preset', lead='Start from a working school system, not an empty screen. Once installed, everything becomes your own assembly.',
                entities=['Students', 'Employees', 'Classes', 'Enrollments', 'Subjects', 'Teaching assignments', 'School settings', 'Student leave'],
                roles='From principal to guardian',
                facts=[('Example workflows', '7'), ('Forms', '3'), ('Dashboards', '2'), ('Academic year', 'Starts in July')],
                other=('preset-kepegawaian.html', 'See the HR preset')),
        icons=['ui:users', 'ui:briefcase', 'ui:graduation-cap', 'ui:calendar', 'ui:file-text', 'ui:user', 'ui:database', 'ui:check']),
    'preset-kepegawaian.html': dict(
        id=dict(name='Preset Kepegawaian', lead='Data pegawai, pengajuan cuti, dan absensi yang sudah jalan sejak dipasang. Bisa berdiri sendiri atau dipasang di atas Preset Sekolah.',
                entities=['Pegawai', 'Pengajuan cuti', 'Absensi'],
                roles='Admin Kepegawaian, Atasan, dan Karyawan',
                facts=[('Contoh workflow', '3'), ('Formulir', 'Formulir cuti'), ('Dasbor', 'Dasbor kepegawaian')],
                other=('preset-sekolah.html', 'Lihat Preset Sekolah')),
        en=dict(name='HR preset', lead='Employees, leave requests, and attendance, working from the moment it is installed. It stands alone or installs on top of the School preset.',
                entities=['Employees', 'Leave requests', 'Attendance'],
                roles='HR, managers, and staff',
                facts=[('Example workflows', '3'), ('Forms', 'A leave form'), ('Dashboards', 'A workforce dashboard')],
                other=('preset-sekolah.html', 'See the School preset')),
        icons=['ui:briefcase', 'ui:calendar', 'ui:clock']),
}


def preset(lang, file):
    P = PRESETS[file]
    d = P[lang]
    spokes = [{'label': e, 'icon': P['icons'][i % len(P['icons'])]} for i, e in enumerate(d['entities'])]
    spec = {'layout': 'hub', 'alt': L(lang, f'{d["name"]} di tengah dengan entity-nya: {", ".join(d["entities"])}.',
                                       f'The {d["name"]} in the centre with its entities: {", ".join(d["entities"])}.'),
            'center': {'label': d['name'], 'icon': 'ui:database'}, 'spokes': spokes}
    facts = ''.join(f'<div><dt>{k}</dt><dd>{v}</dd></div>' for k, v in d['facts'])
    ents = ''.join(f'<li>{e}</li>' for e in d['entities'])
    steps = L(lang,
              [('Diperiksa penuh', 'Seluruh isi preset diperiksa sebelum ada yang ditulis ke instance.'),
               ('Aman dipasang dua kali', 'Memasang ulang tidak membuat entity, peran, atau menu ganda.'),
               ('Bebas diubah', 'Setelah dipasang, semuanya jadi rakitan biasa: tambah field, ubah workflow, ganti dasbor.')],
              [('Checked in full', 'The whole preset is checked before anything is written to the instance.'),
               ('Installable twice', 'Installing again never duplicates entities, roles, or menus.'),
               ('Fully editable', 'Once installed, it is your own assembly: add fields, change workflows, swap dashboards.')])
    stepl = ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in steps)
    main = page_hero(L(lang, 'Preset', 'Preset'), d['name'], d['lead'],
                     demo_btn(lang) + f'<a class="btn btn--secondary" href="{d["other"][0]}">{d["other"][1]}</a>')
    main += f'''
  <section class="section sec-auto" id="isi" aria-labelledby="isi-h">
    <div class="wrap">
      <div class="grid grid--top split-pair">
        <div class="span-5 preset-side">
          <h2 id="isi-h">{L(lang, 'Isi preset', 'What it brings')}</h2>
          <p>{L(lang, 'Entity, peran, izin, menu, contoh workflow, formulir, dasbor, dan setelan.', 'Entities, roles, permissions, menus, example workflows, forms, dashboards, and settings.')}</p>
          <ul class="ent-list">{ents}</ul>
          <dl class="facts"><div><dt>{L(lang, 'Peran', 'Roles')}</dt><dd>{d['roles']}</dd></div>{facts}</dl>
        </div>
        <div class="frame frame--dots span-6 start-7 preset-frame" data-visual>
          <div class="dg" data-dg-still data-diagram='{json.dumps(spec, ensure_ascii=False)}'></div>
        </div>
      </div>
    </div>
  </section>
  <section class="section sec-auto" id="cara" aria-labelledby="cara-h">
    <div class="wrap">
      <div class="center-head"><h2 id="cara-h">{L(lang, 'Cara preset dipasang', 'How a preset installs')}</h2>
        <p>{L(lang, 'Preset bisa digabung: pasang Kepegawaian di atas Sekolah, dan entity bersama bertambah field serta izin, tidak pernah ditimpa.', 'Presets compose: install HR on top of School, and shared entities gain fields and permissions instead of being overwritten.')}</p></div>
      <ol class="steps3">{stepl}</ol>
    </div>
  </section>''' + others(lang, file)
    return page(lang, file, L(lang, f'{d["name"]} Mustaka: entity, peran, workflow, dan dasbor', f'Mustaka {d["name"]}: entities, roles, workflows, dashboards'),
                d['lead'], main)


# ---------------------------------------------------------------- the "for ..." pages: what an institution can assemble (mustaka.md section 7)
# These are not presets: the brief lists only School and HR as presets. Each item maps a sector example to capabilities
# marked Available in section 4, linked to its group in the catalogue.
SECTORS = {
    'untuk-pesantren.html': dict(
        icons=['ui:users', 'ui:graduation-cap', 'ui:user', 'ui:file-text', 'ui:banknote'],
        id=dict(pill='Untuk pesantren', name='Mustaka untuk pesantren', center='Pesantren',
                lead='Santri, halaqah, ustadz, perizinan pulang, dan keuangan santri, dirakit di browser dengan mesin yang sama. Kalau prosesnya bisa ditulis di kertas, kemungkinan besar bisa dirakit di Mustaka.',
                items=[('Santri', 'Data santri dengan relasi ke wali dan halaqah. Satu orang satu catatan, jadi tidak ada santri yang tercatat dua kali di unit lain.', 'g8'),
                       ('Halaqah', 'Kelompok halaqah dan pengampunya sebagai entity, dengan relasi many-to-many ke santri.', 'g1'),
                       ('Ustadz', 'Data ustadz tertaut ke akun. Cakupan bernama seperti "halaqah yang saya ampu" membatasi data yang ia lihat.', 'g3'),
                       ('Perizinan pulang', 'Wali mengisi formulir publik, pengasuh menyetujui dari kotak masuk Tugas, lengkap dengan tenggat dan riwayat keputusan.', 'g6'),
                       ('Keuangan santri', 'Tagihan dan pembayaran sebagai entity, impor dari CSV, dan dasbor tanpa SQL yang bisa di-drill sampai barisnya.', 'g7')]),
        en=dict(pill='For pesantren', name='Mustaka for pesantren', center='Pesantren',
                lead='Students, halaqah groups, teachers, home-leave permits, and student finances, assembled in the browser on the same engine. If you can sketch the process on paper, you can probably assemble it in Mustaka.',
                items=[('Students', 'Student records related to guardians and halaqah groups. One person is one record, so nobody is entered twice in another unit.', 'g8'),
                       ('Halaqah groups', 'Study groups and their teachers as entities, with many-to-many relations to students.', 'g1'),
                       ('Teachers', 'Teacher records linked to accounts. A named scope such as "the groups I teach" limits what each one sees.', 'g3'),
                       ('Home-leave permits', 'Guardians fill in a public form, caretakers approve from the Tasks inbox, with deadlines and a decision history.', 'g6'),
                       ('Student finances', 'Invoices and payments as entities, imported from CSV, with SQL-free dashboards that drill down to the rows.', 'g7')])),
    'untuk-yayasan.html': dict(
        icons=['ui:users', 'ui:briefcase', 'ui:banknote', 'ui:heart-handshake', 'ui:file-text'],
        id=dict(pill='Untuk yayasan dan NGO', name='Mustaka untuk yayasan dan NGO', center='Yayasan',
                lead='Penerima manfaat, program, donasi, relawan, dan laporan donor dalam satu instance, untuk semua unit yang Anda kelola.',
                items=[('Penerima manfaat', 'Satu catatan per orang dengan deteksi duplikat, penggabungan, dan usulan perubahan data.', 'g8'),
                       ('Program', 'Program per unit di pohon organisasi, dengan data terpisah per unit dan akses induk ke anak.', 'g3'),
                       ('Donasi', 'Catatan donasi dengan impor CSV, rumus ala Excel, dan dasbor dengan target serta periode.', 'g7'),
                       ('Relawan', 'Pendaftaran relawan lewat formulir publik dengan tautan dan QR, langsung menjadi record atau Tugas.', 'g5'),
                       ('Laporan donor', 'Dasbor dibagikan hanya-baca ke akun pengurus atau donor; berbagi tidak pernah membuka data di baliknya.', 'g7')]),
        en=dict(pill='For foundations and NGOs', name='Mustaka for foundations and NGOs', center='Foundation',
                lead='Beneficiaries, programmes, donations, volunteers, and donor reports in one instance, across every unit you run.',
                items=[('Beneficiaries', 'One record per person, with duplicate detection, merging, and change proposals.', 'g8'),
                       ('Programmes', 'Programmes per unit in the organisation tree, with data separated per unit and parent access to children.', 'g3'),
                       ('Donations', 'Donation records with CSV import, Excel-like formulas, and dashboards with targets and periods.', 'g7'),
                       ('Volunteers', 'Volunteer sign-up through a public form with its own link and QR, turned straight into a record or a Task.', 'g5'),
                       ('Donor reports', 'Dashboards shared read-only with board or donor accounts; sharing never opens the data behind them.', 'g7')])),
}
LANDS = [
    ('preset-sekolah.html', 'Preset Sekolah', 'School preset', 'Siap dipasang: siswa, kelas, mapel, izin siswa.', 'Ready to install: students, classes, subjects, leave.'),
    ('preset-kepegawaian.html', 'Preset Kepegawaian', 'HR preset', 'Siap dipasang: pegawai, cuti, absensi.', 'Ready to install: employees, leave, attendance.'),
    ('untuk-pesantren.html', 'Untuk pesantren', 'For pesantren', 'Santri, halaqah, ustadz, perizinan pulang.', 'Students, halaqah, teachers, home-leave permits.'),
    ('untuk-yayasan.html', 'Untuk yayasan dan NGO', 'For foundations and NGOs', 'Penerima manfaat, program, donasi, relawan.', 'Beneficiaries, programmes, donations, volunteers.'),
]
AR = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'


def others(lang, current):
    cards = ''.join(f'<a class="other" href="{f}"><b>{L(lang, a, b)}</b><span>{L(lang, c, d)}</span>{AR}</a>'
                    for f, a, b, c, d in LANDS if f != current)
    return f'''
  <section class="section sec-auto" id="lainnya" aria-labelledby="lainnya-h">
    <div class="wrap">
      <div class="center-head"><h2 id="lainnya-h">{L(lang, 'Untuk lembaga lain', 'For other institutions')}</h2>
        <p>{L(lang, 'Sekolah hanya Preset pertama. Klinik, toko, perusahaan, yayasan, dan instansi lain memakai mesin yang sama.', 'School is only the first preset. Clinics, shops, companies, foundations, and agencies use the same engine.')}</p></div>
      <div class="others">{cards}</div>
    </div>
  </section>'''


def sector(lang, file):
    S = SECTORS[file]
    d = S[lang]
    spec = {'layout': 'hub', 'alt': L(lang, f'{d["center"]} di tengah dengan yang bisa dirakit: {", ".join(i[0] for i in d["items"])}.',
                                       f'{d["center"]} in the centre with what can be assembled: {", ".join(i[0] for i in d["items"])}.'),
            'center': {'label': d['center'], 'icon': 'ui:database'},
            'spokes': [{'label': t, 'icon': S['icons'][k]} for k, (t, _, _) in enumerate(d['items'])]}
    rows = ''.join(f'<li><b>{t}</b><span>{x}</span><a class="link" href="fitur.html#{g}">{L(lang, "Fitur terkait", "Related features")}</a></li>'
                   for t, x, g in d['items'])
    main = page_hero(d['pill'], d['name'], d['lead'],
                     demo_btn(lang) + f'<a class="btn btn--secondary" href="fitur.html">{L(lang, "Lihat semua fitur", "See all capabilities")}</a>')
    main += f'''
  <section class="section sec-auto" id="rakit" aria-labelledby="rakit-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 sector-side">
          <h2 id="rakit-h">{L(lang, 'Yang bisa Anda rakit', 'What you can assemble')}</h2>
          <p>{L(lang, 'Contoh dari proses yang umum. Semuanya dirakit dari entity, workflow, formulir, dan dasbor; tidak ada kode dan tidak ada Extension.', 'Examples from common processes. Each is assembled from entities, workflows, forms, and dashboards; no code and no extensions.')}</p>
          <ul class="sector-list">{rows}</ul>
        </div>
        <div class="span-5 start-8 sector-visual">
          <div class="frame frame--dots preset-frame" data-visual>
            <div class="dg" data-dg-still data-diagram='{json.dumps(spec, ensure_ascii=False)}'></div>
          </div>
        </div>
      </div>
    </div>
  </section>''' + others(lang, file)
    return page(lang, file, L(lang, f'{d["name"]}: santri sampai laporan, dirakit tanpa kode' if 'pesantren' in file else f'{d["name"]}: program sampai laporan donor, tanpa kode',
                              f'{d["name"]}: assembled without code'),
                d['lead'], main)


# ---------------------------------------------------------------- security and operations (mustaka.md sections 9 and 10)
def keamanan(lang):
    claims = L(lang, [
        ('Data terpisah per organisasi', 'Setiap baris membawa organisasi; PostgreSQL RLS menegakkan batasnya.'),
        ('Izin sampai level field', 'Sembunyikan atau hanya baca, dihitung di API; baris di database.'),
        ('Rahasia tidak pernah bocor', 'Kredensial AES-256-GCM, tidak pernah dikirim balik, tidak masuk log.'),
        ('Panggilan keluar dibatasi', 'Jaringan privat, loopback, dan alamat metadata cloud ditolak.'),
        ('Semua perubahan tercatat', 'Satu tabel Log, tulis-saja, retensi per kategori, arsip bulanan.'),
        ('Akun terlindungi', '2FA TOTP, kode pemulihan, perangkat tepercaya, sesi per perangkat.'),
        ('Bisa diaudit', 'Riwayat per data, per orang, per pengaturan: nilai sebelum dan sesudah.')], [
        ('Data separated per organisation', 'Every row carries its organisation; PostgreSQL RLS enforces the boundary.'),
        ('Permissions down to the field', 'Hide or read-only, computed in the API; rows in the database.'),
        ('Secrets never leak', 'AES-256-GCM credentials, never sent back, never written to logs.'),
        ('Outbound calls restricted', 'Private networks, loopback, and cloud metadata addresses are refused.'),
        ('Every change recorded', 'One append-only Log table, retention per category, monthly archives.'),
        ('Accounts protected', 'TOTP 2FA, recovery codes, trusted devices, per-device sessions.'),
        ('Auditable', 'History per record, per person, per setting: the value before and after.')])
    ops = L(lang, [
        'Jalan di server Anda sendiri atau sebagai cloud terkelola.',
        'Satu folder, satu compose, satu .env; installer yang menanyakan domain dan akun admin.',
        'HTTPS otomatis; domain sendiri kalau mau.',
        'Cadangan harian pukul 02.00 dengan 7 harian, 4 mingguan, dan 6 bulanan; pemulihannya diuji.',
        'Panel kesehatan langsung: penyimpanan, worker, antrean, cadangan, sertifikat, versi, pemakaian Asisten.'], [
        'Runs on your own server or as a managed cloud instance.',
        'One folder, one compose file, one .env; an installer that asks for your domain and admin account.',
        'HTTPS automatic; your own domain if you want it.',
        'Daily backups at 02:00 with 7 daily, 4 weekly, and 6 monthly copies; restores are tested.',
        'A live health panel: storage, workers, queue, backups, certificate, version, assistant usage.'])
    pipe = L(lang, ['Mode pemeliharaan', 'Cadangan', 'Tarik versi', 'Migrasi', 'Cek kesehatan', 'Online lagi'],
             ['Maintenance mode', 'Backup', 'Pull', 'Migrate', 'Health check', 'Back online'])
    cl = ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in claims)
    ol = ''.join(f'<li>{CK}<span>{o}</span></li>' for o in ops)
    pl = ''.join(f'<li><span class="pipe__n">{i + 1}</span>{p}</li>' for i, p in enumerate(pipe))
    main = page_hero(L(lang, 'Keamanan', 'Security'),
                     L(lang, 'Aman karena strukturnya, bukan karena janji', 'Secure by structure, not by promise'),
                     L(lang, 'Anda bisa menjelaskan ke auditor siapa mengubah apa, kapan, dan dari mana.', 'You can tell an auditor who changed what, when, and from where.'),
                     demo_btn(lang) + f'<a class="btn btn--secondary" href="fitur.html#g3">{L(lang, "Lihat fitur akses", "See access features")}</a>')
    main += f'''
  <section class="section sec-auto" id="klaim" aria-labelledby="klaim-h">
    <div class="wrap">
      <div class="center-head"><h2 id="klaim-h">{L(lang, 'Tujuh hal yang ditegakkan sistem', 'Seven things the system enforces')}</h2></div>
      <ul class="claims">{cl}</ul>
    </div>
  </section>
  <section class="section sec-auto" id="operasional" aria-labelledby="ops-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 stack-5">
          <h2 id="ops-h">{L(lang, 'Operasional dan kepemilikan', 'Operations and ownership')}</h2>
          <p>{L(lang, 'Data tetap di server Anda. Cadangan dan pemulihan bagian dari produk.', 'Data stays on your server. Backups and restores are part of the product.')}</p>
        </div>
        <ul class="ops span-6 start-7">{ol}</ul>
      </div>
      <div class="pipe-card">
        <p class="pipe-card__title">{L(lang, 'Satu skrip pembaruan, dengan rollback bila gagal', 'One update script, rolled back on failure')}</p>
        <ol class="pipe">{pl}</ol>
      </div>
    </div>
  </section>'''
    return page(lang, 'keamanan.html',
                L(lang, 'Keamanan Mustaka: RLS, enkripsi, Log, cadangan, dan pembaruan', 'Mustaka security: RLS, encryption, Log, backups, and updates'),
                L(lang, 'Isolasi data per organisasi dengan PostgreSQL RLS, kredensial AES-256-GCM, Log tulis-saja, 2FA, cadangan harian, dan pembaruan dengan rollback.',
                  'Per-organisation isolation with PostgreSQL RLS, AES-256-GCM credentials, an append-only Log, 2FA, daily backups, and updates with rollback.'),
                main)


# ---------------------------------------------------------------- run
if __name__ == '__main__':
    made = []
    for lang in ('id', 'en'):
        made.append(fitur(lang))
        for f in PRESETS:
            made.append(preset(lang, f))
        for f in SECTORS:
            made.append(sector(lang, f))
        made.append(keamanan(lang))
    en = to_en(SRC)
    en = en.replace('<html lang="id"', '<html lang="en"')
    en = re.sub(r'<title>.*?</title>', '<title>Mustaka: the low-code platform for administrative systems</title>', en)
    en = re.sub(r'(<meta name="description" content=")[^"]*', r'\1Build, run, and change your institution\'s admin system in the browser. Entities, approvals, workflows, dashboards, audit. Closed-source, on your server.', en)
    en = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\1Mustaka: your admin system, built by you', en)
    en = re.sub(r'(<meta property="og:description" content=")[^"]*', r'\1Low-code platform for administrative systems. School system included as a Preset. Any institution, no code.', en)
    en = en.replace('hreflang="id" href="index.html">', 'hreflang="id" href="../index.html">').replace('hreflang="en" href="en/index.html">', 'hreflang="en" href="index.html">')
    made.append(write('en', 'index.html', lang_switch(en, 'index.html', 'en')))
    for p in made:
        html = open(p, encoding='utf-8').read()
        assert '—' not in html, f'em dash in {p}'
    print('\n'.join(os.path.relpath(p, ROOT) for p in made))
