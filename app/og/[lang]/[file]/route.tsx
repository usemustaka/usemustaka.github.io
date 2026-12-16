import { getIconData, iconToSVG } from '@iconify/utils';
import type { IconifyJSON } from '@iconify/types';
import solar from '@iconify-json/solar/icons.json';
import { ImageResponse } from 'next/og';
import { L, type Lang } from '@/lib/i18n';
import { PAGES } from '@/lib/meta';
import { MODULES, type Tone } from '@/lib/site';

// The share image of every page, one PNG per language, drawn at build time: /og/<lang>/<page>.png (lib/meta.ts).
// Satori draws it: flexbox only, and fonts as TTF, fetched from Google Fonts like next/font does at build time.

export const dynamicParams = false;
export const generateStaticParams = () =>
  (['id', 'en'] as const).flatMap((lang) => Object.keys(PAGES).map((page) => ({ lang, file: `${page}.png` })));

// globals.css [data-tone]
const TONES: Record<Tone, string> = {
  blue: '#2563eb', violet: '#7c3aed', amber: '#f59e0b', green: '#16a34a', pink: '#db2777',
  indigo: '#4f46e5', orange: '#ea580c', teal: '#0d9488', slate: '#64748b',
};
const INK = '#0b0c0e';
const MUTED = '#5f6269';
const LINE = '#e5e6e9';

const rgba = (hex: string, a: number) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')}, ${a})`;

/** a Solar icon as an <img> source, drawn in one colour (data URIs cannot inherit currentColor) */
function iconSrc(name: string, color: string) {
  const data = getIconData(solar as IconifyJSON, name.replace('solar:', ''));
  if (!data) throw new Error(`Unknown icon: ${name}`);
  const { attributes, body } = iconToSVG(data, { height: 64 });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="${attributes.viewBox}">${body.replaceAll('currentColor', color)}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

async function googleFont(family: string, weight: number) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family.replaceAll(' ', '+')}:wght@${weight}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
  if (!url) throw new Error(`No TTF for ${family} ${weight}`);
  return (await fetch(url)).arrayBuffer();
}

// fetched once for all the images of the build
let fonts: Promise<{ name: string; data: ArrayBuffer; weight: 400 | 600; style: 'normal' }[]> | undefined;
const loadFonts = () => (fonts ??= Promise.all([
  googleFont('Bricolage Grotesque', 600).then((data) => ({ name: 'Bricolage', data, weight: 600 as const, style: 'normal' as const })),
  googleFont('Figtree', 400).then((data) => ({ name: 'Figtree', data, weight: 400 as const, style: 'normal' as const })),
  googleFont('Figtree', 600).then((data) => ({ name: 'Figtree', data, weight: 600 as const, style: 'normal' as const })),
]));

// the module tiles scattered on the right, as on the footer board: spot and tilt
const SPOTS = [
  { x: 40, y: 40, r: -8 }, { x: 190, y: 10, r: 6 }, { x: 330, y: 60, r: -4 },
  { x: 0, y: 200, r: 5 }, { x: 150, y: 175, r: -10 }, { x: 300, y: 215, r: 8 },
  { x: 60, y: 365, r: 9 }, { x: 215, y: 340, r: -5 }, { x: 350, y: 380, r: -9 },
];

export async function GET(_req: Request, { params }: { params: Promise<{ lang: string; file: string }> }) {
  const { lang: l, file } = await params;
  const lang = l as Lang;
  const copy = PAGES[file.replace(/\.png$/, '')];
  const headline = L(lang, copy.headline.id, copy.headline.en);
  const label = L(lang, copy.label.id, copy.label.en);
  const description = L(lang, copy.description.id, copy.description.en);

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', position: 'relative', background: '#f4f5f7', fontFamily: 'Figtree', color: INK }}>
        {/* the hero's green corner light (Satori draws no repeating dot pattern, so the paper stays plain) */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', backgroundImage: `radial-gradient(circle at 88% 8%, ${rgba('#4ade80', 0.3)} 0%, ${rgba('#4ade80', 0)} 42%)` }} />

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 720, padding: '64px 0 60px 72px', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width="62" height="34" viewBox="0 0 364.51 202.79" fill={INK}>
              <path d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z" />
              <path d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z" />
              <path d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z" />
            </svg>
            <span style={{ fontFamily: 'Bricolage', fontWeight: 600, fontSize: 36 }}>Mustaka</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ display: 'flex', alignSelf: 'flex-start', alignItems: 'center', gap: 10, padding: '8px 18px', border: `1px solid ${LINE}`, borderRadius: 999, background: '#ffffff', fontSize: 22, fontWeight: 600 }}>
              <div style={{ display: 'flex', width: 10, height: 10, borderRadius: 999, background: '#16a34a' }} />
              {label}
            </div>
            <div style={{ display: 'flex', fontFamily: 'Bricolage', fontWeight: 600, fontSize: headline.length > 40 ? 58 : 72, lineHeight: 1.04, letterSpacing: '-0.025em' }}>
              {headline}
            </div>
            <div style={{ display: 'flex', fontSize: 25, lineHeight: 1.4, color: MUTED, lineClamp: 3 }}>{description}</div>
          </div>

          <span style={{ display: 'flex', fontSize: 22, fontWeight: 600, color: MUTED }}>mustaka.id</span>
        </div>

        <div style={{ display: 'flex', position: 'relative', flex: 1, margin: '50px 20px 0 0' }}>
          {MODULES.map((m, i) => (
            <div key={m.slug} style={{ position: 'absolute', left: SPOTS[i].x, top: SPOTS[i].y, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 112, height: 112, borderRadius: 28, border: `1px solid ${LINE}`, background: '#ffffff', boxShadow: `0 24px 32px -18px ${rgba(INK, 0.35)}`, transform: `rotate(${SPOTS[i].r}deg)` }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 78, height: 78, borderRadius: 22, background: rgba(TONES[m.tone], 0.13) }}>
                <img src={iconSrc(m.icon, TONES[m.tone])} width={46} height={46} alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await loadFonts() },
  );
}
