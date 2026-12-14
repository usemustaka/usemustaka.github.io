import { Page } from '@/components/Shell';
import { loadPage, SUBPAGES } from '@/lib/page';

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SUBPAGES.map((page) => ({ page }));
export const generateMetadata = async ({ params }: Props) => loadPage('en', (await params).page).metadata;

export default async function SubPage({ params }: Props) {
  return <Page lang="en" name={(await params).page} />;
}
