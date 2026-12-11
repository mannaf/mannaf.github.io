/** MIT-style course sites: which sections a course has, in a fixed order. A section appears only when it has content. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { isPublished } from '@/lib/format';

export const SECTION_LABEL = {
  syllabus: 'Syllabus', calendar: 'Calendar', readings: 'Readings', 'lecture-notes': 'Lecture Notes',
  recitations: 'Recitations', assignments: 'Assignments', mathlets: 'Mathlets', exams: 'Exams', 'video-lectures': 'Video Lectures',
} as const;
export type SectionKey = keyof typeof SECTION_LABEL;
export type CourseNavItem = { key: SectionKey | 'home'; label: string; href: string };

export async function courseData(course: CollectionEntry<'courses'>) {
  const [pages, notes] = await Promise.all([
    getCollection('course-pages', (e) => isPublished(e) && e.data.course.id === course.id),
    getCollection('notes', (e) => isPublished(e) && e.data.course.id === course.id),
  ]);
  notes.sort((a, b) => (a.data.lecture ?? a.data.order) - (b.data.lecture ?? b.data.order));
  const page = (k: SectionKey) => pages.find((p) => p.data.section === k);
  const nav: CourseNavItem[] = [{ key: 'home', label: 'Course Home', href: `/teaching/${course.id}/` }];
  for (const k of Object.keys(SECTION_LABEL) as SectionKey[]) {
    const has = page(k) || (k === 'lecture-notes' && notes.length > 0);
    if (has) nav.push({ key: k, label: page(k)?.data.title ?? SECTION_LABEL[k], href: `/teaching/${course.id}/${k}/` });
  }
  return { pages, notes, page, nav };
}
