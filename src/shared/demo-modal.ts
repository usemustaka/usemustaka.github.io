import { LINKS, VOCABULARIES } from './mustaka-data'

export type DemoModalIntent = 'demo' | 'cloud' | 'on-premise'

export interface DemoModalOptions {
  accentHex?: string
  accentTextHex?: string
  surfaceHex?: string
  fieldSurfaceHex?: string
  inkHex?: string
  mutedHex?: string
  borderHex?: string
  errorHex?: string
}

const INTENT_COPY: Record<DemoModalIntent, { title: string; subtitle: string; submitLabel: string }> = {
  demo: {
    title: 'Coba Demo & Tur Mustaka',
    subtitle: 'Siapkan ringkasan kebutuhan lembagamu untuk dikirim lewat email, disalin, atau dibuka di prototipe interaktif.',
    submitLabel: 'Siapkan Ringkasan Permintaan'
  },
  cloud: {
    title: 'Ajukan Uji Coba Managed Cloud',
    subtitle: 'Ceritakan kebutuhan lembagamu agar tim Mustaka menyiapkan ruang uji coba Cloud tanpa konfigurasi server manual.',
    submitLabel: 'Siapkan Permintaan Uji Coba'
  },
  'on-premise': {
    title: 'Diskusi On-Premise & Ekstensi Kustom',
    subtitle: 'Untuk yayasan multi-unit, jaringan pesantren, atau kampus yang butuh instalasi internal dan lisensi komersial tertulis.',
    submitLabel: 'Siapkan Ringkasan Diskusi'
  }
}

export interface DemoModalController {
  open: (intent?: DemoModalIntent) => void
  close: () => void
  destroy: () => void
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return false
  const r = parseInt(clean.slice(0, 2), 16) / 255
  const g = parseInt(clean.slice(2, 4), 16) / 255
  const b = parseInt(clean.slice(4, 6), 16) / 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.5
}

export function createDemoModal(options: DemoModalOptions = {}): DemoModalController {
  const accent = options.accentHex ?? '#1A5696'
  const accentText = options.accentTextHex ?? '#FFFFFF'
  const surface = options.surfaceHex ?? '#FFFBF0'
  const lightSurface = isLightHex(surface)
  const fieldSurface = options.fieldSurfaceHex ?? (lightSurface ? '#F4EFE2' : '#193452')
  const ink = options.inkHex ?? '#1A2417'
  const muted = options.mutedHex ?? '#4A5646'
  const border = options.borderHex ?? 'rgba(26,36,23,0.16)'
  const errorColor = options.errorHex ?? (lightSurface ? '#B42318' : '#FCA5A5')

  const wrapper = document.createElement('div')
  wrapper.setAttribute('data-mustaka-demo-modal', 'true')
  wrapper.hidden = true
  wrapper.innerHTML = `
    <div
      data-modal-backdrop
      style="position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:1rem;background:rgba(16,44,74,0.72);backdrop-filter:blur(8px);"
    >
      <div
        data-modal-dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="mustaka-modal-title"
        style="width:100%;max-width:34rem;max-height:92svh;overflow-y:auto;border-radius:1rem;background:${surface};color:${ink};border:1px solid ${border};padding:1.5rem;caret-color:${accent};box-shadow:0 20px 50px rgba(16,44,74,0.24);"
      >
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;">
          <h2 id="mustaka-modal-title" style="font-size:1.35rem;line-height:1.25;font-weight:600;margin:0;"></h2>
          <button
            type="button"
            data-modal-close
            aria-label="Tutup dialog"
            style="min-width:44px;min-height:44px;border-radius:0.625rem;border:1px solid ${border};background:transparent;color:${ink};cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <p data-modal-subtitle style="margin:0.65rem 0 1.15rem;font-size:0.94rem;line-height:1.55;color:${muted};"></p>

        <form data-modal-form novalidate style="display:grid;gap:0.95rem;">
          <div>
            <label for="mustaka-org-type" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;">Jenis lembaga</label>
            <select
              id="mustaka-org-type"
              name="orgType"
              style="width:100%;min-height:44px;border-radius:0.625rem;border:1px solid ${border};background:${fieldSurface};color:${ink};padding:0.6rem 0.75rem;font-size:1rem;"
            >
              ${VOCABULARIES.map((v) => `<option value="${v.label}" style="background:${surface};color:${ink};">${v.label}</option>`).join('')}
            </select>
          </div>

          <div>
            <label for="mustaka-org-name" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;">Nama lembaga</label>
            <input
              id="mustaka-org-name"
              name="orgName"
              type="text"
              required
              placeholder="Contoh: Pesantren Nurul Ilmi"
              style="width:100%;min-height:44px;border-radius:0.625rem;border:1px solid ${border};background:${fieldSurface};color:${ink};padding:0.6rem 0.75rem;font-size:1rem;"
            />
          </div>

          <div>
            <label for="mustaka-email" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;">Email kontak</label>
            <input
              id="mustaka-email"
              name="email"
              type="email"
              required
              placeholder="admin@lembaga.sch.id"
              style="width:100%;min-height:44px;border-radius:0.625rem;border:1px solid ${border};background:${fieldSurface};color:${ink};padding:0.6rem 0.75rem;font-size:1rem;"
            />
          </div>

          <div>
            <label for="mustaka-notes" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;">Kebutuhan utama (opsional)</label>
            <textarea
              id="mustaka-notes"
              name="notes"
              rows="2"
              placeholder="Contoh: multi-lembaga dalam satu yayasan atau ekstensi tahfidz"
              style="width:100%;border-radius:0.625rem;border:1px solid ${border};background:${fieldSurface};color:${ink};padding:0.6rem 0.75rem;font-size:1rem;resize:vertical;"
            ></textarea>
          </div>

          <p id="mustaka-modal-error" data-modal-error role="alert" hidden style="margin:0;font-size:0.85rem;font-weight:600;color:${errorColor};"></p>

          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:0.25rem;">
            <button
              type="submit"
              data-modal-submit
              style="flex:1 1 12rem;min-height:44px;border-radius:999px;border:none;background:${accent};color:${accentText};font-weight:600;font-size:0.92rem;padding:0.65rem 1.1rem;cursor:pointer;"
            ></button>
            <a
              href="${LINKS.prototype}"
              target="_blank"
              rel="noopener noreferrer"
              style="flex:1 1 10rem;min-height:44px;border-radius:999px;border:1px solid ${border};color:${ink};text-decoration:none;font-weight:600;font-size:0.9rem;padding:0.65rem 1rem;display:inline-flex;align-items:center;justify-content:center;gap:0.4rem;"
            >
              <span>Buka Prototipe Live</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6"/></svg>
            </a>
          </div>

          <p style="margin:0;font-size:0.78rem;line-height:1.45;color:${muted};">
            Ringkasan permintaan disiapkan lokal di browser tanpa pelacakan latar belakang. Kamu yang menentukan kanal pengirimannya di langkah berikutnya.
          </p>
        </form>

        <div data-modal-success hidden style="display:grid;gap:0.9rem;padding-top:0.25rem;">
          <div style="border-radius:0.875rem;border:1px solid ${border};padding:1rem;background:${fieldSurface};">
            <p style="margin:0 0 0.4rem;font-weight:600;">Ringkasan permintaan siap dikirim</p>
            <p style="margin:0;font-size:0.88rem;line-height:1.5;color:${muted};">Salin ringkasan untuk dikirim lewat email/WhatsApp resmi lembagamu, buka aplikasi email bawaan, atau lanjutkan ke diskusi publik GitHub (alamat email pribadimu otomatis disensor pada tautan GitHub).</p>
            <pre data-modal-summary tabindex="0" style="margin:0.75rem 0 0;padding:0.75rem;border-radius:0.5rem;border:1px solid ${border};background:${surface};font-size:0.82rem;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,monospace;"></pre>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <a
              data-modal-mailto
              href="mailto:halo@mustaka.id"
              style="flex:1 1 11rem;min-height:44px;border-radius:999px;border:none;background:${accent};color:${accentText};text-decoration:none;font-weight:600;font-size:0.9rem;padding:0.65rem 1rem;display:inline-flex;align-items:center;justify-content:center;gap:0.4rem;"
            >
              <span>Kirim via Email</span>
            </a>
            <button
              type="button"
              data-modal-copy
              style="flex:1 1 9rem;min-height:44px;border-radius:999px;border:1px solid ${border};background:transparent;color:${ink};font-weight:600;font-size:0.9rem;padding:0.65rem 1rem;cursor:pointer;"
            >Salin Ringkasan</button>
            <a
              data-modal-github-issue
              href="${LINKS.github}/issues/new"
              target="_blank"
              rel="noopener noreferrer"
              style="flex:1 1 10rem;min-height:44px;border-radius:999px;border:1px solid ${border};color:${ink};text-decoration:none;font-weight:600;font-size:0.88rem;padding:0.65rem 1rem;display:inline-flex;align-items:center;justify-content:center;gap:0.4rem;"
            >
              <span>Diskusi di GitHub</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6"/></svg>
            </a>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
            <button
              type="button"
              data-modal-edit
              style="min-height:44px;border:0;background:transparent;color:${accent};font-weight:600;font-size:0.88rem;padding:0 0.25rem;cursor:pointer;text-decoration:underline;text-underline-offset:4px;"
            >Kembali &amp; ubah data</button>
            <a
              href="${LINKS.prototype}"
              target="_blank"
              rel="noopener noreferrer"
              style="min-height:44px;display:inline-flex;align-items:center;font-size:0.88rem;font-weight:600;color:${ink};text-decoration:underline;text-underline-offset:4px;"
            >Buka Prototipe Live</a>
          </div>
        </div>
      </div>
    </div>
  `

  document.body.appendChild(wrapper)

  const backdrop = wrapper.querySelector<HTMLElement>('[data-modal-backdrop]')!
  const dialog = wrapper.querySelector<HTMLElement>('[data-modal-dialog]')!
  const closeBtn = wrapper.querySelector<HTMLButtonElement>('[data-modal-close]')!
  const titleEl = wrapper.querySelector<HTMLElement>('#mustaka-modal-title')!
  const subtitleEl = wrapper.querySelector<HTMLElement>('[data-modal-subtitle]')!
  const form = wrapper.querySelector<HTMLFormElement>('[data-modal-form]')!
  const orgNameInput = wrapper.querySelector<HTMLInputElement>('#mustaka-org-name')!
  const emailInput = wrapper.querySelector<HTMLInputElement>('#mustaka-email')!
  const submitBtn = wrapper.querySelector<HTMLButtonElement>('[data-modal-submit]')!
  const errorEl = wrapper.querySelector<HTMLElement>('[data-modal-error]')!
  const successEl = wrapper.querySelector<HTMLElement>('[data-modal-success]')!
  const summaryEl = wrapper.querySelector<HTMLElement>('[data-modal-summary]')!
  const mailtoLink = wrapper.querySelector<HTMLAnchorElement>('[data-modal-mailto]')!
  const copyBtn = wrapper.querySelector<HTMLButtonElement>('[data-modal-copy]')!
  const ghIssueLink = wrapper.querySelector<HTMLAnchorElement>('[data-modal-github-issue]')!
  const editBtn = wrapper.querySelector<HTMLButtonElement>('[data-modal-edit]')!

  let currentIntent: DemoModalIntent = 'demo'
  let lastTrigger: HTMLElement | null = null

  const setBackgroundInert = (inert: boolean) => {
    const appRoot = document.getElementById('app') ?? document.getElementById('theme2-app')
    if (appRoot) appRoot.inert = inert
  }

  const clearValidationState = () => {
    orgNameInput.removeAttribute('aria-invalid')
    orgNameInput.removeAttribute('aria-describedby')
    orgNameInput.style.borderColor = border
    emailInput.removeAttribute('aria-invalid')
    emailInput.removeAttribute('aria-describedby')
    emailInput.style.borderColor = border
  }

  const getFocusableElements = (): HTMLElement[] =>
    Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), select:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.closest('[hidden]') && el.offsetParent !== null)

  const close = () => {
    wrapper.hidden = true
    document.body.style.overflow = ''
    setBackgroundInert(false)
    lastTrigger?.focus()
  }

  const open = (intent: DemoModalIntent = 'demo') => {
    currentIntent = intent
    lastTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const copy = INTENT_COPY[intent]
    titleEl.textContent = copy.title
    subtitleEl.textContent = copy.subtitle
    submitBtn.textContent = copy.submitLabel
    errorEl.hidden = true
    errorEl.textContent = ''
    clearValidationState()
    form.hidden = false
    successEl.hidden = true
    wrapper.hidden = false
    document.body.style.overflow = 'hidden'
    setBackgroundInert(true)
    window.setTimeout(() => {
      orgNameInput.focus()
    }, 10)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (wrapper.hidden) return
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key === 'Tab') {
      const focusables = getFocusableElements()
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement as HTMLElement | null
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  const onBackdropClick = (event: MouseEvent) => {
    if (event.target === backdrop) {
      close()
    }
  }

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    clearValidationState()
    const data = new FormData(form)
    const orgType = String(data.get('orgType') ?? '').trim()
    const orgName = String(data.get('orgName') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const notes = String(data.get('notes') ?? '').trim()

    if (!orgName) {
      errorEl.textContent = 'Isi nama lembaga terlebih dahulu agar ringkasan bisa disiapkan.'
      errorEl.hidden = false
      orgNameInput.setAttribute('aria-invalid', 'true')
      orgNameInput.setAttribute('aria-describedby', 'mustaka-modal-error')
      orgNameInput.style.borderColor = errorColor
      orgNameInput.focus()
      return
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = 'Masukkan alamat email yang valid (contoh: admin@lembaga.sch.id).'
      errorEl.hidden = false
      emailInput.setAttribute('aria-invalid', 'true')
      emailInput.setAttribute('aria-describedby', 'mustaka-modal-error')
      emailInput.style.borderColor = errorColor
      emailInput.focus()
      return
    }

    const summaryText = [
      `Jalur: ${INTENT_COPY[currentIntent].title}`,
      `Jenis Lembaga: ${orgType}`,
      `Nama Lembaga: ${orgName}`,
      `Email: ${email}`,
      notes ? `Catatan: ${notes}` : 'Catatan: (kosong)'
    ].join('\n')

    const publicSummaryText = [
      `Jalur: ${INTENT_COPY[currentIntent].title}`,
      `Jenis Lembaga: ${orgType}`,
      `Nama Lembaga: ${orgName}`,
      notes ? `Catatan: ${notes}` : 'Catatan: (kosong)'
    ].join('\n')

    summaryEl.textContent = summaryText
    const subject = encodeURIComponent(`[Mustaka] ${INTENT_COPY[currentIntent].title} - ${orgName}`)
    mailtoLink.href = `mailto:halo@mustaka.id?subject=${subject}&body=${encodeURIComponent(summaryText)}`
    ghIssueLink.href = `${LINKS.github}/issues/new?title=${subject}&body=${encodeURIComponent(publicSummaryText)}`

    errorEl.hidden = true
    form.hidden = true
    successEl.hidden = false
    copyBtn.textContent = 'Salin Ringkasan'
    mailtoLink.focus()
  }

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryEl.textContent ?? '')
      copyBtn.textContent = 'Tersalin ke Clipboard'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(summaryEl)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      copyBtn.textContent = 'Teks diseleksi, tekan Ctrl+C'
    }
  }

  const onEdit = () => {
    successEl.hidden = true
    form.hidden = false
    orgNameInput.focus()
  }

  closeBtn.addEventListener('click', close)
  backdrop.addEventListener('click', onBackdropClick)
  document.addEventListener('keydown', onKeyDown)
  form.addEventListener('submit', onSubmit)
  copyBtn.addEventListener('click', onCopy)
  editBtn.addEventListener('click', onEdit)

  return {
    open,
    close,
    destroy: () => {
      setBackgroundInert(false)
      closeBtn.removeEventListener('click', close)
      backdrop.removeEventListener('click', onBackdropClick)
      document.removeEventListener('keydown', onKeyDown)
      form.removeEventListener('submit', onSubmit)
      copyBtn.removeEventListener('click', onCopy)
      editBtn.removeEventListener('click', onEdit)
      wrapper.remove()
    }
  }
}
