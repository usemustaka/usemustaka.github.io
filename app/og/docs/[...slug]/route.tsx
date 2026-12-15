import { source } from '@/lib/docs/source';
import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { appName, getPageImageUrl } from '@/lib/docs/shared';
import { i18n } from '@/lib/docs/i18n';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const parts = slug.slice(0, -1);
  const lang = (i18n.languages as readonly string[]).includes(parts[0]) ? parts.shift() : i18n.defaultLanguage;
  const page = source.getPage(parts, lang);
  if (!page) notFound();

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: appName,
  });
}

export function generateStaticParams() {
  return i18n.languages.flatMap((lang) =>
    source.getPages(lang).map((page) => ({ slug: getPageImageUrl(page).segments })),
  );
}
