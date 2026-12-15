import { DocsPageView, docsPageMetadata, docsParams } from '@/components/docs/DocsPageView';

export default async function Page({ params }: PageProps<'/docs/[[...slug]]'>) {
  const { slug } = await params;
  return <DocsPageView lang="id" slug={slug} />;
}

export const dynamicParams = false;
export const generateStaticParams = () => docsParams('id');

export async function generateMetadata({ params }: PageProps<'/docs/[[...slug]]'>) {
  return docsPageMetadata('id', (await params).slug);
}
