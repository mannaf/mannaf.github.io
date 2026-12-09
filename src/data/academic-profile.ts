/**
 * ACADEMIC PROFILE — change your career stage here; the rest of the site follows.
 *
 * profileMode:
 *   'phd-applicant'      → /academic-profile/ "Prospective PhD Researcher" (statement, background, publications, CV)
 *   'postdoctoral'       → "Postdoctoral Researcher" (current position, achievements, publications)
 *   'general-researcher' → "Research Profile"
 *   'hidden'             → no page is built; removed from menu, sitemap, search and homepage
 * showInNavigation: show the page in the main menu (when not hidden).
 *
 * Text for each mode: src/content/academic-profile/<mode>.md
 */
export type ProfileMode = 'phd-applicant' | 'postdoctoral' | 'general-researcher' | 'hidden';

export const ACADEMIC_PROFILE: { profileMode: ProfileMode; showInNavigation: boolean } = {
  profileMode: 'phd-applicant',
  showInNavigation: true,
};

export const MODES = {
  'phd-applicant': { heading: 'Prospective PhD Researcher', navLabel: 'PhD Profile', eyebrow: 'Academic profile', intro: 'Research profile for prospective supervisors and admissions committees.' },
  postdoctoral: { heading: 'Postdoctoral Researcher', navLabel: 'Research Profile', eyebrow: 'Academic profile', intro: 'Current research position, achievements and publications.' },
  'general-researcher': { heading: 'Research Profile', navLabel: 'Research Profile', eyebrow: 'Academic profile', intro: 'Research interests, experience and publications.' },
} as const;

export const PROFILE_PATH = '/academic-profile/';
export const profileActive = ACADEMIC_PROFILE.profileMode !== 'hidden';
export const profileInNav = profileActive && ACADEMIC_PROFILE.showInNavigation;
export const activeMode = profileActive ? MODES[ACADEMIC_PROFILE.profileMode as Exclude<ProfileMode, 'hidden'>] : undefined;
