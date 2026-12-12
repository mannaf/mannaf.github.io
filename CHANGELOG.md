# Changelog

## [1.4.1] — 2026-12-13 · Research team: PAY Computational Fluid Dynamics (not yet deployed)
- New research team **PAY Computational Fluid Dynamics (CFD)** (`src/content/teams/pay-cfd.md`) with members Md. Abde Mannaf, Md. Yousuf Ali and Proloy Chandra Pal, with photos. Overview, objectives, related publications and "how to join" drafted for the owner to review.
- The placeholder team "Research team name" was removed.
- Team cards (home, lab overview, Research Teams) now show photos of all team members, including members who are not lab students; member boxes on team pages restyled.

## [1.4.0] — 2026-12-13 · Homepage redesign: spacing, cards, buttons (not yet deployed)
- **Buttons:** one shared style site-wide: 44 px tall, rounded, soft shadow, lift on hover. Optional icons (arrow, download, mail, external). Used on the home, lab, PhD profile, books and 404 pages.
- **Hero:** tagline left-aligned (no justified gaps); buttons "Explore my research →", "Download CV" (download icon) and "Contact" (mail icon).
- **At-a-glance cards:** same style as all other cards (rounded, colour bar); 2 × 2 on phones instead of four stacked cards.
- **Research profile:** research interests shown as coloured tags in a side card; new row of figures taken from the site's own content (publications, research projects, student groups, books), each linking to its page. Removes the tall empty column.
- **Publications:** each item is now a bordered card (homepage and Publications page).
- **Teaching:** course shown as a card (code · term, summary, number of lecture notes); the Resources card moved here, so "Courses and resources" fills one row.
- **Mannaf Lab:** team and group cards in three columns on wide screens.
- **Books:** own section with book covers, subtitle, edition and "View →".
- **Contact box:** extra wave and gap above it removed; profile links as pills; both email addresses as buttons.

## [1.3.3] — 2026-12-13 · Tighter spacing (not yet deployed)
- Page headers: less space above the title (96 → 48 px on desktop), between title, intro and the wave line, and below the wave line before the content. The title now sits 76 px below the menu instead of 128 px.
- Space between sections reduced (80 → 56 px desktop, 40 px phone); section headings, lab header, course header, detail pages, footer and home page sections tightened to match.
- Pages are 3–12 % shorter; no content removed.

## [1.3.2] — 2026-12-12 · Full-width, justified text (not yet deployed)
- Page intros and all long text (biography, teaching philosophy, research statement, project pages, course pages, contact, news, teams, groups, lab) now use the full page width instead of a narrow column.
- Paragraphs are justified with automatic hyphenation on tablets and desktops; on phones (under 480 px wide) they stay left-aligned to avoid large gaps between words. Tables, captions and maths stay left-aligned.
- Book covers have fixed sizes so the page does not shift while loading.

## [1.3.1] — 2026-12-12 · Cards, collaborator photos, People filter (not yet deployed)
- **One card design everywhere** (research, courses, teams, student groups, books, lab overview): colour bar, eyebrow with dot, serif title, summary limited to 3 lines, footer with member photos, facts and "View →". Student-group cards show Thesis/Project + semester, the thesis title and the members' photos; team cards show members; research cards show publications.
- **Collaborator cards** redesigned (large photo, designation in colour, affiliation, interest tags, joint papers, links, "Profile →"); **photos added** for Udoy Sankar Basak, Md. Habibul Bashar and Md. Ekramul Islam.
- **People filter fixed:** choosing a group no longer hides the other filter buttons (they shared a marker with the group sections). New options: Undergraduate Researchers and Alumni; the principal investigator always stays visible.
- Thesis groups listed before project groups everywhere.
- MATH-2103 Video Lectures page tidied (owner's Lecture 1 video kept); course-page template no longer contains example text that can end up on the site.

## [1.3.0] — 2026-12-12 · Course sites, MATH-2103, logo colours (not yet deployed)
- **MIT-style course sites:** `/teaching/<course>/` with a section menu — Course Home, Syllabus, Calendar, Readings, Lecture Notes, Recitations, Assignments, Mathlets, Exams, Video Lectures (each shown only when it has content). New `course-pages` collection + `templates/course-page.md`; Lecture Notes is a table built from the course's lecture files with PDF links and file sizes.
- **MATH-2103 Matrix, Vector and Coordinate Geometry** (Fall 2026, current) with 12 lecture PDFs (Lecture 9 = the v2 file; Lecture 8 = Lecture_8.pdf — Lecture_8_v2.pdf was a copy of Lecture 7 and was not used).
- **Lab logo recoloured** in the site palette: deep navy tile (as the lab header and footer), teal sight sector, white/amber points from `pointInSector()`, coral observer; logo files regenerated.
- **Phone menu:** name and Close button stay pinned at the top while the menu scrolls; the close button now says "Close".
- Synced owner's GitHub edits (course statuses, new course file, Astro 7.5.1 upgrade). **Restored remark-math ^6 and rehype-katex ^7** — the downgrade to remark-math 3 / rehype-katex 1 stopped equations rendering.

## [1.2.2] — 2026-12-11 · Menu reorganised, lab logo in header (not yet deployed)
- **Menu:** About ▾ (Biography, PhD Profile, CV (PDF)) · Research · Publications · Teaching ▾ · Mannaf Lab ▾ · News · Contact — 7 items, all visible from 1180 px; narrower screens move items into "More" automatically.
- **Header logo:** the Mannaf Lab mark next to "Md. Abde Mannaf" (`LOGO.image` in src/data/settings.ts). On phones under 400 px the theme switch moves into the Menu ("Light / dark mode") so the header fits; under 360 px the mark is hidden.
- Dropdown descriptions no longer cut off; "Student Groups" described as thesis and project groups.
- Colour review (all pages, light and dark): cover images are slightly dimmed in dark mode so white figures don't glare.

## [1.2.1] — 2026-12-11 · Menu, text selection, People cards (not yet deployed)
- **Main menu:** "More" removed — News and Contact are top-level. On tablets and laptops all items sit in one row; when space runs out, items move one by one from the right into an automatic "More" menu (768 px: About, Research, Publications + More; 1024 px: everything but News and Contact; ≥1180 px: everything). Phones: the menu button now says "Menu".
- **Text selection:** selected text is now solid accent with paper-coloured text, readable on every background (it was almost invisible on the lab header and footer).
- **Lab tabs** stay fixed under the main menu on phones too.
- **People:** members are shown in their thesis/project groups (group name, semester and title once), with redesigned cards — larger photo, a tidy details list (student ID, semester, started) and e-mail/phone with icons. Filter buttons by group. Group pages use the same cards.
- Contact page links students to Join Us.
- Synced owner's edits from GitHub (profile.md, CV PDF).
- Verified: build clean; HTML valid; 5,190 internal links, 0 broken; axe 0 violations on 59 pages × light/dark; 12-viewport audit: no overflow, no small text, no small tap targets.

## [1.2.0-content2] — 2026-12-11 · Student details (not yet deployed)
- 15 B.Sc. students with full names, photos (face-centred crops), student IDs, semester, thesis start, e-mail and phone (owner's decision; all shown). Thesis Groups 01–04 and Project Group 01 with titles and descriptions; Thesis Group 04 is new.
- New person fields `studentId`, `semester`, `thesisStart`, `email`, `phone`, and a per-person `hide: [...]` list to hide any field on the website.
- E-mails and phone numbers are assembled in the browser (stored reversed in the HTML) so visitors can click them but spam harvesters can't read them; phone links dial +880.
- Undergraduate cards say "Thesis" for thesis-group members, "Project" otherwise.
- Verified: astro check clean; HTML valid; 4,197 internal links, 0 broken; axe 0 violations on lab and group pages (light/dark); no overflow on phones.

## [1.2.0-content1.1] — 2026-12-10 · Footer (not yet deployed)
- Removed "Site last updated … · Built with Astro · Hosted on GitHub Pages" from the footer (owner's request); the footer bottom line now shows only "© year Md. Abde Mannaf". The "Last updated" date on individual pages is unchanged.

## [1.2.0-content1] — 2026-12-10 · First batch of real content from the owner (not yet deployed)
### Added
- **Publication 11:** Rana et al., "First-Principles Study … XGaO₂ (X = Rb and Cs) …", *Advanced Physics Research* 5(9), e70153 (2026), doi:10.1002/apxr.70153. Abstracts and keywords for all 11 papers.
- **Research:** two new projects — "First-principles study of XGaO₂ (X = Rb, Cs) for green energy" (completed) and "Machine learning and data-driven modeling" (ongoing, lab); methods and results written for the collective-motion and soliton projects (drafts for the owner to edit; three findings left as placeholders).
- **Teaching:** descriptions for all six courses and a teaching philosophy (drafts for the owner to edit).
- **PhD profile:** summary, motivation and three research directions (drafts for the owner to edit).
- **Mannaf Lab:** 12 B.Sc. students (names, programme, semester; Thesis Groups 01–03 and Project Group 01 as student groups; no phone numbers or e-mails anywhere; student IDs only in the git-ignored `private/roll-numbers.yaml`); collaborators Udoy Sankar Basak, Md. Habibul Bashar and Md. Ekramul Islam (linked to their co-authored papers); event "How to Write a Thesis with LaTeX" (11 Jan 2027, 10:00–15:00, Room 105, NUB); BSc opportunities **open** (information theory, machine learning, collective behavior); funding listed: NUB and the NST Fellowship.
- **Books:** *Applied Mathematics for Maritime Studies* and *Spherical Trigonometry* (First Edition, with covers; status "forthcoming" until confirmed).
- **Logo options:** "M" and "AM" monograms (not yet switched on).
### Changed
- International Maritime Academy hidden: position commented out, its two courses set to draft; teaching intro updated.
- Removed dummy entries replaced by real content (MSc/undergraduate sample people, sample collaborator, sample seminar and workshop, sample student group).
### Fixed
- "1 publications" on research cards; larger tap area on co-author "Collaborator · profile" badges.
### Verified
- 0 errors/warnings/hints; model self-test passes; axe 0 violations on 57 pages × light/dark; HTML valid (58 files); 0 broken links (4,010 checked); new pages pass the 12-viewport audit; personal-data scan: no phone numbers, e-mails or student IDs anywhere in the site files or the built site.

## [1.1.0-round3.2] — 2026-12-10 · Lab name (not yet deployed)
- Lab full name and subtitle set to **"Collective Behavior & Complex Systems"** (owner's choice); the name stays "Mannaf Lab". Used in the lab header, the lab overview's search description and the lab share image (`src/data/lab.ts` → `fullName`, `descriptor`).

## [1.1.0-round3.1] — 2026-12-10 · Site-wide audit: Lab chrome, colours, dummy content (not yet deployed)
### Changed — Lab section
- Name repetition removed: first screen of a lab page now shows "Mannaf" 3 times (was 6–7). Dropped the "← Md. Abde Mannaf" link in the lab menu (the site logo already goes home), the "MANNAF LAB" label above page titles, "of Mannaf Lab" in page intros, and the PI row in "At a glance" (the PI card follows). Wordmark subtitle: "Nonlinear Dynamics and Applied Mathematics".
- Lab menu: text tabs with an indigo underline (same language as the main menu) instead of filled pills; sticky on tablet/desktop only. Inner lab headers are more compact (small wordmark, then the title).
### Changed — colours
- Harmonised palette: all seven strong tones at equal OKLCH lightness — teal #0a6a65, indigo #454ead, terracotta #993919, bronze #7e5104, forest #1d6d3c, berry #96325c, blue #016390 (dark mode: #88d9d1, #b4c1ff, #ffae93, #f0bd7d, #8fdca4, #ffa9cb, #83d1ff). Previous palette for reference: #0d6d66, #4338ca, #b13a0a, #8a5a05, #137138, #be185d, #0369a1.
- Lab header band and footer share one deep navy (`--deep` #1c2141). Logo files, model figure and share images regenerated with the new colours.
### Added
- Clearly marked dummy content so every section is visible: 3 events (2 upcoming, 1 past with photos), 1 gallery album, 3 people (MSc, undergraduate, alumnus), 1 collaborator, 1 resource (placeholder PDF), 1 lecture note. `GALLERY.forcePage: true`.
- Placeholder markers now render (highlighted) in people, collaborator, event, gallery, resource and lecture-note components; stripped from page titles, breadcrumbs, alt text and the photo viewer.
### Fixed
- Events: when several upcoming events finish between rebuilds, the browser now lists them newest-first under "Past" (was oldest-first). Filter buttons in a fixed order.
- Event cards count photos from linked albums too.
- Collaborators page heading order (cards are h2 there); member avatars on the lab overview have a proper accessible name; placeholder markers keep their contrast on tinted cards; resource download links have a larger tap area.
### Verified
- Events + Gallery functional tests 31/31 (incl. simulated dates 25 Jan and 1 Mar 2027); axe 0 violations on 52 pages × light/dark; HTML valid (53 files); 0 broken links (3,626 checked); 12 viewports × 27 pages: no overflow, no text < 12 px; Lighthouse mobile: Home 96/100/100/100, lab overview, events, gallery, people, publications 100×4, research project 99/100/100/100; CLS 0.

## [1.1.0-round3] — 2026-12-10 · Gallery / Lab life, design review, full regression (not yet deployed)
### Changed — design review
- **Light theme by default.** The site always opens light; dark only when the visitor picks it with the toggle (remembered per browser). The device's dark setting is no longer followed; the browser bar colour follows the chosen theme.
- Homepage key facts: the four solid colour blocks became white cards with a coloured top rule and label (same family as the research cards) — calmer, more premium, still colourful.
- **True italics** for Newsreader and Inter (previously the browser faked them by slanting): hero subtitle, emphasis in texts.
- Journal names in publication lists set in serif italic (academic convention) instead of coral.
- Model read-out uses the site font with tabular figures (was a system monospace) and is filled in immediately, even while paused or off-screen.
- Cover images on research, team, group and news pages carry their real width/height (no layout shift).
- 404 and other no-index pages no longer declare a canonical URL.
### Added — Gallery / Lab life
- `gallery` collection (`src/content/gallery/`, one file per album; `npm run new -- gallery "…"`, `templates/gallery.md`); albums can join an event with `event:`.
- Photo fields everywhere (`gallery:` lists): `credit`, `people`, `peopleConsent`. **A photo marked `people: true` without `peopleConsent: true` stops the build.**
- `/lab/gallery/`: by year, then by event/album; category filters; at most 6 tiles per album with "+N"; appears at 12 photos or with `GALLERY.forcePage` (`src/data/lab.ts`); menu and lab-bar item, share image and sitemap follow automatically.
- "Lab life" strip (newest 6 photos) on `/lab/` as soon as one photo exists.
- Event pages also show photos from albums linked to them.
- Automatic 720 px WebP previews at build time (`src/pages/thumbs/`) for photos in `public/images/gallery|events|news/`.
- Photo viewer upgraded everywhere: full-screen, counter, caption + credit, swipe on touch, neighbour preloading, scroll lock, focus returns to the opened photo.
### Verified
- 0 errors/warnings/hints; `npm test` passes. axe: 0 violations — 44 pages × light/dark (real site) and 48 pages × light/dark with test photos, including the open viewer. HTML valid (45 + 49 files). 0 broken internal links. 12-viewport layout audit: no overflow, no text < 12 px, no small tap targets. Lighthouse mobile: Home 96/100/100/100, /lab/ 100×4, Publications 100×4, research project 99/100/100/100, Gallery (test photos) 100×4; CLS 0 everywhere.
- Gallery behaviour tested with synthetic test images (removed afterwards): threshold, `forcePage`, consent refusal, event/album merge, filters, keyboard, touch swipe (emulated phone), focus return.

## [1.1.0-round2.1] — 2026-12-10 · Deep audit + sight-angle logo and animation (not yet deployed)
### Audit (12 viewports × 18 pages, measured + visual)
- Fixed horizontal overflow at 320 px (section headers now wrap their "View all" link).
- Minimum text size 12 px (homepage key-fact labels were 11.2 px).
- Larger tap targets for standalone links (View all, DOI/PDF/Publisher, breadcrumbs, BibTeX toggle, RSS, emails).
- Lab menu bar: fade on the side with hidden items; current page scrolled into view.
- Footer links grouped into Academic / Mannaf Lab / More.
- Less top padding on page headers on phones.
### Added — from the owner's MATLAB sight-angle script
- `src/lib/sight.ts`: faithful TypeScript port (`wrap360`, `angleDiff`, `pointsInSector`, `inArcStartEnd`, `randomPoints`, seeded RNG); `scripts/test-sight.mjs` reproduces the MATLAB `selfTest()` (12 cases) + 5 port checks; `npm test` runs in CI before deployment.
- **Mannaf Lab logo** drawn by the model (`src/lib/lab-mark.ts`), replacing the soliton glyph; SVG/PNG files in `public/images/logo/`.
- **Animation** `lab/SightSector.astro`: live hero on `/lab/` (desktop), interactive figure on the "Information flow in collective motion" project (sight angle, radius, points, direction, play/pause, live read-out, legend); reduced-motion aware; pauses off-screen.
- Research figure `public/images/research/sight-sector-model.png` (cover of the project, its share image).
- `<SightSector />` available in all `.mdx` content; `npm run sight-assets`.
### Changed
- `collective-information-flow` research file is now `.mdx` (same URL).
### Verified
- 0 errors/warnings; axe 0 violations (44 pages × 2 themes); 45 HTML files valid; no broken links; Lighthouse mobile: Home 98/100/100/100, /lab/ 100×4, research project 100×4 (CLS 0).

## [1.1.0-round2] — 2026-12-10 · Mannaf Lab, Round 2 (not yet deployed)
### Audit fixes (Round 1)
- People filter left an empty "Alumni" heading when filtering to a category without alumni — sections now hide when empty.
- YouTube/Vimeo links written in plain Markdown loaded the player immediately; now click-to-load like `<Video>` (global handler in BaseLayout). Verified: 0 requests to YouTube before the visitor presses play.
- Initials skip Bangla honorifics (মোঃ, মোছাঃ, ডঃ); lab overview takes the PI name from the profile.
- Gallery viewer: valid HTML (no empty `src`, buttons outside `<figure>`).
### Added
- **Academic Profile modes** (`src/data/academic-profile.ts`: `profileMode`, `showInNavigation`) — `/academic-profile/` with mode-specific heading and sections; per-mode texts in `src/content/academic-profile/`; `/phd/` → 301-style redirect (noindex, canonical); `hidden` builds nothing (menu, sitemap, homepage card and share image follow). All four modes and the menu switch tested.
- **Events**: `events` collection, `/lab/events/` (upcoming soonest-first, past newest-first, type filter), event pages (poster, speakers, organizers, registration while upcoming, gallery, related research/publications/news); browser-side correction of upcoming/past between builds; nightly rebuild (cron 18:10 UTC); news `event:` link both ways; next events on `/lab/`.
- **Join Us** `/lab/join-us/`: `opportunities` (MSc and BSc files, closed until opened) and `funding` (shown only when `verified: true`; NUB placeholder, NST Fellowship) collections; checklist; email-to-apply with per-opportunity subject; availability and funding disclaimers.
- Menu and lab bar: Events (appears when events exist), Join Us.
- Templates and `npm run new -- event|opportunity|funding`.
### Verified
- 0 errors/warnings/hints; axe 0 violations (50 pages × 2 themes with sample data; 44 × 2 without); HTML valid; no broken links; no overflow at 360 px; event date logic tested with a simulated later date.

## [1.1.0-round1] — 2026-12-10 · Mannaf Lab, Round 1 (not yet deployed)
### Added
- Mannaf Lab identity: wordmark with soliton glyph, lab layout (indigo band + lab menu bar), settings in `src/data/lab.ts`, intro in `src/content/pages/lab-overview.md`.
- `/lab/` overview: themes (collective behavior first), research projects, PI summary, members snapshot, teams & groups, collaborators, contact call-to-action.
- `/lab/people/`: PI profile from `profile.md` (3-paragraph bio), current members and alumni by category, category filter (≥ 12 people), privacy-first (consent required; hidden profiles; PhD/postdoc categories switched off).
- `people` collection (one file per person) with strict schema: rejects email/phone; roll number only with consent; photo only with consent. `private/` git-ignored for roll numbers.
- Teams and groups reference people (`people: [{ id, role }]`); cards on team/group pages; "Member of" on People cards.
- `collaborators` collection, `/lab/collaborators/` (generated only when collaborators exist) and profile pages (only when there is a bio, projects or joint papers).
- Co-authors: renamed section on Research, optional verified details (`src/data/coauthors.ts`), "Collaborator" badge linking co-authors to curated profiles.
- Templates `person.md`, `collaborator.md`; `npm run new -- person|collaborator`.
- Plain-Markdown media embedding (remark-media) switched on.
### Changed
- Main menu: "Mentoring" → "Mannaf Lab" (two columns: The Lab / Activities); Research Teams and Student Groups index pages use the lab layout; team/group breadcrumbs start at Mannaf Lab; homepage section renamed.
### Verified
- 0 errors/warnings/hints; axe 0 violations on 42 pages × 2 themes; 43 HTML files valid; no broken links; no overflow at 360 px; Lighthouse /lab/ 99/100/100/100, /lab/people/ 100/100/100/100; privacy tests (hidden, no-consent, category off, roll number, photo, email/phone, bad references) all pass.

## [1.0.0] — 2026-12-04 · Phase 8 preparation: first deployment
### Changed
- Placeholder check is now a switch: `ALLOW_PLACEHOLDERS: 'true'` in the deploy workflow publishes with placeholders (owner's choice for the first release); `'false'` blocks deployment.
- `engines.node` set to `>=22.23.4` (Astro 7 requirement).
### Verified
- Clean-room CI reproduction: `npm ci` from lockfile → placeholder check → `astro check` → build (41 pages, 35 share images, search index) succeeds; "Last updated" dates read from Git history.
### Docs
- DEPLOYMENT_GUIDE: exact one-time setup, placeholder switch, live-site checklist.

## [1.0.0-rc.1] — 2026-12-04 · Phase 7: testing
### Fixed
- Content invisible without JavaScript (fade-in now applies only when JS runs).
- Contrast of key-fact card labels; keyboard access to scrollable BibTeX blocks; label on the search input; heading order on news tag pages; filter form submit button; duplicate `h1` on the style guide.
- No-JS mobile navigation fallback ("Menu ↓" → footer links).
- Meta descriptions normalised to 70–160 characters; placeholders never leak into metadata.
### Changed
- Share images are JPEG (~75 KB instead of ~420 KB); `sharp` is now a direct dev dependency.
### Added
- `docs/TEST_REPORT.md` with full results.

## [0.9.0] — 2026-12-04 · Pre-audit improvements
### Added
- Google Scholar (Highwire) `citation_*` meta tags on every publication page.
- schema.org JSON-LD: `Person` (Home, About, PhD), `WebSite` with search action (Home), `ScholarlyArticle` (publication pages).
- Per-page share images (35) generated at build with satori + resvg — no external service; `og:image:width/height/alt`.
- Collaborators and co-authors section (Research page), computed from publication author lists; name-variant aliases in `src/data/author-aliases.ts`; each name links to the filtered publication list.
- Academic activities (profile field `activities`, shown on Teaching) with placeholders.
- Search pop-up (Ctrl/⌘+K or "/"), lazy-loaded.
- Font preloading (Inter, Newsreader latin woff2).
- Responsive portrait (360/720 px WebP + JPEG, higher-resolution re-crop) via `ui/ProfilePhoto.astro`; `npm run images` optimiser.
- "Last updated" date on detail pages (from Git history) and site build date in the footer; workflow uses `fetch-depth: 0`.

## [0.8.0] — 2026-12-04 · Premium menu refinement
### Changed (owner-approved)
- Menu icons removed: desktop dropdowns are text with a small coloured dot; thin coloured top rule.
- Mobile menu is a clean serif list with coloured left rules (replaces the icon-tile grid).
- Multicolour "M" mark removed; text logo (name) restored.
### Added
- Optional image logo: `LOGO` in `src/data/settings.ts` (`image`, `imageDark`, `showName`, `height`), rendered by `layout/Logo.astro`.
### Removed
- `layout/NavIcon.astro` and icon fields in navigation data.

## [0.7.0] — 2026-12-04 · Colourful menu + item counts
### Changed
- Colourful navigation: per-section colours and icons, tinted hover pills, coloured active underline, dropdown panels with colour-coded icon tiles; hover-to-open on mouse devices (click/tap/keyboard still work).
- Mobile menu redesigned as a grid of colour-coded tiles with icons.
- Multicolour "M" logo mark beside the name.
- PhD Profile tone changed to rose so every top-level menu item has its own colour.
### Added
- `src/data/settings.ts`: homepage counts and news page size in one place.
- News pagination (10 per page; `/news/2/` …) with numbered page links.
### Fixed
- Hover-then-click on a dropdown no longer closes it immediately.

## [0.6.0] — 2026-12-04 · Colourful theme + images and videos
### Changed (visual — approved by owner request "my website must be colourful")
- Seven-tone palette (teal, indigo, coral, amber, green, rose, sky); each section has its own tone on page headers (tinted band, coloured eyebrow and wave), section headers, cards (coloured top bar), links in detail pages.
- Homepage: multicolour hero wash and soliton wave, coloured research-area line, four coloured key-fact cards, tinted Teaching band, gradient contact band.
- Tags get stable per-word colours; quartile badges coloured (Q1 green, Q2 sky).
- 7-colour stripe on header and footer; footer now deep navy; primary accent teal #0d6d66.
- All colour pairs re-checked: ≥ 5.0:1 (light), ≥ 7.7:1 (dark).
### Added
- Media for news, research, teams, student groups, courses, lecture notes: `cover` (news), `gallery`, `videos` front-matter fields.
- Components `Figure`, `Gallery` (lightbox with keyboard navigation), `Video` (YouTube/Vimeo click-to-load privacy-enhanced embeds, or native MP4/WebM) — usable inline in `.mdx` without imports.
- News list shows cover thumbnails and video/photo counts.
- Media examples in templates; "Images and videos" section in CONTENT_GUIDE.

## [0.5.0] — 2026-12-04 · Phase 6: visual polish
### Fixed
- Mobile: detail pages (publications) overflowed horizontally because the BibTeX block widened the grid column; the grid now uses `minmax(0,1fr)`. All 40 pages verified free of horizontal overflow at 360 px.
- Long URLs and placeholder markers now wrap instead of overflowing.
- Card eyebrow labels render placeholders as markers instead of raw text.
- Timeline dots are centred on the line; past entries now have visible hollow dots, current entries a filled dot with a soft ring.
### Changed
- Active item in the desktop menu has a 2 px accent underline aligned to the header edge.
- Cards are slightly more compact on mobile.
### Added
- Print stylesheet: hides header, footer, filters and menus; prints ink on white and shows external link addresses.

## [0.4.0] — 2026-12-04 · Phase 5: file-based content management
### Added
- `npm run new -- <type> "<Title>" [course-id]` (`scripts/new.mjs`): creates a correctly named content file from its template (local date, slug, course folder for notes), starting as a draft; validates type and course id.
- Public CV at `/files/cv/Mannaf-CV.pdf`; "Download CV" buttons on Home and PhD Profile.
- Placeholder abstracts in all 10 publications.
### Verified
- All 9 content types created via the helper pass schema validation and render on index, detail and home pages.
### Docs
- HOW_TO_ADD_NEW_POST, CONTENT_GUIDE and README describe the one-command workflow.

## [0.3.0] — 2026-12-03 · Phase 4: academic pages
### Added
- About (biography, positions timeline, education, skills, languages, training), Research (interests, projects, conference presentations), Publications (text search + year/type filters with shareable URLs, grouped by year, BibTeX per item), publication detail pages (abstract, citation, BibTeX, related project), PhD Profile (research statement, background, first-author papers, talks), Teaching (philosophy, current/past courses), course pages (lecture notes, resources, groups), lecture-note pages `/teaching/notes/<course>/<note>/` with previous/next, Research Teams and Student Groups (index + detail, privacy-aware member list), Books, Resources (grouped by type), News (by year, topic tags, tag pages), Contact.
- Editable page texts in `src/content/pages/` (teaching philosophy, PhD research statement, contact note).
- Profile fields `skills`, `languages`, `training`, `talks` (filled from CV).
- Site search with Pagefind (static index generated at build) at `/search/`; search button in header.
- Components: `Timeline`, `TalkList`, `MemberList`, `BibtexBlock`; `lib/bibtex.ts`.
### Changed
- Publication titles now open the on-site detail page; DOI/publisher links remain.
- `npm run build` now also builds the search index.

## [0.2.0] — 2026-12-03 · Phase 3: homepage
### Added
- Full homepage: hero with portrait and research-focus chips, four key-fact cards, About + research interests, current research, selected (first-author) publications, courses by institution, mentoring, books & resources, recent news, contact band.
- Profile photo (`public/images/profile/mannaf.webp` + `.jpg` fallback); `focus` and `altEmail` profile fields.
- Content: 2 research strands (collective behavior — primary; solitons), 6 current courses, 3 news items (conference talks from CV); placeholder team, student group and book.
- Components: `Text` (placeholder-aware), `PubItem`, `NewsItem`; remark plugin highlighting `[[PLACEHOLDER: …]]` in Markdown.
- Basic detail pages: `/research/[id]/`, `/teaching/[id]/`, `/teams/[id]/`, `/groups/[id]/`, `/news/[id]/`.
### Changed
- Footer is now dark (new `footer` / `footer-ink` tokens), shows both emails.
- Primary email is the office address (mannaf@nub.ac.bd).

## [0.1.0] — 2026-12-03 · Phase 2: project foundation
### Added
- Astro 7 + TypeScript (strict) project, Tailwind CSS v4 with typography plugin.
- Markdown pipeline with remark-math + rehype-katex (LaTeX in `.md`/`.mdx`).
- Design tokens (light/dark), self-hosted Newsreader + Inter fonts.
- Layouts: `BaseLayout`, `PageLayout`, `DetailLayout`.
- Components: Header (dropdowns, mobile menu), Footer, Breadcrumbs, ThemeToggle, SEO, Button, Tag, Card, SectionHeader, WaveDivider, EmptyState.
- Content collections with Zod schemas: profile, publications, research, courses, notes, teams, student-groups, books, resources, news.
- Profile and 10 publications (with DOIs) from CV_Mannaf.pdf.
- Placeholder pages for all 12 sections, 404 page, RSS, sitemap, robots.txt, favicon, default Open Graph image, `/styleguide/`.
- GitHub Actions deployment workflow; placeholder guard script.
- Templates for all content types; project documentation.
