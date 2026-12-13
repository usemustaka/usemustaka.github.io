import {
  CORE_PILLARS,
  DEPLOY_PATHS,
  EXTENSIONS_CATALOG,
  GLOBAL_PERSON_DEMO,
  LINKS,
  RBAC_ROLES,
  VOCABULARIES,
  WORKFLOW_SCENARIOS,
  checkExtensionDependency,
  renderBrandSvg,
  type DeployPath,
  type ExtensionItem,
  type RbacRolePreview
} from '../shared/mustaka-data'
import { createMotionSystem, gsap, ScrollTrigger, bindRovingTabs, bindMagnetic } from '../shared/motion'
import { createDemoModal } from '../shared/demo-modal'
import { brushLogo } from './brush-logo'

const ICON = {
  arrow: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>`,
  ext: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`,
  check: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`,
  plus: `<svg class="faq-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`,
  dash: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13H5v-2h14v2z"/></svg>`,
  play: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`
}

const extLink = (href: string, label: string, cls: string) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer" class="${cls}"><span>${label}</span>${ICON.ext}</a>`

const NAV = [
  ['ringkasan', 'Ringkasan'],
  ['jalur', 'Jalur Deploy'],
  ['inti', 'Fitur Inti'],
  ['ekstensi', 'Ekstensi'],
  ['peran', 'Peran']
] as const

const FAQ: { q: string; a: string }[] = [
  {
    q: 'Apa itu Mustaka?',
    a: 'Mustaka adalah sistem informasi akademik modular dan source-available. Satu instalasi (Instance) bisa menjalankan banyak lembaga sekaligus (pesantren, sekolah, bootcamp, kampus) dengan data tiap lembaga terisolasi.'
  },
  {
    q: 'Apa beda Inti dan Ekstensi?',
    a: 'Inti mencatat siapa belajar apa, di kelompok mana, dengan siapa, dan hasil akhirnya. Fitur khusus seperti rapor, SPP, tahfidz, atau Dapodik hadir sebagai Ekstensi yang dipasang admin lembaga sendiri.'
  },
  {
    q: 'Apa arti label Gratis dan Pro pada Ekstensi?',
    a: 'Ekstensi berlabel Gratis tersedia terbuka untuk Self-Host dan menjadi bagian bawaan di Managed Cloud. Ekstensi berlabel Pro (seperti Keuangan & SPP, PPDB Online, Ujian CBT, dan WhatsApp Business) tersedia di paket Managed Cloud atau lisensi On-Premise bersama tim Mustaka.'
  },
  {
    q: 'Apakah sekolah atau pesantren yang memungut SPP tetap gratis memakai Self-Host?',
    a: `Kode sumber tersedia di GitHub dengan lisensi ${LINKS.licenseName} untuk penggunaan internal lembaga pendidikan non-komersial. Untuk lembaga berbadan usaha komersial atau pihak ketiga yang menghosting ulang sebagai layanan berbayar, tim Mustaka menyediakan lisensi komersial tertulis lewat jalur On-Premise.`
  },
  {
    q: 'Bagaimana cara self-host?',
    a: 'Unduh repositori, lalu jalankan satu Docker Compose yang berisi API, Worker (pemroses otomasi), Web, dan Postgres di server lembagamu. Data dan berkas tersimpan penuh di infrastruktur milikmu.'
  },
  {
    q: 'Apakah istilah di layar bisa diganti sendiri?',
    a: 'Bisa. Jenis lembaga menentukan istilah bawaan (misalnya santri dan halaqah untuk pesantren), dan admin lembaga tetap bebas menimpa istilah khusus di Preferensi tanpa mengubah struktur data.'
  },
  {
    q: 'Bagaimana Mustaka mengatur hak akses?',
    a: 'Ada peran bawaan Owner dan Admin, ditambah peran dinamis yang dirakit lewat matriks izin baca dan tulis per sumber daya. Pengajar otomatis menjangkau kelas ajarnya, wali menjangkau anak asuhnya, dan tombol yang tidak berhak diakses disembunyikan, bukan dibuat nonaktif.'
  }
]

const RESOURCES = [
  { tag: 'Prototipe', title: 'Coba alur Mustaka langsung di browser', href: LINKS.prototype, host: 'mustaka-prototype.sekeco.workers.dev' },
  { tag: 'Kode sumber', title: 'Baca kode dan dokumentasi di GitHub', href: LINKS.github, host: 'github.com/rasyidly/mustaka' },
  { tag: 'Lisensi', title: `Pahami lisensi ${LINKS.licenseName}`, href: LINKS.licenseUrl, host: 'polyformproject.org' },
  { tag: 'Diskusi', title: 'Ajukan pertanyaan atau usulan fitur', href: `${LINKS.github}/issues`, host: 'github.com/rasyidly/mustaka/issues' }
]

const ACCESS_LABEL: Record<RbacRolePreview['permissions'][number]['access'], string> = {
  tulis: 'Baca & tulis',
  baca: 'Baca saja',
  relasi: 'Sesuai relasi',
  tersembunyi: 'Tersembunyi'
}

const DEFAULT_VOCAB_ID = 'SCHOOL'

/* ---------------- Templates ---------------- */

function header(): string {
  return `
  <header class="site-header" data-header>
    <div class="wrap flex items-center gap-4 md:gap-8">
      <a href="#ringkasan" class="flex shrink-0 items-center gap-2.5 py-3" aria-label="Mustaka, ke atas halaman">
        ${renderBrandSvg('h-5 w-9 text-[#1a5696]')}
        <span class="text-[22px] font-semibold tracking-[-0.02em] text-[#1a2417]">Mustaka</span>
      </a>
      <nav aria-label="Navigasi halaman" class="nav-scroll hidden flex-1 md:flex">
        ${NAV.map(([id, label]) => `<a class="nav-tab" href="#${id}" data-nav="${id}">${label}</a>`).join('')}
      </nav>
      <div class="ml-auto flex items-center gap-2">
        <button type="button" class="btn btn-sm btn-outline hidden sm:inline-flex" data-motion-toggle aria-pressed="false">
          <span data-motion-label>Jeda gerak</span>
        </button>
        <button type="button" class="btn btn-sm btn-filled" data-open-demo="demo">Coba Mustaka</button>
      </div>
    </div>
    <nav aria-label="Navigasi halaman (seluler)" class="nav-scroll wrap flex border-t border-[var(--line)] md:hidden">
      ${NAV.map(([id, label]) => `<a class="nav-tab" href="#${id}" data-nav="${id}">${label}</a>`).join('')}
    </nav>
  </header>`
}

function hero(): string {
  const institutionTypes = new Intl.ListFormat('id', { type: 'conjunction' })
    .format(VOCABULARIES.map(({ label }) => label.toLocaleLowerCase('id')))
  const ledger = new URL('./assets/hero-buku-induk.webp', import.meta.url).href
  const ledgerDetail = new URL('./assets/hero-buku-induk-mobile.webp', import.meta.url).href
  return `
  <section id="ringkasan" class="wrap hero-section" aria-labelledby="hero-title">
    <div class="scenic-hero">
      <div class="hero-copy">
        <h1 id="hero-title" class="display hero-title">Sistem akademik yang mengikuti lembagamu.</h1>
        <p class="hero-description">
          Kelola ${institutionTypes} dalam satu instalasi, dengan data terpisah untuk tiap lembaga.
        </p>
        <div class="hero-actions">
          ${extLink(LINKS.prototype, 'Coba prototipe', 'btn hero-primary')}
          <a href="#jalur" class="hero-secondary">Jalur deploy ${ICON.arrow}</a>
        </div>
      </div>
      <picture class="hero-media" aria-hidden="true">
        <source media="(max-width: 767px)" srcset="${ledgerDetail}" width="850" height="511">
        <img src="${ledger}" width="1774" height="887" fetchpriority="high" alt="">
      </picture>
    </div>
  </section>`
}

function deployCard(path: DeployPath, i: number): string {
  const cta =
    path.action === 'github'
      ? `<a href="${LINKS.github}" target="_blank" rel="noopener noreferrer" class="btn btn-filled btn-arrow">${path.ctaLabel}${ICON.arrow}</a>`
      : `<button type="button" class="btn btn-filled btn-arrow" data-open-demo="${path.action === 'modal-cloud' ? 'cloud' : 'on-premise'}">${path.ctaLabel}${ICON.arrow}</button>`
  return `
  <article class="card plan-card" data-reveal>
    <span class="pill ${i === 0 ? 'pill-dark' : 'pill-outline'}">${path.badge}</span>
    <h3 class="title mt-4 text-[var(--blue-title)]">${path.title}</h3>
    <p class="mt-3 max-w-[34ch] text-[15px] leading-[22px] muted">${path.subtitle}</p>
    <ul class="check-list mt-6 grid w-full gap-3 text-[15px] leading-[22px]">
      ${path.highlights.map((h) => `<li>${ICON.check}<span>${h}</span></li>`).join('')}
    </ul>
    <div class="mt-auto pt-8">${cta}</div>
  </article>`
}

function deploySection(): string {
  return `
  <section id="jalur" class="wrap scroll-mt-28 pb-20 md:pb-28">
    <h2 class="headline text-center" data-headline>Pilih cara menjalankan Mustaka</h2>
    <p class="mx-auto mt-3 max-w-xl text-center muted" data-reveal>Tiga jalur, satu kode sumber yang sama. Mulai gratis di servermu sendiri atau serahkan pengelolaannya ke tim Mustaka.</p>
    <div class="mt-10 grid gap-4 lg:grid-cols-3">
      ${DEPLOY_PATHS.map(deployCard).join('')}
    </div>
    <p class="fine mx-auto mt-6 max-w-3xl text-center" data-reveal>
      Self-host memakai lisensi <a class="underline" href="${LINKS.licenseUrl}" target="_blank" rel="noopener noreferrer">${LINKS.licenseName}</a> untuk lembaga pendidikan non-komersial. Ekstensi berlabel Pro tersedia di Managed Cloud atau paket On-Premise bersama tim Mustaka.
    </p>
    <div class="mt-6 flex justify-center" data-reveal><a href="#peran" class="btn btn-tonal">Lihat peran &amp; akses</a></div>
  </section>`
}

function showcase(): string {
  const v = VOCABULARIES
  return `
  <section class="dark py-20 md:py-28" aria-labelledby="showcase-title">
    <div class="wrap">
      <h2 id="showcase-title" class="headline mx-auto max-w-3xl text-center" data-headline>
        Satu inti yang <span class="accent-sun">menyesuaikan diri</span> dengan cara lembagamu bekerja
      </h2>
      <p class="mx-auto mt-4 max-w-2xl text-center muted" data-reveal>Coba pratinjau interaktif di bawah. Semua nama dan nilai adalah data contoh.</p>

      <div class="mt-12 grid gap-5 lg:grid-cols-12">
        <article class="dark-card p-6 md:p-10 lg:col-span-12" data-reveal>
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="max-w-xl">
              <span class="pill pill-blue">Pratinjau interaktif</span>
              <h3 class="title mt-4">Kosakata <span class="accent-sun">mengikuti lembaga</span></h3>
              <p class="mt-2 muted">Pilih jenis lembaga. Istilah, kelompok, dan unit belajar berubah serentak tanpa mengubah skema data.</p>
            </div>
            <div role="tablist" aria-label="Jenis lembaga" class="flex flex-wrap gap-2">
              ${v.map((p) => {
                const selected = p.id === DEFAULT_VOCAB_ID
                return `<button role="tab" id="vtab-${p.id}" aria-controls="vocab-panel" aria-selected="${selected}" tabindex="${selected ? 0 : -1}" class="chip" data-vocab="${p.id}">${p.label}</button>`
              }).join('')}
            </div>
          </div>
          <div id="vocab-panel" role="tabpanel" class="mt-8" data-vocab-panel></div>
        </article>

        <article class="dark-card flex flex-col p-6 md:p-10 lg:col-span-7" data-reveal>
          <span class="pill pill-blue self-start">Simulasi</span>
          <h3 class="title mt-4">Workflow visual: <span class="accent-sun">pemicu, kondisi, aksi</span></h3>
          <p class="mt-2 muted">Susun otomasi sebagai draf, terbitkan, lalu pantau setiap eksekusi langkah demi langkah.</p>
          <div role="tablist" aria-label="Skenario workflow" class="mt-6 flex flex-wrap gap-2">
            ${WORKFLOW_SCENARIOS.map((s, i) => `<button role="tab" id="wftab-${s.id}" aria-controls="wf-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" class="chip" data-wf="${s.id}">${s.name}</button>`).join('')}
          </div>
          <div id="wf-panel" role="tabpanel" class="mt-6 flex-1" data-wf-panel></div>
        </article>

        <article class="dark-card p-6 md:p-10 lg:col-span-5" data-reveal>
          <span class="pill pill-blue">Pratinjau contoh</span>
          <h3 class="title mt-4">Satu identitas, <span class="accent-sun">banyak lembaga</span></h3>
          <p class="mt-2 muted">${GLOBAL_PERSON_DEMO.caption}</p>
          <div class="mt-6 flex items-center gap-3">
            <span class="grid h-11 w-11 place-items-center rounded-full bg-[var(--sun)] font-semibold text-[var(--dark)]" aria-hidden="true">AF</span>
            <div>
              <p class="font-medium">${GLOBAL_PERSON_DEMO.personName}</p>
              <p class="text-[13px] muted">${GLOBAL_PERSON_DEMO.personCode}</p>
            </div>
          </div>
          <ul class="mt-5 divide-y divide-[var(--dark-line)] border-y border-[var(--dark-line)]">
            ${GLOBAL_PERSON_DEMO.memberships
              .map(
                (m) => `
              <li class="py-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <p class="font-medium">${m.orgName}</p>
                  <span class="pill pill-outline">${m.orgType}</span>
                </div>
                <p class="mt-1 text-[14px] text-[var(--sky-accent)]">${m.roleInOrg}</p>
                <p class="mt-1.5 text-[14px] leading-[21px] muted">${m.visibleData} ${m.isolatedBoundary}</p>
              </li>`
              )
              .join('')}
          </ul>
        </article>
      </div>
    </div>
  </section>`
}

function coreSection(): string {
  const spans = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3']
  return `
  <section id="inti" class="wrap scroll-mt-28 py-20 md:py-28">
    <h2 class="headline text-center" data-headline>Semua yang dibutuhkan untuk sampai ke hasil akhir</h2>
    <p class="mx-auto mt-3 max-w-2xl text-center muted" data-reveal>Inti Mustaka sengaja dibuat ringkas. Enam pilar bawaan inti ini sudah siap sejak hari pertama, sebelum satu pun Ekstensi dipasang.</p>
    <div class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      ${CORE_PILLARS.map(
        (p, i) => `
        <article class="card flex flex-col p-7 md:p-8 ${spans[i]}" data-reveal>
          <h3 class="title text-[1.45rem]">${p.title}</h3>
          <p class="mt-3 font-medium">${p.summary}</p>
          <p class="mt-3 text-[15px] leading-[22px] muted">${p.detail}</p>
        </article>`
      ).join('')}
    </div>
  </section>`
}

function extensionSection(): string {
  return `
  <section id="ekstensi" class="scroll-mt-28 bg-[var(--card)] py-20 md:py-28">
    <div class="wrap">
      <h2 class="headline text-center" data-headline>Pasang hanya yang <span class="accent-sky">kamu butuhkan</span></h2>
      <p class="mx-auto mt-3 max-w-2xl text-center muted" data-reveal>Modul dan integrasi dipasang per lembaga oleh adminnya sendiri. Coba nyalakan dan matikan di pratinjau ini.</p>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Saring ekstensi">
        ${[
          ['all', 'Semua'],
          ['module', 'Modul'],
          ['integration', 'Integrasi'],
          ['installed', 'Terpasang']
        ]
          .map(([k, l], i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-ext-filter="${k}">${l}</button>`)
          .join('')}
      </div>
      <p class="mt-4 text-center text-[14px] muted" aria-live="polite" data-ext-status></p>
      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-ext-grid></div>
      <div class="mt-8 flex justify-center">
        <button type="button" class="btn btn-outline" data-ext-more></button>
      </div>
    </div>
  </section>`
}

function extCard(ext: ExtensionItem, installed: boolean, inlineMessage?: string): string {
  const kindLabel = ext.kind === 'module' ? 'Modul' : 'Integrasi'
  const originLabel = ext.official ? 'Resmi' : 'Komunitas'
  const tierLabel = ext.plan === 'pro' ? 'Pro' : 'Gratis'
  return `
  <article class="ext-card flex flex-col p-6" data-ext-card="${ext.id}">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-[18px] font-semibold leading-6">${ext.name}</h3>
        <p class="mt-1 text-[13px] muted">${kindLabel} · ${originLabel} · ${ext.category}</p>
      </div>
      <button type="button" role="switch" class="switch-hit" aria-checked="${installed}" aria-label="Pasang ${ext.name}" data-ext-toggle="${ext.id}"><span class="switch" aria-hidden="true"></span></button>
    </div>
    <p class="mt-3 flex-1 text-[15px] leading-[22px] muted">${ext.description}</p>
    ${ext.requires ? `<p class="mt-3 text-[13px] font-medium text-[var(--blue)]">Memerlukan ${ext.requires}</p>` : ''}
    ${inlineMessage ? `<p class="mt-2 text-[13px] font-medium text-[var(--err)]" role="status">${inlineMessage}</p>` : ''}
    <div class="mt-4 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
      <span class="text-[13px] muted">${installed ? 'Terpasang di pratinjau' : 'Belum terpasang'}</span>
      <span class="pill ${ext.plan === 'pro' ? 'pill-dark' : 'pill-blue'}">${tierLabel}</span>
    </div>
  </article>`
}

function compareSection(): string {
  const resources = RBAC_ROLES[0].permissions.map((p) => p)
  const cell = (access: string) => {
    const icon = access === 'tersembunyi' ? `<span class="text-[var(--muted)]">${ICON.dash}</span>` : `<span class="text-[var(--blue)]">${ICON.check}</span>`
    return `<div class="flex flex-col items-center gap-1">${icon}<span>${ACCESS_LABEL[access as keyof typeof ACCESS_LABEL]}</span></div>`
  }
  return `
  <section id="peran" class="wrap scroll-mt-28 py-20 md:py-28">
    <h2 class="headline text-center" data-headline>Temukan peran yang tepat untuk setiap orang</h2>
    <p class="mx-auto mt-3 max-w-2xl text-center muted" data-reveal>Contoh matriks izin. Selain Owner, lembaga bebas merakit peran sendiri, dan tombol tanpa izin disembunyikan, bukan dinonaktifkan.</p>
    <p class="mt-4 text-center text-[13px] muted md:hidden">Geser tabel ke kiri atau kanan untuk melihat seluruh peran.</p>
    <div class="compare-scroll mt-6 md:mt-10" data-reveal tabindex="0" role="region" aria-label="Tabel perbandingan peran, bisa digeser ke samping">
      <table class="compare">
        <caption class="sr-only">Perbandingan akses per peran</caption>
        <thead>
          <tr>
            <th scope="col" class="!text-left !text-[var(--ink)]">Sumber daya</th>
            ${RBAC_ROLES.map((r) => `<th scope="col">${r.name}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr class="group-row"><th scope="row">Cakupan</th>${RBAC_ROLES.map(() => '<td></td>').join('')}</tr>
          <tr><th scope="row" class="muted !font-normal">Deskripsi peran</th>${RBAC_ROLES.map((r) => `<td class="text-[13px] leading-5">${r.scope}</td>`).join('')}</tr>
          <tr class="group-row"><th scope="row">Akses data</th>${RBAC_ROLES.map(() => '<td></td>').join('')}</tr>
          ${resources
            .map(
              (res) => `
            <tr>
              <th scope="row">${res.label}</th>
              ${RBAC_ROLES.map((r) => cell(r.permissions.find((p) => p.resource === res.resource)?.access ?? 'tersembunyi')).map((c) => `<td>${c}</td>`).join('')}
            </tr>`
            )
            .join('')}
          <tr class="group-row"><th scope="row">Tombol yang terlihat</th>${RBAC_ROLES.map(() => '<td></td>').join('')}</tr>
          <tr><th scope="row" class="muted !font-normal">Tampil</th>${RBAC_ROLES.map((r) => `<td class="text-[13px] leading-5">${r.visibleActions.join('<br />')}</td>`).join('')}</tr>
          <tr><th scope="row" class="muted !font-normal">Disembunyikan</th>${RBAC_ROLES.map((r) => `<td class="text-[13px] leading-5 muted">${r.hiddenActions.join('<br />')}</td>`).join('')}</tr>
        </tbody>
      </table>
    </div>
  </section>`
}

function resourceSection(): string {
  return `
  <section class="wrap pb-20 md:pb-28" aria-labelledby="res-title">
    <h2 id="res-title" class="headline text-center" data-headline>Pelajari lebih lanjut</h2>
    <div class="rail mt-10">
      ${RESOURCES.map(
        (r) => `
        <a href="${r.href}" target="_blank" rel="noopener noreferrer" data-reveal class="card group flex min-h-[220px] flex-col p-7 transition-colors hover:bg-[var(--tonal)]">
          <span class="pill pill-outline self-start">${r.tag}</span>
          <h3 class="mt-5 text-[20px] font-semibold leading-7 tracking-[-0.01em]">${r.title}</h3>
          <div class="mt-auto flex items-center justify-between gap-3 pt-6">
            <span class="truncate text-[13px] muted">${r.host}</span>
            <span class="text-[var(--blue)] transition-transform group-hover:translate-x-1">${ICON.arrow}</span>
          </div>
        </a>`
      ).join('')}
    </div>
  </section>`
}

function faqSection(): string {
  return `
  <section id="faq" class="scroll-mt-28 border-t border-[var(--line)] py-20 md:py-28">
    <div class="wrap max-w-[880px]">
      <h2 class="headline text-center" data-headline>Pertanyaan umum (FAQ)</h2>
      <div class="mt-10 flex justify-end gap-2">
        <button type="button" class="btn btn-sm text-[var(--ink)] hover:bg-[var(--card)]" data-faq-all="open">Luaskan semua ${ICON.plus.replace('faq-icon', '')}</button>
        <button type="button" class="btn btn-sm text-[var(--ink)] hover:bg-[var(--card)]" data-faq-all="close">Ciutkan semua ${ICON.dash}</button>
      </div>
      <div class="mt-2 border-t border-[var(--line)]" data-reveal>
        ${FAQ.map(
          (f) => `
          <details class="faq-item">
            <summary>${f.q}${ICON.plus}</summary>
            <p class="pb-6 pr-10 muted">${f.a}</p>
          </details>`
        ).join('')}
      </div>
    </div>
  </section>`
}

function ctaBand(): string {
  return `
  <section class="bg-[var(--card)] py-20 text-center md:py-24">
    <div class="wrap" data-reveal>
      <h2 class="headline">Siap mencoba Mustaka untuk lembagamu?</h2>
      <p class="mx-auto mt-3 max-w-xl muted">Ceritakan jenis lembaga dan kebutuhan utamamu. Siapkan ringkasan permintaan untuk dikirim lewat email, disalin, atau dibuka di prototipe.</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" class="btn btn-filled btn-arrow" data-open-demo="demo">Siapkan sesi demo ${ICON.arrow}</button>
        ${extLink(LINKS.prototype, 'Buka prototipe', 'btn btn-outline')}
      </div>
    </div>
  </section>`
}

function footer(): string {
  const footerMeadow = new URL('./assets/footer-meadow.webp', import.meta.url).href
  const footerCloud = new URL('./assets/footer-cloud.webp', import.meta.url).href
  return `
  <footer class="wrap py-8 md:py-12">
    <div class="scenic-footer">
      <div class="scenic-footer-art" aria-hidden="true">
        <img class="scenic-footer-photo" data-footer-photo src="${footerMeadow}" width="1672" height="941" loading="lazy" decoding="async" alt="">
        <div class="scenic-footer-scrim"></div>
        <div class="scenic-footer-cloud-layer" data-footer-cloud>
          <canvas id="footer-cloud-canvas" class="scenic-footer-canvas"></canvas>
          <img class="scenic-footer-cloud-poster" src="${footerCloud}" width="997" height="573" loading="lazy" decoding="async" alt="">
        </div>
      </div>

      <div class="scenic-footer-content">
        <div class="flex flex-col gap-5 md:max-w-[300px]">
          <a href="#ringkasan" class="inline-flex min-h-[44px] w-fit items-center gap-2.5 text-[var(--ink)] no-underline">
            ${renderBrandSvg('h-5 w-9 text-[var(--ink)]')}
            <span class="text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink)]">Mustaka</span>
          </a>
          <p class="text-[14px] leading-[22px] text-[var(--ink)]">
            Sistem informasi akademik untuk lembaga yang ingin bekerja ringkas dan terstruktur.
          </p>
          <div class="mt-1 flex flex-wrap items-center gap-3">
            <p class="text-[12px] text-[var(--ink)]">© 2026 Mustaka · ${LINKS.licenseName}</p>
            <button
              type="button"
              class="scenic-motion-btn"
              data-motion-toggle
              aria-pressed="false"
            >
              <span data-motion-label>Jeda gerak</span>
            </button>
          </div>
        </div>

        <nav aria-label="Tautan kaki halaman" class="scenic-footer-nav">
          <div>
            <h2 class="text-[13px] font-semibold text-[var(--ink)]">Produk</h2>
            <ul class="mt-2 grid gap-0.5 text-[14px]">
              <li><a class="scenic-footer-link" href="#ringkasan">Ringkasan</a></li>
              <li><a class="scenic-footer-link" href="#inti">Fitur Inti</a></li>
              <li><a class="scenic-footer-link" href="#ekstensi">Ekstensi</a></li>
              <li><a class="scenic-footer-link" href="#peran">Peran &amp; Akses</a></li>
            </ul>
          </div>

          <div>
            <h2 class="text-[13px] font-semibold text-[var(--ink)]">Deploy</h2>
            <ul class="mt-2 grid gap-0.5 text-[14px]">
              <li><a class="scenic-footer-link" href="#jalur">Jalur Deploy</a></li>
              <li><button type="button" class="scenic-footer-link text-left" data-open-demo="demo">Jadwalkan Demo</button></li>
              <li><a class="scenic-footer-link" href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h2 class="text-[13px] font-semibold text-[var(--ink)]">Sumber</h2>
            <ul class="mt-2 grid gap-0.5 text-[14px]">
              <li><a class="scenic-footer-link" href="${LINKS.prototype}" target="_blank" rel="noopener noreferrer">Prototipe Live</a></li>
              <li><a class="scenic-footer-link" href="${LINKS.github}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a class="scenic-footer-link" href="${LINKS.licenseUrl}" target="_blank" rel="noopener noreferrer">Lisensi</a></li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  </footer>`
}

/* ---------------- Mount ---------------- */

const app = document.querySelector<HTMLElement>('#app')!
app.innerHTML = `
  <div>
    ${header()}
    <main id="main" tabindex="-1">
      ${hero()}
      ${deploySection()}
      ${showcase()}
      ${coreSection()}
      ${extensionSection()}
      ${compareSection()}
      ${resourceSection()}
      ${faqSection()}
      ${ctaBand()}
    </main>
  </div>
  ${footer()}
`

const motion = createMotionSystem()
const modal = createDemoModal({
  accentHex: '#1A5696',
  accentTextHex: '#FFFFFF',
  surfaceHex: '#FFFBF0',
  fieldSurfaceHex: '#F4EFE2',
  inkHex: '#1A2417',
  mutedHex: '#4A5646',
  borderHex: 'rgba(26,36,23,0.16)',
  errorHex: '#B42318'
})

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement
  const demo = target.closest<HTMLElement>('[data-open-demo]')
  if (demo) {
    modal.open(demo.dataset.openDemo as 'demo' | 'cloud' | 'on-premise')
    return
  }
  const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]')
  if (anchor && anchor.getAttribute('href')!.length > 1) {
    const hash = anchor.getAttribute('href')!
    const dest = document.querySelector<HTMLElement>(hash)
    if (!dest) return
    e.preventDefault()
    motion.scrollTo(dest)
    if (!dest.hasAttribute('tabindex')) dest.setAttribute('tabindex', '-1')
    dest.focus({ preventScroll: true })
  }
})

document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]').forEach((btn) => {
  motion.bindPauseButton(btn)
})

/* Logo goresan kuas di header */
const headerLogoLink = document.querySelector<HTMLAnchorElement>('[data-header] a')!
const headerBrush = brushLogo(headerLogoLink.querySelector('svg')!, motion, { duration: 0.45, stagger: 0.12 })
headerBrush.play()
headerLogoLink.addEventListener('mouseenter', headerBrush.play)
headerLogoLink.addEventListener('focus', headerBrush.play)
bindRovingTabs(app)

/* Header border + active nav tab */
const headerEl = document.querySelector<HTMLElement>('[data-header]')!
const onScroll = () => (headerEl.dataset.scrolled = String(window.scrollY > 8))
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'))
const spy = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      navLinks.forEach((a) => a.setAttribute('aria-current', String(a.dataset.nav === entry.target.id)))
    }
  },
  { rootMargin: '-45% 0px -50% 0px' }
)
NAV.forEach(([id]) => {
  const el = document.getElementById(id)
  if (el) spy.observe(el)
})

/* Vocabulary switcher */
const vocabPanel = document.querySelector<HTMLElement>('[data-vocab-panel]')!
function renderVocab(id: string) {
  const p = VOCABULARIES.find((v) => v.id === id)!
  vocabPanel.setAttribute('aria-labelledby', `vtab-${p.id}`)
  vocabPanel.innerHTML = `
    <div class="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div class="overflow-x-auto border-y border-[var(--dark-line)]">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dark-line)] py-3">
          <p class="font-medium">${p.orgName}</p>
          <p class="text-[13px] muted">${p.yearLabel} · ${p.periodLabel} · ${p.groupSample}</p>
        </div>
        <table class="preview-table min-w-[520px]">
          <thead><tr><th>${p.terms.student}</th><th>${p.terms.unit}</th><th>${p.terms.finalResult}</th><th>Status</th></tr></thead>
          <tbody>
            ${p.roster.map((r) => `<tr><td>${r.name}</td><td class="muted">${r.unit}</td><td>${r.score}</td><td><span class="status status-${r.status}">${r.status}</span></td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div>
        <dl class="grid grid-cols-2 gap-3">
          ${(
            [
              ['Peserta didik', p.terms.student],
              ['Kelompok', p.terms.group],
              ['Unit belajar', p.terms.unit],
              ['Pengajar', p.terms.employee]
            ] as const
          )
            .map(([k, val]) => `<div class="vocab-term-box"><dt class="text-[12px] muted">${k}</dt><dd class="mt-1 font-medium text-[var(--sun)]">${val}</dd></div>`)
            .join('')}
        </dl>
        <p class="mt-4 text-[14px] leading-[20px] muted">${p.highlightNote}</p>
        <p class="mt-4 text-[12px] muted">Ekstensi yang cocok</p>
        <div class="mt-2 flex flex-wrap gap-2">${p.recommendedExtensions.map((e) => `<span class="pill pill-outline">${e}</span>`).join('')}</div>
      </div>
    </div>`
  if (!motion.isPaused()) {
    gsap.fromTo(
      vocabPanel.querySelectorAll('tbody tr, dl > div'),
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.36, stagger: 0.03, ease: 'power2.out', overwrite: true }
    )
  }
}
document.querySelectorAll<HTMLButtonElement>('[data-vocab]').forEach((btn, _, all) =>
  btn.addEventListener('click', () => {
    all.forEach((b) => {
      b.setAttribute('aria-selected', String(b === btn))
      b.tabIndex = b === btn ? 0 : -1
    })
    renderVocab(btn.dataset.vocab!)
  })
)
renderVocab(DEFAULT_VOCAB_ID)

/* Workflow simulator */
const wfPanel = document.querySelector<HTMLElement>('[data-wf-panel]')!
let wfRun = 0
const KIND_LABEL = { pemicu: 'Pemicu', kondisi: 'Kondisi', aksi: 'Aksi' } as const
const STATUS_LABEL = { success: 'Berhasil', failed: 'Gagal', skipped: 'Dilewati' } as const
function renderWorkflow(id: string) {
  wfRun++
  const s = WORKFLOW_SCENARIOS.find((w) => w.id === id)!
  wfPanel.setAttribute('aria-labelledby', `wftab-${s.id}`)
  wfPanel.innerHTML = `
    <p class="text-[14px] muted">${s.orgContext} · ${s.triggerLabel}</p>
    <p class="mt-1">${s.description}</p>
    <ol class="mt-6">
      ${s.nodes
        .map(
          (n, i) => `
        <li class="wf-node" data-node="${n.id}" data-state="idle">
          <span class="wf-dot">${i + 1}</span>
          <div class="pb-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="pill pill-outline">${KIND_LABEL[n.kind]}</span>
              <p class="font-medium">${n.label}</p>
            </div>
            <p class="mt-1 text-[14px] muted">${n.detail}</p>
            <p class="mt-1 text-[13px]" data-note hidden></p>
          </div>
        </li>`
        )
        .join('')}
    </ol>
    <button type="button" class="btn btn-outline mt-6" data-wf-run>${ICON.play} Jalankan simulasi</button>`
  wfPanel.querySelector('[data-wf-run]')!.addEventListener('click', () => runWorkflow(s.id))
  if (!motion.isPaused()) {
    gsap.fromTo(
      wfPanel.querySelectorAll('.wf-node'),
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.34, stagger: 0.05, ease: 'power2.out', overwrite: true }
    )
  }
}
function runWorkflow(id: string) {
  const run = ++wfRun
  const s = WORKFLOW_SCENARIOS.find((w) => w.id === id)!
  const runBtn = wfPanel.querySelector<HTMLButtonElement>('[data-wf-run]')
  const nodes = s.nodes.map((n) => ({ n, el: wfPanel.querySelector<HTMLElement>(`[data-node="${n.id}"]`)! }))
  nodes.forEach(({ el }) => {
    el.dataset.state = 'idle'
    el.querySelector<HTMLElement>('[data-note]')!.hidden = true
  })
  if (runBtn) runBtn.textContent = 'Menjalankan simulasi...'

  const step = motion.isPaused() ? 0 : 650
  nodes.forEach(({ n, el }, i) => {
    const startDelay = step * i
    const endDelay = step * (i + 1)

    if (step > 0) {
      window.setTimeout(() => {
        if (run !== wfRun) return
        el.dataset.state = 'running'
        const note = el.querySelector<HTMLElement>('[data-note]')!
        note.hidden = false
        note.innerHTML = `<span class="status status-Berjalan">Memproses langkah ini...</span>`
      }, startDelay)
    }

    window.setTimeout(() => {
      if (run !== wfRun) return
      el.dataset.state = n.simStatus
      const note = el.querySelector<HTMLElement>('[data-note]')!
      note.hidden = false
      note.innerHTML = `<span class="status status-${n.simStatus}">${STATUS_LABEL[n.simStatus]}</span> <span class="muted">${n.simNote}</span>`
      if (!motion.isPaused()) {
        const dot = el.querySelector('.wf-dot')
        if (dot) gsap.fromTo(dot, { scale: 0.78 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' })
        gsap.fromTo(note, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' })
      }
      if (i === nodes.length - 1 && runBtn) {
        runBtn.innerHTML = `${ICON.play} Jalankan ulang simulasi`
      }
    }, endDelay)
  })
}
document.querySelectorAll<HTMLButtonElement>('[data-wf]').forEach((btn, _, all) =>
  btn.addEventListener('click', () => {
    all.forEach((b) => {
      b.setAttribute('aria-selected', String(b === btn))
      b.tabIndex = b === btn ? 0 : -1
    })
    renderWorkflow(btn.dataset.wf!)
  })
)
renderWorkflow(WORKFLOW_SCENARIOS[0].id)

/* Extensions */
const installed = new Set(EXTENSIONS_CATALOG.filter((e) => e.defaultInstalled).map((e) => e.id))
let extFilter = 'all'
let showAllExt = false
const extGrid = document.querySelector<HTMLElement>('[data-ext-grid]')!
const extStatus = document.querySelector<HTMLElement>('[data-ext-status]')!
const extMoreBtn = document.querySelector<HTMLButtonElement>('[data-ext-more]')!

function renderExtensions(message?: string, animate = false, blockedId?: string) {
  const filtered = EXTENSIONS_CATALOG.filter((e) =>
    extFilter === 'all' ? true : extFilter === 'installed' ? installed.has(e.id) : e.kind === extFilter
  )
  const isFiltering = extFilter !== 'all'
  const visible = showAllExt || isFiltering ? filtered : filtered.slice(0, 6)

  extGrid.innerHTML = visible.length
    ? visible.map((e) => extCard(e, installed.has(e.id), blockedId === e.id ? message : undefined)).join('')
    : `<p class="col-span-full text-center muted">Belum ada ekstensi terpasang di pratinjau ini.</p>`

  extStatus.textContent = message ?? `Menampilkan ${visible.length} dari ${filtered.length} ekstensi (${installed.size} terpasang di pratinjau).`
  extMoreBtn.hidden = isFiltering || filtered.length <= 6
  extMoreBtn.textContent = showAllExt
    ? 'Ringkas menjadi 6 ekstensi'
    : `Tampilkan semua ${filtered.length} ekstensi`

  if (animate && !motion.isPaused()) {
    gsap.fromTo(
      extGrid.children,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.36, stagger: 0.035, ease: 'power2.out', overwrite: true }
    )
  }
}
extGrid.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-ext-toggle]')
  if (!btn) return
  const id = btn.dataset.extToggle!
  const ext = EXTENSIONS_CATALOG.find((x) => x.id === id)!
  let message: string | undefined
  if (installed.has(id)) {
    const dependents = EXTENSIONS_CATALOG.filter((x) => x.requires === ext.name && installed.has(x.id))
    if (dependents.length) message = `Lepas ${dependents.map((d) => d.name).join(', ')} dulu karena membutuhkan ${ext.name}.`
    else installed.delete(id)
  } else {
    message = checkExtensionDependency(id, installed) ?? undefined
    if (!message) installed.add(id)
  }
  renderExtensions(message, false, message ? id : undefined)
  extGrid.querySelector<HTMLButtonElement>(`[data-ext-toggle="${id}"]`)?.focus()
})
document.querySelectorAll<HTMLButtonElement>('[data-ext-filter]').forEach((btn, _, all) =>
  btn.addEventListener('click', () => {
    extFilter = btn.dataset.extFilter!
    all.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
    renderExtensions(undefined, true)
    motion.refresh()
  })
)
extMoreBtn.addEventListener('click', () => {
  showAllExt = !showAllExt
  renderExtensions(undefined, true)
  motion.refresh()
})
renderExtensions()

/* FAQ expand / collapse all + smooth reveal */
document.querySelectorAll<HTMLButtonElement>('[data-faq-all]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const open = btn.dataset.faqAll === 'open'
    document.querySelectorAll<HTMLDetailsElement>('.faq-item').forEach((d) => (d.open = open))
  })
)
document.querySelectorAll<HTMLDetailsElement>('.faq-item').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open || motion.isPaused()) return
    const answer = item.querySelector('p')
    if (answer) gsap.fromTo(answer, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' })
  })
})

/* Magnetic CTA buttons (tanpa duplikasi selector) */
const cleanups: (() => void)[] = []
document.querySelectorAll<HTMLElement>('#ringkasan .btn-tonal, main section .btn-filled').forEach((btn) => {
  cleanups.push(bindMagnetic(btn, motion, 0.18))
})

/* Motion: GSAP matchMedia choreography (mati otomatis saat jeda gerak / reduced motion) */
const mm = gsap.matchMedia()
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray<HTMLElement>('[data-headline]').forEach((el) => {
    gsap.from(el, {
      y: 14,
      duration: 0.55,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 96%', once: true },
      clearProps: 'transform'
    })
  })

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 96%',
    once: true,
    onEnter: (els) =>
      gsap.from(els, {
        y: 18,
        duration: 0.55,
        stagger: 0.05,
        ease: 'expo.out',
        clearProps: 'transform'
      })
  })

  const footerArt = document.querySelector<HTMLElement>('.scenic-footer-art')
  const footerPhoto = footerArt?.querySelector<HTMLElement>('[data-footer-photo]')
  const footerCloud = footerArt?.querySelector<HTMLElement>('[data-footer-cloud]')
  if (!footerArt || !footerPhoto || !footerCloud) return

  // The photo can travel up by its extra height while still covering the frame.
  const photoTravel = () => parseFloat(getComputedStyle(footerArt).getPropertyValue('--footer-photo-travel'))
  gsap.timeline({
    defaults: { duration: 1, ease: 'none' },
    scrollTrigger: {
      trigger: footerArt,
      start: 'clamp(top bottom)',
      end: 'max',
      scrub: true,
      invalidateOnRefresh: true
    }
  })
    .fromTo(footerPhoto, { y: () => -photoTravel() }, { y: 0 }, 0)
    .fromTo(footerCloud, { y: () => photoTravel() * 0.25 }, { y: 0 }, 0)
})

const footerCanvas = document.querySelector<HTMLCanvasElement>('#footer-cloud-canvas')
if (footerCanvas) {
  let disposed = false
  let scene: ReturnType<typeof import('./footer-scene').createFooterCloudScene> = null
  const loadScene = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    loadScene.disconnect()
    void import('./footer-scene')
      .then(({ createFooterCloudScene }) => {
        if (!disposed) scene = createFooterCloudScene(footerCanvas, motion)
      })
      .catch((error: unknown) => console.warn('Mustaka: modul awan 3D gagal dimuat.', error))
  }, { rootMargin: '320px 0px' })
  loadScene.observe(footerCanvas)
  cleanups.push(() => {
    disposed = true
    loadScene.disconnect()
    scene?.destroy()
  })
}

if (document.fonts) {
  document.fonts.ready.then(() => motion.refresh()).catch(() => {})
}
window.addEventListener('load', () => motion.refresh())
window.addEventListener('beforeunload', () => {
  mm.revert()
  cleanups.forEach((fn) => fn())
  modal.destroy()
  motion.destroy()
})
