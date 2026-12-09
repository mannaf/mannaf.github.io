import type { CollectionEntry } from 'astro:content';

const TYPE: Record<string, string> = {
  journal: 'article', conference: 'inproceedings', chapter: 'incollection', book: 'book', preprint: 'misc', thesis: 'mastersthesis',
};
const esc = (s: string) => s.replace(/([&%$#_])/g, '\\$1');

/** Last name of "First Middle Last" (handles "Md. Abde Mannaf" → Mannaf). */
const lastName = (a: string) => a.trim().split(/\s+/).at(-1)!.replace(/[^\p{L}]/gu, '');

/** BibTeX entry generated from publication front-matter (no invented fields). */
export function toBibtex(p: CollectionEntry<'publications'>) {
  const d = p.data;
  const key = `${lastName(d.authors[0]).toLowerCase()}${d.year}${d.title.split(/\s+/).find((w) => w.length > 3)?.toLowerCase().replace(/[^\p{L}]/gu, '') ?? ''}`;
  const venueField = d.type === 'journal' ? 'journal' : d.type === 'conference' || d.type === 'chapter' ? 'booktitle' : 'howpublished';
  const fields: [string, string | number | undefined][] = [
    ['title', `{${esc(d.title)}}`],
    ['author', d.authors.join(' and ')],
    [venueField, esc(d.venue)],
    ['year', d.year],
    ['volume', d.volume],
    ['number', d.issue],
    ['pages', d.pages?.replace('–', '--')],
    ['publisher', d.publisher],
    ['doi', d.doi],
    ['url', d.url ?? (d.doi ? `https://doi.org/${d.doi}` : undefined)],
  ];
  const body = fields.filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => `  ${k} = {${v}}`).join(',\n');
  return `@${TYPE[d.type] ?? 'misc'}{${key},\n${body}\n}`;
}
