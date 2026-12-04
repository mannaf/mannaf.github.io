/**
 * Content collections: every content type the site uses, with its validation schema.
 * Adding content = adding a file in src/content/<collection>/. See docs/CONTENT_GUIDE.md.
 * Files whose name starts with "_" are ignored.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const from = (dir: string) =>
  glob({ pattern: '**/[^_]*.{md,mdx}', base: `./src/content/${dir}` });

/* ---------- shared pieces ---------- */
const sitePath = z
  .string()
  .regex(/^\/(?!\/)/, 'Must be a site path starting with "/", e.g. /files/papers/x.pdf');
const linkOrPath = z.union([z.url(), sitePath]);
const year = z.number().int().min(1950).max(2100);
/** Optional media for posts: photo gallery and videos (YouTube/Vimeo links or files in public/videos/). */
const media = {
  gallery: z.array(z.object({ src: linkOrPath, alt: z.string(), caption: z.string().optional() })).default([]),
  videos: z
    .array(z.object({ url: linkOrPath, title: z.string().optional(), caption: z.string().optional(), poster: sitePath.optional() }))
    .default([]),
};
const common = {
  draft: z.boolean().default(false),
  order: z.number().default(100), // lower = shown first
};

/** People in teams/groups. Privacy: photo only with recorded consent. */
const member = z
  .object({
    name: z.string(),
    role: z.string().optional(),
    affiliation: z.string().optional(),
    public: z.boolean().default(true), // false = never shown on the site
    consent: z.boolean().default(false), // permission to show photo/profile link
    photo: sitePath.optional(),
    link: z.url().optional(),
  })
  .refine((m) => (!m.photo && !m.link) || m.consent, {
    message: 'A member photo or profile link requires consent: true',
  });

/* ---------- profile (single file: src/content/profile/profile.md) ---------- */
const profile = defineCollection({
  loader: from('profile'),
  schema: z.object({
    name: z.string(),
    headline: z.string(), // short line under the name
    tagline: z.string(), // one-sentence research focus
    photo: sitePath.optional(),
    photoAlt: z.string().optional(),
    location: z.string().optional(),
    email: z.email(),
    altEmail: z.email().optional(),
    focus: z.array(z.string()).default([]), // homepage hero chips (main research focus)
    cv: sitePath.optional(),
    researchStatement: sitePath.optional(),
    openTo: z.string().optional(), // e.g. "PhD positions and research collaboration"
    researchInterests: z.array(z.string()).default([]),
    positions: z
      .array(
        z.object({
          title: z.string(),
          department: z.string().optional(),
          institution: z.string(),
          location: z.string().optional(),
          start: z.string(),
          end: z.string().optional(), // omit = present
          current: z.boolean().default(false),
          duties: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    education: z
      .array(
        z.object({
          degree: z.string(),
          institution: z.string(),
          start: z.string().optional(),
          end: z.string(),
          result: z.string().optional(),
          thesis: z.string().optional(),
        }),
      )
      .default([]),
    skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })).default([]),
    languages: z.array(z.object({ name: z.string(), level: z.string() })).default([]),
    training: z.array(z.object({ title: z.string(), provider: z.string().optional(), kind: z.enum(['workshop', 'training']).default('training') })).default([]),
    activities: z
      .array(
        z.object({
          title: z.string(),
          kind: z.string(), // e.g. Workshop, Seminar, Committee, Reviewer, Training, Outreach
          role: z.string().optional(), // e.g. Organiser, Resource person, Member
          organization: z.string().optional(),
          date: z.string().optional(), // free text: "March 2025", "2023 – present"
          description: z.string().optional(),
        }),
      )
      .default([]),
    talks: z
      .array(
        z.object({
          title: z.string(),
          authors: z.array(z.string()),
          event: z.string(),
          venue: z.string().optional(),
          date: z.coerce.date(),
          kind: z.string().default('Oral presentation'),
          note: z.string().optional(),
        }),
      )
      .default([]),
    links: z
      .object({
        orcid: z.url().optional(),
        scholar: z.url().optional(),
        researchgate: z.url().optional(),
        linkedin: z.url().optional(),
        github: z.url().optional(),
        faculty: z.url().optional(),
      })
      .default({}),
  }),
});

/* ---------- editable page texts (src/content/pages/*.md) ---------- */
const pages = defineCollection({
  loader: from('pages'),
  schema: z.object({ title: z.string(), intro: z.string().optional() }),
});

/* ---------- publications ---------- */
const publications = defineCollection({
  loader: from('publications'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    year,
    type: z.enum(['journal', 'conference', 'chapter', 'book', 'preprint', 'thesis']),
    status: z.enum(['published', 'in-press', 'accepted', 'under-review', 'preprint']).default('published'),
    venue: z.string(), // journal or conference name
    volume: z.union([z.string(), z.number()]).optional(),
    issue: z.union([z.string(), z.number()]).optional(),
    pages: z.string().optional(), // "460–468" or article number "100588"
    publisher: z.string().optional(),
    doi: z.string().regex(/^10\.\S+\/\S+$/, 'DOI must look like 10.xxxx/yyyy (no https://doi.org/)').optional(),
    url: z.url().optional(), // publisher page
    pdf: sitePath.optional(),
    quartile: z.enum(['Q1', 'Q2', 'Q3', 'Q4']).optional(),
    keywords: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    ...common,
  }),
});

/* ---------- research projects ---------- */
const research = defineCollection({
  loader: from('research'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['ongoing', 'completed', 'planned']),
    themes: z.array(z.string()).default([]),
    startYear: year.optional(),
    endYear: year.optional(),
    cover: sitePath.optional(),
    coverAlt: z.string().optional(),
    publications: z.array(reference('publications')).default([]),
    team: reference('teams').optional(),
    collaborators: z.array(z.string()).default([]),
    ...media,
    featured: z.boolean().default(false),
    ...common,
  }),
});

/* ---------- teaching: courses + lecture notes ---------- */
const courses = defineCollection({
  loader: from('teaching/courses'),
  schema: z.object({
    title: z.string(),
    code: z.string().optional(),
    institution: z.string(),
    department: z.string().optional(),
    level: z.string().optional(), // e.g. "Undergraduate"
    term: z.string().optional(), // e.g. "Spring 2026"
    status: z.enum(['current', 'past']),
    summary: z.string(),
    syllabus: linkOrPath.optional(),
    ...media,
    ...common,
  }),
});

const notes = defineCollection({
  loader: from('teaching/notes'),
  schema: z.object({
    title: z.string(),
    course: reference('courses'),
    lecture: z.number().int().optional(), // lecture number, used for ordering
    date: z.coerce.date().optional(),
    summary: z.string().optional(),
    pdf: sitePath.optional(),
    ...media,
    ...common,
  }),
});

/* ---------- research teams ---------- */
const teams = defineCollection({
  loader: from('teams'),
  schema: z.object({
    name: z.string(),
    area: z.string(),
    summary: z.string(),
    status: z.enum(['active', 'past']).default('active'),
    founded: year.optional(),
    objectives: z.array(z.string()).default([]),
    members: z.array(member).default([]),
    projects: z.array(reference('research')).default([]),
    publications: z.array(reference('publications')).default([]),
    cover: sitePath.optional(),
    coverAlt: z.string().optional(),
    participation: z.string().optional(), // how to join / contact
    ...media,
    ...common,
  }),
});

/* ---------- student groups ---------- */
const studentGroups = defineCollection({
  loader: from('student-groups'),
  schema: z.object({
    name: z.string(),
    purpose: z.string(),
    summary: z.string(),
    status: z.enum(['active', 'past']).default('active'),
    course: reference('courses').optional(),
    subject: z.string().optional(),
    session: z.string().optional(), // e.g. "2025–26"
    activities: z
      .array(z.object({ title: z.string(), date: z.coerce.date().optional(), description: z.string().optional() }))
      .default([]),
    projects: z.array(z.object({ title: z.string(), description: z.string().optional(), link: linkOrPath.optional() })).default([]),
    achievements: z.array(z.string()).default([]),
    ...media,
    resources: z.array(reference('resources')).default([]),
    members: z.array(member).default([]),
    cover: sitePath.optional(),
    coverAlt: z.string().optional(),
    ...common,
  }),
});

/* ---------- books ---------- */
const books = defineCollection({
  loader: from('books'),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    authors: z.array(z.string()).min(1),
    role: z.enum(['author', 'co-author', 'editor', 'contributor']).default('author'),
    year: year.optional(),
    status: z.enum(['published', 'forthcoming', 'in-preparation']).default('published'),
    publisher: z.string().optional(),
    edition: z.string().optional(),
    isbn: z.string().optional(),
    cover: sitePath.optional(),
    coverAlt: z.string().optional(),
    url: z.url().optional(),
    pdf: sitePath.optional(),
    ...common,
  }),
});

/* ---------- resources ---------- */
const resources = defineCollection({
  loader: from('resources'),
  schema: z
    .object({
      title: z.string(),
      type: z.enum(['pdf', 'slides', 'notes', 'dataset', 'code', 'video', 'link']),
      summary: z.string(),
      course: reference('courses').optional(),
      topics: z.array(z.string()).default([]),
      file: sitePath.optional(),
      url: z.url().optional(),
      date: z.coerce.date().optional(),
      ...common,
    })
    .refine((r) => r.file || r.url, { message: 'A resource needs either `file` or `url`' }),
});

/* ---------- news ---------- */
const news = defineCollection({
  loader: from('news'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    link: linkOrPath.optional(),
    cover: sitePath.optional(), // image shown at the top and in news lists
    coverAlt: z.string().optional(),
    ...media,
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  profile,
  pages,
  publications,
  research,
  courses,
  notes,
  teams,
  'student-groups': studentGroups,
  books,
  resources,
  news,
};
