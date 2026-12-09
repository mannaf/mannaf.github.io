/** Curated collaborators: which ones get a profile page, and their joint papers. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { getCoauthors } from './collaborators';
import { isPublished } from './format';

export async function collaboratorInfo() {
  const list = (await getCollection('collaborators', isPublished)).sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
  const coauthors = await getCoauthors();
  return list.map((c) => {
    const co = coauthors.find((x) => x.collaboratorId === c.id);
    const hasProfile = Boolean(c.body?.replace(/<!--[\s\S]*?-->/g, '').trim()) || c.data.projects.length > 0 || c.data.publications.length > 0 || Boolean(co);
    return { c, hasProfile, jointPapers: co?.papers ?? c.data.publications.length, coauthorQuery: co?.query };
  });
}
export type CollabInfo = Awaited<ReturnType<typeof collaboratorInfo>>[number];
export type Collab = CollectionEntry<'collaborators'>;
