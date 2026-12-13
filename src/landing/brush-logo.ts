import { gsap, type MotionSystem } from '../shared/motion'

const NS = 'http://www.w3.org/2000/svg'
// Arah sapuan kuas: kiri-bawah ke kanan-atas, searah kemiringan tiga bilah logo Mustaka.
const DIR = { x: 0.684, y: -0.729 }
let uid = 0

export interface BrushLogo {
  play: () => void
}

/**
 * Setiap bilah logo diberi mask berisi satu garis tebal yang "dicat" lewat stroke-dashoffset.
 * Filter turbulence membuat ujung sapuan bergerigi seperti bulu kuas, bukan wipe lurus.
 */
export function brushLogo(svg: SVGSVGElement, motion: MotionSystem, { duration = 0.6, stagger = 0.16, delay = 0 } = {}): BrushLogo {
  const id = ++uid
  const vb = svg.viewBox.baseVal
  const paths = Array.from(svg.querySelectorAll('path')).sort((a, b) => a.getBBox().x - b.getBBox().x)

  const defs = document.createElementNS(NS, 'defs')
  defs.innerHTML = `
    <filter id="brush-f-${id}" filterUnits="userSpaceOnUse" x="${vb.x - 80}" y="${vb.y - 80}" width="${vb.width + 160}" height="${vb.height + 160}">
      <feTurbulence type="fractalNoise" baseFrequency="0.02 0.45" numOctaves="2" seed="${id * 7}" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="34" xChannelSelector="R" yChannelSelector="G" />
    </filter>`
  svg.prepend(defs)

  const lines = paths.map((path, i) => {
    const b = path.getBBox()
    const cx = b.x + b.width / 2
    const cy = b.y + b.height / 2
    const half = (Math.abs(b.width * DIR.x) + Math.abs(b.height * DIR.y)) / 2 + 24
    const thickness = Math.abs(b.width * DIR.y) + Math.abs(b.height * DIR.x) + 48

    const mask = document.createElementNS(NS, 'mask')
    mask.id = `brush-m-${id}-${i}`
    mask.setAttribute('maskUnits', 'userSpaceOnUse')
    mask.setAttribute('x', String(vb.x - 80))
    mask.setAttribute('y', String(vb.y - 80))
    mask.setAttribute('width', String(vb.width + 160))
    mask.setAttribute('height', String(vb.height + 160))

    const line = document.createElementNS(NS, 'line')
    line.setAttribute('x1', String(cx - DIR.x * half))
    line.setAttribute('y1', String(cy - DIR.y * half))
    line.setAttribute('x2', String(cx + DIR.x * half))
    line.setAttribute('y2', String(cy + DIR.y * half))
    line.setAttribute('stroke', '#fff')
    line.setAttribute('stroke-width', String(thickness))
    // ponytail: butt cap, bukan round. Dash panjang 0 + round cap tetap menggambar lingkaran besar.
    line.setAttribute('stroke-linecap', 'butt')
    line.setAttribute('filter', `url(#brush-f-${id})`)
    const len = half * 2
    line.setAttribute('stroke-dasharray', String(len))
    line.setAttribute('stroke-dashoffset', String(len))

    mask.append(line)
    defs.append(mask)
    path.setAttribute('mask', `url(#${mask.id})`)
    return { line, len }
  })

  const tl = gsap.timeline({ paused: true, delay })
  lines.forEach(({ line, len }, i) => {
    tl.fromTo(line, { attr: { 'stroke-dashoffset': len } }, { attr: { 'stroke-dashoffset': 0 }, duration, ease: 'power2.inOut' }, i * stagger)
  })

  // Saat gerak dijeda (atau prefers-reduced-motion), logo langsung tampil utuh.
  const finish = () => tl.progress(1).pause()
  motion.onPauseChange((paused) => paused && finish())

  return {
    play: () => (motion.isPaused() ? finish() : tl.restart(true))
  }
}
