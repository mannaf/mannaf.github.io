# Changelog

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
