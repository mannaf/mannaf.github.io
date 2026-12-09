---
# Copy to src/content/news/<yyyy-mm-dd>-<short-title>.md
title: "Announcement title"
date: 2026-12-03
summary: "One-sentence summary shown in lists and RSS."
tags: [publication]            # e.g. publication, talk, teaching, team, award
# link: /publications/...      # optional related link
# ---- Optional media (delete what you don't use) ----
# cover: /images/news/<file>.jpg          # image at the top and in lists
# coverAlt: "Describe the image"
# gallery:                                 # photos shown as a grid with a viewer
#   - src: /images/news/<file-1>.jpg
#     alt: "Describe photo 1"
#     caption: "Optional caption"
#     people: false                         # true if anyone is recognisable → also needs peopleConsent: true
# videos:                                  # YouTube, Vimeo, or a file in public/videos/
#   - url: https://www.youtube.com/watch?v=XXXXXXXXXXX
#     title: "Video title"
#     caption: "Optional caption"
draft: false
---

Optional longer text.

Images in plain Markdown:  ![Describe the image](/images/news/<file>.jpg)
For images/videos *inside* the text with captions, save the file as .mdx and use:
<Figure src="/images/news/<file>.jpg" alt="…" caption="…" />
<Video url="https://youtu.be/XXXXXXXXXXX" title="…" />
