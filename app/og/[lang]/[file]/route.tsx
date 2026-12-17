import { getIconData, iconToSVG } from '@iconify/utils';
import type { IconifyJSON } from '@iconify/types';
import solar from '@iconify-json/solar/icons.json';
import { ImageResponse } from 'next/og';
import { L, type Lang } from '@/lib/i18n';
import { PAGES } from '@/lib/meta';

// The share image of every page, one PNG per language, drawn at build time: /og/<lang>/<page>.png (lib/meta.ts).
// Satori draws it: flexbox only, and fonts as TTF, fetched from Google Fonts like next/font does at build time.

export const dynamicParams = false;
export const generateStaticParams = () =>
  (['id', 'en'] as const).flatMap((lang) => Object.keys(PAGES).map((page) => ({ lang, file: `${page}.png` })));

// the logo's two colours (globals.css) and the greys of the app's dark screen
const INK = '#0b0c0e';
const PAPER = '#eef0f3';
const SOFT = '#9a9da4';
const APP = '#16171a';
const APP_LINE = '#26282d';
const BAR = '#24262b';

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

export async function GET(_req: Request, { params }: { params: Promise<{ lang: string; file: string }> }) {
  const { lang: l, file } = await params;
  const lang = l as Lang;
  const copy = PAGES[file.replace(/\.png$/, '')];
  const headline = L(lang, copy.headline.id, copy.headline.en);
  const label = L(lang, copy.label.id, copy.label.en);
  const description = L(lang, copy.description.id, copy.description.en);

  // the panel's own line, short like the sign-in page's; the page's words stay on the left
  const tagline = L(lang, 'Data, workflow, dan tugas dalam satu aplikasi.', 'Data, workflows, and tasks in one app.');
  // skeleton rows of the app's list and table, in pixels
  const side = [150, 120, 160, 110, 140, 125];
  const rows = [0, 1, 2, 3, 4, 5, 6];

  // Laid out like the sign-in page of Mustaka Cloud: the page's own words on the dark left, and on the right a light
  // panel with the product's line and its dark app screen running off the corner.
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: INK, fontFamily: 'Figtree', color: PAPER }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 560, padding: '52px 40px 50px 64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 52, height: 52, borderRadius: 14, background: PAPER }}>
              <svg width="34" height="19" viewBox="0 0 364.51 202.79" fill={INK}>
              <path d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z" />
              <path d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z" />
              <path d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z" />
            </svg>
            </div>
            <span style={{ fontFamily: 'Bricolage', fontWeight: 600, fontSize: 34 }}>Mustaka</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 22, fontWeight: 600, color: SOFT }}>
              <div style={{ display: 'flex', width: 10, height: 10, borderRadius: 999, background: '#34d399' }} />
              {label}
            </div>
            <div style={{ display: 'flex', fontFamily: 'Bricolage', fontWeight: 600, fontSize: headline.length > 40 ? 50 : 62, lineHeight: 1.05, letterSpacing: '-0.025em' }}>
              {headline}
            </div>
            <div style={{ display: 'flex', fontSize: 22, lineHeight: 1.4, color: SOFT, lineClamp: 3 }}>{description}</div>
          </div>

          <span style={{ display: 'flex', fontSize: 21, fontWeight: 600, color: SOFT }}>mustaka.id</span>
        </div>

        <div style={{ display: 'flex', position: 'relative', flex: 1, margin: '24px 24px 24px 0', borderRadius: 32, background: PAPER, overflow: 'hidden' }}>
          <div style={{ display: 'flex', position: 'absolute', left: 56, top: 56, width: 520, fontFamily: 'Bricolage', fontWeight: 600, fontSize: 40, lineHeight: 1.12, letterSpacing: '-0.02em', color: INK }}>
            {tagline}
          </div>

          {/* the app's screen, cut by the panel's corner */}
          <div style={{ display: 'flex', flexDirection: 'column', position: 'absolute', left: 64, top: 238, width: 620, height: 420, borderRadius: 20, background: APP, border: `1px solid ${APP_LINE}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 44, padding: '0 18px', borderBottom: `1px solid ${APP_LINE}`, fontSize: 17, fontWeight: 600 }}>
              <img src={iconSrc('solar:widget-5-linear', SOFT)} width={18} height={18} alt="" />
              Mustaka
            </div>
            <div style={{ display: 'flex', flex: 1 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: 60, paddingTop: 12, borderRight: `1px solid ${APP_LINE}` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 38, height: 38, borderRadius: 10, background: PAPER }}>
                  <svg width="24" height="14" viewBox="0 0 364.51 202.79" fill={INK}>
              <path d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z" />
              <path d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z" />
              <path d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z" />
            </svg>
                </div>
                {['solar:database-linear', 'solar:routing-2-linear', 'solar:checklist-minimalistic-linear', 'solar:chart-square-linear'].map((icon, i) => (
                  <div key={icon} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 38, height: 38, borderRadius: 10, background: i === 0 ? BAR : 'transparent' }}>
                    <img src={iconSrc(icon, i === 0 ? PAPER : SOFT)} width={20} height={20} alt="" />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: 200, padding: '14px 14px', borderRight: `1px solid ${APP_LINE}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 16, fontWeight: 600 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 8, background: BAR, fontSize: 11 }}>MU</div>
                  Mustaka
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 34, padding: '0 10px', borderRadius: 9, border: `1px solid ${APP_LINE}`, fontSize: 15, color: SOFT }}>
                  <img src={iconSrc('solar:add-circle-linear', '#34d399')} width={16} height={16} alt="" />
                  {L(lang, 'Buat', 'Create')}
                </div>
                {side.map((w, i) => <div key={i} style={{ display: 'flex', width: w, height: 12, borderRadius: 999, background: BAR }} />)}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1, padding: '18px 18px' }}>
                <div style={{ display: 'flex', width: 110, height: 14, borderRadius: 999, background: BAR }} />
                {rows.map((r) => (
                  <div key={r} style={{ display: 'flex', gap: 14 }}>
                    <div style={{ display: 'flex', width: 140, height: 16, borderRadius: 999, background: BAR }} />
                    <div style={{ display: 'flex', width: 90, height: 16, borderRadius: 999, background: BAR }} />
                    <div style={{ display: 'flex', width: 70, height: 16, borderRadius: 999, background: r === 1 ? 'rgba(52, 211, 153, 0.35)' : BAR }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await loadFonts() },
  );
}
