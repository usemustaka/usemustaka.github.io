import { docsLlms } from '@/lib/docs/source';

export const revalidate = false;

export async function GET() {
  return (await docsLlms.serve('/llms-full.txt'))!;
}
