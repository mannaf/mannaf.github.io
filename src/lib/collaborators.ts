/** Co-authors computed from publication files (getCoauthors is the preferred name) (nothing typed by hand except name aliases). */
import { getCollection } from 'astro:content';
import { AUTHOR_ALIASES } from '@/data/author-aliases';
import { COAUTHOR_DETAILS } from '@/data/coauthors';
import { isOwner, isPublished } from './format';

export interface Collaborator { name: string; papers: number; first: number; last: number; query: string; affiliation?: string; link?: string; collaboratorId?: string }

const HONORIFICS = new Set(['md', 'mst', 'mohammad', 'dr', 'prof']);
/** Search words that find this person in the publication list (all variants contain them). */
const queryFor = (name: string) => {
  const words = name.toLowerCase().replace(/\./g, ' ').split(/\s+/).filter((w) => w.length > 1 && !HONORIFICS.has(w));
  return (words.length > 1 ? [words[0], words.at(-1)] : words).join(' ');
};

export async function getCollaborators(): Promise<Collaborator[]> {
  const pubs = await getCollection('publications', isPublished);
  const map = new Map<string, Collaborator>();
  for (const p of pubs) {
    const seen = new Set<string>();
    for (const raw of p.data.authors) {
      if (isOwner(raw)) continue;
      const name = AUTHOR_ALIASES[raw] ?? raw;
      if (seen.has(name)) continue;
      seen.add(name);
      const c = map.get(name) ?? { name, papers: 0, first: p.data.year, last: p.data.year, query: queryFor(name) };
      c.papers++; c.first = Math.min(c.first, p.data.year); c.last = Math.max(c.last, p.data.year);
      map.set(name, c);
    }
  }
  // Link to curated collaborator profiles (by coauthorName or exact name) and add verified details.
  const curated = await getCollection('collaborators', isPublished);
  for (const c of map.values()) {
    const hit = curated.find((x) => (x.data.coauthorName ?? x.data.name) === c.name);
    if (hit) c.collaboratorId = hit.id;
    Object.assign(c, COAUTHOR_DETAILS[c.name] ?? {});
  }
  return [...map.values()].sort((a, b) => b.papers - a.papers || a.name.localeCompare(b.name));
}

export const getCoauthors = getCollaborators;
