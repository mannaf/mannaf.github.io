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
/**
 * One photo. Privacy: set `people: true` when anyone can be recognised in it; the build then refuses the photo
 * until `peopleConsent: true` records that everyone shown has agreed to it being published.
 */
const photo = z
  .object({
    src: linkOrPath,
    alt: z.string().min(1, 'Describe the photo in alt (for screen readers)'),
    caption: z.string().optional(),
    credit: z.string().optional(), // photographer
    people: z.boolean().default(false),
    peopleConsent: z.boolean().default(false),
  })
  .refine((p) => !p.people || p.peopleConsent, {
    message: 'This photo shows people (people: true). Set peopleConsent: true only after everyone shown has agreed, or remove the photo.',
  });
const media = {
  gallery: z.array(photo).default([]),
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

/* ---------- academic profile texts (one file per mode; see src/data/academic-profile.ts) ---------- */
const academicProfile = defineCollection({
  loader: from('academic-profile'),
  schema: z.object({
    title: z.string(),
    mode: z.enum(['phd-applicant', 'postdoctoral', 'general-researcher']),
    intro: z.string().optional(),
  }),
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
    lab: z.boolean().default(true), // shown on the Mannaf Lab overview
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

/* ---------- course sections (MIT-style course sites): one file per section, src/content/teaching/course-pages/<course>/<section>.md ---------- */
export const COURSE_SECTIONS = ['syllabus', 'calendar', 'readings', 'lecture-notes', 'recitations', 'assignments', 'mathlets', 'exams', 'video-lectures'] as const;
const coursePages = defineCollection({
  loader: from('teaching/course-pages'),
  schema: z.object({
    course: reference('courses'),
    section: z.enum(COURSE_SECTIONS),
    title: z.string().optional(), // menu label override, e.g. "Problem sets"
    summary: z.string().optional(),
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

/* ---------- lab people (one file per person; see docs/CONTENT_GUIDE.md) ---------- */
export const PERSON_FIELDS = ['photo', 'studentId', 'email', 'phone', 'programme', 'institution', 'session', 'semester', 'thesisStart', 'period', 'title', 'supervisor', 'interests', 'link', 'memberOf'] as const;
const people = defineCollection({
  loader: from('people'),
  schema: z
    .object({
      name: z.string(),
      category: z.enum(['postdoc', 'phd', 'msc', 'undergraduate']),
      status: z.enum(['current', 'alumni']).default('current'),
      visibility: z.enum(['public', 'hidden']).default('public'),
      // Privacy: nothing about a person is published until consent.profile is true.
      consent: z
        .object({ profile: z.boolean().default(false), photo: z.boolean().default(false), rollNumber: z.boolean().default(false) })
        .default({ profile: false, photo: false, rollNumber: false }),
      photo: sitePath.optional(),
      position: z.string().optional(), // postdoc: e.g. "Postdoctoral Researcher"
      programme: z.string().optional(), // e.g. "B.Sc. in Computer Science and Engineering"
      institution: z.string().optional(),
      session: z.string().optional(), // session or batch, e.g. "2023–24"
      period: z.object({ start: z.string(), end: z.string().optional() }).optional(), // time in the lab
      title: z.string().optional(), // thesis / project / research topic
      supervisor: z.string().optional(),
      coSupervisor: z.string().optional(),
      interests: z.array(z.string()).default([]),
      currentStatus: z.string().optional(), // e.g. "Thesis in progress"
      previousAffiliation: z.string().optional(),
      link: z.url().optional(),
      alumni: z
        .object({ completed: z.union([z.number(), z.string()]).optional(), currentPosition: z.string().optional(), currentInstitution: z.string().optional(), currentLink: z.url().optional() })
        .optional(),
      // Roll numbers belong in private/roll-numbers.yaml (never uploaded). Only allowed here with explicit consent.
      rollNumber: z.string().optional(),
      // Student details (owner's decision, Dec 2026: shown publicly with the students' agreement).
      // NOTE: this repository is public — anything written here can be read on GitHub even if hidden on the site.
      studentId: z.string().optional(),
      semester: z.string().optional(), // e.g. "7A", "10th", "Fall 2025"
      thesisStart: z.string().optional(), // e.g. "20 September 2025"
      email: z.email().optional(),
      phone: z.string().optional(),
      /** Fields to hide on the website, e.g. hide: [phone, email]. Everything else that is filled in is shown. */
      hide: z.array(z.enum(PERSON_FIELDS)).default([]),
      order: z.number().default(100),
    })
    .strict()
    .refine((p) => !p.rollNumber || p.consent.rollNumber, {
      message: 'rollNumber is only allowed with consent.rollNumber: true — otherwise keep it in private/roll-numbers.yaml',
    })
    .refine((p) => !p.photo || p.consent.photo, { message: 'photo requires consent.photo: true' }),
});

const collaborators = defineCollection({
  loader: from('collaborators'),
  schema: z.object({
    name: z.string(),
    photo: sitePath.optional(),
    designation: z.string().optional(),
    department: z.string().optional(),
    institution: z.string().optional(),
    country: z.string().optional(),
    interests: z.array(z.string()).default([]),
    links: z
      .object({ website: z.url().optional(), orcid: z.url().optional(), scholar: z.url().optional(), linkedin: z.url().optional() })
      .nullish()
      .transform((v) => v ?? {}), // an empty `links:` block (all lines commented out) is fine
    projects: z.array(reference('research')).default([]),
    publications: z.array(reference('publications')).default([]),
    coauthorName: z.string().optional(), // exact author name used in papers → joint papers listed automatically
    ...common,
  }),
});

/* ---------- lab events ---------- */
export const EVENT_TYPES = ['conference', 'workshop', 'seminar', 'guest-lecture', 'research-meeting', 'training', 'celebration', 'award'] as const;
const hhmm = z.string().regex(/^\d{2}:\d{2}$/, 'Use 24-hour time like "14:30"');
const events = defineCollection({
  loader: from('events'),
  schema: z
    .object({
      title: z.string(),
      type: z.enum(EVENT_TYPES),
      date: z.coerce.date(), // first day (YYYY-MM-DD)
      endDate: z.coerce.date().optional(), // last day, for multi-day events
      startTime: hhmm.optional(), // Asia/Dhaka
      endTime: hhmm.optional(),
      venue: z.string().optional(),
      online: z.url().optional(), // online meeting / stream link
      summary: z.string(),
      speakers: z.array(z.string()).default([]),
      organizers: z.array(z.string()).default([]),
      registration: z.url().optional(), // shown only while the event is upcoming
      poster: sitePath.optional(),
      posterAlt: z.string().optional(),
      research: z.array(reference('research')).default([]),
      publications: z.array(reference('publications')).default([]),
      ...media,
      draft: z.boolean().default(false),
    })
    .refine((e) => !e.endDate || e.endDate >= e.date, { message: 'endDate must be on or after date' }),
});

/* ---------- Gallery: photo albums not tied to an event (visits, awards, everyday lab life) ---------- */
export const GALLERY_CATEGORIES = ['lab-life', 'event', 'visit', 'award', 'conference', 'teaching', 'celebration', 'other'] as const;
const gallery = defineCollection({
  loader: from('gallery'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(GALLERY_CATEGORIES).default('lab-life'),
    event: reference('events').optional(), // photos of a lab event → shown together with that event
    summary: z.string().optional(),
    credit: z.string().optional(), // photographer for the whole album (a photo's own credit wins)
    photos: z.array(photo).min(1, 'Add at least one photo'),
    draft: z.boolean().default(false),
  }),
});

/* ---------- Join Us: opportunities and funding ---------- */
const opportunities = defineCollection({
  loader: from('opportunities'),
  schema: z.object({
    title: z.string(),
    level: z.enum(['msc', 'bsc', 'internship', 'research-assistant', 'phd', 'postdoc', 'visiting', 'collaboration']),
    status: z.enum(['open', 'closed']).default('closed'), // only 'open' is ever shown as open
    showWhenClosed: z.boolean().default(true), // false = hide completely while closed
    summary: z.string().optional(),
    areas: z.array(z.string()).default([]),
    eligibility: z.array(z.string()).default([]),
    topics: z.array(z.string()).default([]),
    supervision: z.string().optional(),
    funding: z.array(reference('funding')).default([]),
    deadline: z.coerce.date().optional(),
    subject: z.string().optional(), // email subject line for applications
    order: z.number().default(100),
  }),
});

const funding = defineCollection({
  loader: from('funding'),
  schema: z.object({
    name: z.string(),
    url: z.url().optional(),
    description: z.string().optional(),
    verified: z.boolean().default(false), // shown on the site only when true
    order: z.number().default(100),
  }),
});

/** A team/group member that points to a person file (single source of truth). */
const personRef = z.object({ id: reference('people'), role: z.string().optional() });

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
    members: z.array(member).default([]), // legacy: typed names (prefer `people`)
    people: z.array(personRef).default([]),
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
    members: z.array(member).default([]), // legacy: typed names (prefer `people`)
    people: z.array(personRef).default([]),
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
    event: reference('events').optional(), // announcement of a lab event → links to its full page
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
  people,
  collaborators,
  'academic-profile': academicProfile,
  events,
  opportunities,
  funding,
  gallery,
  'course-pages': coursePages,
};
