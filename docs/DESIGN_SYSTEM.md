# Design system

Live reference: run `npm run dev` and open **/styleguide/** (toggle dark mode there).

## Principles
Editorial and minimal: one serif display face, one sans text face, near-monochrome palette with a single accent, generous whitespace, fine rules instead of boxes. Motion is subtle (≤ 250 ms) and disabled for users who prefer reduced motion.

## Colour tokens (`src/styles/global.css`)
| Token | Light | Dark | Use | Contrast on paper |
|---|---|---|---|---|
| `paper` | #faf8f4 | #121417 | page background | — |
| `surface` | #ffffff | #1a1d21 | cards, menus | — |
| `ink` | #1b1f24 | #e8e6e1 | main text | 15.6 / 14.8 |
| `muted` | #5b6470 | #9aa3ad | metadata | 5.65 / 7.22 |
| `rule` | #e4e0d8 | #2a2e34 | dividers, borders | decorative |
| `accent` | #0d6d66 | #5eead4 | links, buttons, active nav | 5.83 / 12.5 |
| `accent-soft` | #e6eef0 | #1e2e34 | tags, hover | — |
| `highlight` | #9a5418 | #e0a060 | rare emphasis, placeholders | 5.42 / 8.23 |
| `footer` / `footer-ink` | #172036 / #e9efee | #0c0e10 / #d9dcd8 | dark footer | 11.6 / 14.0 (≥ 5.2 at 60 % opacity) |

Use in Tailwind as `text-ink`, `bg-paper`, `border-rule`, `text-accent`, etc. Never hard-code hex values in components.

## Colour palette (tones)
Seven tones give each section its own colour. Strong value = text, lines, solid cards; soft value = backgrounds and tags. All strong tones reach ≥ 5.0:1 on paper, on their soft tint, and with white text (light mode); ≥ 7.7:1 in dark mode.

| Tone | Light strong / soft | Dark strong / soft | Used for |
|---|---|---|---|
| teal | #0d6d66 / #dcf2ef | #5eead4 / #12302d | About, Contact, primary accent |
| indigo | #4338ca / #e5e6fb | #a5b4fc / #1f2145 | Research, PhD Profile |
| coral | #b13a0a / #fde6d8 | #fdba74 / #3a2116 | Publications |
| amber | #8a5a05 / #fbf0cf | #fcd34d / #352b10 | Teaching, Resources |
| green | #137138 / #dcf3e3 | #86efac / #13301e | Research Teams, Q1 badges |
| rose | #be185d / #fbe3ee | #f9a8d4 / #3a1628 | Student Groups, Books |
| sky | #0369a1 / #dcf0fa | #7dd3fc / #10293a | News, Search, Q2 badges |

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

## Layout
- `container-page` → max 1120 px; `container-prose` → max 720 px; side padding 20/32 px.
- Spacing on the 8-pt scale; 64–128 px between major sections.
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
Hero (portrait right on desktop, first on mobile) → key-fact cards (accent fill; tinted in dark mode) → numbered sections alternating `paper` and `surface` bands → contact band → dark footer. Sections hide automatically when their collection is empty.

## Navigation
Premium principle: **typography first, colour as accent** — no icons in the menu.
- **Desktop:** text-only menu. Each item has its section tone (`src/data/navigation.ts`): hover = soft tinted pill; current section = coloured text + 3 px coloured underline. Dropdowns open on hover (mouse) or click/tap/Enter, close on Escape/outside click; items are text with a small coloured dot and a one-line description, under a thin coloured top rule.
- **Mobile:** full-screen serif list; each item has a thin coloured left rule (strong when current); group labels in their tone.
- **Logo:** text logo (name in Newsreader) by default; optional image logo via `LOGO` in `src/data/settings.ts` (`layout/Logo.astro`).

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
