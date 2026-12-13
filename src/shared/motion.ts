import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export interface MotionSystem {
  readonly reducedMotion: boolean
  isPaused: () => boolean
  setPaused: (paused: boolean) => void
  togglePause: () => boolean
  onPauseChange: (cb: (paused: boolean) => void) => () => void
  getScrollProgress: () => number
  getScrollVelocity: () => number
  observeCanvas: (canvas: HTMLCanvasElement, onVisibleChange: (visible: boolean) => void) => () => void
  bindPauseButton: (button: HTMLButtonElement) => () => void
  scrollTo: (target: string | HTMLElement) => void
  refresh: () => void
  destroy: () => void
}

export function createMotionSystem(): MotionSystem {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  let paused = mediaQuery.matches
  let scrollProgress = 0
  let scrollVelocity = 0
  const listeners = new Set<(isPaused: boolean) => void>()

  let lenis: Lenis | null = null
  let tickerCallback: ((time: number) => void) | null = null

  const updateScrollMetrics = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
  }

  const startLenis = () => {
    if (lenis || paused) return
    lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4
    })
    lenis.on('scroll', (instance: Lenis) => {
      scrollVelocity = instance.velocity ?? 0
      updateScrollMetrics()
      ScrollTrigger.update()
    })
    tickerCallback = (time: number) => {
      lenis?.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)
  }

  const stopLenis = () => {
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback)
      tickerCallback = null
    }
    if (lenis) {
      lenis.destroy()
      lenis = null
    }
    scrollVelocity = 0
  }

  const nativeScrollListener = () => {
    updateScrollMetrics()
  }
  window.addEventListener('scroll', nativeScrollListener, { passive: true })

  if (!paused) {
    startLenis()
  }

  const applyPausedState = (next: boolean) => {
    paused = next
    document.documentElement.dataset.motionPaused = next ? 'true' : 'false'
    if (next) {
      stopLenis()
      gsap.globalTimeline.timeScale(0)
      ScrollTrigger.getAll().forEach((st) => st.disable(true))
    } else {
      gsap.globalTimeline.timeScale(1)
      ScrollTrigger.getAll().forEach((st) => st.enable())
      startLenis()
      ScrollTrigger.refresh()
    }
    listeners.forEach((cb) => cb(paused))
  }

  document.documentElement.dataset.motionPaused = paused ? 'true' : 'false'

  const onMediaChange = (event: MediaQueryListEvent) => {
    applyPausedState(event.matches)
  }
  mediaQuery.addEventListener('change', onMediaChange)

  let resizeTimer: number | undefined
  const onResize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      updateScrollMetrics()
      ScrollTrigger.refresh()
    }, 180)
  }
  window.addEventListener('resize', onResize, { passive: true })

  return {
    get reducedMotion() {
      return mediaQuery.matches
    },
    isPaused: () => paused,
    setPaused: (next: boolean) => applyPausedState(next),
    togglePause: () => {
      applyPausedState(!paused)
      return paused
    },
    onPauseChange: (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    getScrollProgress: () => scrollProgress,
    getScrollVelocity: () => scrollVelocity,
    observeCanvas: (canvas, onVisibleChange) => {
      if (typeof IntersectionObserver === 'undefined') {
        onVisibleChange(true)
        return () => {}
      }
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            onVisibleChange(entry.isIntersecting)
          }
        },
        { rootMargin: '120px 0px' }
      )
      observer.observe(canvas)
      return () => observer.disconnect()
    },
    bindPauseButton: (button) => {
      const sync = (isPaused: boolean) => {
        button.setAttribute('aria-pressed', String(isPaused))
        const label = button.querySelector<HTMLElement>('[data-motion-label]')
        if (label) {
          label.textContent = isPaused ? 'Aktifkan gerak' : 'Jeda gerak'
        } else {
          button.textContent = isPaused ? 'Aktifkan gerak' : 'Jeda gerak'
        }
      }
      sync(paused)
      const onClick = () => {
        applyPausedState(!paused)
      }
      button.addEventListener('click', onClick)
      const unsub = () => {
        button.removeEventListener('click', onClick)
        listeners.delete(sync)
      }
      listeners.add(sync)
      return unsub
    },
    scrollTo: (target) => {
      if (typeof target === 'string') {
        const el = document.querySelector<HTMLElement>(target)
        if (!el) return
        if (lenis && !paused) {
          lenis.scrollTo(el, { offset: -72 })
        } else {
          el.scrollIntoView({ behavior: paused ? 'auto' : 'smooth', block: 'start' })
        }
        return
      }
      if (lenis && !paused) {
        lenis.scrollTo(target, { offset: -72 })
      } else {
        target.scrollIntoView({ behavior: paused ? 'auto' : 'smooth', block: 'start' })
      }
    },
    refresh: () => ScrollTrigger.refresh(),
    destroy: () => {
      stopLenis()
      window.removeEventListener('scroll', nativeScrollListener)
      window.removeEventListener('resize', onResize)
      mediaQuery.removeEventListener('change', onMediaChange)
      listeners.clear()
    }
  }
}

export function bindMagnetic(
  el: HTMLElement,
  motion: MotionSystem,
  strength = 0.24
): () => void {
  if (!window.matchMedia('(pointer: fine)').matches) return () => {}

  const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
  const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })

  const onMove = (event: PointerEvent) => {
    if (motion.isPaused()) return
    const rect = el.getBoundingClientRect()
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength
    xTo(dx)
    yTo(dy)
  }

  const onLeave = () => {
    xTo(0)
    yTo(0)
  }

  el.addEventListener('pointermove', onMove)
  el.addEventListener('pointerleave', onLeave)
  return () => {
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerleave', onLeave)
  }
}

export function bindRovingTabs(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('[role="tablist"]').forEach((tablist) => {
    tablist.addEventListener('keydown', (event: KeyboardEvent) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
      const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
      if (tabs.length === 0) return
      const current = tabs.indexOf(document.activeElement as HTMLButtonElement)
      if (current === -1) return
      event.preventDefault()
      let next = current
      if (event.key === 'ArrowRight') next = (current + 1) % tabs.length
      else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = tabs.length - 1
      tabs[next]?.focus()
      tabs[next]?.click()
    })
  })
}
