# mannaf.github.io

Personal academic website of **Md. Abde Mannaf** — https://mannaf.github.io/

Built with Astro 7 · TypeScript · Tailwind CSS v4 · Markdown/MDX (with KaTeX maths) · deployed to GitHub Pages by GitHub Actions. No database, no backend: every page and record lives in this repository.

## Quick start
```bash
npm install
npm run dev        # http://localhost:4321 (drafts visible)
npm run build      # type-check + production build into dist/ + search index
npm run preview    # serve dist/ locally
npm run check:placeholders   # fail if [[PLACEHOLDER …]] text remains
npm run new -- news "Title"   # create a new content file from a template
npm run images                # shrink/optimise images in public/images
npm test                      # sight-angle model self-test (ported from MATLAB)
npm run sight-assets          # regenerate lab logo files and model figure
```
Requires Node.js 22 or newer.

## Where things are
| What | Where |
|---|---|
| Your profile (name, positions, education, links, bio) | `src/content/profile/profile.md` |
| Publications, research, courses, notes, teams, groups, books, resources, news | `src/content/<type>/` — one file per item |
| Copy-paste templates | `templates/` |
| Images / PDFs | `public/images/…`, `public/files/…` |
| Mannaf Lab settings (name, themes, contact, visible categories) | `src/data/lab.ts` |
| Lab people / collaborators | `src/content/people/`, `src/content/collaborators/` |
| Lab events, Join Us opportunities, funding | `src/content/events/`, `src/content/opportunities/`, `src/content/funding/` |
| Gallery albums (Lab life photos) | `src/content/gallery/` + photos in `public/images/gallery/<year>/` |
| Academic Profile mode (PhD applicant / postdoc / general / hidden) | `src/data/academic-profile.ts` |
| Menu | `src/data/navigation.ts` |
| Colours, fonts | `src/styles/global.css` |
| Content schemas (validation) | `src/content.config.ts` |
| Design reference page | `/styleguide/` (not indexed) |

## Documentation
- [How to add a new post](docs/HOW_TO_ADD_NEW_POST.md)
- [Content guide](docs/CONTENT_GUIDE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Deployment guide](docs/DEPLOYMENT_GUIDE.md)
- [Test report](docs/TEST_REPORT.md)
- [Project status](PROJECT_STATUS.md) · [Changelog](CHANGELOG.md)
