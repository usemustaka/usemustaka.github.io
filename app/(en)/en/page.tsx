import { Page, pageMeta } from '@/components/pages';

export const metadata = pageMeta('en', 'index');

export default function Home() {
  return <Page lang="en" page="index" />;
}
