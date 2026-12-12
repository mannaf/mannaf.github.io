# Content guide

All content is plain files in `src/content/`. Each file = one item. The **file name becomes the item's id and URL** (e.g. `teams/wave-lab.md` → `/teams/wave-lab/`). Ready-made templates with every field are in `templates/`.

## Quick start
`npm run new -- <type> "<Title>" [course-id]` creates a correctly named file from the template, with today's date, as a draft. Types: `news`, `publication`, `research`, `course`, `note`, `team`, `group`, `book`, `resource`. See `docs/HOW_TO_ADD_NEW_POST.md`.

## Rules that apply everywhere
- Front-matter (between the `---` lines) is YAML. Text after it is Markdown; `.mdx` also allows components.
- Maths: `$inline$` and `$$display$$` (KaTeX).
- `draft: true` hides an item on the live site. `order:` (lower first) controls sorting where relevant.
- Files starting with `_` are ignored.
- Paths to your own files start with `/`: `/images/teams/lab.jpg` lives at `public/images/teams/lab.jpg`.
- **Never invent data.** If something is unknown, write `[[PLACEHOLDER: what is missing]]`. It is highlighted in dev and **blocks deployment** until replaced (or the file is set to `draft: true`).
- **References between items** use the other item's file name without extension, e.g. `publications: [2025-fractional-klein-gordon]`. A wrong name fails the build — so links never break silently.

## Profile — `src/content/profile/profile.md`
Name, headline, tagline, emails, positions, education, academic links, and (below the front-matter) your biography. Shown on Home, About, PhD Profile, footer.

## Academic activities — in `profile.md`
Workshops, seminars, committee work, reviewing, training you delivered. Shown on the Teaching page.
```yaml
activities:
  - title: "Workshop on Python for Mathematical Modelling"
    kind: Workshop            # free text: Workshop, Seminar, Committee, Reviewer, Training, Outreach…
    role: Organiser
    organization: Department of CSE, Northern University of Bangladesh
    date: March 2025
    description: Optional one-line description
```

## Collaborators (automatic)
The **Collaborators and co-authors** list on the Research page is generated from the `authors` of your publication files — nothing to maintain. If the same person is spelled two ways in different papers, add one line to `src/data/author-aliases.ts`, e.g. `'Udoy S. Basak': 'Udoy Sankar Basak'`.

## Mannaf Lab
Settings in **`src/data/lab.ts`**: lab name, full name, status line, contact email, research themes, and which People categories are shown (`PEOPLE_CATEGORIES.*.show` — PhD and postdoc are built but switched off). Introduction text: `src/content/pages/lab-overview.md`.

### Add a current student or member
`npm run new -- person "Full Name"` (or copy `templates/person.md` to `src/content/people/full-name.md`). Fill in the fields, then — **only after the person agrees** — set `consent.profile: true` (and `consent.photo: true` if their photo may be shown). Nothing appears before that.

### Move a member to alumni
In their file change `status: current` → `status: alumni`, add `period.end`, and optionally the `alumni:` block (completion year, current position/institution/link). Every page updates automatically.

### Hide someone
`visibility: hidden` (kept in the file, never shown) — or set `consent.profile: false`.

### Roll numbers
The repository is **public**: anything in a content file can be read on GitHub. Keep roll numbers in `private/roll-numbers.yaml` on your computer (the `private/` folder is never uploaded; see `templates/private-roll-numbers.example.yaml`). A roll number may be added to a person file only with `consent.rollNumber: true` — otherwise the build stops. Email and phone fields are rejected.

### Link people to research teams and student groups
Each person has **one** file. In a team or group file list them by file name:
```yaml
people:
  - id: rahim-uddin
    role: Team lead      # optional, role in this team
  - id: karim-hasan
```
Their card then appears on the team/group page, and "Member of: …" appears on their People card. (The older `members:` list still works.)

### Add a collaborator
`npm run new -- collaborator "Full Name"` (or copy `templates/collaborator.md` to `src/content/collaborators/`). Only `name` is required; photo, affiliation and links are shown only if filled in. Write a biography below the `---` to get a profile page. The Collaborators page and menu item appear automatically when the first collaborator exists.

### Events — `src/content/events/`
`npm run new -- event "Seminar on …"` (or copy `templates/event.md`). Required: `title`, `type`, `date`, `summary`. **Upcoming vs past is automatic** from `date`/`endDate` (Bangladesh calendar): upcoming events are listed soonest first, past events newest first; the registration link disappears after the event. The site also rebuilds itself every night at 00:10 so the lists stay correct. Add photos afterwards with `gallery:` (only with permission of the people shown). The Events page and menu item appear when the first event exists. Event photos also appear in the Gallery (see below).

**Announce an event in News:** in the news post add `event: <event-file-name>` — the post shows an "Event details" card and the event page lists the announcement. Keep the full information in the event file, the news post short.

### Join Us — `src/content/opportunities/` and `src/content/funding/`
- **Open/close an opportunity:** in `msc-thesis.md` or `bsc-thesis.md` set `status: open` (or `closed`). While closed, only the title, summary and research areas are shown as "Not currently recruiting"; eligibility, topics, supervision and the "Email to apply" button appear when open. `showWhenClosed: false` hides it completely.
- **Other opportunities** (internship, research assistant, PhD, postdoc, visiting researcher, collaboration): `npm run new -- opportunity "Research internship"`, set `level`, then `status: open` when available.
- **Funding:** files in `src/content/funding/` are shown **only when `verified: true`**. Fill in the official NUB programme name in `nub-research.md`; NST Fellowship is ready in `nst-fellowship.md` (set `verified: true` to show it). Link a funding source to an opportunity with `funding: [nst-fellowship]`.
- Welcome text, application checklist and notes: `JOIN` in `src/data/lab.ts`. Application email: `LAB.contactEmail`. Each opportunity's email subject: its `subject:` field.

### Course sites (MIT OpenCourseWare style)
Each course has its own small site at `/teaching/<course>/` with a section menu (left column on laptops, tabs on phones):
**Course Home · Syllabus · Calendar · Readings · Lecture Notes · Recitations · Assignments · Mathlets · Exams · Video Lectures**.
A section appears only when it has content.
- **Course Home** = the course file in `src/content/teaching/courses/<course>.md` (overview, topics, outcomes).
- **Lecture Notes** = built automatically from the lecture files in `src/content/teaching/notes/<course>/` (table: lecture number, topic, PDF). Put PDFs in `public/files/teaching/<course>/` and set `pdf:` in each lecture file. Example: `notes/math-2103/lecture-01.md`.
- **Every other section** = one Markdown file in `src/content/teaching/course-pages/<course>/<section>.md` — copy `templates/course-page.md`. Write it like a normal page: tables for the calendar, links to PDFs for assignments and exams, YouTube links (on their own line) for video lectures. Change the menu label with `title:` (e.g. "Problem Sets").

### Dummy entries (to replace or delete)
These sample files still hold `[[PLACEHOLDER …]]` text (shown highlighted on the site). Replace the text with real details — or delete the file:
- Past event with photos: `src/content/events/2026-11-15-placeholder-research-meeting.md` (placeholder pictures in `public/images/events/placeholder-research-meeting/`).
- Gallery album: `src/content/gallery/2026-10-05-placeholder-lab-day.md` (pictures in `public/images/gallery/2026/`). While there are fewer than 12 real photos, `GALLERY.forcePage` is `true` so the Gallery page stays visible.
- Former member: `src/content/people/placeholder-alumnus.md` (with a placeholder picture, `public/images/people/placeholder-alumnus.webp`).
- Research team: `src/content/teams/pay-cfd.md` (PAY Computational Fluid Dynamics).
- Resource: `src/content/resources/placeholder-lecture-slides.md` + `public/files/resources/placeholder-resource.pdf`.
- Lecture note: `src/content/teaching/notes/linear-algebra/01-placeholder-lecture.mdx`.

`npm run check:placeholders` lists every placeholder still on the site.

### Hidden for now
- **International Maritime Academy:** the Visiting Lecturer position is commented out in `src/content/profile/profile.md` (remove the `# ` to show it), and the two courses there (`engineering-mathematics.md`, `applied-mathematics.md`) have `draft: true`.

### Students: details and show/hide
Each student's file (`src/content/people/<name>.md`) can hold name, photo, programme, student ID (`studentId`), `semester`, `thesisStart`, `email`, `phone`, thesis title and supervisor. **Everything that is filled in is shown**, except fields listed in `hide:` — for example `hide: [phone, email]` hides the phone number and e-mail on the website. Hideable: photo, studentId, email, phone, programme, institution, session, semester, thesisStart, period, title, supervisor, interests, link, memberOf. To hide the whole person, set `visibility: hidden`.

E-mails and phone numbers are clickable for visitors but disguised in the page code so spam robots can't harvest them. **Remember: the GitHub repository is public**, so anything written in these files can be read on github.com even when it is hidden on the website. To remove a detail completely, delete its line.

### Gallery and Lab life — photos
Photos come from two places, and both feed the **Gallery** (`/lab/gallery/`) and the **Lab life** strip on `/lab/`:
1. **Photos of an event:** add them to the event file under `gallery:` (files in `public/images/events/<event>/`).
2. **Other photos** (a visit, an award, a day in the lab): `npm run new -- gallery "Lab visit to …"` creates an album file in `src/content/gallery/` (or copy `templates/gallery.md`). One file = one album with any number of photos (files in `public/images/gallery/<year>/`). Add `event: <event-file-name>` to join an album to an event — its photos then also show on that event's page.

Each photo has `src`, `alt` (required — describe what it shows), optional `caption` and `credit` (photographer; an album can set one `credit` for all its photos).

**Privacy (required):** if anyone can be recognised in a photo, set `people: true` **and** `peopleConsent: true` — the second only after everyone shown has agreed to the photo being published. A photo with `people: true` but no consent stops the build with a clear message, so it can never go online by accident. To take a photo down, delete its lines (and the file).

**When the Gallery page appears:** the Lab life strip shows as soon as there is one photo. The full `/lab/gallery/` page (and its menu item) appears once there are **12 photos** — or straight away if you set `forcePage: true` in `GALLERY` (`src/data/lab.ts`). The page groups photos by year, then by event or album, with filter buttons by category; clicking a photo opens a full-screen viewer (arrow keys, swipe on phones, photo counter, credit).

**Speed:** small previews (720 px WebP) are made automatically during the build for photos in `public/images/gallery/`, `events/` and `news/`; the viewer loads the full photo only when opened. Still run `npm run images` before committing large camera photos (it shrinks them to 1600 px).

### Co-authors
The **Co-authors** list on the Research page is built automatically from your publications — co-authors are not automatically collaborators. To add **verified** details (affiliation, profile link, photo) for a co-author, add a line to `src/data/coauthors.ts`. If a collaborator file has `coauthorName` matching a co-author, the two are linked (badge on the co-author card; joint papers on the profile).

## Sight-angle model (logo, figure, animation)
Your MATLAB sight-angle script is ported to **`src/lib/sight.ts`** (same function names: `wrap360`, `angleDiff`, `pointsInSector`, `inArcStartEnd`, `randomPoints`). `npm test` re-runs your MATLAB `selfTest()` cases; it also runs on GitHub before every deployment.
- **Interactive animation in any `.mdx` page:** `<SightSector />` — optional settings, e.g. `<SightSector sight={120} radius={40} points={60} caption="…" />`.
- **Mannaf Lab logo:** drawn by the model in `src/lib/lab-mark.ts` (dots coloured by `pointInSector`). Files for slides/documents: `public/images/logo/mannaf-lab-mark.svg` and `.png` (512 px).
- **Research figure:** `public/images/research/sight-sector-model.png` (one frame of the animation with the MATLAB default inputs).
- After changing the model or the logo: `npm run sight-assets` regenerates the logo files and figure.

## Academic Profile (career stage)
Edit **`src/data/academic-profile.ts`**:
```ts
profileMode: 'phd-applicant',   // 'phd-applicant' | 'postdoctoral' | 'general-researcher' | 'hidden'
showInNavigation: true,
```
- The page lives at `/academic-profile/` (the old `/phd/` redirects there). Its heading, menu label, homepage card and share image follow the mode.
- Text for each mode: `src/content/academic-profile/phd-applicant.md`, `postdoctoral.md`, `general-researcher.md` — only the active mode's text is published (placeholders in the others don't block deployment).
- `hidden`: no page is built at all — not in the menu, sitemap, search or homepage. (The Markdown files remain in the public repository, so keep anything confidential out of them.)

## Page texts — `src/content/pages/`
Longer editable texts used on fixed pages: `teaching-philosophy.md` (Teaching), `phd-statement.md` (PhD Profile; `intro` = one-line summary), `contact.md` (Contact). Edit the Markdown; keep the file names.

## Profile extras
In `profile.md`: `skills` (groups of items), `languages`, `training` (`kind: workshop | training`), `talks` (conference presentations: title, authors, event, venue, date, kind, note) — shown on About, Research and PhD Profile.

## Publications — `src/content/publications/`
Required: `title`, `authors`, `year`, `type`, `venue`. Optional: `volume`, `issue`, `pages`, `doi` (bare `10.xxxx/...`), `url`, `pdf`, `quartile`, `keywords`, `status`, `featured`.
Write your own name as **`Md. Abde Mannaf`** in `authors` so it is highlighted. Abstract = body text.
```yaml
---
title: "Optical soliton solutions of the M-fractional paraxial wave equation"
authors: ["Md Habibul Bashar", "Md. Abde Mannaf", "M. M. Rahman", "Mst Tania Khatun"]
year: 2025
type: journal
venue: "Scientific Reports"
volume: 15
issue: 1
pages: "1416"
doi: 10.1038/s41598-024-74323-6
quartile: Q1
---
```

## Research projects — `src/content/research/`
Required: `title`, `summary`, `status` (`ongoing|completed|planned`). Link papers with `publications: [...]` and a team with `team: <team-id>`. Body: background, methods, figures (`![caption](/images/research/fig1.png)`).

## Courses — `src/content/teaching/courses/`
Required: `title`, `institution`, `status` (`current|past`), `summary`. The file name is the course id used by notes, resources and groups.

## Lecture notes — `src/content/teaching/notes/<course-id>/`
Required: `title`, `course` (course id). Optional `lecture` number, `date`, `pdf`. Write the note in MDX with LaTeX, or attach a PDF. URL: `/teaching/notes/<course-id>/<file-name>/`; notes are ordered by `lecture` and get previous/next links.

## Research teams — `src/content/teams/`
Required: `name`, `area`, `summary`. Optional objectives, members, projects, publications, cover, participation text.

## Student groups — `src/content/student-groups/`
Required: `name`, `purpose`, `summary`. Optional course link, session, activities (title/date/description), projects, achievements, resources, members.

### Privacy for members (teams and groups)
- Only `name`, `role`, `affiliation` are shown. **There are no email or phone fields.**
- `public: false` → the person is never shown.
- `photo` or `link` require `consent: true` (the build fails otherwise). Only set it after the person has agreed.
- List only real members and real achievements.

## Books — `src/content/books/`
Required: `title`, `authors`. Optional year, status, publisher, ISBN, cover, url, pdf.

## Resources — `src/content/resources/`
Required: `title`, `type`, `summary`, and either `file` (in `public/files/resources/`) or `url`. Optional `course` link.

## News — `src/content/news/`
Required: `title`, `date` (YYYY-MM-DD), `summary`. Optional `tags`, `link`. News also feeds `/rss.xml`.

## Logo
By default the header shows your name in the serif font. To use your own logo:
1. Put the file in `public/images/logo/` — SVG (best) or PNG with a transparent background, roughly 64–128 px tall.
2. In `src/data/settings.ts` set `LOGO.image: '/images/logo/your-logo.svg'`.
3. Optional: `imageDark` for a light version used in dark mode; `showName: false` to show the image without your name; `height` (default 32 px).
4. Browser-tab icon: replace `public/favicon.svg` with a square version of your logo.

To go back to the text logo, set `image: ''`.

## How many items are shown
Edit `src/data/settings.ts` (plain numbers):

| Where | Default | Setting |
|---|---|---|
| Homepage: research projects / featured publications / teams / groups / books / latest news | 2 / 5 / 2 / 2 / 2 / 3 | `HOME.*` |
| News page | 10 per page, then `/news/2/`, `/news/3/`… with page links | `NEWS_PER_PAGE` |
| Publications page | **all on one page**, grouped by year, with search and year/type filters | — (by design) |
| Research, Teaching, Teams, Groups, Books, Resources | all on one page | — |

## Images and videos
Works in **news, research projects, research teams, student groups, courses and lecture notes**.

### 1. Put the files in the repository
| What | Folder | Refer to it as |
|---|---|---|
| Images | `public/images/news/` (or `research/`, `teams/`, `groups/`) | `/images/news/photo.jpg` |
| Video files | `public/videos/` | `/videos/talk.mp4` |

Images: JPG/WebP, about 1600 px wide, under ~500 KB. Videos: GitHub rejects files over 100 MB — **for anything longer than a short clip, upload to YouTube or Vimeo and paste the link** (faster for visitors too).

### 1b. Shrink images before committing (recommended)
`npm run images` resizes photos wider than 1600 px and recompresses them (only if smaller). For a new profile photo it also creates the `-360`/`-720` sizes used for fast, sharp loading. Run `npm run images -- news` to do one folder only.

### 2a. The easy way: fields at the top of the file
```yaml
cover: /images/news/award.jpg        # news only: shown at the top and as a thumbnail in lists
coverAlt: "Receiving the award at …"
gallery:                             # photo grid; click to enlarge, arrow keys to browse
  - src: /images/news/award-1.jpg
    alt: "Describe the photo"
    caption: "Optional caption"
videos:                              # one or more
  - url: https://www.youtube.com/watch?v=XXXXXXXXXXX   # or youtu.be/…, a Vimeo link, or /videos/clip.mp4
    title: "Talk at the BMS conference"
    caption: "Optional caption"
```
Videos and galleries appear after the text.

### 2b. Inside the text: save the file as `.mdx`
```mdx
Ordinary Markdown image (works in .md too):
![Students presenting their project](/images/groups/poster-day.jpg)

<Figure src="/images/research/fig2.png" alt="Phase portrait" caption="Figure 2. Phase portrait of the reduced system." />

<Video url="https://youtu.be/XXXXXXXXXXX" title="Simulation of collective motion" />

<Gallery images={[
  { src: '/images/teams/meeting-1.jpg', alt: 'Team meeting' },
  { src: '/images/teams/meeting-2.jpg', alt: 'Whiteboard discussion' },
]} />
```
No import line is needed — `Figure`, `Video`, `YouTube` and `Gallery` are always available in `.mdx` files.

### Privacy and speed
YouTube/Vimeo players load **only when the visitor presses play** (privacy-enhanced embeds: no tracking before that). Only publish photos of students with their permission.

## Search
The site search index is rebuilt automatically on every deploy — nothing to do. It only works on the built site (`npm run build && npm run preview`), not in `npm run dev`.

## Checking your work
`npm run dev` shows errors in the terminal and browser. On GitHub, a failed build appears in the **Actions** tab with the file name and field. Nothing broken is ever deployed.
