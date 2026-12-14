import { Page } from '@/components/Shell';
import { loadPage } from '@/lib/page';

export const metadata = loadPage('id', 'index').metadata;

export default function Home() {
  return <Page lang="id" name="index" />;
}
