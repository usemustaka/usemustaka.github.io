import { source } from '@/lib/docs/source';
import { createFromSource } from 'fumadocs-core/search/server';

// written once at build time: the search dialog downloads this index and searches in the browser
export const revalidate = false;
export const { staticGET: GET } = createFromSource(source);
