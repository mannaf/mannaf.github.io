# Project status

_Last updated: 2026-12-10 (Mannaf Lab — Round 3 complete; all rounds awaiting approval before pushing)_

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
| 8 · GitHub deployment | ✅ First release deployed by the owner (4 Dec 2026) |

## Latest verification (Round 3, 10 Dec 2026)
axe-core: 0 violations on 44 pages × light/dark (48 with test photos, incl. the open viewer) · HTML valid · 0 broken links · 12 viewports (320–1920 px): no overflow, no text < 12 px, no small tap targets · Lighthouse mobile: Home 96/100/100/100, lab, publications and gallery 100×4, research project 99/100/100/100, CLS 0. Details: `docs/TEST_REPORT.md`.

## Mannaf Lab upgrade (plan: `LAB_STAGE_A_PLAN.md`, 3 rounds)
| Round | Scope | Status |
|---|---|---|
| 1 | Lab identity, menu, Overview, People (PI/current/alumni/privacy), Collaborators & Co-authors, team/group links | ✅ Built, audited (4 fixes) |
| 2 | Academic Profile modes, Events (upcoming/past), Join Us (MSc/BSc), funding | ✅ Built and tested |
| 2.1 | Deep responsive audit (12 viewports) + fixes; sight-angle model port, lab logo, animation, research figure | ✅ Built and tested |
| 3 | Design review (light default, calmer key facts, true italics), Gallery / Lab life, full regression, docs | ✅ Built and tested — **awaiting approval; not pushed** |
| Deploy | Push Rounds 1–3 to GitHub after owner approval; live check | ⏳ |

## Decisions recorded
- Lab: "Mannaf Lab" / "Mannaf Laboratory for Nonlinear Dynamics and Applied Mathematics"; themes: collective behavior first, then nonlinear waves/solitons, then modeling. Funding: NUB (official name pending). Roll numbers kept in git-ignored `private/` unless the student consents. PhD/postdoc people categories built but hidden.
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
- Theme: light by default; dark only when the visitor chooses it (owner's request, Round 3).
- Gallery: photos with recognisable people require `people: true` + `peopleConsent: true`; page appears at 12 photos (or `GALLERY.forcePage`).

## Open items needing the owner's input
50 `[[PLACEHOLDER …]]` markers remain; they are highlighted on the site. Deployment currently allows them (`ALLOW_PLACEHOLDERS: 'true'`, owner's choice); set it to `'false'` to block deployment until all are filled. Run `npm run check:placeholders` to list them.
- [ ] Course descriptions (6 files in `src/content/teaching/courses/`).
- [ ] Academic activities (2 placeholder entries in `profile.md`).
- [ ] Teaching philosophy (`src/content/pages/teaching-philosophy.md`).
- [ ] PhD research statement: summary, motivation, research directions (`src/content/academic-profile/phd-applicant.md`); review the drafted "Prior work" and "Skills" paragraphs.
- [ ] Research methods/results text (2 files in `src/content/research/`).
- [ ] Research team, student group, book (one placeholder file each).
- [ ] Publication abstracts (placeholder in each of the 10 files) and keywords.
- [ ] Resources (none yet).
- [ ] Confirm "Department of RS" (ITTE) full name.
- [ ] Official name + link of the NUB research funding programme → `src/content/funding/nub-research.md`, then `verified: true`.
- [ ] Decide whether to list NST Fellowship (`verified: true` in `nst-fellowship.md`).
- [ ] Open MSc/BSc opportunities when recruiting (`status: open`) and fill eligibility, topics, supervision.
- [ ] Add real lab people, collaborators and events.
- [ ] Add lab photos (event `gallery:` lists or albums in `src/content/gallery/`), marking `people: true` + `peopleConsent: true` where people are recognisable.
- [ ] Optional: own logo file → `public/images/logo/`, then set `LOGO.image` in `src/data/settings.ts`.

## Known limitations
- Search works only in production builds (`npm run build && npm run preview`), not in `npm run dev`.
- Rounds 1–3 of the Mannaf Lab upgrade are not yet on GitHub (waiting for approval).
