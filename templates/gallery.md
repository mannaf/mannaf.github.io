---
# Copy to src/content/gallery/<yyyy-mm-dd>-<short-title>.md   (or: npm run new -- gallery "Title")
# One file = one album (a visit, an award, a day in the lab…). Photos of a lab event can go in the event's
# own `gallery:` list instead, or here with `event: <event-file-name>` to join that event.
# Put the photo files in public/images/gallery/<year>/ — previews are made automatically.
title: "Album title"
date: 2027-01-15
category: lab-life     # lab-life | event | visit | award | conference | teaching | celebration | other
# event: 2027-01-15-seminar-title   # optional: file name of the related event (without .md)
summary: "One line about the occasion"
# credit: "Photographer's name"     # for every photo below (a photo's own credit wins)
photos:
  - src: /images/gallery/2027/<file>.jpg
    alt: "Describe what the photo shows (for screen readers)"
    caption: "Optional caption"
    # credit: "Photographer"
    people: false          # true if anyone can be recognised in the photo
    peopleConsent: false   # true only after EVERYONE recognisable has agreed to it being published
draft: false
---
