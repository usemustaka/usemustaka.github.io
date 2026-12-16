import { DocsPageView, docsPageMetadata, docsParams } from '@/components/docs/DocsPageView';

export default async function Page({ params }: PageProps<'/en/docs/[[...slug]]'>) {
  const { slug } = await params;
  return <DocsPageView lang="en" slug={slug} />;
}

export const dynamicParams = false;
export const generateStaticParams = () => docsParams('en');

export async function generateMetadata({ params }: PageProps<'/en/docs/[[...slug]]'>) {
  return docsPageMetadata('en', (await params).slug);
}
