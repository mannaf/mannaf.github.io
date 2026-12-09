/** Which optional sections have content: menu items with `requires` stay hidden until they do. */
import { getCollection } from 'astro:content';
import { isPublished } from '@/lib/format';
import { galleryInfo } from '@/lib/gallery';

export type NavRequirement = 'collaborators' | 'events' | 'gallery';
const compute = async (): Promise<Record<NavRequirement, number>> => ({
  collaborators: (await getCollection('collaborators', isPublished)).length,
  events: (await getCollection('events', ({ data }) => import.meta.env.DEV || !data.draft)).length,
  gallery: (await galleryInfo()).pageActive ? 1 : 0,
});
let cache: ReturnType<typeof compute> | undefined;
/** Worked out once per build (every page has the menu); always fresh in `npm run dev`. */
export const navCounts = () => (import.meta.env.DEV ? compute() : (cache ??= compute()));
