import { getIconData, iconToSVG, replaceIDs } from '@iconify/utils';
import type { IconifyJSON } from '@iconify/types';
import logos from '@iconify-json/logos/icons.json';
import solar from '@iconify-json/solar/icons.json';

// Every icon is drawn at build time from the Iconify sets: Solar for interface icons, logos for brands.
// Server component only: importing it from a client component would ship both icon sets to the browser.
// brand: logos the logos set lacks, drawn here in the owners' colours.
const DOC = 'M12 4h17l11 11v26a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z';
const FOLD = 'M29 4l11 11h-8a3 3 0 0 1-3-3z';
const brand: IconifyJSON = {
  prefix: 'brand',
  width: 48,
  height: 48,
  icons: {
    'google-docs': {
      body: `<path fill="#4285F4" d="${DOC}"/><path fill="#A1C2FA" d="${FOLD}"/><path fill="#fff" d="M16 22h17v2.5H16zm0 5.5h17V30H16zm0 5.5h12v2.5H16z"/>`,
    },
    'google-sheets': {
      body: `<path fill="#0F9D58" d="${DOC}"/><path fill="#87CEAC" d="${FOLD}"/><path fill="#fff" d="M15 21h19v15H15zm2.5 2.5v3.5h5.5v-3.5zm8 0v3.5h6v-3.5zm-8 6v4h5.5v-4zm8 0v4h6v-4z" fill-rule="evenodd"/>`,
    },
  },
};

const SETS: Record<string, IconifyJSON> = { solar: solar as IconifyJSON, logos: logos as IconifyJSON, brand };

export type IconName = `solar:${string}` | `logos:${string}` | `brand:${string}`;

type Props = { name: IconName; size?: number; className?: string; label?: string };

export function Icon({ name, size = 24, className, label }: Props) {
  const [prefix, id] = name.split(':');
  const data = getIconData(SETS[prefix], id);
  if (!data) throw new Error(`Unknown icon: ${name}`); // fails the build instead of shipping a blank
  const { attributes, body } = iconToSVG(data, { height: size });
  return (
    <svg
      {...attributes}
      className={className}
      data-logo={prefix !== 'solar' || undefined}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: replaceIDs(body) }}
    />
  );
}
