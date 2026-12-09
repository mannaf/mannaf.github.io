import { SITE } from './site';

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');
const OWNER = normalise(SITE.ownerName);

/** True if an author string refers to the site owner (ignores dots/spacing). */
export const isOwner = (author: string) => normalise(author) === OWNER;

export function formatDate(d: Date, style: 'long' | 'short' = 'long') {
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** "Vol. 81, No. 2, pp. 460–468" style citation tail. */
export function citationDetails(p: { volume?: string | number; issue?: string | number; pages?: string }) {
  const parts: string[] = [];
  if (p.volume !== undefined) parts.push(`${p.volume}`);
  if (p.issue !== undefined) parts[parts.length - 1] = `${parts.at(-1) ?? ''}(${p.issue})`;
  if (p.pages) parts.push(p.pages);
  return parts.join(', ');
}

/** Hide drafts in production builds; show them in `npm run dev`. */
export const isPublished = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;

/** Sort helper: by `order`, then by title/name. */
export function byOrder<T extends { data: { order?: number; title?: string; name?: string } }>(a: T, b: T) {
  return (a.data.order ?? 100) - (b.data.order ?? 100) || (a.data.title ?? a.data.name ?? '').localeCompare(b.data.title ?? b.data.name ?? '');
}
