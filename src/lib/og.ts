/** Per-page social share images (Open Graph): which pages get one, and what they show. */
import { getCollection } from 'astro:content';
import { isPublished } from './format';
import { stripPlaceholders } from './text';
import { SECTION_TONE, type Tone } from './tone';
import { activeMode, profileActive, PROFILE_PATH } from '@/data/academic-profile';
import { galleryInfo } from './gallery';
import { LAB } from '@/data/lab';

export interface OgPage { path: string; title: string; eyebrow: string; tone: Tone; subtitle?: string; photo?: boolean }

const STATIC: OgPage[] = [
  { path: '/', title: 'Md. Abde Mannaf', eyebrow: 'Applied Mathematics · Collective Behavior', tone: 'teal', subtitle: 'Senior Lecturer, Northern University of Bangladesh', photo: true },
  { path: '/about/', title: 'About', eyebrow: 'Biography', tone: SECTION_TONE.about, subtitle: 'Education, academic positions and skills', photo: true },
  { path: '/research/', title: 'Research', eyebrow: 'Research', tone: SECTION_TONE.research, subtitle: 'Collective behavior, complex systems and nonlinear dynamics' },
  { path: '/publications/', title: 'Publications', eyebrow: 'Research', tone: SECTION_TONE.publications, subtitle: 'Peer-reviewed journal articles' },
  { path: '/teaching/', title: 'Teaching', eyebrow: 'Teaching', tone: SECTION_TONE.teaching, subtitle: 'Courses, lecture notes and resources' },
  { path: '/teams/', title: 'Research Teams', eyebrow: 'Mentoring', tone: SECTION_TONE.teams },
  { path: '/groups/', title: 'Student Groups', eyebrow: 'Mentoring', tone: SECTION_TONE.groups },
  ...(profileActive && activeMode ? [{ path: PROFILE_PATH, title: activeMode.heading, eyebrow: 'Academic profile', tone: SECTION_TONE.phd, subtitle: 'Collective behavior and complex systems', photo: true }] : []),
  { path: '/books/', title: 'Books', eyebrow: 'Teaching', tone: SECTION_TONE.books },
  { path: '/resources/', title: 'Resources', eyebrow: 'Teaching', tone: SECTION_TONE.resources },
  { path: '/news/', title: 'News', eyebrow: 'News', tone: SECTION_TONE.news, subtitle: 'Talks, publications and updates' },
  { path: '/lab/', title: 'Mannaf Lab', eyebrow: LAB.descriptor, tone: 'indigo', subtitle: 'Collective behavior, nonlinear waves and mathematical modeling' },
  { path: '/lab/join-us/', title: 'Join Us', eyebrow: 'Mannaf Lab', tone: 'indigo', subtitle: 'MSc and BSc thesis opportunities' },
  { path: '/lab/people/', title: 'People', eyebrow: 'Mannaf Lab', tone: 'indigo', subtitle: 'Principal investigator, members and alumni' },
  { path: '/contact/', title: 'Contact', eyebrow: 'Contact', tone: SECTION_TONE.contact, subtitle: 'PhD supervisors, collaborators and students welcome' },
];

let cache: Promise<OgPage[]> | undefined;
export function ogPages(): Promise<OgPage[]> {
  return (cache ??= (async () => {
    const [research, pubs, courses, notes, teams, groups, news, collabs, events] = await Promise.all([
      getCollection('research', isPublished), getCollection('publications', isPublished), getCollection('courses', isPublished),
      getCollection('notes', isPublished), getCollection('teams', isPublished), getCollection('student-groups', isPublished), getCollection('news', isPublished), getCollection('collaborators', isPublished), getCollection('events', ({ data }) => !data.draft),
    ]);
    const s = stripPlaceholders;
    const gallery = await galleryInfo();
    return [
      ...STATIC,
      ...research.map((e) => ({ path: `/research/${e.id}/`, title: s(e.data.title), eyebrow: 'Research project', tone: SECTION_TONE.research })),
      ...pubs.map((e) => ({ path: `/publications/${e.id}/`, title: e.data.title, eyebrow: `${e.data.venue} · ${e.data.year}`, tone: SECTION_TONE.publications })),
      ...courses.map((e) => ({ path: `/teaching/${e.id}/`, title: s(e.data.title), eyebrow: 'Course', tone: SECTION_TONE.teaching, subtitle: e.data.institution })),
      ...notes.map((e) => ({ path: `/teaching/notes/${e.id}/`, title: s(e.data.title), eyebrow: 'Lecture notes', tone: SECTION_TONE.teaching })),
      ...teams.map((e) => ({ path: `/teams/${e.id}/`, title: s(e.data.name), eyebrow: 'Research team', tone: SECTION_TONE.teams })),
      ...groups.map((e) => ({ path: `/groups/${e.id}/`, title: s(e.data.name), eyebrow: 'Student group', tone: SECTION_TONE.groups })),
      ...news.map((e) => ({ path: `/news/${e.id}/`, title: e.data.title, eyebrow: 'News', tone: SECTION_TONE.news })),
      ...(collabs.length ? [{ path: '/lab/collaborators/', title: 'Collaborators', eyebrow: 'Mannaf Lab', tone: 'indigo' as const }] : []),
      ...(events.length ? [{ path: '/lab/events/', title: 'Events', eyebrow: 'Mannaf Lab', tone: 'indigo' as const }] : []),
      ...events.map((e) => ({ path: `/lab/events/${e.id}/`, title: s(e.data.title), eyebrow: 'Mannaf Lab · Event', tone: 'indigo' as const })),
      ...(gallery.pageActive ? [{ path: '/lab/gallery/', title: 'Gallery', eyebrow: 'Mannaf Lab', tone: 'indigo' as const, subtitle: 'Lab life, events and visits' }] : []),
    ];
  })());
}

/** URL of the generated image for a page path, or undefined if the page has none. */
export async function ogImageFor(pathname: string) {
  const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const hit = (await ogPages()).find((x) => x.path === p);
  return hit ? ogFile(hit.path) : undefined;
}
export const ogFile = (path: string) => `/og/${path === '/' ? 'home' : path.replace(/^\/|\/$/g, '')}.jpg`;
