import { gsap, type MotionSystem } from '../../src/shared/motion'

export function renderNavOvalSvg(): string {
  return `
    <svg class="nav-oval-ring" viewBox="0 0 120 44" fill="none" aria-hidden="true">
      <ellipse
        cx="60"
        cy="22"
        rx="54"
        ry="16"
        stroke="#CA8A04"
        stroke-width="1.35"
        stroke-dasharray="4 2"
      />
    </svg>`
}

export function renderHeroArrowSvg(): string {
  return `
    <svg class="mb-4 h-11 w-11 text-[var(--accent-text)]" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path
        data-ribbon-draw="hero-arrow"
        d="M11 8C16 19 25 32 39 43"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <path
        data-ribbon-draw="hero-arrow-head"
        d="M23 43L40 44L38 27"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>`
}

export function renderHeroUnderlineSvg(): string {
  return `
    <svg class="hero-sketch-underline" viewBox="0 0 180 16" fill="none" aria-hidden="true">
      <path
        data-ribbon-draw="hero-underline"
        d="M4 11C42 4 112 3 176 9"
        stroke="#14133B"
        stroke-width="2.4"
        stroke-linecap="round"
      />
    </svg>`
}

export function renderHeroRibbonsSvg(): string {
  return `
    <svg
      class="hero-ribbon-canvas"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mr-grad-top" x1="360" y1="0" x2="960" y2="470" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#6D6AE8" stop-opacity="0.32" />
          <stop offset="22%" stop-color="#2E7BFF" />
          <stop offset="62%" stop-color="#D97757" />
          <stop offset="100%" stop-color="#F97316" />
        </linearGradient>

        <linearGradient id="mr-grad-wave" x1="710" y1="860" x2="1460" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A3E635" />
          <stop offset="48%" stop-color="#76E4B0" />
          <stop offset="82%" stop-color="#38BDF8" />
          <stop offset="100%" stop-color="#2563EB" />
        </linearGradient>

        <linearGradient id="mr-grad-corner" x1="-20" y1="680" x2="340" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FACC15" />
          <stop offset="100%" stop-color="#F97316" />
        </linearGradient>
      </defs>

      <!-- Background sketchy spiral coil -->
      <g data-ribbon-scroll="back">
        <g data-ribbon-layer="back" opacity="0.22">
          <path
            data-ribbon-draw="hero-coil"
            d="M440 618C468 584 522 612 505 662C488 712 432 730 416 694C400 658 456 606 520 640C562 662 544 748 486 764C446 775 432 710 478 672C530 629 595 696 558 776C532 830 476 802 512 732"
            stroke="#6D6AE8"
            stroke-width="2"
            stroke-linecap="round"
          />
        </g>
      </g>

      <!-- Midground top serpentine curve + tangerine dot -->
      <g data-ribbon-scroll="mid">
        <g data-ribbon-layer="mid">
          <path
            data-ribbon-draw="hero-top-curve"
            d="M402 -20C424 68 386 154 440 168C502 184 550 86 626 118C708 152 674 276 768 302C840 322 908 262 938 342C952 380 936 420 924 446"
            stroke="url(#mr-grad-top)"
            stroke-width="28"
            stroke-linecap="round"
          />
          <circle
            data-ribbon-dot
            cx="916"
            cy="498"
            r="15"
            fill="#F97316"
          />
        </g>
      </g>

      <!-- Bottom-left warm saffron-to-tangerine wave & right M-wave -->
      <g data-ribbon-scroll="front">
        <g data-ribbon-layer="front">
          <path
            data-ribbon-draw="hero-left-wave"
            d="M-36 742C12 694 98 676 116 744C134 812 108 872 156 878C204 884 226 780 282 798C334 814 314 892 316 936"
            stroke="url(#mr-grad-corner)"
            stroke-width="32"
            stroke-linecap="round"
          />

          <!-- Signature oversized M-wave sweeping right side -->
          <path
            data-ribbon-draw="hero-main-wave"
            d="M788 946C742 820 704 656 802 586C902 514 962 720 1022 652C1076 592 940 432 1038 388C1130 348 1178 518 1228 482C1278 446 1110 248 1222 214C1334 180 1378 394 1482 544"
            stroke="url(#mr-grad-wave)"
            stroke-width="46"
            stroke-linecap="round"
          />
        </g>
      </g>
    </svg>`
}

export function renderDeployConnectorSvg(): string {
  return `
    <svg class="deploy-connector-svg" viewBox="0 0 1120 56" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mr-deploy-link" x1="120" y1="0" x2="1000" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FACC15" />
          <stop offset="50%" stop-color="#4ADE80" />
          <stop offset="100%" stop-color="#2E7BFF" />
        </linearGradient>
      </defs>
      <path
        data-ribbon-draw="deploy-left"
        d="M560 4C560 28 280 18 280 52"
        stroke="url(#mr-deploy-link)"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        data-ribbon-draw="deploy-right"
        d="M560 4C560 28 840 18 840 52"
        stroke="url(#mr-deploy-link)"
        stroke-width="4"
        stroke-linecap="round"
      />
    </svg>`
}

export function renderCtaRibbonSvg(): string {
  return `
    <svg
      class="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 420"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mr-cta-grad" x1="0" y1="360" x2="1200" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FACC15" stop-opacity="0.72" />
          <stop offset="52%" stop-color="#A3E635" stop-opacity="0.78" />
          <stop offset="100%" stop-color="#2E7BFF" stop-opacity="0.82" />
        </linearGradient>
      </defs>
      <path
        data-ribbon-draw="cta-sweep"
        d="M-40 340C160 220 280 390 460 290C640 190 770 360 950 220C1060 134 1140 72 1245 44"
        stroke="url(#mr-cta-grad)"
        stroke-width="24"
        stroke-linecap="round"
        opacity="0.45"
      />
    </svg>`
}

function preparePathLengths(root: ParentNode): SVGGeometryElement[] {
  const paths = Array.from(root.querySelectorAll<SVGGeometryElement>('[data-ribbon-draw]'))
  for (const path of paths) {
    const len = path.getTotalLength()
    path.style.strokeDasharray = `${len}`
    path.style.strokeDashoffset = `${len}`
  }
  return paths
}

export function bindRibbonChoreography(root: HTMLElement, motion: MotionSystem): () => void {
  const heroPaths = preparePathLengths(root)
  const heroDot = root.querySelector<SVGCircleElement>('[data-ribbon-dot]')
  const progressBar = root.querySelector<HTMLElement>('[data-scroll-progress]')
  const cleanups: (() => void)[] = []

  const revealStatic = () => {
    for (const p of heroPaths) {
      p.style.strokeDashoffset = '0'
    }
    if (heroDot) gsap.set(heroDot, { scale: 1, opacity: 1 })
    root.querySelectorAll<HTMLElement>('[data-hero-reveal]').forEach((el) => {
      gsap.set(el, { clearProps: 'transform,opacity,clipPath' })
    })
  }

  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    if (motion.isPaused()) {
      revealStatic()
      return
    }

    // 1. Hero opening choreography: ribbons draw smoothly, then headline & CTAs unmask
    const heroPathsOnly = root.querySelectorAll<SVGGeometryElement>(
      '[data-ribbon-draw^="hero-"]'
    )
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

    intro
      .to(heroPathsOnly, {
        strokeDashoffset: 0,
        duration: 1.25,
        stagger: 0.1,
        ease: 'power2.inOut'
      })

    if (heroDot) {
      intro.fromTo(
        heroDot,
        { scale: 0, opacity: 0, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2.2)' },
        0.55
      )
    }

    intro.from(
      root.querySelectorAll('[data-hero-reveal]'),
      {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        clearProps: 'transform,opacity'
      },
      0.18
    )

    // 2. Scroll progress top hairline ribbon
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25
        }
      })
    }

    // 3. Scroll-scrubbed parallax separation on outer wrapper groups (never conflicts with pointer layers)
    const heroStage = root.querySelector<HTMLElement>('.hero-stage')
    const frontScroll = root.querySelector<SVGGElement>('[data-ribbon-scroll="front"]')
    const midScroll = root.querySelector<SVGGElement>('[data-ribbon-scroll="mid"]')
    const backScroll = root.querySelector<SVGGElement>('[data-ribbon-scroll="back"]')
    const frontLayer = root.querySelector<SVGGElement>('[data-ribbon-layer="front"]')
    const midLayer = root.querySelector<SVGGElement>('[data-ribbon-layer="mid"]')
    const backLayer = root.querySelector<SVGGElement>('[data-ribbon-layer="back"]')

    if (heroStage && frontScroll && midScroll && backScroll) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: heroStage,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8
          }
        })
        .to(frontScroll, { y: -76, x: 26, ease: 'none' }, 0)
        .to(midScroll, { y: -42, x: -18, ease: 'none' }, 0)
        .to(backScroll, { y: -22, rotation: -4, transformOrigin: 'center center', ease: 'none' }, 0)
    }

    // 4. Deploy connector & CTA ribbon draw-on-scroll
    const deploySvg = root.querySelector<SVGSVGElement>('.deploy-connector-svg')
    if (deploySvg) {
      const deployPaths = deploySvg.querySelectorAll<SVGGeometryElement>('[data-ribbon-draw]')
      gsap.to(deployPaths, {
        strokeDashoffset: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: deploySvg,
          start: 'top 86%',
          once: true
        }
      })
    }

    const ctaSweep = root.querySelector<SVGGeometryElement>('[data-ribbon-draw="cta-sweep"]')
    if (ctaSweep) {
      gsap.to(ctaSweep, {
        strokeDashoffset: 0,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ctaSweep.closest('section') ?? ctaSweep,
          start: 'top 84%',
          once: true
        }
      })
    }

    // 5. Fine-pointer interactive parallax across hero ribbon depth layers
    if (window.matchMedia('(pointer: fine)').matches && heroStage && frontLayer && midLayer && backLayer) {
      const fx = gsap.quickTo(frontLayer, 'x', { duration: 0.65, ease: 'power2.out' })
      const fy = gsap.quickTo(frontLayer, 'y', { duration: 0.65, ease: 'power2.out' })
      const mx = gsap.quickTo(midLayer, 'x', { duration: 0.75, ease: 'power2.out' })
      const my = gsap.quickTo(midLayer, 'y', { duration: 0.75, ease: 'power2.out' })
      const bx = gsap.quickTo(backLayer, 'x', { duration: 0.9, ease: 'power2.out' })

      const onPointerMove = (event: PointerEvent) => {
        if (motion.isPaused()) return
        const rect = heroStage.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const nx = (event.clientX - rect.left) / rect.width - 0.5
        const ny = (event.clientY - rect.top) / rect.height - 0.5
        fx(nx * 24)
        fy(ny * 18)
        mx(nx * -18)
        my(ny * -12)
        bx(nx * 10)
      }

      const onPointerLeave = () => {
        fx(0)
        fy(0)
        mx(0)
        my(0)
        bx(0)
      }

      heroStage.addEventListener('pointermove', onPointerMove, { passive: true })
      heroStage.addEventListener('pointerleave', onPointerLeave)
      cleanups.push(() => {
        heroStage.removeEventListener('pointermove', onPointerMove)
        heroStage.removeEventListener('pointerleave', onPointerLeave)
      })
    }

    // GSAP matchMedia automatically reverts all ScrollTriggers and tweens created in its scope.
  })

  if (motion.isPaused() || motion.reducedMotion) {
    revealStatic()
  }

  const unsubPause = motion.onPauseChange((paused) => {
    if (paused) {
      revealStatic()
    }
  })

  return () => {
    unsubPause()
    cleanups.forEach((fn) => fn())
    mm.revert()
  }
}
