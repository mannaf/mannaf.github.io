import { getEntry } from 'astro:content';

export const SITE = {
  url: 'https://mannaf.github.io',
  title: 'Md. Abde Mannaf',
  description:
    'Academic website of Md. Abde Mannaf — research in nonlinear dynamics, complex systems and collective behavior; teaching in mathematics.',
  locale: 'en',
  ownerName: 'Md. Abde Mannaf', // used to highlight the owner in author lists
};

/** The single profile entry (src/content/profile/profile.md). */
export async function getProfile() {
  const entry = await getEntry('profile', 'profile');
  if (!entry) throw new Error('Missing src/content/profile/profile.md');
  return entry;
}

export const profileLinkLabels: Record<string, string> = {
  orcid: 'ORCID',
  scholar: 'Google Scholar',
  researchgate: 'ResearchGate',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  faculty: 'Faculty profile',
};
