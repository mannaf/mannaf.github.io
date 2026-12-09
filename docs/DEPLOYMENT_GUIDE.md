# Deployment guide

The site is a GitHub **user site**: repository `mannaf/mannaf.github.io`, served at https://mannaf.github.io/ from the domain root (no `base` path).

## One-time setup

### 0. Install on your computer (once)
- **Git**: https://git-scm.com/downloads (Windows: accept the defaults).
- **Node.js 22 LTS** (only needed to preview locally): https://nodejs.org
- Tell Git who you are (once):
  ```bash
  git config --global user.name "Md. Abde Mannaf"
  git config --global user.email "mannaf@nub.ac.bd"
  ```

### 1. Create the repository on GitHub
Sign in as **mannaf** → **New repository** → name exactly **`mannaf.github.io`** → **Public** → do **not** add a README, .gitignore or licence → **Create repository**.
> If a repository with that name already exists (e.g. an old Jekyll site), either delete/rename it in **Settings → General → Danger zone**, or push this project into it (step 3 with `git push -f`, which replaces its contents).

### 2. Turn on GitHub Pages via Actions
In the new repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### 3. Push the project
Unzip the project, open a terminal **inside the `mannaf.github.io` folder**, then:
```bash
git init -b main
git add .
git commit -m "Initial site"
git remote add origin https://github.com/mannaf/mannaf.github.io.git
git push -u origin main
```
When Git asks you to sign in, use your browser login (Windows/Mac show a sign-in window) or a personal access token as the password.

### 4. Watch the first deployment
Repository → **Actions** tab → "Deploy to GitHub Pages". It takes about 2–3 minutes. Green tick = live at **https://mannaf.github.io/**. Red cross = open it; the log names the step and file that failed.

### Placeholder switch
`.github/workflows/deploy.yml` → `ALLOW_PLACEHOLDERS`:
- `'true'` (current): the site publishes even with `[[PLACEHOLDER …]]` text, which shows as highlighted boxes.
- `'false'`: deployment is blocked until all placeholders are replaced — switch to this once your content is complete, so no dummy text can go live by accident.

## Private files
The `private/` folder (e.g. `private/roll-numbers.yaml`) is listed in `.gitignore` and is never uploaded. Keep a backup of it yourself.

## What the workflow does (`.github/workflows/deploy.yml`)
On every push to `main` (and automatically every night at 00:10 Bangladesh time, so finished events move to "Past"): install (Node 22) → placeholder check (warn or block, see switch above) → `astro check` (types + content schemas) → `astro build` (incl. one share image per page in `/og/`) → Pagefind search index → upload `dist/` → deploy to Pages. If any step fails, the live site stays as it was.

## Search engines and Google Scholar
- Each publication page carries Google Scholar tags (`citation_title`, `citation_author`, `citation_doi`, …) and schema.org data; Home/About/PhD carry `Person` data. After the site is live: add it in **Google Search Console** (free) and submit `https://mannaf.github.io/sitemap-index.xml`. Scholar indexing can take weeks.
- Check structured data: https://search.google.com/test/rich-results · check share previews: LinkedIn Post Inspector.
- The workflow checks out full Git history (`fetch-depth: 0`) so each page's "Last updated" date is correct.

## Verifying the live site (checklist)
- [ ] Home page loads at https://mannaf.github.io/ with photo, colours and fonts.
- [ ] Every menu item and dropdown opens the right page; dark-mode toggle works.
- [ ] Refresh (F5) on a deep page, e.g. https://mannaf.github.io/publications/2024-optical-solitons-smch/ — must not show 404.
- [ ] Publications: search and year/type filters; a DOI link opens the publisher.
- [ ] "Download CV" downloads the PDF.
- [ ] Search: Ctrl+K (⌘K on Mac) finds "collective".
- [ ] Phone: open the site on your mobile; open the menu.
- [ ] https://mannaf.github.io/sitemap-index.xml, /robots.txt and /rss.xml open.
- [ ] A made-up address (e.g. /abc) shows the custom 404 page.
- [ ] Share the home URL in LinkedIn's Post Inspector (https://www.linkedin.com/post-inspector/) to see the preview image.
- Open https://mannaf.github.io/ and each menu item; refresh a deep page (e.g. `/publications/`) — it must load, not 404.
- Check https://mannaf.github.io/sitemap-index.xml, `/robots.txt`, `/rss.xml`.
- Open a PDF link and an image; check the 404 page at a made-up URL.
- Share-preview test: paste the URL into LinkedIn's Post Inspector to check the Open Graph image.

## Updating content later
Edit or add files (see `docs/HOW_TO_ADD_NEW_POST.md`) directly on github.com or locally, then commit to `main`. Deployment is automatic.

## Troubleshooting
| Symptom | Fix |
|---|---|
| Action fails at "Block unverified placeholders" | Replace the listed `[[PLACEHOLDER…]]` text or set that file to `draft: true`. |
| Action fails at "Type-check and build" | Log shows the file and field (e.g. missing `year`). Fix and push again. |
| Site shows README instead of the website | Pages source is not set to **GitHub Actions** (step 3). |
| Old version still showing | Hard-refresh (Ctrl+Shift+R); Pages CDN can take a few minutes. |
