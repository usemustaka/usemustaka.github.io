import { Page, pageMeta, SUBPAGES } from '@/components/pages';

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SUBPAGES.map((page) => ({ page }));
export const generateMetadata = async ({ params }: Props) => pageMeta('en', (await params).page);

export default async function SubPage({ params }: Props) {
  return <Page lang="en" page={(await params).page} />;
}
