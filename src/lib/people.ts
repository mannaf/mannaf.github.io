/** Lab people: privacy filtering and team/group memberships (computed, never typed twice). */
import { getCollection, type CollectionEntry } from 'astro:content';
import { PEOPLE_CATEGORIES } from '@/data/lab';
import { isPublished } from './format';

export type Person = CollectionEntry<'people'>;
export type Category = keyof typeof PEOPLE_CATEGORIES;
export const CATEGORY_ORDER: Category[] = ['postdoc', 'phd', 'msc', 'undergraduate'];

/** A person may appear on the site only if public, consented, and their category is switched on. */
export const isListed = (p: Person) =>
  p.data.visibility === 'public' && p.data.consent.profile && PEOPLE_CATEGORIES[p.data.category].show;

export async function listedPeople() {
  return (await getCollection('people')).filter(isListed).sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export interface Membership { kind: 'team' | 'group'; id: string; name: string; role?: string; href: string }

/** person id → teams/groups they belong to (from the `people` lists in team and group files). */
export async function memberships() {
  const map = new Map<string, Membership[]>();
  const add = (pid: string, m: Membership) => map.set(pid, [...(map.get(pid) ?? []), m]);
  for (const t of await getCollection('teams', isPublished))
    for (const r of t.data.people) add(r.id.id, { kind: 'team', id: t.id, name: t.data.name, role: r.role, href: `/teams/${t.id}/` });
  for (const g of await getCollection('student-groups', isPublished))
    for (const r of g.data.people) add(r.id.id, { kind: 'group', id: g.id, name: g.data.name, role: r.role, href: `/groups/${g.id}/` });
  return map;
}

/** Resolve a team/group `people` list to listed people (hidden or unconsented people are skipped). */
export async function resolvePeople(refs: { id: { id: string }; role?: string }[]) {
  const all = new Map((await getCollection('people')).map((p) => [p.id, p]));
  return refs.flatMap((r) => {
    const p = all.get(r.id.id);
    return p && isListed(p) ? [{ person: p, role: r.role }] : [];
  });
}

export const initials = (name: string) =>
  name.replace(/\[\[PLACEHOLDER:?\s*([^\]]*)\]\]/g, '$1').replace(/^(md|mst|mohd|dr|prof)\.?\s+/i, '').replace(/^(মোঃ|মোছাঃ|মো\.|ডঃ|ড\.)\s*/u, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

/** Members of a team or group as small card avatars (photo only with consent and not hidden). */
export async function cardPeople(refs: { id: { id: string } }[]) {
  return (await resolvePeople(refs)).map(({ person: p }) => ({
    name: p.data.name,
    photo: p.data.consent.photo && p.data.photo && !p.data.hide.includes('photo') ? p.data.photo : undefined,
  }));
}

/** Thesis groups first (01, 02, …), then project groups. */
export const groupOrder = (a: { data: { name: string; order: number } }, b: { data: { name: string; order: number } }) =>
  Number(/^project/i.test(a.data.name)) - Number(/^project/i.test(b.data.name)) || a.data.name.localeCompare(b.data.name, undefined, { numeric: true }) || a.data.order - b.data.order;

/** Everyone on a research team for cards: lab people plus typed team members (photo only with consent). */
export async function teamPeople(t: { data: { people: { id: { id: string } }[]; members: { name: string; public: boolean; consent: boolean; photo?: string }[] } }) {
  const lab = await cardPeople(t.data.people);
  const typed = t.data.members.filter((m) => m.public).map((m) => ({ name: m.name, photo: m.consent ? m.photo : undefined }));
  return [...lab, ...typed];
}
