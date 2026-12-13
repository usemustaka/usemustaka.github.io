import { Flip } from 'gsap/Flip'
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
} from '../../src/shared/mustaka-data'
import {
  bindMagnetic,
  bindRovingTabs,
  createMotionSystem,
  gsap,
  ScrollTrigger
} from '../../src/shared/motion'
import { createDemoModal } from '../../src/shared/demo-modal'
import {
  bindRibbonChoreography,
  renderCtaRibbonSvg,
  renderDeployConnectorSvg,
  renderHeroArrowSvg,
  renderHeroRibbonsSvg,
  renderHeroUnderlineSvg,
  renderNavOvalSvg
} from './ribbons'

gsap.registerPlugin(Flip)

const ICON = {
  arrow: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>`,
  ext: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`,
  dash: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13H5v-2h14v2z"/></svg>`,
  plus: `<svg class="faq-plus" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`,
  play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`,
  menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`
}

const NAV = [
  ['ringkasan', 'Ringkasan'],
  ['jalur', 'Jalur Deploy'],
  ['simulasi', 'Simulasi'],
  ['inti', 'Fitur Inti'],
  ['ekstensi', 'Ekstensi'],
  ['peran', 'Peran'],
  ['faq', 'FAQ']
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
  {
    tag: 'Prototipe',
    title: 'Coba alur Mustaka langsung di browser',
    href: LINKS.prototype,
    host: 'mustaka-prototype.sekeco.workers.dev'
  },
  {
    tag: 'Kode sumber',
    title: 'Baca kode dan dokumentasi di GitHub',
    href: LINKS.github,
    host: 'github.com/rasyidly/mustaka'
  },
  {
    tag: 'Lisensi',
    title: `Pahami lisensi ${LINKS.licenseName}`,
    href: LINKS.licenseUrl,
    host: 'polyformproject.org'
  },
  {
    tag: 'Diskusi',
    title: 'Ajukan pertanyaan atau usulan fitur',
    href: `${LINKS.github}/issues`,
    host: 'github.com/rasyidly/mustaka/issues'
  }
]

const ACCESS_LABEL: Record<RbacRolePreview['permissions'][number]['access'], string> = {
  tulis: 'Baca & tulis',
  baca: 'Baca saja',
  relasi: 'Sesuai relasi',
  tersembunyi: 'Tersembunyi'
}

const DEFAULT_VOCAB_ID = 'SCHOOL'

function extLink(href: string, label: string, cls: string): string {
  return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="${cls}"><span>${label}</span>${ICON.ext}</a>`
}

function header(): string {
  return `
  <header class="mr-header" data-header>
    <div class="wrap flex min-h-[74px] items-center justify-between gap-3">
      <a href="#ringkasan" class="brand-lockup shrink-0" aria-label="Mustaka, ke atas halaman">
        <span class="brand-mark-tile">${renderBrandSvg('h-4 w-7')}</span>
        <span class="brand-name-tab">Mustaka</span>
      </a>

      <nav aria-label="Navigasi halaman" class="hidden lg:block">
        <ul class="mr-nav-list">
          ${NAV.map(
            ([id, label], idx) => `
            <li>
              <a class="mr-nav-link" href="#${id}" data-nav="${id}" aria-current="${idx === 0}">
                ${renderNavOvalSvg()}
                <span>${label}</span>
              </a>
            </li>`
          ).join('')}
        </ul>
      </nav>

      <div class="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          class="btn btn-sm btn-outline hidden sm:inline-flex"
          data-motion-toggle
          aria-pressed="false"
        >
          <span data-motion-label>Jeda gerak</span>
        </button>
        <button type="button" class="btn btn-sm btn-primary" data-open-demo="demo">
          Coba Mustaka
        </button>
        <button
          type="button"
          class="btn btn-sm btn-outline lg:hidden"
          data-mobile-menu-toggle
          aria-expanded="false"
          aria-controls="mr-mobile-nav"
        >
          ${ICON.menu}
          <span>Menu</span>
        </button>
      </div>
    </div>

    <nav id="mr-mobile-nav" aria-label="Navigasi seluler" class="mobile-nav-drawer lg:hidden" hidden>
      <div class="wrap grid gap-1.5 py-3">
        ${NAV.map(
          ([id, label], idx) => `
          <a class="mobile-nav-link" href="#${id}" data-nav="${id}" aria-current="${idx === 0}">
            <span>${label}</span>
            <span class="text-xs text-[var(--muted)]">#${id}</span>
          </a>`
        ).join('')}
        <div class="mt-2 border-t border-[var(--line)] pt-3 sm:hidden">
          <button type="button" class="btn btn-sm btn-outline w-full" data-motion-toggle aria-pressed="false">
            <span data-motion-label>Jeda gerak</span>
          </button>
        </div>
      </div>
    </nav>
  </header>`
}

function heroSection(): string {
  const institutionList = new Intl.ListFormat('id', { type: 'conjunction' }).format(
    VOCABULARIES.map((v) => v.label.toLocaleLowerCase('id'))
  )
  return `
  <section id="ringkasan" class="hero-stage" aria-labelledby="hero-title">
    ${renderHeroRibbonsSvg()}

    <div class="wrap relative z-10 w-full">
      <div class="hero-content">
        ${renderHeroArrowSvg()}

        <h1 id="hero-title" class="hero-h1" data-hero-reveal>
          <span class="hero-h1-lead">Sistem akademik yang</span>
          <span class="hero-h1-bold">mengikuti lembagamu.</span>
        </h1>

        <p class="mt-5 max-w-[44ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg" data-hero-reveal>
          Kelola ${institutionList} dalam satu instalasi, dengan data terpisah untuk tiap lembaga.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3" data-hero-reveal>
          ${extLink(LINKS.prototype, 'Coba Prototipe', 'btn btn-primary')}
          <a href="#jalur" class="btn btn-outline">
            <span>Pilih Jalur Deploy</span>
            ${ICON.arrow}
          </a>
        </div>

        <div class="hero-anchor-grid" data-hero-reveal>
          <div>
            <p class="font-display text-xl font-bold text-[var(--ink)]">4 Jenis Lembaga</p>
            ${renderHeroUnderlineSvg()}
            <p class="mt-1.5 text-sm text-[var(--muted)]">Pesantren, Sekolah, Bootcamp, Kampus</p>
          </div>
          <div>
            <p class="font-display text-xl font-bold text-[var(--ink)]">Inti + Ekstensi</p>
            <p class="mt-2.5 text-sm text-[var(--muted)]">Satu Instance dengan isolasi data tingkat baris</p>
          </div>
        </div>
      </div>
    </div>

    <a href="#simulasi" class="btn btn-sm btn-ghost-frame hero-bottom-cue mx-[18px] w-fit md:mx-[40px] lg:mx-0">
      <span>Buka Simulator Langsung</span>
      ${ICON.arrow}
    </a>
  </section>`
}

function deployCard(path: DeployPath, featured: boolean): string {
  const cta =
    path.action === 'github'
      ? `<a href="${LINKS.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${path.ctaLabel} ${ICON.ext}</a>`
      : `<button type="button" class="btn ${path.id === 'cloud' ? 'btn-primary' : 'btn-outline'}" data-open-demo="${path.action === 'modal-cloud' ? 'cloud' : 'on-premise'}">${path.ctaLabel} ${ICON.arrow}</button>`

  if (featured) {
    return `
    <article class="panel-elevated relative overflow-hidden p-7 md:p-10" data-reveal>
      <div class="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div>
          <span class="tag-pill tag-accent">${path.badge}</span>
          <h3 class="sub-title mt-4 text-2xl text-[var(--ink)] md:text-3xl">${path.title}</h3>
          <p class="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[var(--muted)]">${path.subtitle}</p>
          <div class="mt-5 flex flex-wrap gap-2" aria-label="Komponen kontainer Docker Compose">
            ${['API', 'Worker', 'Web', 'Postgres'].map((svc) => `<span class="tag-pill mono-key">${svc}</span>`).join('')}
          </div>
          <div class="mt-7">${cta}</div>
        </div>

        <ul class="grid gap-3 border-t border-[var(--line)] pt-6 text-[15px] text-[var(--ink-soft)] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          ${path.highlights
            .map(
              (h) => `
            <li class="flex items-start gap-3">
              <span class="mt-0.5 shrink-0 text-[var(--lime)]">${ICON.check}</span>
              <span>${h}</span>
            </li>`
            )
            .join('')}
        </ul>
      </div>
    </article>`
  }

  return `
  <article class="panel-surface flex flex-col justify-between p-7 md:p-8" data-reveal>
    <div>
      <span class="tag-pill ${path.id === 'cloud' ? 'tag-lime' : 'tag-sky'}">${path.badge}</span>
      <h3 class="sub-title mt-4 text-[var(--ink)]">${path.title}</h3>
      <p class="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">${path.subtitle}</p>
      <ul class="mt-6 grid gap-2.5 border-t border-[var(--line)] pt-5 text-[14px] text-[var(--ink-soft)]">
        ${path.highlights
          .map(
            (h) => `
          <li class="flex items-start gap-2.5">
            <span class="mt-0.5 shrink-0 text-[var(--accent-text)]">${ICON.check}</span>
            <span>${h}</span>
          </li>`
          )
          .join('')}
      </ul>
    </div>
    <div class="mt-8 pt-2">${cta}</div>
  </article>`
}

function deploySection(): string {
  const [selfHost, cloud, onPrem] = DEPLOY_PATHS
  return `
  <section id="jalur" class="wrap scroll-mt-24 py-20 md:py-28">
    <div class="max-w-2xl" data-reveal>
      <h2 class="sec-title">Pilih cara menjalankan Mustaka</h2>
      <p class="mt-3 text-base leading-relaxed text-[var(--muted)]">
        Tiga jalur dengan kode sumber yang sama. Jalankan gratis di server sendiri atau gunakan pengelolaan penuh tim Mustaka.
      </p>
    </div>

    <div class="mt-10">
      ${deployCard(selfHost, true)}
      ${renderDeployConnectorSvg()}
      <div class="mt-4 grid gap-5 lg:mt-0 lg:grid-cols-2">
        ${deployCard(cloud, false)}
        ${deployCard(onPrem, false)}
      </div>
    </div>

    <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]" data-reveal>
      <p class="max-w-3xl">
        Self-host memakai lisensi <a class="font-semibold text-[var(--accent-text)] underline underline-offset-4" href="${LINKS.licenseUrl}" target="_blank" rel="noopener noreferrer">${LINKS.licenseName}</a> untuk lembaga pendidikan non-komersial. Ekstensi berlabel Pro tersedia di Managed Cloud atau paket On-Premise.
      </p>
      <a href="#peran" class="btn btn-sm btn-outline shrink-0">Lihat matriks peran</a>
    </div>
  </section>`
}

function simulationSection(): string {
  return `
  <section id="simulasi" class="scroll-mt-24 border-y border-[var(--line)] bg-[var(--surface)]/55 py-20 md:py-28" aria-labelledby="sim-heading">
    <div class="wrap">
      <div class="max-w-2xl" data-reveal>
        <h2 id="sim-heading" class="sec-title">Satu inti yang menyesuaikan diri dengan lembagamu</h2>
        <p class="mt-3 text-base text-[var(--muted)]">
          Semua pratinjau di bawah interaktif langsung di halaman ini. Nama peserta dan skor merupakan data contoh simulasi.
        </p>
      </div>

      <!-- 3A. Dynamic Vocabulary Switcher with GSAP Flip -->
      <article class="panel-elevated mt-10 p-6 md:p-9" data-reveal>
        <div class="flex flex-wrap items-start justify-between gap-5">
          <div class="max-w-xl">
            <span class="tag-pill tag-lime">Pratinjau Interaktif</span>
            <h3 class="sub-title mt-3 text-[var(--ink)]">Kosakata berubah serentak mengikuti jenis lembaga</h3>
            <p class="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Pilih jenis lembaga untuk melihat perubahan istilah peserta, kelompok, unit belajar, dan pengajar tanpa mengubah struktur tabel data.
            </p>
          </div>
          <div role="tablist" aria-label="Pilih jenis lembaga" class="flex flex-wrap gap-2">
            ${VOCABULARIES.map((v) => {
              const selected = v.id === DEFAULT_VOCAB_ID
              return `<button role="tab" id="vtab-${v.id}" aria-controls="vocab-panel" aria-selected="${selected}" tabindex="${selected ? 0 : -1}" class="tab-chip" data-vocab="${v.id}">${v.label}</button>`
            }).join('')}
          </div>
        </div>
        <div id="vocab-panel" role="tabpanel" class="mt-8" data-vocab-panel></div>
      </article>

      <!-- 3B & 3C. Workflow Signal Runner + Global Person Multi-Org -->
      <div class="mt-6 grid gap-6 lg:grid-cols-12">
        <article class="panel-surface flex flex-col p-6 md:p-8 lg:col-span-7" data-reveal>
          <div class="flex flex-wrap items-center justify-between gap-3">
            <span class="tag-pill tag-sky">Simulasi Alur Kerja</span>
            <span class="mono-key text-[var(--muted)]">Pemicu -> Kondisi -> Aksi</span>
          </div>
          <h3 class="sub-title mt-3">Visual Workflow Simulator</h3>
          <p class="mt-2 text-sm text-[var(--muted)]">
            Susun otomasi sebagai draf, terbitkan, lalu pantau status eksekusi tiap langkah termasuk skenario gagal yang bisa dilanjutkan ulang.
          </p>
          <div role="tablist" aria-label="Skenario workflow" class="mt-5 flex flex-wrap gap-2">
            ${WORKFLOW_SCENARIOS.map(
              (s, idx) =>
                `<button role="tab" id="wftab-${s.id}" aria-controls="wf-panel" aria-selected="${idx === 0}" tabindex="${idx === 0 ? 0 : -1}" class="tab-chip" data-wf="${s.id}">${s.name}</button>`
            ).join('')}
          </div>
          <div id="wf-panel" role="tabpanel" class="mt-6 flex-1" data-wf-panel></div>
        </article>

        <article class="panel-surface flex flex-col justify-between p-6 md:p-8 lg:col-span-5" data-reveal>
          <div>
            <span class="tag-pill">Pratinjau Contoh</span>
            <h3 class="sub-title mt-3">Satu identitas global, banyak lembaga terisolasi</h3>
            <p class="mt-2 text-sm leading-relaxed text-[var(--muted)]">${GLOBAL_PERSON_DEMO.caption}</p>

            <div class="mt-5 flex items-center gap-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] p-4">
              <span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--accent)] font-display text-base font-bold text-[var(--accent-ink)]" aria-hidden="true">AF</span>
              <div>
                <p class="font-display text-base font-bold text-[var(--ink)]">${GLOBAL_PERSON_DEMO.personName}</p>
                <p class="mono-key text-[var(--sky)]">${GLOBAL_PERSON_DEMO.personCode}</p>
              </div>
            </div>

            <ul class="mt-5 grid gap-3" data-person-orgs>
              ${GLOBAL_PERSON_DEMO.memberships
                .map(
                  (m) => `
                <li class="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)]/70 p-4" data-person-org>
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <p class="font-display font-bold text-[var(--ink)]">${m.orgName}</p>
                    <span class="tag-pill">${m.orgType}</span>
                  </div>
                  <p class="mt-1 text-sm font-semibold text-[var(--accent-text)]">${m.roleInOrg}</p>
                  <p class="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">${m.visibleData} ${m.isolatedBoundary}</p>
                </li>`
                )
                .join('')}
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>`
}

function coreSection(): string {
  return `
  <section id="inti" class="wrap scroll-mt-24 py-20 md:py-28" aria-labelledby="core-heading">
    <div class="grid gap-10 lg:grid-cols-[340px_1fr] lg:items-start">
      <div class="lg:sticky lg:top-24">
        <h2 id="core-heading" class="sec-title">Semua yang dibutuhkan untuk sampai ke hasil akhir</h2>
        <p class="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          Enam pilar bawaan Inti ini sudah aktif sejak hari pertama, sebelum satu pun Ekstensi dipasang.
        </p>

        <div class="mt-7 hidden items-center gap-4 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] p-4 lg:flex">
          <div class="relative h-28 w-1.5 overflow-hidden rounded-full bg-[var(--bg)]" aria-hidden="true">
            <div class="h-full w-full origin-top scale-y-0 rounded-full bg-gradient-to-b from-[var(--accent)] via-[var(--lime)] to-[var(--cobalt)]" data-core-progress></div>
          </div>
          <div>
            <p class="font-display text-3xl font-bold text-[var(--ink)]">
              <span data-core-counter>01</span>
              <span class="text-lg font-normal text-[var(--muted)]">/ 0${CORE_PILLARS.length}</span>
            </p>
            <p class="mono-key mt-1 text-[var(--lime)]" data-core-key>${CORE_PILLARS[0].key}</p>
          </div>
        </div>

        <nav aria-label="Daftar pilar inti" class="mt-5 hidden gap-1 lg:grid">
          ${CORE_PILLARS.map(
            (p, idx) => `
            <button type="button" class="core-nav-pill" data-core-jump="${idx}" data-active="${idx === 0}">
              <span>0${idx + 1}. ${p.title}</span>
            </button>`
          ).join('')}
        </nav>
      </div>

      <div class="grid gap-4" data-core-chapters>
        ${CORE_PILLARS.map(
          (p, idx) => `
          <article class="core-chapter" data-core-chapter="${idx}" data-active="${idx === 0}">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="mono-key text-[var(--accent-text)]">0${idx + 1} / ${p.key}</span>
              <span class="tag-pill">${p.badge}</span>
            </div>
            <h3 class="sub-title mt-3 text-[var(--ink)]">${p.title}</h3>
            <p class="mt-2 text-[15px] font-semibold text-[var(--ink-soft)]">${p.summary}</p>
            <p class="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">${p.detail}</p>
          </article>`
        ).join('')}
      </div>
    </div>
  </section>`
}

function extensionSection(): string {
  return `
  <section id="ekstensi" class="scroll-mt-24 border-y border-[var(--line)] bg-[var(--surface)]/55 py-20 md:py-28" aria-labelledby="ext-heading">
    <div class="wrap">
      <div class="flex flex-wrap items-end justify-between gap-6" data-reveal>
        <div class="max-w-2xl">
          <h2 id="ext-heading" class="sec-title">Pasang hanya yang kamu butuhkan</h2>
          <p class="mt-3 text-base text-[var(--muted)]">
            Modul dan integrasi dipasang per lembaga oleh adminnya sendiri. Uji ketergantungan antar-ekstensi langsung di pratinjau ini.
          </p>
        </div>
        <div class="rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 text-right">
          <p class="text-xs font-semibold text-[var(--muted)]">Ekstensi aktif di pratinjau</p>
          <p class="font-display text-xl font-bold text-[var(--accent-text)]" data-ext-count>3 terpasang</p>
        </div>
      </div>

      <div class="mt-8 flex flex-wrap items-center justify-between gap-4" data-reveal>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Saring jenis ekstensi">
          ${[
            ['all', 'Semua'],
            ['module', 'Modul'],
            ['integration', 'Integrasi'],
            ['installed', 'Terpasang']
          ]
            .map(([k, l], idx) => `<button type="button" class="tab-chip" aria-pressed="${idx === 0}" data-ext-filter="${k}">${l}</button>`)
            .join('')}
        </div>

        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Saring kesesuaian lembaga">
          ${[
            ['ALL', 'Semua lembaga'],
            ['PESANTREN', 'Khusus Pesantren'],
            ['SCHOOL', 'Khusus Sekolah']
          ]
            .map(([k, l], idx) => `<button type="button" class="tab-chip" aria-pressed="${idx === 0}" data-ext-org="${k}">${l}</button>`)
            .join('')}
        </div>
      </div>

      <p class="mt-4 text-sm text-[var(--muted)]" aria-live="polite" data-ext-status></p>
      <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-ext-grid></div>

      <div class="mt-8 flex justify-center">
        <button type="button" class="btn btn-outline" data-ext-more></button>
      </div>
    </div>
  </section>`
}

function extCard(ext: ExtensionItem, isInstalled: boolean, inlineMessage?: string): string {
  const kindLabel = ext.kind === 'module' ? 'Modul' : 'Integrasi'
  const originLabel = ext.official ? 'Resmi' : 'Komunitas'
  const tierLabel = ext.plan === 'pro' ? 'Pro' : 'Gratis'
  return `
  <article class="panel-elevated flex flex-col justify-between p-6" data-ext-card="${ext.id}">
    <div>
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="font-display text-lg font-bold text-[var(--ink)]">${ext.name}</h3>
          <p class="mt-1 text-xs text-[var(--muted)]">${kindLabel} · ${originLabel} · ${ext.category}</p>
        </div>
        <button
          type="button"
          role="switch"
          class="switch-hit"
          aria-checked="${isInstalled}"
          aria-label="Pasang ${ext.name}"
          data-ext-toggle="${ext.id}"
        >
          <span class="switch-track" aria-hidden="true"></span>
        </button>
      </div>
      <p class="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">${ext.description}</p>
      ${ext.requires ? `<p class="mt-2.5 text-xs font-semibold text-[var(--sky)]">Memerlukan: ${ext.requires}</p>` : ''}
      ${inlineMessage ? `<p class="mt-3 rounded-lg border border-[var(--err)]/40 bg-[var(--err)]/10 px-3 py-2 text-xs font-semibold text-[var(--err)]" role="status">${inlineMessage}</p>` : ''}
    </div>
    <div class="mt-5 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3.5">
      <span class="text-xs font-medium ${isInstalled ? 'text-[var(--ok)]' : 'text-[var(--muted)]'}">${isInstalled ? 'Terpasang di pratinjau' : 'Belum terpasang'}</span>
      <span class="tag-pill ${ext.plan === 'pro' ? 'tag-accent' : 'tag-sky'}">${tierLabel}</span>
    </div>
  </article>`
}

function roleSection(): string {
  const resources = RBAC_ROLES[0].permissions
  const cell = (access: string) => {
    const isHidden = access === 'tersembunyi'
    return `<div class="inline-flex flex-col items-center gap-1">${isHidden ? `<span class="text-[var(--muted)]">${ICON.dash}</span>` : `<span class="text-[var(--ok)]">${ICON.check}</span>`}<span>${ACCESS_LABEL[access as keyof typeof ACCESS_LABEL]}</span></div>`
  }

  return `
  <section id="peran" class="wrap scroll-mt-24 py-20 md:py-28" aria-labelledby="rbac-heading">
    <div class="max-w-2xl" data-reveal>
      <h2 id="rbac-heading" class="sec-title">Peran dinamis dan izin berbasis relasi</h2>
      <p class="mt-3 text-base text-[var(--muted)]">
        Selain Owner dan Admin, lembaga bebas merakit peran sendiri. Tombol yang tidak berhak diakses langsung disembunyikan dari layar, bukan dibiarkan nonaktif.
      </p>
    </div>

    <!-- Interactive Role UI Inspector -->
    <div class="panel-elevated mt-8 p-6 md:p-8" data-reveal>
      <div class="flex flex-wrap items-center justify-between gap-4">
        <p class="text-sm font-semibold text-[var(--ink-soft)]">Pilih peran untuk melihat tombol yang muncul vs disembunyikan:</p>
        <div role="tablist" aria-label="Pilih peran Mustaka" class="flex flex-wrap gap-2">
          ${RBAC_ROLES.map(
            (r, idx) =>
              `<button role="tab" id="rtab-${r.id}" aria-controls="rbac-preview" aria-selected="${idx === 0}" tabindex="${idx === 0 ? 0 : -1}" class="tab-chip" data-role-tab="${r.id}">${r.name}</button>`
          ).join('')}
        </div>
      </div>
      <div id="rbac-preview" role="tabpanel" class="mt-6" data-rbac-preview></div>
    </div>

    <p class="mt-8 text-xs text-[var(--muted)] md:hidden">Geser tabel ke samping untuk membandingkan keempat peran.</p>
    <div class="compare-scroll mt-3 md:mt-8" data-reveal tabindex="0" role="region" aria-label="Tabel perbandingan izin peran">
      <table class="compare-table">
        <caption class="sr-only">Perbandingan izin akses per peran di Mustaka</caption>
        <thead>
          <tr>
            <th scope="col">Sumber daya</th>
            ${RBAC_ROLES.map((r) => `<th scope="col">${r.name}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr class="group-row"><th scope="row">Cakupan peran</th>${RBAC_ROLES.map(() => '<td></td>').join('')}</tr>
          <tr><th scope="row" class="text-[var(--muted)] !font-normal">Deskripsi</th>${RBAC_ROLES.map((r) => `<td class="text-xs leading-relaxed">${r.scope}</td>`).join('')}</tr>
          <tr class="group-row"><th scope="row">Akses sumber daya</th>${RBAC_ROLES.map(() => '<td></td>').join('')}</tr>
          ${resources
            .map(
              (res) => `
            <tr>
              <th scope="row">${res.label}</th>
              ${RBAC_ROLES.map((r) => `<td>${cell(r.permissions.find((p) => p.resource === res.resource)?.access ?? 'tersembunyi')}</td>`).join('')}
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </section>`
}

function resourcesAndFaqSection(): string {
  return `
  <section id="faq" class="scroll-mt-24 border-t border-[var(--line)] py-20 md:py-28" aria-labelledby="faq-heading">
    <div class="wrap grid gap-14 lg:grid-cols-[410px_1fr] lg:items-start">
      <div class="lg:sticky lg:top-24" data-reveal>
        <h2 class="sec-title">Pelajari dan uji langsung</h2>
        <p class="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          Akses prototipe web, baca struktur repositori sumber terbuka, atau pahami cakupan lisensi PolyForm Noncommercial.
        </p>
        <div class="mt-6 grid gap-3">
          ${RESOURCES.map(
            (r) => `
            <a href="${r.href}" target="_blank" rel="noopener noreferrer" class="panel-surface group flex items-center justify-between gap-4 p-4 no-underline transition hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)]">
              <div class="min-w-0">
                <span class="tag-pill">${r.tag}</span>
                <p class="mt-2 font-display text-base font-semibold text-[var(--ink)]">${r.title}</p>
                <p class="mono-key mt-1 truncate text-[var(--muted)]">${r.host}</p>
              </div>
              <span class="shrink-0 text-[var(--accent-text)] transition-transform group-hover:translate-x-1">${ICON.arrow}</span>
            </a>`
          ).join('')}
        </div>
      </div>

      <div data-reveal>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <h2 id="faq-heading" class="sec-title">Pertanyaan umum</h2>
          <div class="flex gap-2">
            <button type="button" class="btn btn-sm btn-outline" data-faq-all="open">Luaskan semua</button>
            <button type="button" class="btn btn-sm btn-outline" data-faq-all="close">Ciutkan semua</button>
          </div>
        </div>
        <div class="mt-6 border-t border-[var(--line)]">
          ${FAQ.map(
            (f) => `
            <details class="faq-item">
              <summary>${f.q}${ICON.plus}</summary>
              <p class="pb-5 pr-8 text-sm leading-relaxed text-[var(--muted)]">${f.a}</p>
            </details>`
          ).join('')}
        </div>
      </div>
    </div>
  </section>`
}

function closingCtaAndFooter(): string {
  return `
  <section class="wrap pb-14">
    <div class="panel-elevated relative overflow-hidden p-8 text-center md:p-14" data-reveal>
      ${renderCtaRibbonSvg()}
      <div class="relative z-10 mx-auto max-w-2xl">
        <h2 class="sec-title">Siap mencoba Mustaka untuk lembagamu?</h2>
        <p class="mx-auto mt-3 max-w-xl text-base text-[var(--muted)]">
          Siapkan ringkasan kebutuhan lembagamu untuk dikirim lewat email, disalin ke tim, atau langsung uji prototipe interaktif di browser.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" class="btn btn-primary" data-open-demo="demo">Siapkan Sesi Demo ${ICON.arrow}</button>
          ${extLink(LINKS.prototype, 'Buka Prototipe Live', 'btn btn-outline')}
        </div>
      </div>
    </div>
  </section>

  <footer class="border-t border-[var(--line)] bg-[var(--surface)]/65 py-12">
    <div class="wrap flex flex-col justify-between gap-10 md:flex-row md:items-start">
      <div class="max-w-sm">
        <a href="#ringkasan" class="brand-lockup" aria-label="Mustaka, kembali ke atas">
          <span class="brand-mark-tile">${renderBrandSvg('h-4 w-7')}</span>
          <span class="brand-name-tab">Mustaka</span>
        </a>
        <p class="mt-4 text-sm leading-relaxed text-[var(--muted)]">
          Sistem informasi akademik modular dan source-available. Eksplorasi tema <strong class="text-[var(--ink)]">Daylight Ribbon</strong>.
        </p>
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" class="btn btn-sm btn-outline" data-motion-toggle aria-pressed="false">
            <span data-motion-label>Jeda gerak</span>
          </button>
          <span class="text-xs text-[var(--muted)]">${LINKS.licenseName}</span>
        </div>
      </div>

      <nav aria-label="Tautan kaki halaman" class="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
        <div>
          <h2 class="font-display text-sm font-bold text-[var(--ink)]">Navigasi</h2>
          <ul class="mt-3 grid gap-2 text-[var(--muted)]">
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="#jalur">Jalur Deploy</a></li>
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="#simulasi">Simulasi Live</a></li>
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="#inti">Fitur Inti</a></li>
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="#ekstensi">Ekstensi</a></li>
          </ul>
        </div>
        <div>
          <h2 class="font-display text-sm font-bold text-[var(--ink)]">Tata Kelola</h2>
          <ul class="mt-3 grid gap-2 text-[var(--muted)]">
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="#peran">Peran &amp; Izin</a></li>
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="#faq">FAQ</a></li>
            <li><button type="button" class="inline-flex min-h-[44px] items-center bg-transparent text-left text-[var(--muted)] hover:text-[var(--accent-text)]" data-open-demo="demo">Jadwalkan Demo</button></li>
          </ul>
        </div>
        <div>
          <h2 class="font-display text-sm font-bold text-[var(--ink)]">Tautan</h2>
          <ul class="mt-3 grid gap-2 text-[var(--muted)]">
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="${LINKS.prototype}" target="_blank" rel="noopener noreferrer">Prototipe Live</a></li>
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="${LINKS.github}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a class="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]" href="/">LP Utama</a></li>
          </ul>
        </div>
      </nav>
    </div>
  </footer>`
}

/* ---------------- Mount ---------------- */

const app = document.querySelector<HTMLElement>('#app')!
app.innerHTML = `
  <div class="scroll-ribbon-track" aria-hidden="true">
    <div class="scroll-ribbon-fill" data-scroll-progress></div>
  </div>
  ${header()}
  <main id="main" tabindex="-1">
    ${heroSection()}
    ${deploySection()}
    ${simulationSection()}
    ${coreSection()}
    ${extensionSection()}
    ${roleSection()}
    ${resourcesAndFaqSection()}
    ${closingCtaAndFooter()}
  </main>
`

const motion = createMotionSystem()
const modal = createDemoModal({
  accentHex: '#FACC15',
  accentTextHex: '#14133B',
  surfaceHex: '#FFFFFF',
  fieldSurfaceHex: '#F3F0E6',
  inkHex: '#14133B',
  mutedHex: '#55547A',
  borderHex: 'rgba(20, 19, 59, 0.18)',
  errorHex: '#B91C1C'
})

const cleanups: (() => void)[] = []
cleanups.push(bindRibbonChoreography(app, motion))
bindRovingTabs(app)

/* Motion toggles */
document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]').forEach((btn) => {
  cleanups.push(motion.bindPauseButton(btn))
})

/* Mobile drawer toggle */
const menuToggleBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]')
const mobileNavDrawer = document.querySelector<HTMLElement>('#mr-mobile-nav')
const closeMobileNav = () => {
  if (!menuToggleBtn || !mobileNavDrawer) return
  mobileNavDrawer.hidden = true
  menuToggleBtn.setAttribute('aria-expanded', 'false')
}
menuToggleBtn?.addEventListener('click', () => {
  if (!mobileNavDrawer) return
  const nextOpen = mobileNavDrawer.hidden
  mobileNavDrawer.hidden = !nextOpen
  menuToggleBtn.setAttribute('aria-expanded', String(nextOpen))
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNavDrawer && !mobileNavDrawer.hidden) {
    closeMobileNav()
    menuToggleBtn?.focus()
  }
})

/* Delegated clicks: Demo modal + smooth anchor navigation */
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement
  const demoBtn = target.closest<HTMLElement>('[data-open-demo]')
  if (demoBtn) {
    closeMobileNav()
    modal.open(demoBtn.dataset.openDemo as 'demo' | 'cloud' | 'on-premise')
    return
  }

  const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]')
  if (anchor && anchor.getAttribute('href')!.length > 1) {
    const hash = anchor.getAttribute('href')!
    const dest = document.querySelector<HTMLElement>(hash)
    if (!dest) return
    e.preventDefault()
    closeMobileNav()
    motion.scrollTo(dest)
    if (!dest.hasAttribute('tabindex')) dest.setAttribute('tabindex', '-1')
    dest.focus({ preventScroll: true })
  }
})

/* Header scroll border + active nav oval spy */
const headerEl = document.querySelector<HTMLElement>('[data-header]')!
const onHeaderScroll = () => {
  headerEl.dataset.scrolled = String(window.scrollY > 12)
}
window.addEventListener('scroll', onHeaderScroll, { passive: true })
onHeaderScroll()

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'))
const sectionSpy = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      navLinks.forEach((link) => {
        link.setAttribute('aria-current', String(link.dataset.nav === entry.target.id))
      })
    }
  },
  { rootMargin: '-42% 0px -50% 0px' }
)
NAV.forEach(([id]) => {
  const el = document.getElementById(id)
  if (el) sectionSpy.observe(el)
})

/* Vocabulary Switcher + GSAP Flip Morph */
const vocabPanel = document.querySelector<HTMLElement>('[data-vocab-panel]')!
function renderVocab(id: string, withFlip = false) {
  const state = withFlip && !motion.isPaused() ? Flip.getState('[data-flip-term]') : null
  const preset = VOCABULARIES.find((v) => v.id === id)!
  vocabPanel.setAttribute('aria-labelledby', `vtab-${preset.id}`)
  vocabPanel.innerHTML = `
    <div class="grid gap-6 lg:grid-cols-[1.25fr_340px]">
      <div class="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--bg)]/80">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
          <p class="font-display font-bold text-[var(--ink)]">${preset.orgName}</p>
          <p class="text-xs text-[var(--muted)]">${preset.yearLabel} · ${preset.periodLabel} · ${preset.groupSample}</p>
        </div>
        <table class="roster-table">
          <thead>
            <tr>
              <th>${preset.terms.student}</th>
              <th>${preset.terms.unit}</th>
              <th>${preset.terms.finalResult}</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${preset.roster
              .map(
                (r) => `
              <tr>
                <td class="font-medium text-[var(--ink)]">${r.name}</td>
                <td>${r.unit}</td>
                <td class="font-display font-bold text-[var(--accent-text)]">${r.score}</td>
                <td><span class="status-badge status-${r.status}">${r.status}</span></td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="flex flex-col justify-between gap-4">
        <dl class="grid grid-cols-2 gap-3">
          ${(
            [
              ['student', 'Peserta didik', preset.terms.student],
              ['group', 'Kelompok', preset.terms.group],
              ['unit', 'Unit belajar', preset.terms.unit],
              ['employee', 'Pengajar', preset.terms.employee]
            ] as const
          )
            .map(
              ([flipId, label, value]) => `
            <div class="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5" data-flip-term="${flipId}">
              <dt class="text-xs text-[var(--muted)]">${label}</dt>
              <dd class="mt-1 font-display text-base font-bold text-[var(--lime)]">${value}</dd>
            </div>`
            )
            .join('')}
        </dl>
        <p class="text-sm leading-relaxed text-[var(--muted)]">${preset.highlightNote}</p>
        <div>
          <p class="text-xs font-semibold text-[var(--muted)]">Ekstensi yang sering dipadukan</p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            ${preset.recommendedExtensions.map((ext) => `<span class="tag-pill">${ext}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>`

  if (!motion.isPaused()) {
    if (state) {
      Flip.from(state, { duration: 0.36, ease: 'power2.out', absolute: false })
    }
    gsap.fromTo(
      vocabPanel.querySelectorAll('tbody tr, [data-flip-term]'),
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.34, stagger: 0.035, ease: 'power2.out', overwrite: true }
    )
  }
}

document.querySelectorAll<HTMLButtonElement>('[data-vocab]').forEach((btn, _, all) => {
  btn.addEventListener('click', () => {
    all.forEach((b) => {
      b.setAttribute('aria-selected', String(b === btn))
      b.tabIndex = b === btn ? 0 : -1
    })
    renderVocab(btn.dataset.vocab!, true)
  })
})
renderVocab(DEFAULT_VOCAB_ID, false)

/* Visual Workflow Simulator with step-by-step pulse */
const wfPanel = document.querySelector<HTMLElement>('[data-wf-panel]')!
let wfRunToken = 0
const KIND_LABEL = { pemicu: 'Pemicu', kondisi: 'Kondisi', aksi: 'Aksi' } as const
const STATUS_LABEL = { success: 'Berhasil', failed: 'Gagal', skipped: 'Dilewati' } as const

function renderWorkflow(id: string) {
  wfRunToken++
  const scenario = WORKFLOW_SCENARIOS.find((s) => s.id === id)!
  wfPanel.setAttribute('aria-labelledby', `wftab-${scenario.id}`)
  wfPanel.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
      <span>${scenario.orgContext} · ${scenario.triggerLabel}</span>
      <span class="mono-key text-[var(--sky)]">Draft -> Diterbitkan</span>
    </div>
    <p class="mt-2 text-sm text-[var(--ink-soft)]">${scenario.description}</p>
    <ol class="wf-pipeline mt-5">
      ${scenario.nodes
        .map(
          (n, idx) => `
        <li class="wf-step" data-node="${n.id}" data-state="idle">
          <span class="wf-step-index">${idx + 1}</span>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="tag-pill">${KIND_LABEL[n.kind]}</span>
              <p class="font-display font-bold text-[var(--ink)]">${n.label}</p>
              <span class="mono-key text-[var(--muted)]">${n.key}</span>
            </div>
            <p class="mt-1 text-xs text-[var(--muted)]">${n.detail}</p>
            <div class="mt-2" data-note hidden></div>
          </div>
        </li>`
        )
        .join('')}
    </ol>
    <div class="mt-5 flex flex-wrap items-center gap-3">
      <button type="button" class="btn btn-sm btn-primary" data-wf-run>${ICON.play} <span>Jalankan simulasi</span></button>
      <span class="text-xs text-[var(--muted)]" data-wf-summary>Klik untuk menjalankan eksekusi langkah demi langkah.</span>
    </div>`

  wfPanel.querySelector('[data-wf-run]')!.addEventListener('click', () => runWorkflow(scenario.id))
  if (!motion.isPaused()) {
    gsap.fromTo(
      wfPanel.querySelectorAll('.wf-step'),
      { opacity: 0, x: -12 },
      { opacity: 1, x: 0, duration: 0.34, stagger: 0.055, ease: 'power2.out', overwrite: true }
    )
  }
}

function runWorkflow(id: string) {
  const token = ++wfRunToken
  const scenario = WORKFLOW_SCENARIOS.find((s) => s.id === id)!
  const runBtn = wfPanel.querySelector<HTMLButtonElement>('[data-wf-run]')
  const summaryEl = wfPanel.querySelector<HTMLElement>('[data-wf-summary]')
  const nodes = scenario.nodes.map((n) => ({
    n,
    el: wfPanel.querySelector<HTMLElement>(`[data-node="${n.id}"]`)!
  }))

  nodes.forEach(({ el }) => {
    el.dataset.state = 'idle'
    const note = el.querySelector<HTMLElement>('[data-note]')!
    note.hidden = true
    note.innerHTML = ''
  })

  if (runBtn) runBtn.innerHTML = `<span>Memproses alur...</span>`
  if (summaryEl) summaryEl.textContent = 'Eksekusi simulasi sedang berjalan.'

  const stepMs = motion.isPaused() ? 0 : 620
  nodes.forEach(({ n, el }, idx) => {
    const startDelay = stepMs * idx
    const endDelay = stepMs * (idx + 1)

    if (stepMs > 0) {
      window.setTimeout(() => {
        if (token !== wfRunToken) return
        el.dataset.state = 'running'
        const note = el.querySelector<HTMLElement>('[data-note]')!
        note.hidden = false
        note.innerHTML = `<span class="status-badge status-Berjalan">Menjalankan langkah ${idx + 1}</span>`
      }, startDelay)
    }

    window.setTimeout(() => {
      if (token !== wfRunToken) return
      el.dataset.state = n.simStatus
      const note = el.querySelector<HTMLElement>('[data-note]')!
      note.hidden = false
      note.innerHTML = `<span class="status-badge status-${n.simStatus}">${STATUS_LABEL[n.simStatus]}</span> <span class="ml-1.5 text-xs text-[var(--muted)]">${n.simNote}</span>`

      if (!motion.isPaused()) {
        const badge = el.querySelector('.wf-step-index')
        if (badge) gsap.fromTo(badge, { scale: 0.8 }, { scale: 1, duration: 0.34, ease: 'back.out(2)' })
        gsap.fromTo(note, { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' })
      }

      if (idx === nodes.length - 1) {
        if (runBtn) runBtn.innerHTML = `${ICON.play} <span>Jalankan ulang simulasi</span>`
        if (summaryEl) {
          const hasFailure = scenario.nodes.some((item) => item.simStatus === 'failed')
          summaryEl.textContent = hasFailure
            ? 'Eksekusi berhenti pada langkah gagal dan siap dilanjutkan ulang setelah perbaikan.'
            : 'Seluruh langkah selesai dijalankan berurutan.'
        }
      }
    }, endDelay)
  })
}

document.querySelectorAll<HTMLButtonElement>('[data-wf]').forEach((btn, _, all) => {
  btn.addEventListener('click', () => {
    all.forEach((b) => {
      b.setAttribute('aria-selected', String(b === btn))
      b.tabIndex = b === btn ? 0 : -1
    })
    renderWorkflow(btn.dataset.wf!)
  })
})
renderWorkflow(WORKFLOW_SCENARIOS[0].id)

/* Sticky Core Chapter Navigation & Scroll Progress */
const coreCounter = document.querySelector<HTMLElement>('[data-core-counter]')
const coreKeyEl = document.querySelector<HTMLElement>('[data-core-key]')
const coreProgress = document.querySelector<HTMLElement>('[data-core-progress]')
const coreJumpBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-core-jump]'))
const coreChapters = Array.from(document.querySelectorAll<HTMLElement>('[data-core-chapter]'))

function setActiveCoreChapter(idx: number) {
  const pillar = CORE_PILLARS[idx]
  if (!pillar) return
  if (coreCounter) coreCounter.textContent = `0${idx + 1}`
  if (coreKeyEl) coreKeyEl.textContent = pillar.key
  coreJumpBtns.forEach((b, i) => (b.dataset.active = String(i === idx)))
  coreChapters.forEach((c, i) => (c.dataset.active = String(i === idx)))
}

coreJumpBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.coreJump)
    const targetChapter = coreChapters[idx]
    if (!targetChapter) return
    setActiveCoreChapter(idx)
    motion.scrollTo(targetChapter)
  })
})

/* Extensions Filter & Interactive Dependency Checker */
const installedIds = new Set(EXTENSIONS_CATALOG.filter((e) => e.defaultInstalled).map((e) => e.id))
let extFilter = 'all'
let extOrgFilter = 'ALL'
let showAllExt = false

const extGrid = document.querySelector<HTMLElement>('[data-ext-grid]')!
const extStatus = document.querySelector<HTMLElement>('[data-ext-status]')!
const extCount = document.querySelector<HTMLElement>('[data-ext-count]')!
const extMoreBtn = document.querySelector<HTMLButtonElement>('[data-ext-more]')!

function renderExtensions(message?: string, animate = false, blockedId?: string) {
  const filtered = EXTENSIONS_CATALOG.filter((item) => {
    const matchesKind =
      extFilter === 'all'
        ? true
        : extFilter === 'installed'
          ? installedIds.has(item.id)
          : item.kind === extFilter
    const matchesOrg =
      extOrgFilter === 'ALL'
        ? true
        : !item.orgTypes || item.orgTypes.includes(extOrgFilter as 'PESANTREN' | 'SCHOOL')
    return matchesKind && matchesOrg
  })

  const isFiltering = extFilter !== 'all' || extOrgFilter !== 'ALL'
  const visible = showAllExt || isFiltering ? filtered : filtered.slice(0, 6)

  extGrid.innerHTML = visible.length
    ? visible
        .map((item) => extCard(item, installedIds.has(item.id), blockedId === item.id ? message : undefined))
        .join('')
    : `
      <div class="panel-elevated col-span-full flex flex-col items-center justify-center gap-3 p-10 text-center">
        <p class="font-display text-lg font-bold text-[var(--ink)]">Belum ada ekstensi pada penyaringan ini</p>
        <p class="max-w-md text-sm text-[var(--muted)]">Nyalakan salah satu ekstensi dari katalog lengkap atau tampilkan semua ekstensi.</p>
        <button type="button" class="btn btn-sm btn-primary" data-ext-reset>Tampilkan semua ekstensi</button>
      </div>`

  extCount.textContent = `${installedIds.size} terpasang`
  extStatus.textContent =
    message ??
    `Menampilkan ${visible.length} dari ${filtered.length} ekstensi (${installedIds.size} aktif di pratinjau).`
  extMoreBtn.hidden = isFiltering || filtered.length <= 6
  extMoreBtn.textContent = showAllExt
    ? 'Ringkas menjadi 6 ekstensi'
    : `Tampilkan semua ${filtered.length} ekstensi`

  if (animate && !motion.isPaused() && visible.length > 0) {
    gsap.fromTo(
      extGrid.children,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.34, stagger: 0.035, ease: 'power2.out', overwrite: true }
    )
  }
}

extGrid.addEventListener('click', (e) => {
  const target = e.target as HTMLElement
  if (target.closest('[data-ext-reset]')) {
    extFilter = 'all'
    extOrgFilter = 'ALL'
    document.querySelectorAll<HTMLButtonElement>('[data-ext-filter]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.extFilter === 'all'))
    })
    document.querySelectorAll<HTMLButtonElement>('[data-ext-org]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.extOrg === 'ALL'))
    })
    renderExtensions(undefined, true)
    return
  }

  const toggle = target.closest<HTMLButtonElement>('[data-ext-toggle]')
  if (!toggle) return
  const id = toggle.dataset.extToggle!
  const item = EXTENSIONS_CATALOG.find((x) => x.id === id)!
  let message: string | undefined
  if (installedIds.has(id)) {
    const dependents = EXTENSIONS_CATALOG.filter((x) => x.requires === item.name && installedIds.has(x.id))
    if (dependents.length) {
      message = `Lepas ${dependents.map((d) => d.name).join(', ')} dulu karena membutuhkan ${item.name}.`
    } else {
      installedIds.delete(id)
    }
  } else {
    message = checkExtensionDependency(id, installedIds) ?? undefined
    if (!message) installedIds.add(id)
  }
  renderExtensions(message, false, message ? id : undefined)
  extGrid.querySelector<HTMLButtonElement>(`[data-ext-toggle="${id}"]`)?.focus()
})

document.querySelectorAll<HTMLButtonElement>('[data-ext-filter]').forEach((btn, _, all) => {
  btn.addEventListener('click', () => {
    extFilter = btn.dataset.extFilter!
    all.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
    renderExtensions(undefined, true)
    motion.refresh()
  })
})

document.querySelectorAll<HTMLButtonElement>('[data-ext-org]').forEach((btn, _, all) => {
  btn.addEventListener('click', () => {
    extOrgFilter = btn.dataset.extOrg!
    all.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
    renderExtensions(undefined, true)
    motion.refresh()
  })
})

extMoreBtn.addEventListener('click', () => {
  showAllExt = !showAllExt
  renderExtensions(undefined, true)
  motion.refresh()
})
renderExtensions()

/* Interactive Role UI Preview */
const rbacPreviewEl = document.querySelector<HTMLElement>('[data-rbac-preview]')!
function renderRolePreview(roleId: string) {
  const role = RBAC_ROLES.find((r) => r.id === roleId)!
  rbacPreviewEl.setAttribute('aria-labelledby', `rtab-${role.id}`)
  rbacPreviewEl.innerHTML = `
    <div class="grid gap-5 md:grid-cols-2">
      <div class="rounded-xl border border-[var(--ok)]/35 bg-[var(--bg)]/80 p-5">
        <p class="text-xs font-bold text-[var(--ok)]">Tombol yang tampil di antarmuka (${role.name})</p>
        <ul class="mt-3 grid gap-2 text-sm text-[var(--ink)]">
          ${role.visibleActions
            .map(
              (act) => `
            <li class="flex items-center gap-2.5">
              <span class="text-[var(--ok)]">${ICON.check}</span>
              <span>${act}</span>
            </li>`
            )
            .join('')}
        </ul>
      </div>
      <div class="rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 p-5">
        <p class="text-xs font-bold text-[var(--muted)]">Disembunyikan sepenuhnya dari layar</p>
        <ul class="mt-3 grid gap-2 text-sm text-[var(--muted)]">
          ${role.hiddenActions
            .map(
              (act) => `
            <li class="flex items-center gap-2.5">
              <span>${ICON.dash}</span>
              <span>${act}</span>
            </li>`
            )
            .join('')}
        </ul>
      </div>
    </div>`

  if (!motion.isPaused()) {
    gsap.fromTo(
      rbacPreviewEl.querySelectorAll('li'),
      { opacity: 0, x: -8 },
      { opacity: 1, x: 0, duration: 0.28, stagger: 0.03, ease: 'power2.out', overwrite: true }
    )
  }
}

document.querySelectorAll<HTMLButtonElement>('[data-role-tab]').forEach((btn, _, all) => {
  btn.addEventListener('click', () => {
    all.forEach((b) => {
      b.setAttribute('aria-selected', String(b === btn))
      b.tabIndex = b === btn ? 0 : -1
    })
    renderRolePreview(btn.dataset.roleTab!)
  })
})
renderRolePreview(RBAC_ROLES[0].id)

/* FAQ expand/collapse */
document.querySelectorAll<HTMLButtonElement>('[data-faq-all]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.dataset.faqAll === 'open'
    document.querySelectorAll<HTMLDetailsElement>('.faq-item').forEach((d) => (d.open = open))
  })
})
document.querySelectorAll<HTMLDetailsElement>('.faq-item').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open || motion.isPaused()) return
    const p = item.querySelector('p')
    if (p) gsap.fromTo(p, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' })
  })
})

/* Magnetic CTAs */
document.querySelectorAll<HTMLElement>('.btn-primary').forEach((btn) => {
  cleanups.push(bindMagnetic(btn, motion, 0.16))
})

/* Scroll Choreography across sections (respects prefers-reduced-motion & Jeda gerak) */
const mm = gsap.matchMedia()
mm.add('(prefers-reduced-motion: no-preference)', () => {
  if (motion.isPaused()) return

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 92%',
    once: true,
    onEnter: (els) =>
      gsap.from(els, {
        y: 22,
        opacity: 0,
        duration: 0.62,
        stagger: 0.06,
        ease: 'expo.out',
        clearProps: 'transform,opacity'
      })
  })

  // Staggered fan-out on Global Person organization cards
  const personOrgs = document.querySelectorAll('[data-person-org]')
  if (personOrgs.length > 0) {
    gsap.from(personOrgs, {
      x: 18,
      opacity: 0,
      duration: 0.55,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '[data-person-orgs]',
        start: 'top 86%',
        once: true
      }
    })
  }

  // Core Pillars vertical ribbon progress & active chapter highlight
  const chaptersWrap = document.querySelector<HTMLElement>('[data-core-chapters]')
  if (chaptersWrap && coreProgress) {
    gsap.to(coreProgress, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: chaptersWrap,
        start: 'top 35%',
        end: 'bottom 65%',
        scrub: 0.25
      }
    })
  }

  coreChapters.forEach((chapter, idx) => {
    ScrollTrigger.create({
      trigger: chapter,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => setActiveCoreChapter(idx),
      onEnterBack: () => setActiveCoreChapter(idx)
    })
  })
})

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
