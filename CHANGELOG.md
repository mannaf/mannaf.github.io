# Changelog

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
