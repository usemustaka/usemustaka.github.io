import type { ReactNode } from 'react';
import { Shell, siteMetadata, viewport } from '@/components/Shell';

export const metadata = siteMetadata;
export { viewport };

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="id">{children}</Shell>;
}
