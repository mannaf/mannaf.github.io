# Project status

_Last updated: 2026-12-04 (Phase 8 preparation)_

| Phase | Status |
|---|---|
| 1 · Design research & blueprint | ✅ Approved (Astro chosen over Chirpy) |
| 2 · Project foundation | ✅ Complete |
| 3 · Homepage | ✅ Complete |
| 4 · Academic pages | ✅ Complete |
| 5 · Content management | ✅ Complete |
| 6 · Visual polish | ✅ Complete (colourful theme, media, premium menu) |
| Pre-audit improvements (Scholar tags, structured data, share images, collaborators, activities, search pop-up, fonts, images, last updated) | ✅ Done |
| 7 · Testing | ✅ Complete — see `docs/TEST_REPORT.md` |
| 8 · GitHub deployment | 🟡 Ready — owner pushing to GitHub; live check pending |

## Latest verification (Phase 7)
axe-core: 0 violations on 40 pages × light/dark · HTML valid (41 files) · Lighthouse mobile 98–100 / 100 / 100 / 100 · no broken links · no overflow at 360–1440 px · keyboard and no-JS checks pass. Details: `docs/TEST_REPORT.md`.

## Decisions recorded
- First release published **with placeholders visible** (owner's choice); `ALLOW_PLACEHOLDERS: 'true'` in the workflow. Switch to `'false'` when content is complete.
- Menu: premium text-only style with colour accents (no icons); text logo by default, own image logo optional via settings.
- News: 10 per page; publications all on one page (search + filters).
- Colourful theme requested by owner (7-tone palette, one colour per section). Previous calm theme is preserved in the Phase 6 package if needed.
- Images/videos: YouTube/Vimeo links preferred over uploading video files (GitHub 100 MB limit).
- CV published as provided (`public/files/cv/Mannaf-CV.pdf`) — owner confirmed it is public, including the references section.
- Primary research focus: **collective behavior** (solitons shown as second strand).
- Selected publications = first-author papers (4).
- Emails: mannaf@nub.ac.bd (primary), mannaf.nub@gmail.com (secondary).
- Profile photo provided (cropped 3:4).

## Open items needing the owner's input
50 `[[PLACEHOLDER …]]` markers remain; they are highlighted on the site and **block deployment** until filled (or the file is set to `draft: true`). Run `npm run check:placeholders` to list them.
- [ ] Course descriptions (6 files in `src/content/teaching/courses/`).
- [ ] Academic activities (2 placeholder entries in `profile.md`).
- [ ] Teaching philosophy (`src/content/pages/teaching-philosophy.md`).
- [ ] PhD research statement: summary, motivation, research directions (`src/content/pages/phd-statement.md`); review the drafted "Prior work" and "Skills" paragraphs.
- [ ] Research methods/results text (2 files in `src/content/research/`).
- [ ] Research team, student group, book (one placeholder file each).
- [ ] Publication abstracts (placeholder in each of the 10 files) and keywords.
- [ ] Resources (none yet).
- [ ] Confirm "Department of RS" (ITTE) full name.
- [ ] Optional: own logo file → `public/images/logo/`, then set `LOGO.image` in `src/data/settings.ts`.

## Known limitations
- Search works only in production builds (`npm run build && npm run preview`), not in `npm run dev`.
- Deployment not yet tested on GitHub (Phase 8).
