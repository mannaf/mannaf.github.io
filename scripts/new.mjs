// Create a new content file from a template.
// Usage:  npm run new -- <type> "<Title>" [course-id]
// Types:  news | publication | research | course | note | team | group | book | resource | person | collaborator | event | opportunity | funding | gallery
// Example: npm run new -- news "Paper accepted in Chaos, Solitons & Fractals"
//          npm run new -- note "Lecture 3 — Exact equations" differential-equations
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const TYPES = {
  news: { template: 'news.md', dir: 'src/content/news', dated: true },
  publication: { template: 'publication.md', dir: 'src/content/publications', yearPrefix: true },
  research: { template: 'research-project.md', dir: 'src/content/research' },
  course: { template: 'course.md', dir: 'src/content/teaching/courses' },
  note: { template: 'lecture-note.mdx', dir: 'src/content/teaching/notes', ext: '.mdx', needsCourse: true },
  team: { template: 'research-team.md', dir: 'src/content/teams', titleField: 'name' },
  group: { template: 'student-group.md', dir: 'src/content/student-groups', titleField: 'name' },
  book: { template: 'book.md', dir: 'src/content/books' },
  resource: { template: 'resource.md', dir: 'src/content/resources' },
  person: { template: 'person.md', dir: 'src/content/people', titleField: 'name', noDraft: true },
  collaborator: { template: 'collaborator.md', dir: 'src/content/collaborators', titleField: 'name' },
  event: { template: 'event.md', dir: 'src/content/events', dated: true, noDraft: true },
  opportunity: { template: 'opportunity.md', dir: 'src/content/opportunities', noDraft: true },
  funding: { template: 'funding.md', dir: 'src/content/funding', titleField: 'name', noDraft: true },
  gallery: { template: 'gallery.md', dir: 'src/content/gallery', dated: true },
};

const [type, title, course] = process.argv.slice(2);
const cfg = TYPES[type];
const fail = (msg) => { console.error(`✗ ${msg}`); process.exit(1); };
if (!cfg || !title) fail(`Usage: npm run new -- <${Object.keys(TYPES).join('|')}> "<Title>" [course-id]`);

const d = new Date();
const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; // local date
const slug = title.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 8).join('-');

let dir = cfg.dir;
if (cfg.needsCourse) {
  const courses = readdirSync('src/content/teaching/courses').map((f) => f.replace(/\.mdx?$/, ''));
  if (!course || !courses.includes(course)) fail(`Give a course id as the third argument. Available: ${courses.join(', ')}`);
  dir = join(dir, course);
}
const name = `${cfg.dated ? `${today}-` : cfg.yearPrefix ? `${today.slice(0, 4)}-` : ''}${slug}${cfg.ext ?? '.md'}`;
const target = join(dir, name);
if (existsSync(target)) fail(`${target} already exists`);

const field = cfg.titleField ?? 'title';
let text = readFileSync(join('templates', cfg.template), 'utf8')
  .replace(/^# Copy to .*\n/m, '')
  .replace(new RegExp(`^${field}: .*$`, 'm'), `${field}: ${JSON.stringify(title)}`)
  .replace(/^date: \d{4}-\d{2}-\d{2}/m, `date: ${today}`);
if (course) text = text.replace(/^course: <course-id>.*$/m, `course: ${course}`);
if (!cfg.noDraft) text = text.replace(/^draft: false$/m, 'draft: true   # change to false when ready to publish');

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, text);
const notes = { person: 'Not shown until consent.profile is set to true (after the person agrees).', event: 'Set the date; it appears under Upcoming or Past automatically.', opportunity: 'Shown as open only after you set status: open.', funding: 'Shown only after you set verified: true.', gallery: 'Put the photos in public/images/gallery/<year>/ and list them under photos:.' };
console.log(cfg.noDraft ? `✓ Created ${target}\n  ${notes[type] ?? ''}` : `✓ Created ${target}\n  It starts as draft: true (visible in npm run dev only). Fill it in, then set draft: false.${notes[type] ? `\n  ${notes[type]}` : ''}`);
