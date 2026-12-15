import { getIconData, iconToSVG, replaceIDs } from '@iconify/utils';
import type { IconifyJSON } from '@iconify/types';
import logos from '@iconify-json/logos/icons.json';
import solar from '@iconify-json/solar/icons.json';

// Every icon is drawn at build time from the Iconify sets: Solar for interface icons, logos for brands.
// Server component only: importing it from a client component would ship both icon sets to the browser.
const SETS: Record<string, IconifyJSON> = { solar: solar as IconifyJSON, logos: logos as IconifyJSON };

export type IconName = `solar:${string}` | `logos:${string}`;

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
      data-logo={prefix === 'logos' || undefined}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: replaceIDs(body) }}
    />
  );
}
