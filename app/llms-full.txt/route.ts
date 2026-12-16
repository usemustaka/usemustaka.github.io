import { docsLlms } from '@/lib/docs/source';
import { withSite } from '@/lib/llms';

export const revalidate = false;

export async function GET() {
  // the product first, then the docs: an answer engine reading one file learns what Mustaka is, not only how to set it up
  return withSite((await docsLlms.serve('/llms-full.txt'))!);
}
