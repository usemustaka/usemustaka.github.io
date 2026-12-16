import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/notebook/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { Card } from 'fumadocs-ui/components/card';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import type { ComponentProps } from 'react';
import { getMDXComponents } from '@/components/docs/mdx';
import { source } from '@/lib/docs/source';
import { getPageImageUrl, markdownUrl, sourceUrl } from '@/lib/docs/shared';
import { localizeHref, type Locale } from '@/lib/docs/i18n';

/** `/docs` itself has no page: the first tab is the start page */
function findPage(lang: Locale, slug: string[] | undefined) {
  if (!slug?.length) redirect(localizeHref('/docs/getting-started/', lang));
  const page = source.getPage(slug, lang);
  if (!page) notFound();
  return page;
}

export async function DocsPageView({ lang, slug }: { lang: Locale; slug?: string[] }) {
  const page = findPage(lang, slug);
  const { body: MDX, toc } = await page.data.load();
  const RelativeLink = createRelativeLink(source, page);
  // pages link with `/docs/...`; an English page keeps its readers in English
  const Link = (props: ComponentProps<'a'>) => <RelativeLink {...props} href={props.href && localizeHref(props.href, lang)} />;
  const markdown = markdownUrl(page);

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdown} />
        <ViewOptionsPopover markdownUrl={markdown} githubUrl={sourceUrl(page)} />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: Link,
            Card: (props: ComponentProps<typeof Card>) => <Card {...props} href={props.href && localizeHref(props.href, lang)} />,
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

/** every page of one language, `/docs` itself included */
export function docsParams(lang: Locale) {
  return [{ slug: [] as string[] }, ...source.getPages(lang).filter((p) => p.slugs.length).map((p) => ({ slug: p.slugs }))];
}

export function docsPageMetadata(lang: Locale, slug: string[] | undefined): Metadata {
  // the same page in each language: /docs/... in Indonesian, /en/docs/... in English (trailing slash: the export's form)
  const path = ['/docs', ...(slug ?? [])].join('/') + '/';
  const alternates = {
    canonical: localizeHref(path, lang),
    languages: { id: path, en: localizeHref(path, 'en'), 'x-default': path },
  };
  if (!slug?.length) return { alternates };
  const page = findPage(lang, slug);
  const image = getPageImageUrl(page).url;
  return {
    title: page.data.title,
    description: page.data.description,
    alternates,
    openGraph: { type: 'article', siteName: 'Mustaka', url: alternates.canonical, images: image },
    twitter: { card: 'summary_large_image', images: image },
  };
}
