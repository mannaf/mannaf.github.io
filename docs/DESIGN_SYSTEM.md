# Design system

Live reference: run `npm run dev` and open **/styleguide/** (toggle dark mode there).

**Logo options:** two monograms in the site's serif (Newsreader) on a deep-navy tile with a teal soliton pulse — `public/images/logo/monogram-m.svg` ("M") and `monogram-am.svg` ("AM"), each with a `-dark.svg` version and a 512 px PNG. To use one, set `LOGO.image` / `LOGO.imageDark` in `src/data/settings.ts`. Until then the header shows the text logo. The drawing script is reproducible: letters are converted to outlines so the SVG looks the same everywhere.

**Theme:** the site always opens in the **light** theme. Dark mode is used only when a visitor chooses it with the toggle in the header; the choice is remembered in that browser. (The device's own dark setting is deliberately ignored.)

## Principles
Editorial and minimal: one serif display face, one sans text face, a warm paper background with one colour per section used as an accent (labels, rules, links — never large saturated blocks), generous whitespace, fine rules instead of heavy boxes. Motion is subtle (≤ 250 ms) and disabled for users who prefer reduced motion.

## Colour tokens (`src/styles/global.css`)
| Token | Light | Dark | Use | Contrast on paper |
|---|---|---|---|---|
| `paper` | #faf8f4 | #121417 | page background | — |
| `surface` | #ffffff | #1a1d21 | cards, menus | — |
| `ink` | #1b1f24 | #e8e6e1 | main text | 15.6 / 14.8 |
| `muted` | #5b6470 | #9aa3ad | metadata | 5.65 / 7.22 |
| `rule` | #e4e0d8 | #2a2e34 | dividers, borders | decorative |
| `accent` | #0a6a65 | #88d9d1 | links, buttons, active nav | 6.07 / 11.3 |
| `accent-soft` | #e6eef0 | #1e2e34 | tags, hover | — |
| `highlight` | #9a5418 | #e0a060 | rare emphasis, placeholders | 5.42 / 8.23 |
| `footer` / `footer-ink` | #1c2141 / #e9efee | #0c0e10 / #d9dcd8 | dark footer (same deep navy as the lab header, `--deep`) | 13.4 / 14.0 |

Use in Tailwind as `text-ink`, `bg-paper`, `border-rule`, `text-accent`, etc. Never hard-code hex values in components.

## Colour palette (tones)
Seven tones give each section its own colour. Strong value = text, lines, solid buttons; soft value = backgrounds and tags. **Harmonised set (Dec 2026):** every strong tone has the same lightness in the OKLCH colour space (L 0.475), so no colour shouts louder than another — muted "jewel" tones instead of the earlier mix of electric and dull colours. All strong tones reach ≥ 5.6:1 on paper, on their soft tint, and with white text; ≥ 8.1:1 in dark mode.

| Tone | Light strong / soft | Dark strong / soft | Used for |
|---|---|---|---|
| teal | #0a6a65 / #dcf7f3 | #88d9d1 / #07312e | About, Contact, primary accent |
| indigo | #454ead / #eaefff | #b4c1ff / #242840 | Research, Mannaf Lab |
| coral (terracotta) | #993919 / #ffeae3 | #ffae93 / #3d2219 | Publications |
| amber (bronze) | #7e5104 / #ffedd7 | #f0bd7d / #38260f | Teaching, Resources |
| green (forest) | #1d6d3c / #e3f6e7 | #8fdca4 / #18301f | Research Teams, Q1 badges |
| rose (berry) | #96325c / #ffe9f0 | #ffa9cb / #3c202b | Student Groups, Books, PhD Profile |
| sky | #016390 / #e0f3ff | #83d1ff / #122d3e | News, Search, Q2 badges |

The previous palette (Round 3 and earlier) is listed in `CHANGELOG.md` under 1.1.0-round3.1 if you ever want it back.

**How it works:** add `tone-<name>` to any wrapper (or pass `tone="…"` to `PageLayout`, `DetailLayout`, `SectionHeader`, `Card`, `Tag`); children use `text-tone`, `bg-tone`, `bg-tone-soft`, `border-tone`. Tags with `auto={label}` get a stable colour from their text, so the same keyword has the same colour everywhere. Section → tone mapping lives in `src/lib/tone.ts`.

**Signature elements:** 7-colour stripe at the top of the header and footer (`.stripe-palette`, hard colour stops); multicolour soliton wave (`<WaveDivider multi />`) in the hero and contact band; single-tone wave in page headers.

## Typography
| Role | Font | Size |
|---|---|---|
| Display (home name) | Newsreader | 56 px (40 mobile) |
| H1 page title | Newsreader | 44 px (32–36 mobile) |
| H2 section | Newsreader | 30 px (24 mobile) |
| H3 card / item | Newsreader (cards) or Inter 600 | 18–20 px |
| Body | Inter | 17 px / 1.65 |
| Small / metadata | Inter | 14 px |
| Eyebrow | Inter 500 uppercase, 0.08em tracking | 12 px — utility `eyebrow` |

Fonts are self-hosted via `@fontsource-variable/*` (no external requests). Maths: KaTeX.
- **True italics** are loaded for both fonts (no slanted "fake" italics). They download only on pages that use them.
- Journal names in publication lists are set in Newsreader *italic*, the academic convention; the year carries the section colour.
- Newsreader's optical-size version was tried and rejected: it added ~150 KB of fonts and lowered the home page's mobile performance score to 89.
- Numbers that change (the model read-out) use tabular figures.

## Layout
- `container-page` → max 1120 px; `container-prose` → same 1120 px (text uses the full page width; paragraphs justified with hyphenation from 480 px up, left-aligned on phones — utility `text-flow`); side padding 20/32 px.
- Spacing on the 8-pt scale; 40 px (phone) / 56 px (desktop) between major sections (`mt-10 sm:mt-14`); page header 32/48 px above the title; section heading `mb-6`.
- Radius 6 px (`rounded-md`); shadow only on hover.

## Utilities
`eyebrow`, `link-quiet` (ink → accent on hover), `link-underline` (animated underline), `prose-academic` (Markdown bodies), `.reveal` (fade-in on scroll), `.placeholder` (dev-only marker).

## Components
| Component | Purpose |
|---|---|
| `layout/Header` | Sticky header, dropdown groups from `src/data/navigation.ts`, full-screen mobile menu |
| `layout/Footer` | Profile summary, site links, academic profile links |
| `layout/Breadcrumbs`, `layout/ThemeToggle` | — |
| `seo/SEO` | Title, description, canonical, Open Graph, Twitter |
| `ui/SectionHeader` | "01 — Label" header with optional "View all →" |
| `ui/Button` | `primary` / `secondary` / `ghost`; `external`, `download` |
| `ui/Tag`, `ui/Card`, `ui/EmptyState` | — |
| `ui/Text` | Renders strings; `[[PLACEHOLDER: …]]` becomes a highlighted marker |
| `publications/PubItem` | Publication row: year, title (links to publisher/DOI), authors with owner in bold, venue, DOI/PDF/quartile |
| `news/NewsItem` | Dated news row |
| `media/Figure`, `media/Gallery`, `media/Video` | Images with captions; photo grid with lightbox; click-to-load YouTube/Vimeo or native video |
| `ui/WaveDivider` | Signature divider: baseline with one soliton pulse, u = A·sech²(k(x−x₀)) |

## Homepage structure
Hero (portrait right on desktop, first on mobile) → key-fact cards (white cards with a 3 px coloured top rule and coloured label — the same family as the research cards) → numbered sections alternating `paper` and `surface` bands → contact band → dark footer. Sections hide automatically when their collection is empty.

## Responsive rules (from the Dec 2026 audit)
- Tested at 320, 360, 390, 414, 768, 820, 1024, 1180, 1280, 1440, 1920 px and 844×390 landscape: no horizontal overflow, no text under 12 px.
- Section headers wrap their "View all" link under the title on narrow screens; standalone links have ≥ 28 px tap height.
- The lab menu bar scrolls sideways on phones/tablets with a fade on the hidden side and the current page centred.
- Footer links are grouped: Academic / Mannaf Lab / More.

## Navigation
Premium principle: **typography first, colour as accent** — no icons in the menu.
- **Desktop:** text-only menu. Each item has its section tone (`src/data/navigation.ts`): hover = soft tinted pill; current section = coloured text + 3 px coloured underline. Dropdowns open on hover (mouse) or click/tap/Enter, close on Escape/outside click; items are text with a small coloured dot and a one-line description, under a thin coloured top rule.
- **Mobile:** full-screen serif list; each item has a thin coloured left rule (strong when current); group labels in their tone.
- **Logo:** text logo (name in Newsreader) by default; optional image logo via `LOGO` in `src/data/settings.ts` (`layout/Logo.astro`).

## Mannaf Lab identity
- **Wordmark:** `lab/LabMark.astro` — "Mannaf Lab" in Newsreader beside the **sight-sector mark** (`src/lib/lab-mark.ts`): rounded indigo tile, translucent 100° vision sector, coral observer arrow, dots coloured by the sight-angle model (white = seen, amber = in circle outside arc, faint = outside). Legible from 28 px.
- **Animation:** `lab/SightSector.astro` — canvas port of the MATLAB frame loop; `hero` variant (light on the lab band, desktop only) and `interactive` variant (legend, read-out, sliders). Starts paused with reduced motion; pauses off-screen.
- **Lab pages** (`layouts/LabLayout.astro`): deep navy header band (`.lab-band`, `--deep` #1c2141 — the same colour as the footer — with faint terracotta/teal glows), white text, multicolour wave at the bottom. The lab name appears **once** in the band (small wordmark), followed by the page title; no extra "Mannaf Lab" label. Then the lab tabs (`lab/LabNav.astro`): plain text tabs with a 2 px indigo underline for the current page — the same language as the main menu, one size smaller — sticky under the main menu on tablets and desktops, not sticky on phones. Filled pills are reserved for filter buttons, so tabs and filters never look alike.
- **People cards** (`lab/PersonCard.astro`): photo only with consent, otherwise initials (`lab/Avatar.astro`); empty fields never rendered; alumni get a tinted "Completed · Now:" line.
- **Events** (`lab/EventCard.astro`): calendar date block in the event type's tone (seminar sky, workshop teal, conference indigo, guest lecture coral, meeting green, training/award amber, celebration rose); type filter chips.
- **Join Us** (`lab/OpportunityCard.astro`): green "Open" badge or neutral "Not currently recruiting"; numbered application checklist on a soft indigo→teal panel.
- **Priority menu:** from 768 px all top-level items sit in one row; items that don't fit move, right to left, into an automatic "More" dropdown (Header.astro script). Below 768 px a "Menu" button opens the full-screen menu.
- **Main menu:** "Mannaf Lab" dropdown with two labelled columns (The Lab / Activities); items with no content yet are hidden.
- **Name discipline:** on a lab page the first screen shows the owner's name once (site logo) and the lab name twice (menu item and band wordmark). Page intros say "the lab", not "Mannaf Lab"; the overview names the PI once in the status line and again only in the PI card.
- **Gallery** (`/lab/gallery/`, `media/Gallery.astro`): year headings in large indigo serif, then one album per event/occasion (serif title, date · type · count, one-line summary) with a 3-column grid of 4:3 tiles; at most 6 tiles per album, the last showing "+N" over the photo. Viewer: full-screen near-black stage, photo counter, caption and credit centred below, large previous/next buttons, swipe on touch, focus returns to the photo you opened. Filter chips by category, as on Events. On `/lab/`, "Lab life" shows the newest 6 photos in one row.

## Search pop-up
`layout/SearchModal.astro`: opens from the header search button, the mobile-menu search link, **Ctrl/⌘+K** or **/**. Loads the Pagefind library only on first open; `/search/` remains as a no-JavaScript fallback.

## Share images (Open Graph)
One 1200×630 PNG per page, generated at build (`src/pages/og/[...path].png.ts`, list in `src/lib/og.ts`): paper background washed with the section tone, 7-colour stripe, coloured eyebrow, serif title, soliton wave, name + URL; Home/About/PhD include the portrait. A news `cover` image overrides it.

## States and details
- **Active navigation:** accent text plus a 2 px accent underline (desktop); accent text in the mobile menu.
- **Timeline:** current entries = filled accent dot with `accent-soft` ring; past entries = hollow dot.
- **Grids with long content** (code, BibTeX, URLs) must use `minmax(0,1fr)` columns so they never widen the page on mobile.
- **Print:** header, footer, menus and filters are hidden; external links print their address.

## Layouts
`BaseLayout` (head, header, footer) → `PageLayout` (index pages) and `DetailLayout` (items, with breadcrumbs, optional aside, KaTeX CSS).

## Buttons
- `<Button href variant="primary|secondary|ghost" size="md|sm" icon="arrow|download|mail|external">` — all variants share one height (44 px, or 36 px for `sm`) and an 8 px radius, so buttons line up in a row. One primary button per group.
