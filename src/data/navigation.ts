/** Site navigation. Edit labels/order/colours here; pages live in src/pages/. */
import type { Tone } from '@/lib/tone';

export type NavLink = { label: string; href: string; description?: string; tone: Tone };
export type NavGroup = { label: string; tone: Tone; children: NavLink[] };
export type NavItem = NavLink | NavGroup;

export const mainNav: NavItem[] = [
  { label: 'About', href: '/about/', tone: 'teal' },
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
    label: 'Mentoring', tone: 'green',
    children: [
      { label: 'Research Teams', href: '/teams/', description: 'Collaborative research groups', tone: 'green' },
      { label: 'Student Groups', href: '/groups/', description: 'Course and study groups', tone: 'rose' },
    ],
  },
  { label: 'PhD Profile', href: '/phd/', tone: 'rose' },
  {
    label: 'More', tone: 'sky',
    children: [
      { label: 'News', href: '/news/', description: 'Talks, papers and updates', tone: 'sky' },
      { label: 'Contact', href: '/contact/', description: 'Email and academic profiles', tone: 'teal' },
    ],
  },
];

/** Flat list used in the footer. */
export const footerNav = mainNav.flatMap((i) => ('children' in i ? i.children : [i])).map(({ label, href }) => ({ label, href }));
