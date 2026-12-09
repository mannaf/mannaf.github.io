# How to add a new post

"Post" = any new item: a news announcement, publication, lecture note, etc. You never need to edit code.

## In 5 steps (on github.com, no software needed)
1. Open the repository → `templates/` → open the template you need (e.g. `news.md`) → copy its contents.
2. Go to the target folder, e.g. `src/content/news/` → **Add file → Create new file**.
3. Name it as the template says, e.g. `2026-12-20-paper-accepted.md` (lowercase, hyphens, no spaces).
4. Paste, fill in the fields, delete lines you don't need (lines starting with `#` are comments).
5. **Commit changes** to `main`. GitHub Actions builds and publishes in ~1–2 minutes (check the **Actions** tab).

## On your computer (fastest: one command)
```bash
npm run new -- news "Paper accepted in Chaos, Solitons & Fractals"
# → creates src/content/news/<today>-paper-accepted-in-chaos-solitons-fractals.md (as draft)
```
Other types: `publication`, `research`, `course`, `note`, `team`, `group`, `book`, `resource`, and for Mannaf Lab: `person`, `collaborator`, `event`, `opportunity`, `funding`, `gallery`.
Lecture notes need the course id: `npm run new -- note "Lecture 3 — Exact equations" differential-equations`.
New files start as `draft: true`. Fill them in, preview, then change to `draft: false`.

## On your computer (manual)
```bash
cp templates/news.md src/content/news/2026-12-20-paper-accepted.md
# edit the file
npm run dev            # preview at http://localhost:4321
git add . && git commit -m "News: paper accepted" && git push
```

## Where each type goes
| Type | Template | Folder |
|---|---|---|
| News | `news.md` | `src/content/news/` |
| Publication | `publication.md` | `src/content/publications/` |
| Research project | `research-project.md` | `src/content/research/` |
| Course | `course.md` | `src/content/teaching/courses/` |
| Lecture note | `lecture-note.mdx` | `src/content/teaching/notes/<course-id>/` |
| Research team | `research-team.md` | `src/content/teams/` |
| Student group | `student-group.md` | `src/content/student-groups/` |
| Book | `book.md` | `src/content/books/` |
| Resource | `resource.md` | `src/content/resources/` |
| Lab member (person) | `person.md` | `src/content/people/` |
| Collaborator | `collaborator.md` | `src/content/collaborators/` |
| Lab event | `event.md` | `src/content/events/` |
| Join Us opportunity / funding | `opportunity.md` / `funding.md` | `src/content/opportunities/` / `src/content/funding/` |
| Photo album (Gallery) | `gallery.md` | `src/content/gallery/` (photos in `public/images/gallery/<year>/`) |

## Adding images or a video to a post
See **Images and videos** in `docs/CONTENT_GUIDE.md`. Short version: put the image in `public/images/news/`, then add `cover: /images/news/your-photo.jpg` (and `coverAlt`) at the top of the post; for a video add
```yaml
videos:
  - url: https://www.youtube.com/watch?v=XXXXXXXXXXX
    title: "Video title"
```

**Photos with people in them:** add `people: true` and `peopleConsent: true` to the photo — the second only after everyone shown has agreed. Without consent the site refuses to build, so nothing is published by mistake.

## Tips
- `draft: true` keeps an item off the live site (still visible in `npm run dev`).
- PDFs → `public/files/...`, images → `public/images/...`; refer to them as `/files/...`, `/images/...`.
- If the build fails, the Actions log names the file and the field that is wrong.
