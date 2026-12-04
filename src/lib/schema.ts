/** schema.org builders (JSON-LD). Only facts from the content files — nothing invented. */
import type { CollectionEntry } from 'astro:content';
import { SITE } from './site';

type Profile = CollectionEntry<'profile'>['data'];

export function personSchema(p: Profile) {
  const current = p.positions.filter((x) => x.current);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: p.name,
    url: `${SITE.url}/`,
    image: p.photo ? new URL(p.photo.replace(/\.webp$/, '.jpg'), SITE.url).href : undefined,
    email: `mailto:${p.email}`,
    jobTitle: current[0]?.title,
    worksFor: current.map((x) => ({ '@type': 'CollegeOrUniversity', name: x.institution, department: x.department ? { '@type': 'Organization', name: x.department } : undefined })),
    alumniOf: [...new Set(p.education.map((e) => e.institution.replace(/, Bangladesh$/, '')))].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    knowsAbout: p.researchInterests,
    sameAs: Object.values(p.links).filter(Boolean),
    address: p.location ? { '@type': 'PostalAddress', addressLocality: p.location } : undefined,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.title,
    description: SITE.description,
    inLanguage: 'en',
    author: { '@id': `${SITE.url}/#person` },
    potentialAction: { '@type': 'SearchAction', target: `${SITE.url}/search/?q={query}`, 'query-input': 'required name=query' },
  };
}

export function articleSchema(pub: CollectionEntry<'publications'>, ownerName: string) {
  const d = pub.data;
  const owner = (a: string) => a.toLowerCase().replace(/[^a-z]/g, '') === ownerName.toLowerCase().replace(/[^a-z]/g, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: d.title,
    name: d.title,
    url: `${SITE.url}/publications/${pub.id}/`,
    datePublished: String(d.year),
    author: d.authors.map((a) => (owner(a) ? { '@id': `${SITE.url}/#person`, '@type': 'Person', name: a } : { '@type': 'Person', name: a })),
    isPartOf: {
      '@type': 'PublicationIssue',
      issueNumber: d.issue !== undefined ? String(d.issue) : undefined,
      isPartOf: { '@type': 'PublicationVolume', volumeNumber: d.volume !== undefined ? String(d.volume) : undefined, isPartOf: { '@type': 'Periodical', name: d.venue } },
    },
    pagination: d.pages,
    publisher: d.publisher ? { '@type': 'Organization', name: d.publisher } : undefined,
    keywords: d.keywords.length ? d.keywords.join(', ') : undefined,
    sameAs: d.doi ? `https://doi.org/${d.doi}` : undefined,
    identifier: d.doi ? { '@type': 'PropertyValue', propertyID: 'DOI', value: d.doi } : undefined,
  };
}

/** Google Scholar (Highwire Press) meta tags for a publication page. */
export function scholarMeta(pub: CollectionEntry<'publications'>) {
  const d = pub.data;
  const [first, last] = (d.pages ?? '').split(/[–-]/).map((s) => s.trim());
  const tags: [string, string | undefined][] = [
    ['citation_title', d.title],
    ...d.authors.map((a) => ['citation_author', a] as [string, string]),
    ['citation_publication_date', String(d.year)],
    [d.type === 'conference' ? 'citation_conference_title' : 'citation_journal_title', d.venue],
    ['citation_volume', d.volume !== undefined ? String(d.volume) : undefined],
    ['citation_issue', d.issue !== undefined ? String(d.issue) : undefined],
    ['citation_firstpage', first || undefined],
    ['citation_lastpage', last || undefined],
    ['citation_doi', d.doi],
    ['citation_publisher', d.publisher],
    ['citation_pdf_url', d.pdf ? new URL(d.pdf, SITE.url).href : undefined],
    ['citation_abstract_html_url', `${SITE.url}/publications/${pub.id}/`],
    ['citation_language', 'en'],
    ...d.keywords.map((k) => ['citation_keywords', k] as [string, string]),
  ];
  return tags.filter((t): t is [string, string] => Boolean(t[1]));
}
