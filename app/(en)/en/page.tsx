import { Page } from '@/components/Shell';
import { loadPage } from '@/lib/page';

export const metadata = loadPage('en', 'index').metadata;

export default function Home() {
  return <Page lang="en" name="index" />;
}
