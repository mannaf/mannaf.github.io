/** Site navigation. Edit labels/order/colours here; pages live in src/pages/. */
import type { Tone } from '@/lib/tone';
import type { NavRequirement } from '@/lib/nav-counts';
import { activeMode, profileInNav, PROFILE_PATH } from './academic-profile';

export type NavLink = { label: string; href: string; description?: string; tone: Tone; section?: string; requires?: NavRequirement };
export type NavGroup = { label: string; tone: Tone; children: NavLink[] };
export type NavItem = NavLink | NavGroup;

export const mainNav: NavItem[] = [
  {
    label: 'About', tone: 'teal',
    children: [
      { label: 'Biography', href: '/about/', description: 'Background, positions, education', tone: 'teal' },
      // PhD Profile: label and visibility come from src/data/academic-profile.ts
      ...(profileInNav && activeMode ? [{ label: activeMode.navLabel, href: PROFILE_PATH, description: 'Research statement and directions', tone: 'rose' as const }] : []),
      { label: 'CV (PDF)', href: '/files/cv/Mannaf-CV.pdf', description: 'Full curriculum vitae', tone: 'amber' },
    ],
  },
  { label: 'Research', href: '/research/', tone: 'indigo' },
  { label: 'Publications', href: '/publications/', tone: 'coral' },
  {
    label: 'Teaching', tone: 'amber',
    children: [
      { label: 'Courses', href: '/teaching/', description: 'Courses and lecture notes', tone: 'amber' },
      { label: 'Resources', href: '/resources/', description: 'Downloads and learning material', tone: 'sky' },
      { label: 'Books', href: '/books/', description: 'Books and book chapters', tone: 'rose' },
    ],
  },
  {
    label: 'Mannaf Lab', tone: 'indigo',
    children: [
      { label: 'Overview', href: '/lab/', description: 'Research themes and aims', tone: 'indigo', section: 'The Lab' },
      { label: 'People', href: '/lab/people/', description: 'Principal investigator, members, alumni', tone: 'indigo', section: 'The Lab' },
      { label: 'Collaborators', href: '/lab/collaborators/', description: 'Research partners', tone: 'teal', section: 'The Lab', requires: 'collaborators' },
      { label: 'Join Us', href: '/lab/join-us/', description: 'Thesis and research opportunities', tone: 'coral', section: 'The Lab' },
      { label: 'Research Teams', href: '/teams/', description: 'Collaborative research groups', tone: 'green', section: 'Activities' },
      { label: 'Student Groups', href: '/groups/', description: 'Thesis and project groups', tone: 'rose', section: 'Activities' },
      { label: 'Events', href: '/lab/events/', description: 'Seminars, workshops and talks', tone: 'sky', section: 'Activities', requires: 'events' },
      { label: 'Gallery', href: '/lab/gallery/', description: 'Photos from lab life and events', tone: 'amber', section: 'Activities', requires: 'gallery' },
    ],
  },
  { label: 'News', href: '/news/', tone: 'sky' },
  { label: 'Contact', href: '/contact/', tone: 'teal' },
];

/** Flat list used in the footer. */
const FOOTER_LABELS: Record<string, string> = { '/lab/': 'Lab overview', '/lab/people/': 'People' };
/** Footer columns, derived from the main menu: Academic / Mannaf Lab / More. */
export const footerGroups = (() => {
  const strip = (l: NavLink) => ({ label: FOOTER_LABELS[l.href] ?? l.label, href: l.href });
  const academic: { label: string; href: string }[] = [], lab: typeof academic = [], more: typeof academic = [];
  for (const i of mainNav) {
    if (!('children' in i)) (i.href === '/news/' || i.href === '/contact/' ? more : academic).push(strip(i));
    else (i.label === 'Mannaf Lab' ? lab : academic).push(...i.children.filter((c) => !c.requires).map(strip));
  }
  return [{ title: 'Academic', links: academic }, { title: 'Mannaf Lab', links: lab }, { title: 'More', links: more }];
})();
export const footerNav = mainNav.flatMap((i) => ('children' in i ? i.children.filter((c) => !c.requires) : [i])).map(({ label, href }) => ({ label: FOOTER_LABELS[href] ?? label, href }));

/** Secondary menu on Mannaf Lab pages. `requires` hides an item until it has content. */
export const labNav: { label: string; href: string; requires?: NavRequirement }[] = [
  { label: 'Overview', href: '/lab/' },
  { label: 'People', href: '/lab/people/' },
  { label: 'Research', href: '/research/' },
  { label: 'Collaborators', href: '/lab/collaborators/', requires: 'collaborators' },
  { label: 'Research Teams', href: '/teams/' },
  { label: 'Student Groups', href: '/groups/' },
  { label: 'Events', href: '/lab/events/', requires: 'events' },
  { label: 'Gallery', href: '/lab/gallery/', requires: 'gallery' },
  { label: 'Join Us', href: '/lab/join-us/' },
];
