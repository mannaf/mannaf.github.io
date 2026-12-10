# Project status

_Last updated: 2026-12-10 (first batch of real content added; all changes awaiting approval before pushing)_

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

## Latest verification (Round 3.1, 10 Dec 2026)
Events + Gallery functional tests 31/31 · axe-core: 0 violations on 52 pages × light/dark · HTML valid (53 files) · 0 broken links · 12 viewports (320–1920 px): no overflow, no text < 12 px, no small tap targets · Lighthouse mobile: Home 96/100/100/100, lab pages and publications 100×4, research project 99/100/100/100, CLS 0. Details: `docs/TEST_REPORT.md`.

## Mannaf Lab upgrade (plan: `LAB_STAGE_A_PLAN.md`, 3 rounds)
| Round | Scope | Status |
|---|---|---|
| 1 | Lab identity, menu, Overview, People (PI/current/alumni/privacy), Collaborators & Co-authors, team/group links | ✅ Built, audited (4 fixes) |
| 2 | Academic Profile modes, Events (upcoming/past), Join Us (MSc/BSc), funding | ✅ Built and tested |
| 2.1 | Deep responsive audit (12 viewports) + fixes; sight-angle model port, lab logo, animation, research figure | ✅ Built and tested |
| 3 | Design review (light default, calmer key facts, true italics), Gallery / Lab life, full regression, docs | ✅ Built and tested |
| 3.1 | Site-wide audit: Lab name repetition, tab-style lab menu, harmonised colour palette, dummy content on every section, Events/Gallery tests (31/31) | ✅ Built and tested |
| Content 1 | Owner's information: 11 publications with abstracts, 4 research projects, courses, teaching philosophy, PhD profile, 12 students, 4 student groups, 3 collaborators, LaTeX workshop, Join Us (BSc open), funding, 2 books, M/AM logo options; IMA hidden | ✅ Built and tested — **awaiting approval; not pushed** |
| Deploy | Push Rounds 1–3 to GitHub after owner approval; live check | ⏳ |

## Decisions recorded
- Lab: name "Mannaf Lab"; full name and subtitle "Collective Behavior & Complex Systems" (owner, 10 Dec 2026); themes: collective behavior first, then nonlinear waves/solitons, then modeling. Funding: NUB (official name pending). Roll numbers kept in git-ignored `private/` unless the student consents. PhD/postdoc people categories built but hidden.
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
- Gallery: photos with recognisable people require `people: true` + `peopleConsent: true`; page appears at 12 photos (or `GALLERY.forcePage`, currently `true`).
- Colours: harmonised 7-tone palette (equal OKLCH lightness); lab header and footer share deep navy #1c2141 (owner allowed new colours, Round 3.1).
- Dummy content kept only where no real content exists yet (owner's request): past event with photos, gallery album, former member, research team, resource, lecture note — listed in `docs/CONTENT_GUIDE.md`.
- International Maritime Academy hidden from the site for now (owner, 10 Dec 2026); CV PDF unchanged.
- Students: names only on the site; phone numbers and e-mails never stored; student IDs only in git-ignored `private/`.

## Open items needing the owner's input
46 `[[PLACEHOLDER …]]` markers remain (highlighted on the site; `npm run check:placeholders` lists them). Deployment allows them (`ALLOW_PLACEHOLDERS: 'true'`).
- [ ] Review the drafts written from the profile: course texts, teaching philosophy, PhD summary/motivation/directions, research methods/results, ML project, LaTeX workshop description, book descriptions.
- [ ] Main findings of the sight-angle and cutoff-distance studies (+ a figure).
- [ ] Academic activities (2 placeholders in `profile.md`).
- [ ] Thesis titles for Thesis Groups 01 and 03 and the project title for Project Group 01; aims/progress for each group.
- [ ] Semester for Thesis Group 02 and Project Group 01; confirm all 12 students are B.Sc. CSE at NUB and have agreed to be listed.
- [ ] Books: published or forthcoming? Year, publisher, ISBN; higher-resolution covers (the Spherical Trigonometry cover names the International Maritime Academy).
- [ ] Choose a logo: "M", "AM" or keep the text logo.
- [ ] Research team name, area, objectives and members (`teams/research-team-1.md`).
- [ ] Real photos (with consent), former members, lecture notes and resources to replace the dummy entries.
- [ ] Confirm "Department of RS" (ITTE) full name.

## Known limitations
- Search works only in production builds (`npm run build && npm run preview`), not in `npm run dev`.
- Rounds 1–3 of the Mannaf Lab upgrade are not yet on GitHub (waiting for approval).
