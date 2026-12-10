# Test report

## Round 3.1 audit — 10 December 2026 (dummy content on every section, new palette, Lab chrome)
**Build:** 53 HTML pages, local production build + `astro preview`, Chromium (Playwright).

| Area | Result |
|---|---|
| `astro check` / build / `npm test` | ✅ 0 errors, 0 warnings, 0 hints; model self-test passes |
| Events + Gallery functional tests | ✅ 31/31 — upcoming soonest-first, past newest-first, filters, simulated dates (25 Jan and 1 Mar 2027 move events to Past correctly, "no upcoming" message), multi-day range, time, venue, speakers, related research, event photos + viewer, lab overview sections, menu items, gallery filters, viewer (counter, caption, credit, arrows, wrap, Escape, focus return), small previews, no raw markers in alt text, no JS errors |
| Without JavaScript | ✅ events, gallery photos and people visible |
| Accessibility (axe-core, WCAG 2.2 AA + best practice) | ✅ 0 violations — 52 pages × light/dark, including open photo viewers |
| HTML validity | ✅ 53 files valid |
| Links | ✅ 3,626 internal references, 0 broken |
| Layout, 12 viewports × 27 pages | ✅ no overflow, nothing off-screen, no text < 12 px, no small tap targets |
| Lighthouse mobile | ✅ Home 96/100/100/100 · lab overview, events, gallery, people, publications 100×4 · research project 99/100/100/100 · CLS 0 |
| Name repetition (first screen, lab pages) | ✅ 3 mentions (site logo, menu item, lab wordmark) — was 6–7 |

Bugs found and fixed in this audit: events finishing between rebuilds were listed oldest-first under Past; collaborators page heading order; lab-overview avatar link names; placeholder contrast on tinted cards; duplicate CSS class; small "Download" tap area.

---

## Round 3 regression — 10 December 2026
**Build:** 45 HTML pages (real content) and 49 pages with synthetic test photos (a test copy, deleted afterwards). Local production build + `astro preview`, Chromium (Playwright).

| Area | Result |
|---|---|
| `astro check` / build | ✅ 0 errors, 0 warnings, 0 hints |
| `npm test` (sight-angle model) | ✅ 12 MATLAB cases + 5 port checks |
| Accessibility (axe-core, WCAG 2.2 AA + best practice) | ✅ 0 violations — 44 pages × light/dark; 48 pages × light/dark with photos, including the open photo viewer |
| Theme | ✅ opens light even when the device is in dark mode; dark only after the toggle (remembered) |
| HTML validity | ✅ 45 / 49 files valid |
| Internal links, images, thumbnails | ✅ 0 broken |
| Layout, 12 viewports (320 → 1920 px, landscape, tablets) × 21 pages | ✅ no overflow, nothing off-screen, no text < 12 px, no tap target < 24 px |
| Lighthouse mobile | ✅ Home 96/100/100/100 · /lab/ 100×4 · Publications 100×4 · research project 99/100/100/100 · Gallery 100×4 · CLS 0 |
| Gallery logic | ✅ hidden below 12 photos (strip still shown), `forcePage`, event + album merge, "+N" tile, filters hide empty years, consent refusal stops the build with a clear message |
| Photo viewer | ✅ opens at the clicked photo, counter, caption + credit, arrow keys, swipe (emulated touch), Escape, scroll lock released, focus returns |

Known and accepted: the lab menu bar scrolls sideways below ~1000 px (by design, with a fade); home page performance 96 (true italic font, +64 KB).

---

# Test report — Phase 7

**Date:** 4 December 2026 · **Build:** Astro 7.4, 41 HTML pages + 35 share images · **Tested on:** local production build (`npm run build` + `astro preview`), Chromium (Playwright)

## Summary

| Area | Tool / method | Result |
|---|---|---|
| Build & TypeScript | `astro check`, `astro build` | ✅ 0 errors, 0 warnings, 0 hints |
| Content schemas | Zod validation during build; all 9 templates | ✅ all content valid |
| Accessibility | axe-core 4 (WCAG 2.0/2.1/2.2 A+AA + best practice), **all 40 pages × light and dark** | ✅ 0 violations (after fixes) |
| HTML validity | html-validate (recommended rules), all 41 files | ✅ 0 errors (after fixes) |
| Lighthouse (mobile) | Home, Publications, a publication, Research, About | ✅ Performance 98–100 · Accessibility 100 · Best practices 100 · SEO 100 |
| Layout stability | Lighthouse CLS | ✅ 0 on all tested pages |
| Page weight | Lighthouse | ✅ 126–243 KB per page (uncompressed; GitHub Pages adds gzip) |
| Responsive | Horizontal overflow at 360, 768, 1024, 1440 px, all pages | ✅ none |
| Internal links & images | All `href`/`src`/`srcset`/share images in 41 pages | ✅ 0 broken |
| SEO metadata | Title, description (70–160 chars), canonical, `og:image`, `lang`, one `h1`, sitemap coverage | ✅ all pages; titles unique |
| Google Scholar / schema.org | `citation_*` tags; JSON-LD parsed | ✅ present and valid JSON |
| Sitemap / robots / RSS | Fetched and parsed | ✅ valid XML; robots points to sitemap; `/styleguide/` excluded |
| Downloads | CV PDF (`application/pdf`, valid `%PDF` header), share images, favicon | ✅ |
| 404 / clean URLs | Unknown URL → 404 status + custom page; `404.html` at root; directory-style URLs | ✅ |
| Keyboard | Tab order, skip link, visible focus ring, dropdowns (Enter/Escape), search pop-up (Ctrl/⌘+K, Escape), lightbox (arrows/Escape) | ✅ |
| Without JavaScript | All content visible; publications listed; mobile "Menu ↓" falls back to footer links | ✅ (after fix) |
| Search | Pagefind index (35 pages); pop-up and `/search/` return results | ✅ |
| Publication filters | Counts by year/type/text match data; shareable URLs | ✅ |
| Placeholder guard | `npm run check:placeholders` | ⚠️ **50 placeholders remain → deployment is blocked until filled** (by design) |

## Issues found and fixed in this phase

| # | Finding | Severity | Fix |
|---|---|---|---|
| 1 | Homepage key-fact card labels: contrast 4.25:1 (needs 4.5:1) | Serious (axe) | Label opacity 75 % → 95 % |
| 2 | BibTeX blocks scroll horizontally but could not be reached by keyboard (8 pages) | Serious (axe) | `tabindex="0"` + accessible name on the `<pre>` |
| 3 | Search box on `/search/` labelled only by `title` | Serious (axe) | `aria-label` set on the Pagefind input (page and pop-up) |
| 4 | News tag pages jumped from `h1` to `h3` | Moderate (axe) | `NewsItem` takes a heading level; tag pages use `h2` |
| 5 | Publication filter `<form>` had no submit button | HTML validity | Visually hidden "Apply filters" button |
| 6 | **With JavaScript disabled or failing, the homepage hero and 14 other sections were invisible** (fade-in started at opacity 0) | **High** | Elements are hidden for the animation only when JS has run (`html.js .reveal`) |
| 7 | Mobile menu button does nothing without JavaScript | Moderate | `<noscript>` "Menu ↓" link to the footer navigation |
| 8 | Some meta descriptions too short (placeholders) or too long for search snippets | Low (SEO) | Descriptions normalised to 70–160 characters; placeholders never appear in metadata |
| 9 | Share images were 420 KB PNGs | Low (performance) | JPEG, ~75 KB each |
| 10 | Style guide page had two `h1` | Low | Second heading changed to a styled paragraph |

## Dependency advisories (`npm audit`) — accepted, documented

6 advisories (4 low, 2 moderate) in **build-time** packages: KaTeX (via `rehype-katex`/`remark-math`) and `postcss-selector-parser` (via `@tailwindcss/typography`). They affect processing of **untrusted** input on a server; here they only process the owner's own files during the build, and the published site is static HTML with no server. npm's suggested fixes are downgrades to old major versions that would break the site. **Action:** re-run `npm audit` and update packages periodically (e.g. each semester).

## Not tested here (requires the live site or other devices)

- **Live GitHub Pages deployment** — asset paths, page refresh on deep links, HTTPS. Covered in Phase 8 after the first deploy.
- **External links** (DOIs, ORCID, Scholar, etc.) — this environment has no outbound web access. The DOIs and profile URLs were taken directly from the hyperlinks in your CV PDF.
- **Real devices/browsers** — tested in Chromium only. Recommended spot check: Safari on iPhone, Chrome on Android, Firefox desktop.
- **Screen readers** — automated checks pass; a manual pass with NVDA/VoiceOver is recommended.
- **Google indexing** — Scholar/Search Console can only verify after the site is public.

## How to re-run

```bash
npm run build            # type check + build + search index
npm run check:placeholders
npm run preview          # then open http://localhost:4321
```
