import type { ReactNode } from 'react';
import { DocsRoot, docsMetadata } from '@/components/docs/DocsRoot';

export const metadata = docsMetadata;

export default function Layout({ children }: { children: ReactNode }) {
  return <DocsRoot lang="en">{children}</DocsRoot>;
}
