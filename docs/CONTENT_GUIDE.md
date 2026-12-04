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
